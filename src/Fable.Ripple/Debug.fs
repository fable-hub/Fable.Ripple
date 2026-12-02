namespace Fable.Ripple

open System
open Fable.Core
open Fable.Core.JsInterop
open Fable.Ripple.Internal

/// A reactive node, read at the moment `Debug.node` was called.
type DebugNode =
    {
        Id: int
        Kind: DebugNodeKind
        /// The name given with `Debug.name`, else the binding, else the kind.
        Label: string
        /// `Label` was given with `Debug.name`.
        IsNamed: bool
        /// The DOM binding the node implements, like `text` or `attr:class`. Null when none.
        Binding: string
        /// The DOM node a binding writes to. Null when none.
        Target: obj
        /// The value last computed, never recomputed by reading it here. Empty for an effect.
        Value: string
        /// A computed whose sources changed since `Value` was computed.
        Stale: bool
        /// The nodes this one read in its last run.
        Sources: int[]
        /// The nodes that read this one.
        Observers: int[]
        /// The scope the node was created in. For a node created by a computed or an
        /// effect, the scope of that computed or effect: the node is disposed with
        /// it. -1 when none. A source is never disposed.
        ScopeId: int
        /// The application function that created the node. Empty when unknown.
        Function: string
        /// The file and line that created the node, like `Counter.fs.js:12`. Empty when unknown.
        Site: string
        /// `Site` as a full URL, with line and column.
        Location: string
        /// Evaluations so far.
        Runs: int
        /// Milliseconds spent evaluating, in total.
        Time: float
        /// The update that created the node. -1 when it predates `Debug.enable`.
        CreatedIn: int
        /// The last update that wrote or evaluated the node.
        LastUpdate: int
        /// Writes or runs of the node since `LastUpdate` that were not recorded, because
        /// recording was off or paused.
        Missed: int
    }

/// The parts of a node that are cheap to read, for lists and grouping.
type internal DebugBrief =
    {
        Id: int
        Kind: DebugNodeKind
        Label: string
        IsNamed: bool
        /// Null when the node is not a DOM binding.
        Binding: string
        Target: obj
        /// The tag of the element a binding writes to, or of the parent of its text node.
        Tag: string
        Function: string
        Site: string
        /// `Site` as a full URL, with line and column.
        Location: string
    }

/// A scope: what one mount, list row or dynamic branch created.
type DebugScope =
    {
        Id: int
        Label: string
        /// The list key of a row. Null when none.
        Detail: string
        /// -1 for a root.
        ParentId: int
        /// The computeds and effects the scope disposes, in creation order, including
        /// the ones created by their runs.
        Nodes: int[]
        /// The live scopes opened inside this one.
        Children: int[]
        /// The live sources created in the scope. It does not dispose them.
        Sources: int[]
        /// The computed or effect that was running when the scope opened, like the
        /// list effect for a row. -1 when none.
        OpenedBy: int
        /// The update that opened the scope. -1 when it predates `Debug.enable`.
        CreatedIn: int
    }

/// Development-only introspection of the reactive graph: names, creation sites,
/// what every update wrote and evaluated, and why. Nothing is recorded until
/// `Debug.enable` is called. In a Release build, every function does nothing.
[<RequireQualifiedAccess>]
module Debug =

#if DEBUG

    [<Emit("Error.stackTraceLimit = Math.max(Error.stackTraceLimit || 0, $0)")>]
    let private raiseStackLimit (limit: int) : unit = jsNative

    [<Emit("globalThis[$0] = $1")>]
    let private setGlobal (name: string) (value: obj) : unit = jsNative

    let private labelOf (info: NodeInfo) =
        if not (isNull info.Name) then
            info.Name
        elif not (isNull info.Binding) then
            let target = Diagnostics.describeBindingTarget info.Target

            if info.Binding = "text" then
                target
            elif target.StartsWith "<!-- --> in " then
                info.Binding + target.Substring 8
            else
                info.Binding + " on " + target
        else
            let fn, _, _ = Diagnostics.siteOfInfo info

            if not (isNull info.InferredName) then
                info.InferredName
            elif fn = "" then
                DebugNodeKind.name info.Kind
            else
                DebugNodeKind.name info.Kind + " in " + fn

    let private nodeOf (info: NodeInfo) : DebugNode =
        let sources = ResizeArray<int>()
        let observers = ResizeArray<int>()
        let seenSources = Collections.Generic.HashSet<int>()
        let seenObservers = Collections.Generic.HashSet<int>()
        let node = info.Node

        // The engine keeps one edge per read, so a node read twice in a run appears twice.
        Graph.iterSourcesFrom
            node
            0
            (fun s ->
                let id = (Diagnostics.infoOf s).Id

                if seenSources.Add id then
                    sources.Add id
            )

        Graph.iterObservers
            node
            (fun o ->
                let id = (Diagnostics.infoOf o).Id

                if seenObservers.Add id then
                    observers.Add id
            )

        let fn, site, location = Diagnostics.siteOfInfo info

        {
            Id = info.Id
            Kind = info.Kind
            Label = labelOf info
            IsNamed = not (isNull info.Name)
            Binding = info.Binding
            Target = info.Target
            Value = Diagnostics.previewOf info
            Stale = info.Kind = DebugNodeKind.Computed && node.State <> NodeState.Clean
            Sources = sources.ToArray()
            Observers = observers.ToArray()
            ScopeId = info.ScopeId
            Function = fn
            Site = site
            Location = location
            Runs = info.Runs
            Time = info.Time
            CreatedIn = info.CreatedIn
            LastUpdate = info.LastUpdate
            Missed = info.Missed
        }

    let private infoById (id: int) : NodeInfo =
        let node = Diagnostics.nodeById id

        if isNull (box node) then
            null
        else
            Diagnostics.infoOf node

    /// Whether `Debug.enable` was called and `Debug.disable` was not called since.
    let isEnabled () = Diagnostics.enabled

    /// Start recording. Call it before the application creates its signals, in a
    /// debug build only: nodes created earlier get no creation site.
    let enable () =
        Diagnostics.captureOrigins <- true

        if not Diagnostics.enabled then
            Diagnostics.enabled <- true
            // Every node that is not an effect is a `Var`.
            Diagnostics.peekOf <- fun node -> box (fun () -> (unbox<Var<obj>> node).Current)
            raiseStackLimit 50

    /// Start recording, without capturing a creation site for every node. Faster on
    /// large pages; the devtools then cannot say where a node was created.
    let enableWithoutSites () =
        enable ()
        Diagnostics.captureOrigins <- false

    /// Stop recording. Nodes already described keep their names.
    let disable () = Diagnostics.enabled <- false

    /// Pause or resume the recording of updates. The graph itself stays inspectable.
    let setRecording (on: bool) = Diagnostics.recording <- on

    /// Whether updates are being recorded. True unless `Debug.setRecording false` was called.
    let isRecording () = Diagnostics.recording

    /// Forget the recorded updates. Nodes and scopes stay known.
    let clear () = Diagnostics.clearUpdates ()

    /// Forget everything recorded: updates, nodes, scopes. Turns recording and creation
    /// sites back on. Handlers given to `Debug.onUpdate` stay registered. A node that
    /// already exists gets a new id when it is next seen, with no scope.
    let reset () = Diagnostics.reset ()

    /// Name a signal, a source or an effect handle, for the devtools and `trace`.
    /// Returns its argument, so it composes in a pipeline.
    ///
    /// <example><code lang="fsharp">
    /// let count = Var.create 0 |> Debug.name "count"
    /// </code></example>
    let name (name: string) (node: 'T) : 'T =
        if Diagnostics.enabled then
            match box node with
            | :? ReactiveNode as reactive -> (Diagnostics.infoOf reactive).Name <- name
            | _ -> ()

        node

    /// Give node `id` a name inferred from the generated code. A name given with
    /// `Debug.name` takes precedence, and `IsNamed` stays false.
    let internal inferName (id: int) (name: string) =
        let info = infoById id

        if not (isNull info) && not (System.String.IsNullOrEmpty name) then
            info.InferredName <- name

    /// Name the scope being built: call it at the top of a component.
    let nameScope (name: string) =
        if Diagnostics.enabled then
            Diagnostics.renameCurrentScope name

    /// Run `fn` without recording: the nodes and scopes it creates, and everything
    /// they do later, stay out of the devtools. The devtools panel runs under it.
    let mute (fn: unit -> 'a) : 'a =
        Diagnostics.muted <- Diagnostics.muted + 1

        try
            fn ()
        finally
            Diagnostics.muted <- Diagnostics.muted - 1

    /// Complete the update in progress now, instead of at the end of the current task.
    let settle () = Diagnostics.close ()

    /// The recorded updates that have settled, oldest first. The oldest are dropped past
    /// 400 JavaScript tasks, and a task keeps its last 400 updates.
    let updates () : DebugUpdate[] = Diagnostics.updates.ToArray()

    /// The recorded update `id`, if it has settled and was not dropped yet.
    let update (id: int) : DebugUpdate option =
        Diagnostics.updates |> Seq.tryFind (fun u -> u.Id = id)

    /// `handler` receives each update once it has settled.
    let onUpdate (handler: DebugUpdate -> unit) : IDisposable =
        Diagnostics.listeners.Add handler

        { new IDisposable with
            member _.Dispose() =
                Diagnostics.listeners.Remove handler |> ignore
        }

    /// Node `id` as it is now. None when it was collected, disposed or muted.
    let node (id: int) : DebugNode option =
        let info = infoById id

        if isNull info || info.Hidden || info.Node.Disposed then
            None
        else
            Some(nodeOf info)

    let internal brief (id: int) : DebugBrief option =
        let info = infoById id

        if isNull info || info.Hidden then
            None
        else
            let fn, site, location =
                if isNull info.Binding then
                    Diagnostics.siteOfInfo info
                else
                    "", "", ""

            Some
                {
                    Id = info.Id
                    Kind = info.Kind
                    Label = labelOf info
                    IsNamed = not (isNull info.Name)
                    Binding = info.Binding
                    Target = info.Target
                    Tag = Diagnostics.tagOf info.Target
                    Function = fn
                    Site = site
                    Location = location
                }

    /// The id of a signal, a source or an effect handle. -1 for anything else, and,
    /// while Debug is disabled, for a node it has not seen yet.
    let idOf (node: 'T) : int =
        match box node with
        | :? ReactiveNode as reactive when Diagnostics.enabled -> (Diagnostics.infoOf reactive).Id
        | :? ReactiveNode as reactive ->
            match Diagnostics.tryInfoOf reactive with
            | null -> -1
            | info -> info.Id
        | _ -> -1

    /// Where node `id` was created, and whether a name may be inferred for it.
    let internal siteForNaming (id: int) : string * bool =
        match infoById id with
        | null -> "", false
        | info when info.Hidden -> "", false
        | info ->
            let _, _, location = Diagnostics.siteOfInfo info
            location, isNull info.Name && isNull info.Binding

    /// The value of node `id` as the devtools show it, without the rest of `Debug.node`.
    let internal valueText (id: int) : string =
        match infoById id with
        | null -> ""
        | info -> Diagnostics.previewOf info

    /// How many writes were made while Debug was enabled and not recording.
    let internal missedWrites () : int = Diagnostics.missedWrites ()

    /// Unformatted, for logging. Null for an effect.
    let value (id: int) : obj =
        let info = infoById id

        if isNull info then
            null
        else
            Diagnostics.peekValue info

    /// The ids of the live nodes that are not muted.
    let nodes () : int[] =
        Diagnostics.liveIds ()
        |> Array.filter (fun id ->
            let info = infoById id
            not (isNull info) && not info.Hidden
        )

    /// The ids of the bindings that write to `target`, an element or a text node.
    let internal nodesAt (target: obj) : int[] = Diagnostics.nodesAt target

    /// Node `id` is live but muted with `Debug.mute`.
    let internal isMuted (id: int) : bool =
        let info = infoById id
        not (isNull info) && info.Hidden && not info.Node.Disposed

    /// The DOM element or text node `target`, described as the devtools label it.
    let internal describeTarget (target: obj) : string = Diagnostics.describeDom target

    let private scopeGone (info: ScopeInfo) =
        match Diagnostics.scopeOf info with
        | :? Scope as scope -> scope.Disposed
        | _ -> true

    /// Scope `id` as it is now. None when it was disposed or muted.
    let scope (id: int) : DebugScope option =
        match Diagnostics.scopes.TryGetValue id with
        | true, info when not info.Hidden && not (scopeGone info) ->
            let nodes =
                match Diagnostics.scopeOf info with
                | :? Scope as scope ->
                    let ids = ResizeArray<int>()

                    let rec walk (scope: Scope) =
                        let owned = ResizeArray<ReactiveNode>()
                        let mutable cursor = scope.First

                        while cursor.IsSome do
                            owned.Add cursor.Value
                            cursor <- cursor.Value.NextOwned

                        for i in owned.Count - 1 .. -1 .. 0 do
                            let node = owned.[i]
                            let nodeInfo = Diagnostics.infoOf node

                            if not nodeInfo.Hidden then
                                ids.Add nodeInfo.Id

                            match Owner.getOwned node with
                            | :? Scope as run -> walk run
                            | _ -> ()

                    walk scope
                    ids.ToArray()
                | _ -> [||]

            Some
                {
                    Id = info.Id
                    Label = info.Label
                    Detail =
                        match info.Detail with
                        | null -> null
                        | :? string as text -> text
                        | detail -> Diagnostics.previewValue detail
                    ParentId =
                        if isNull info.Parent then
                            -1
                        else
                            info.Parent.Id
                    Nodes = nodes
                    Children =
                        info.Children
                        |> Seq.filter (fun c -> not c.Disposed && not c.Hidden && not (scopeGone c))
                        |> Seq.map (fun c -> c.Id)
                        |> Seq.toArray
                    Sources =
                        let live = ResizeArray<int>()

                        info.Sources.RemoveAll(fun reference ->
                            match reference?deref () with
                            | null -> true
                            | node ->
                                match Diagnostics.tryInfoOf (unbox node) with
                                | null -> true
                                | source ->
                                    live.Add source.Id
                                    false
                        )
                        |> ignore

                        live.ToArray()
                    OpenedBy = info.OpenedUnder
                    CreatedIn = info.CreatedIn
                }
        | _ -> None

    /// The node that was running when scope `scopeId` opened. -1 when none.
    let internal openedBy (scopeId: int) : int =
        match Diagnostics.scopes.TryGetValue scopeId with
        | true, info -> info.OpenedUnder
        | _ -> -1

    /// The live scopes opened outside any other scope, oldest first.
    let rootScopes () : int[] =
        Diagnostics.roots
        |> Seq.filter (fun s -> not s.Hidden && not (scopeGone s))
        |> Seq.map (fun s -> s.Id)
        |> Seq.toArray

    /// The steps of `update` from its cause to node `id`, oldest first. None when the
    /// node did not change or run in it.
    let internal whyIn (update: DebugUpdate) (id: int) : DebugStep list option =
        let steps = update.Steps
        let positions = Collections.Generic.Dictionary<int, ResizeArray<int>>()

        for k in 0 .. steps.Length - 1 do
            let nodeId = steps.[k].NodeId

            match positions.TryGetValue nodeId with
            | true, list -> list.Add k
            | _ -> positions.[nodeId] <- ResizeArray [ k ]

        let find (nodeId: int) (index: int) (after: bool) =
            match positions.TryGetValue nodeId with
            | true, list ->
                let mutable lo = 0
                let mutable hi = list.Count

                while lo < hi do
                    let mid = (lo + hi) / 2

                    if list.[mid] < index || (after && list.[mid] = index) then
                        lo <- mid + 1
                    else
                        hi <- mid

                if after then
                    if lo < list.Count then
                        list.[lo]
                    else
                        -1
                elif lo > 0 then
                    list.[lo - 1]
                else
                    -1
            | _ -> -1

        match positions.TryGetValue id with
        | true, list ->
            let rec walk (index: int) (acc: DebugStep list) (seen: Set<int>) =
                let step = steps.[index]
                let acc = step :: acc

                let parent =
                    if step.Kind = DebugStepKind.Write && step.WriterId >= 0 then
                        // A run is recorded when it starts, before the writes it makes.
                        match find step.WriterId index false with
                        | -1 -> find step.WriterId index true
                        | i -> i
                    elif step.Kind = DebugStepKind.Write then
                        -1
                    elif step.CauseId >= 0 then
                        find step.CauseId index false
                    else
                        -1

                if parent >= 0 && not (seen.Contains steps.[parent].NodeId) then
                    walk parent acc (seen.Add steps.[parent].NodeId)
                else
                    acc

            Some(walk list.[list.Count - 1] [] (Set.singleton id))
        | _ -> None

    /// Why node `id` last changed or ran: the steps from the write that started it
    /// to the node, oldest first, with the update they belong to.
    let why (id: int) : (DebugUpdate * DebugStep list) option =
        let updates = Diagnostics.updates
        let mutable result = None
        let mutable i = updates.Count - 1

        while result.IsNone && i >= 0 do
            let update = updates.[i]

            match whyIn update id with
            | Some steps -> result <- Some(update, steps)
            | None -> ()

            i <- i - 1

        result

    /// How many updates that wrote a source ran in JavaScript task `task`, including
    /// the ones no longer kept.
    let internal flushesIn (task: int) : int =
        match Diagnostics.taskFlushes.TryGetValue task with
        | true, n -> n
        | _ -> 0

    let private recordingOff () =
        not (Diagnostics.enabled && Diagnostics.recording)

    /// Turns `url:line:column` locations into source locations, then calls back. The
    /// devtools set it; a location it cannot map stays as it is.
    let mutable internal resolveLocations: string[] -> (string[] -> unit) -> unit =
        fun locations reply -> reply locations

    /// The `File.fs:line` of a location already resolved by the devtools, else empty.
    let mutable internal sourceNow: string -> string = fun _ -> ""

    /// Calls back once the devtools have resolved the names of the live nodes.
    let mutable internal whenNamesReady: (unit -> unit) -> unit = fun reply -> reply ()

    // Lines are printed in the order they were asked for, even when one resolves later.
    let private printQueue = ResizeArray<string ref>()

    let private flushPrints () =
        while printQueue.Count > 0 && not (isNull printQueue.[0].Value) do
            JS.console.log printQueue.[0].Value
            printQueue.RemoveAt 0

    let private printLine (text: string) =
        printQueue.Add(ref text)
        flushPrints ()

    /// Calls `print` once the locations it formats are resolved.
    let private printWith (format: (string -> string) -> string) =
        let cell = ref null
        printQueue.Add cell
        let wanted = ResizeArray<string>()

        format (fun location ->
            if location <> "" then
                wanted.Add location

            location
        )
        |> ignore

        let locations = wanted |> Seq.distinct |> Seq.toArray

        resolveLocations
            locations
            (fun resolved ->
                let mapped = Collections.Generic.Dictionary<string, string>()

                for i in 0 .. locations.Length - 1 do
                    mapped.[locations.[i]] <- resolved.[i]

                cell.Value <-
                    format (fun location ->
                        match mapped.TryGetValue location with
                        | true, found -> found
                        | _ -> location
                    )

                flushPrints ()
            )

    let private labelWithId (id: int) =
        match infoById id with
        | null -> "#" + string id
        | info -> labelOf info + " #" + string id

    let private stepLine (at: string -> string) (step: DebugStep) =
        let label = labelWithId step.NodeId

        match step.Kind with
        | DebugStepKind.Write ->
            "write "
            + label
            + ": "
            + step.Before
            + " -> "
            + step.After
            + (if step.Location = "" then
                   ""
               else
                   " at " + at step.Location)
        | DebugStepKind.Evaluate when step.Before = "" -> label + " computed: " + step.After
        | DebugStepKind.Evaluate -> label + ": " + step.Before + " -> " + step.After
        | _ when step.After = "" -> label + " ran"
        | _ -> label + " wrote " + step.After

    let private shownSteps (steps: DebugStep list) =
        steps
        |> List.filter (fun step -> step.Kind <> DebugStepKind.Evaluate || step.Changed)

    let private updateHeader (at: string -> string) (update: DebugUpdate) =
        let trigger =
            if update.Trigger.StartsWith "write at " && update.TriggerLocation <> "" then
                "write at " + at update.TriggerLocation
            else
                update.Trigger

        "update #"
        + string update.Id
        + " ("
        + trigger
        + ")"
        + (if update.TriggerLocation = "" || trigger <> update.Trigger then
               ""
           else
               "\n  at " + at update.TriggerLocation)

    let private missedNote (info: NodeInfo) =
        if info.Missed = 0 then
            ""
        else
            let what =
                if info.Kind = DebugNodeKind.Source then
                    (if info.Missed = 1 then
                         " write"
                     else
                         " writes")
                else
                    (if info.Missed = 1 then
                         " run"
                     else
                         " runs")

            "\n  "
            + string info.Missed
            + what
            + " not recorded since"
            + (if info.Kind = DebugNodeKind.Effect then
                   ""
               else
                   ", value now " + Diagnostics.previewOf info)

    let internal explainId (id: int) =
        match why id with
        | None when isNull (infoById id) -> printLine ("[ripple] no live node with id " + string id)
        | None when recordingOff () -> printLine Diagnostics.offMessage
        | None -> printLine ("[ripple] " + labelWithId id + ": nothing recorded for this node")
        | Some(update, steps) ->
            let info = infoById id

            let created =
                match info with
                | null -> ""
                | info ->
                    match Diagnostics.siteOfInfo info with
                    | _, _, "" -> ""
                    | _, _, location -> location

            let missed =
                match info with
                | null -> ""
                | info -> missedNote info

            let off =
                if recordingOff () then
                    Diagnostics.offMessage + "\n"
                else
                    ""

            printWith (fun at ->
                off
                + "[ripple] "
                + (if missed = "" then
                       ""
                   else
                       "last recorded change: ")
                + updateHeader at update
                + "\n  "
                + (shownSteps steps |> List.map (stepLine at) |> String.concat "\n  ")
                + missed
                + (if created = "" then
                       ""
                   else
                       "\n  " + labelWithId id + " created at " + at created)
            )

    /// The live nodes whose name, given or inferred, is `name`.
    let internal idsNamed (name: string) : int[] =
        nodes ()
        |> Array.filter (fun id ->
            match infoById id with
            | null -> false
            | info -> info.Name = name || (isNull info.Name && info.InferredName = name)
        )

    let private shownByName = 5

    let internal explainNamed (name: string) =
        whenNamesReady (fun () ->
            match idsNamed name with
            | [||] -> printLine ("[ripple] no node named \"" + name + "\"")
            | ids ->
                ids |> Array.truncate shownByName |> Array.iter explainId

                if ids.Length > shownByName then
                    printLine (
                        "[ripple] "
                        + string (ids.Length - shownByName)
                        + " more nodes named \""
                        + name
                        + "\" not shown: explain them by id"
                    )
        )

    /// Print to the console why `signal` last changed or ran. Needs recording on: the
    /// devtools panel open, or While closed turned on.
    let explain (signal: 'T) = explainId (idOf signal)

    let private noTrace =
        { new IDisposable with
            member _.Dispose() = ()
        }

    /// Print every change of `signal` to the console, with the chain that caused it.
    /// While recording is off, prints that once and nothing more until it is on.
    let internal traceId (id: int) : IDisposable =
        if isNull (infoById id) then
            printLine ("[ripple] no live node with id " + string id)
            noTrace
        else
            if recordingOff () then
                printLine Diagnostics.offMessage

            let changed (step: DebugStep) =
                step.NodeId = id && (step.Kind <> DebugStepKind.Evaluate || step.Changed)

            onUpdate (fun update ->
                if update.Steps |> Array.exists changed then
                    match whyIn update id with
                    | Some steps ->
                        printWith (fun at ->
                            "[ripple] trace "
                            + labelWithId id
                            + ": "
                            + updateHeader at update
                            + "\n  "
                            + (shownSteps steps |> List.map (stepLine at) |> String.concat "\n  ")
                        )
                    | None -> ()
            )

    let trace (signal: 'T) : IDisposable = traceId (idOf signal)

    /// Expose the read API as `globalThis.__RIPPLE_DEBUG__`, for the browser console.
    let exposeGlobal () =
        setGlobal
            "__RIPPLE_DEBUG__"
            (createObj
                [
                    "updates" ==> (fun () -> updates ())
                    "node"
                    ==> (fun (id: int) ->
                        match node id with
                        | None -> null
                        | Some n ->
                            createObj
                                [
                                    "id" ==> n.Id
                                    "kind" ==> DebugNodeKind.name n.Kind
                                    "label" ==> n.Label
                                    "value" ==> n.Value
                                    "binding" ==> n.Binding
                                    "target" ==> n.Target
                                    "sources" ==> n.Sources
                                    "observers" ==> n.Observers
                                    "scopeId" ==> n.ScopeId
                                    "site" ==> n.Site
                                    "location" ==> n.Location
                                    "runs" ==> n.Runs
                                    "createdIn" ==> n.CreatedIn
                                    "lastUpdate" ==> n.LastUpdate
                                    "missed" ==> n.Missed
                                ]
                    )
                    "explain"
                    ==> (fun (target: obj) ->
                        match target with
                        | :? string as name -> explainNamed name
                        | :? int as id -> explainId id
                        | _ -> printLine "[ripple] explain takes a node id or a name"
                    )
                    "trace"
                    ==> (fun (target: obj) ->
                        let handles = ResizeArray<IDisposable>()
                        let mutable stopped = false

                        let start (ids: int[]) =
                            if not stopped then
                                ids |> Array.iter (fun id -> handles.Add(traceId id))

                        match target with
                        | :? int as id -> start [| id |]
                        | :? string as name ->
                            whenNamesReady (fun () ->
                                match idsNamed name with
                                | [||] -> printLine ("[ripple] no node named \"" + name + "\"")
                                | ids -> start ids
                            )
                        | _ -> printLine "[ripple] trace takes a node id or a name"

                        fun () ->
                            stopped <- true
                            handles |> Seq.iter (fun h -> h.Dispose())
                            handles.Clear()
                    )
                    "value" ==> (fun (id: int) -> value id)
                    "why"
                    ==> (fun (target: obj) ->
                        let id =
                            match target with
                            | :? int as id -> id
                            | :? string as name ->
                                match idsNamed name with
                                | [||] -> -1
                                | ids -> ids.[0]
                            | _ -> -1

                        let source (location: string) =
                            match sourceNow location with
                            | "" -> location
                            | found -> found

                        match why id with
                        | None -> null
                        | Some(update, steps) ->
                            createObj
                                [
                                    "update" ==> update.Id
                                    "trigger"
                                    ==> (if
                                             update.Trigger.StartsWith "write at "
                                             && update.TriggerLocation <> ""
                                         then
                                             "write at " + source update.TriggerLocation
                                         else
                                             update.Trigger)
                                    "location" ==> source update.TriggerLocation
                                    "jsLocation" ==> update.TriggerLocation
                                    "steps"
                                    ==> (steps
                                         |> List.map (fun step ->
                                             createObj
                                                 [
                                                     "node" ==> step.NodeId
                                                     "label" ==> labelWithId step.NodeId
                                                     "kind"
                                                     ==> (
                                                         match step.Kind with
                                                         | DebugStepKind.Write -> "write"
                                                         | DebugStepKind.Evaluate -> "evaluate"
                                                         | _ -> "run"
                                                     )
                                                     "changed" ==> step.Changed
                                                     if step.Kind = DebugStepKind.Run then
                                                         "wrote" ==> step.After
                                                     else
                                                         "before" ==> step.Before
                                                         "after" ==> step.After
                                                     if step.Kind = DebugStepKind.Write then
                                                         "location" ==> source step.Location
                                                         "jsLocation" ==> step.Location
                                                 ]
                                         )
                                         |> List.toArray)
                                ]
                    )
                    "nodes" ==> (fun () -> nodes ())
                    "log" ==> (fun (id: int) -> JS.console.log ("#" + string id, value id))
                ])
#else
    let inline isEnabled () = false

    let inline enable () = ()

    let inline enableWithoutSites () = ()

    let inline disable () = ()

    let inline setRecording (_: bool) = ()

    let inline isRecording () = false

    let inline clear () = ()

    let inline reset () = ()

    let inline name (_: string) (node: 'T) : 'T = node

    let internal inferName (_: int) (_: string) = ()

    let inline nameScope (_: string) = ()

    let inline mute (fn: unit -> 'a) : 'a = fn ()

    let inline settle () = ()

    let inline updates () : DebugUpdate[] = [||]

    let inline update (_: int) : DebugUpdate option = None

    let private noop =
        { new IDisposable with
            member _.Dispose() = ()
        }

    let onUpdate (_: DebugUpdate -> unit) : IDisposable = noop

    let inline node (_: int) : DebugNode option = None

    let internal brief (_: int) : DebugBrief option = None

    let inline idOf (_: 'T) : int = -1

    let inline value (_: int) : obj = null

    let inline nodes () : int[] = [||]

    let internal nodesAt (_: obj) : int[] = [||]

    let internal isMuted (_: int) : bool = false

    let internal describeTarget (_: obj) : string = ""

    let inline scope (_: int) : DebugScope option = None

    let inline rootScopes () : int[] = [||]

    let inline why (_: int) : (DebugUpdate * DebugStep list) option = None

    let internal valueText (_: int) : string = ""

    let internal siteForNaming (_: int) : string * bool = "", false

    let internal openedBy (_: int) : int = -1

    let internal missedWrites () : int = 0

    let internal whyIn (_: DebugUpdate) (_: int) : DebugStep list option = None

    let internal flushesIn (_: int) : int = 0

    let inline explain (_: 'T) = ()

    let trace (_: 'T) : IDisposable = noop

    let inline exposeGlobal () = ()
#endif
