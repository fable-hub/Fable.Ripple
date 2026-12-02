namespace Fable.Ripple.Internal

open System.Collections.Generic
open Fable.Core
open Fable.Core.JsInterop
open Fable.Ripple

[<AllowNullLiteral>]
type internal NodeInfo(id: int, kind: DebugNodeKind, node: ReactiveNode) =
    member val Id = id
    member val Kind = kind
    member val Node = node
    member val Name: string = null with get, set
    /// A name the devtools guessed from the generated code; `Name` wins over it.
    member val InferredName: string = null with get, set
    member val Binding: string = null with get, set
    member val Target: obj = null with get, set
    // `unit -> obj`; null for effects.
    member val Peek: obj = null with get, set
    member val ScopeId = -1 with get, set
    // Keeps the scope, held weakly by `ScopeInfo`, alive while a node made in it is.
    member val Scope: obj = null with get, set
    member val Origin: obj = null with get, set
    member val Site: obj = null with get, set
    member val Hidden = false with get, set
    member val Disposed = false with get, set
    member val Runs = 0 with get, set
    member val Time = 0.0 with get, set
    member val CauseId = -1 with get, set
    member val CauseUpdate = -1 with get, set
    member val CreatedIn = -1 with get, set
    member val LastUpdate = -1 with get, set
    /// Writes or runs since the node's last recorded step that were not recorded.
    member val Missed = 0 with get, set

[<AllowNullLiteral>]
type internal ScopeInfo
    (id: int, scopeRef: obj, label: string, detail: obj, parent: ScopeInfo, hidden: bool)
    =
    member val Id = id
    // A `WeakRef`: a root that is dropped without being disposed must stay collectable.
    member val ScopeRef = scopeRef
    member val Label = label with get, set
    member val Detail = detail
    member val Parent = parent with get, set
    member val Hidden = hidden
    member val Children = ResizeArray<ScopeInfo>()
    /// `WeakRef`s to the sources created in the scope: it never disposes them.
    member val Sources = ResizeArray<obj>()
    member val SourcesLimit = 64 with get, set
    member val DeadChildren = 0 with get, set
    member val Disposed = false with get, set
    member val CreatedIn = -1 with get, set
    /// The id of the node evaluating when the scope opened, which does not own what it creates there.
    member val OpenedUnder = -1 with get, set
    member val Generation = 0 with get, set

[<AllowNullLiteral>]
type internal EvalFrame(info: NodeInfo, prev: EvalFrame, started: float, before: string, depth: int)
    =
    member val Info = info
    member val Prev = prev
    member val Started = started
    member val Before = before
    member val Depth = depth
    /// The index of the step reserved for this run, and the update it is in.
    member val Slot = -1 with get, set
    member val SlotUpdate = -1 with get, set

/// The update being recorded. `Diagnostics.close` freezes it into a `DebugUpdate`.
type internal OpenUpdate =
    {
        Id: int
        Task: int
        mutable Trigger: string
        mutable TriggerLocation: string
        mutable IsMount: bool
        Started: float
        Steps: ResizeArray<DebugStep>
        mutable Dropped: int
        Created: ResizeArray<int>
        Disposed: ResizeArray<int>
        mutable ScopesCreated: int
        mutable ScopesDisposed: int
        /// Write steps given a location; past `maxLocated`, writes are recorded without one.
        mutable Located: int
    }

module internal Diagnostics =

    let mutable enabled = false

    let mutable recording = true

    let mutable captureOrigins = true

    let mutable muted = 0

    let maxUpdates = 400
    let maxSteps = 20000
    let maxLocated = 200
    let private maxRecorded = 200000

    [<Emit("new WeakRef($0)")>]
    let private weakRef (value: obj) : obj = jsNative

    [<Emit("(typeof performance !== 'undefined' ? performance.now() : Date.now())")>]
    let now () : float = jsNative

    [<Emit("new Error()")>]
    let private newError () : obj = jsNative

    [<Emit("queueMicrotask($0)")>]
    let private microtask (fn: unit -> unit) : unit = jsNative

    let private newWeakMap () : JS.WeakMap<obj, obj> = JS.Constructors.WeakMap.Create()

    let private deref (reference: obj) : obj = reference?deref ()

    [<Emit("new FinalizationRegistry($0)")>]
    let private finalizationRegistry (onCollected: int -> unit) : obj = jsNative

    let truncate (limit: int) (text: string) =
        if isNull text then
            ""
        elif text.Length <= limit then
            text
        else
            text.Substring(0, limit - 1) + "…"

    let quoted (text: string) = "\"" + truncate 60 text + "\""

    (*
        Describing values and DOM nodes
    *)

    let mutable isDomNode: obj -> bool = fun _ -> false

    let mutable describeDom: obj -> string =
        fun node ->
            if isNull node then
                "(detached)"
            else
                "node"

    let mutable tagOf: obj -> string = fun _ -> ""

    /// `describeDom`, with the accessible name of a form control or a button.
    let mutable describeBindingTarget: obj -> string = fun node -> describeDom node

    /// What `explain` and `trace` print while recording is off.
    let mutable offMessage =
        "[ripple] recording is off: open the devtools panel, or turn on While closed"

    let mutable describeWrite: string -> obj -> string = fun _ _ -> ""

    let mutable private nodeInfos = newWeakMap ()

    [<Emit("$0[Symbol.iterator]()")>]
    let private iteratorOf (value: obj) : obj = jsNative

    // `value?constructor` compiles to `value.constructor$`.
    [<Emit("($0.constructor == null ? \"\" : $0.constructor.name)")>]
    let private constructorName (value: obj) : string = jsNative

    let private items (n: int) =
        if n = 1 then
            "1 item"
        else
            string n + " items"

    let private entries (previewItem: obj -> string) (pairs: bool) (value: obj) =
        let iterator = iteratorOf value
        let shown = ResizeArray<string>()
        let mutable next = iterator?next ()

        while not (unbox<bool> next?``done``) && shown.Count < 3 do
            let item: obj = next?value

            shown.Add(
                if pairs then
                    "(" + previewItem item?(0) + ", " + previewItem item?(1) + ")"
                else
                    previewItem item
            )

            next <- iterator?next ()

        let more =
            if unbox<bool> next?``done`` then
                ""
            else
                "; …"

        "[" + String.concat "; " shown + more + "]"

    let rec preview (depth: int) (value: obj) : string =
        if isNull value then
            "null"
        else
            match jsTypeof value with
            | "string" -> quoted (unbox<string> value)
            | "number"
            | "boolean"
            | "bigint" -> string value
            | "function" -> "fn"
            | "symbol" -> string value
            | _ ->
                if JS.Constructors.Array.isArray value then
                    let n: int = value?length

                    if n = 0 then
                        "[||]"
                    elif depth >= 2 then
                        "[|" + items n + "|]"
                    else
                        let shown =
                            [ for i in 0 .. (min n 3) - 1 -> preview (depth + 1) value?(i) ]
                            |> String.concat "; "

                        if n > 3 then
                            "[|" + shown + "; … " + items n + "|]"
                        else
                            "[|" + shown + "|]"
                elif isDomNode value then
                    describeDom value
                elif value :? ReactiveNode then
                    let info = nodeInfos.get value

                    if isNull info then
                        "signal"
                    else
                        let info = unbox<NodeInfo> info

                        if isNull info.Name then
                            "signal #" + string info.Id
                        else
                            info.Name + " #" + string info.Id
                elif jsTypeof value?cases = "function" && jsTypeof value?tag = "number" then
                    let cases: string[] = value?cases ()
                    let name = cases.[value?tag]
                    let fields: obj = value?fields

                    let count: int =
                        if isNull fields then
                            0
                        else
                            fields?length

                    if count = 0 then
                        name
                    elif depth >= 2 then
                        name + " …"
                    else
                        let args =
                            [ for i in 0 .. count - 1 -> preview (depth + 1) fields?(i) ]
                            |> String.concat ", "

                        name + "(" + args + ")"
                else
                    match constructorName value with
                    | name when name.StartsWith "FSharpList" ->
                        let items = ResizeArray<string>()
                        let mutable cursor = value

                        while not (isNull cursor?tail) && items.Count < 3 do
                            items.Add(
                                if depth >= 2 then
                                    "…"
                                else
                                    preview (depth + 1) cursor?head
                            )

                            cursor <- cursor?tail

                        let more =
                            if isNull cursor?tail then
                                ""
                            else
                                "; …"

                        "[" + String.concat "; " items + more + "]"
                    | "FSharpSet"
                    | "FSharpMap"
                    | "Dictionary"
                    | "HashSet"
                    | "Map"
                    | "Set" as name ->
                        let isPairs = name = "FSharpMap" || name = "Dictionary" || name = "Map"

                        let prefix =
                            match name with
                            | "FSharpMap" -> "map "
                            | "FSharpSet" -> "set "
                            | "Dictionary" -> "dict "
                            | other -> other + " "

                        if depth >= 2 then
                            prefix + "[…]"
                        else
                            prefix + entries (preview (depth + 1)) isPairs value
                    | "Date" -> truncate 60 (string value)
                    | "Promise" -> "Promise"
                    | _ ->
                        let keys = JS.Constructors.Object.keys value |> Seq.toArray

                        if depth >= 2 then
                            "{…}"
                        else
                            let fields =
                                keys
                                |> Array.truncate 4
                                |> Array.map (fun key ->
                                    key + " = " + preview (depth + 1) value?(key)
                                )
                                |> String.concat "; "

                            let more =
                                if keys.Length > 4 then
                                    "; …"
                                else
                                    ""

                            "{ " + fields + more + " }"

    /// Never throws: a value's own getters, or a revoked proxy, can.
    let previewValue (value: obj) =
        try
            let text = preview 0 value

            if text.Length > 120 && JS.Constructors.Array.isArray value then
                let suffix = " … " + items (value?length: int) + "|]"
                text.Substring(0, 120 - suffix.Length) + suffix
            else
                truncate 120 text
        with _ ->
            "?"

    (*
        Registries
    *)

    let mutable private nextNodeId = 1
    let mutable private nextScopeId = 1
    let mutable private nextUpdateId = 1
    let mutable private taskId = 0
    let mutable private taskOpen = false

    // Weak: a source is never disposed, only dropped by the application.
    let private registry = Dictionary<int, obj>()

    /// Called after the garbage collector reclaimed recorded nodes.
    let mutable onCollected: unit -> unit = ignore

    let private collectedNodes =
        finalizationRegistry (fun id ->
            if registry.Remove id then
                onCollected ()
        )

    let mutable private scopeInfos = newWeakMap ()

    // Child scope -> parent scope: a live child keeps its parent alive.
    let mutable private scopeParents = newWeakMap ()

    let mutable private generation = 0

    let scopes = Dictionary<int, ScopeInfo>()

    let roots = ResizeArray<ScopeInfo>()

    let mutable private targets = newWeakMap ()

    let private compactChildren (children: ResizeArray<ScopeInfo>) =
        children.RemoveAll(fun child -> child.Disposed) |> ignore

    let private retire (info: ScopeInfo) =
        info.Disposed <- true
        scopes.Remove info.Id |> ignore

        match deref info.ScopeRef with
        | null -> ()
        | scope -> scopeParents.delete scope |> ignore

        // A child still live here was opened during a run: the engine does not dispose it with this scope.
        for child in info.Children do
            if not child.Disposed then
                child.Parent <- null
                roots.Add child

        info.Children.Clear()
        let parent = info.Parent

        if isNull parent then
            roots.Remove info |> ignore
        else
            parent.DeadChildren <- parent.DeadChildren + 1

            if parent.DeadChildren * 2 >= parent.Children.Count then
                compactChildren parent.Children
                parent.DeadChildren <- 0

    let private collectedScopes =
        finalizationRegistry (fun id ->
            match scopes.TryGetValue id with
            | true, info when not info.Disposed -> retire info
            | _ -> ()
        )

    let updates = ResizeArray<DebugUpdate>()

    // Writes counted per task, including the updates dropped from `updates` since.
    let taskFlushes = Dictionary<int, int>()

    // Updates still in `updates`, per task.
    let private keptPerTask = Dictionary<int, int>()
    let listeners = ResizeArray<DebugUpdate -> unit>()

    let mutable private current: OpenUpdate option = None

    let mutable private currentScope: ScopeInfo = null

    let mutable private evaluating: EvalFrame = null

    let mutable private pendingScopeLabel: string = null
    let mutable private pendingScopeDetail: obj = null

    let mutable trigger: string = null

    // Describes the DOM event being handled; resolved into `trigger` only when an update opens.
    let mutable private pendingTrigger: unit -> string = Unchecked.defaultof<_>

    let private hasTrigger () =
        not (isNull trigger) || not (isNull (box pendingTrigger))

    let private triggerNow () =
        if isNull trigger && not (isNull (box pendingTrigger)) then
            trigger <- pendingTrigger ()

        trigger

    let duringEvent (describe: unit -> string) (fn: unit -> unit) =
        let outer = trigger
        let outerPending = pendingTrigger
        trigger <- null
        pendingTrigger <- describe

        try
            fn ()
        finally
            trigger <- outer
            pendingTrigger <- outerPending

    let mutable private writeSite: obj = null

    /// A `unit -> obj` reading the value of a source or computed met before `Debug.enable`.
    let mutable peekOf: ReactiveNode -> obj = fun _ -> null

    let private newInfo (kind: DebugNodeKind) (node: ReactiveNode) : NodeInfo =
        let info = NodeInfo(nextNodeId, kind, node)
        nextNodeId <- nextNodeId + 1
        nodeInfos.set (node, info) |> ignore
        registry.[info.Id] <- weakRef node
        collectedNodes?register (node, info.Id)
        info

    let infoOf (node: ReactiveNode) : NodeInfo =
        let found = nodeInfos.get node

        if isNull found then
            if node.IsEffect then
                newInfo DebugNodeKind.Effect node
            else
                let info =
                    if NodeFlags.has NodeFlags.IsComputed node.Flags then
                        newInfo DebugNodeKind.Computed node
                    else
                        newInfo DebugNodeKind.Source node

                info.Peek <- peekOf node
                info
        else
            unbox<NodeInfo> found

    let tryInfoOf (node: ReactiveNode) : NodeInfo =
        let found = nodeInfos.get node

        if isNull found then
            null
        else
            unbox<NodeInfo> found

    let nodeById (id: int) : ReactiveNode =
        match registry.TryGetValue id with
        | true, reference ->
            let node = deref reference

            if isNull node then
                registry.Remove id |> ignore
                Unchecked.defaultof<_>
            else
                unbox<ReactiveNode> node
        | _ -> Unchecked.defaultof<_>

    let liveIds () : int[] =
        let ids = ResizeArray<int>()
        let dead = ResizeArray<int>()

        for KeyValue(id, reference) in registry do
            if isNull (deref reference) then
                dead.Add id
            else
                ids.Add id

        for id in dead do
            registry.Remove id |> ignore

        ids.ToArray()

    /// The scope, or null once it has been collected.
    let scopeOf (info: ScopeInfo) : obj = deref info.ScopeRef

    let scopeInfoOf (scope: obj) : ScopeInfo =
        let found = scopeInfos.get scope

        if isNull found then
            null
        else
            unbox<ScopeInfo> found

    let nodesAt (target: obj) : int[] =
        let found = targets.get target

        if isNull found then
            [||]
        else
            (unbox<ResizeArray<int>> found).ToArray()

    let peekValue (info: NodeInfo) : obj =
        if isNull info.Peek then
            null
        else
            (unbox<unit -> obj> info.Peek) ()

    (*
        Updates
    *)

    let private pendingNotifications = ResizeArray<DebugUpdate>()
    let mutable private notifying = false
    let private maxNotifications = 100

    let private notify (update: DebugUpdate) =
        pendingNotifications.Add update

        if not notifying then
            notifying <- true

            try
                let mutable i = 0

                while i < pendingNotifications.Count do
                    if i = maxNotifications then
                        JS.console.error (
                            "[ripple devtools] Debug.onUpdate handlers wrote signals for "
                            + string maxNotifications
                            + " updates in a row: stopped notifying them"
                        )

                        i <- pendingNotifications.Count
                    else
                        let next = pendingNotifications.[i]

                        for listener in listeners.ToArray() do
                            try
                                listener next
                            with error ->
                                JS.console.error ("[ripple devtools] listener failed", error)

                        i <- i + 1
            finally
                pendingNotifications.Clear()
                notifying <- false

    let mutable private recorded = 0

    let private sizeOf (update: DebugUpdate) =
        update.Steps.Length + update.Created.Length + update.Disposed.Length

    let close () =
        match current with
        | None -> ()
        | Some update ->
            current <- None

            let empty =
                update.Steps.Count = 0
                && update.Dropped = 0
                && update.Created.Count = 0
                && update.Disposed.Count = 0
                && update.ScopesCreated = 0
                && update.ScopesDisposed = 0

            if not empty then
                let update =
                    {
                        Id = update.Id
                        Task = update.Task
                        Trigger = update.Trigger
                        TriggerLocation = update.TriggerLocation
                        IsMount = update.IsMount
                        Started = update.Started
                        Duration = now () - update.Started
                        Steps = update.Steps.ToArray()
                        Dropped = update.Dropped
                        Created = update.Created.ToArray()
                        Disposed = update.Disposed.ToArray()
                        ScopesCreated = update.ScopesCreated
                        ScopesDisposed = update.ScopesDisposed
                    }
                    : DebugUpdate

                updates.Add update
                recorded <- recorded + sizeOf update

                keptPerTask.[update.Task] <-
                    (match keptPerTask.TryGetValue update.Task with
                     | true, n -> n
                     | _ -> 0)
                    + 1

                if not update.IsMount then
                    taskFlushes.[update.Task] <-
                        (match taskFlushes.TryGetValue update.Task with
                         | true, n -> n
                         | _ -> 0)
                        + 1

                let drop (index: int) =
                    let dropped = updates.[index]
                    recorded <- recorded - sizeOf dropped
                    updates.RemoveAt index

                    match keptPerTask.[dropped.Task] with
                    | 1 -> keptPerTask.Remove dropped.Task |> ignore
                    | n -> keptPerTask.[dropped.Task] <- n - 1

                if keptPerTask.[update.Task] > maxUpdates then
                    drop (updates.FindIndex(fun u -> u.Task = update.Task))

                while updates.Count > 1
                      && (keptPerTask.Count > maxUpdates || recorded > maxRecorded) do
                    drop 0

                if taskFlushes.Count > 2 * maxUpdates then
                    let oldest = updates.[0].Task

                    for task in Seq.toArray taskFlushes.Keys do
                        if task < oldest then
                            taskFlushes.Remove task |> ignore

                notify update

    let private frameRegex =
        System.Text.RegularExpressions.Regex(
            @"^\s*(?:at\s+)?(?:(.*?)\s+\(|(.*?)@)?(.*?):(\d+):(\d+)\)?\s*$"
        )

    let private libraryFolder =
        System.Text.RegularExpressions.Regex(
            @"/src/Fable\.Ripple(\.Dom|\.Devtools|\.Form|\.Form\.Plain)?/|fable_modules/|fable-library|node_modules/|/@vite/"
        )

    let private isLibraryFrame (url: string) = libraryFolder.IsMatch url

    let siteOf (origin: obj) : string * string * string =
        if isNull origin then
            "", "", ""
        else
            let stack: string = origin?stack

            if isNull stack then
                "", "", ""
            else
                let lines = stack.Split '\n'
                let mutable result = ("", "", "")
                let mutable found = false
                let mutable i = 0

                while not found && i < lines.Length do
                    let m = frameRegex.Match(lines.[i])

                    if m.Success then
                        let url = m.Groups.[3].Value

                        if
                            url.Length > 0
                            && url.Contains "/"
                            && not (url.Contains "<anonymous>")
                            && not (isLibraryFrame url)
                            && not (url.StartsWith "Error")
                        then
                            let fn =
                                let named =
                                    if m.Groups.[1].Success then
                                        m.Groups.[1].Value
                                    else
                                        m.Groups.[2].Value

                                let named =
                                    let bracket = named.IndexOf " ["

                                    if bracket >= 0 then
                                        named.Substring(0, bracket)
                                    else
                                        named

                                let named =
                                    if named.StartsWith "new " then
                                        named.Substring 4
                                    else
                                        named

                                let named =
                                    if named.Contains "/" || named.EndsWith "<" then
                                        let parts =
                                            named.Split '/'
                                            |> Array.filter (fun part -> part <> "" && part <> "<")

                                        match
                                            parts
                                            |> Array.tryFindBack (fun part ->
                                                not (part.EndsWith "<")
                                            )
                                        with
                                        | Some part -> part
                                        | None when parts.Length > 0 -> parts.[0].TrimEnd '<'
                                        | None -> ""
                                    else
                                        named

                                let named = named.Substring(named.LastIndexOf '.' + 1)

                                if named = "<anonymous>" then
                                    ""
                                else
                                    named

                            let path = url.Split('?').[0]
                            let file = path.Substring(path.LastIndexOf '/' + 1)

                            result <-
                                (fn,
                                 file + ":" + m.Groups.[4].Value,
                                 path + ":" + m.Groups.[4].Value + ":" + m.Groups.[5].Value)

                            found <- true

                    i <- i + 1

                result

    let private engineFile =
        System.Text.RegularExpressions.Regex(
            @"/src/Fable\.Ripple/|fable_modules/|fable-library|node_modules/|/@vite/|/Base\.fs\.js|/Attributes\.fs\.js|/Events\.fs\.js"
        )

    /// The library file that made a write when no application frame is on the stack, like `Routing.fs`.
    let libraryFileOf (origin: obj) : string =
        if isNull origin then
            ""
        else
            let stack: string = origin?stack

            if isNull stack then
                ""
            else
                stack.Split '\n'
                |> Array.tryPick (fun line ->
                    let m = frameRegex.Match line

                    if m.Success then
                        let url = m.Groups.[3].Value.Split('?').[0]

                        if
                            url.Contains "/" && isLibraryFrame url && not (engineFile.IsMatch url)
                        then
                            Some(url.Substring(url.LastIndexOf '/' + 1).Replace(".fs.js", ".fs"))
                        else
                            None
                    else
                        None
                )
                |> Option.defaultValue ""

    let siteOfInfo (info: NodeInfo) : string * string * string =
        if isNull info.Site then
            info.Site <- box (siteOf info.Origin)
            info.Origin <- null

        unbox info.Site

    /// The next update starts a new task.
    let endTask () = taskOpen <- false

    /// `writeLabel` names an update opened by a write outside any event: `write at File:N`, or empty for `write`.
    let private openUpdate (isMount: bool) (writeLabel: string) (location: string) : OpenUpdate =
        match current with
        | Some update -> update
        | None ->
            let trigger = triggerNow ()

            let label =
                if not (isNull trigger) then
                    trigger
                elif isMount then
                    "build"
                elif writeLabel = "" then
                    "write"
                else
                    writeLabel

            if not taskOpen then
                taskOpen <- true
                taskId <- taskId + 1
                microtask endTask

            let update =
                {
                    Id = nextUpdateId
                    Task = taskId
                    Trigger = label
                    TriggerLocation =
                        (if isNull trigger then
                             location
                         else
                             "")
                    IsMount = isMount
                    Started = now ()
                    Steps = ResizeArray()
                    Dropped = 0
                    Created = ResizeArray()
                    Disposed = ResizeArray()
                    ScopesCreated = 0
                    ScopesDisposed = 0
                    Located = 0
                }

            nextUpdateId <- nextUpdateId + 1
            current <- Some update

            if isMount then
                microtask close

            update

    let private currentUpdateId () =
        match current with
        | Some update -> update.Id
        | None -> -1

    let private addStep
        (update: OpenUpdate)
        (kind: DebugStepKind)
        (info: NodeInfo)
        (causeId: int)
        (writerId: int)
        (changed: bool)
        (before: string)
        (after: string)
        (duration: float)
        (depth: int)
        (location: string)
        =
        if update.Steps.Count < maxSteps then
            update.Steps.Add
                {
                    Order = update.Steps.Count
                    Kind = kind
                    NodeId = info.Id
                    CauseId = causeId
                    WriterId = writerId
                    Changed = changed
                    Before = before
                    After = after
                    Duration = duration
                    Depth = depth
                    Location = location
                }
        else
            update.Dropped <- update.Dropped + 1

    (*
        Hooks called by the engine
    *)

    let private isHidden () =
        muted > 0
        || (not (isNull currentScope) && currentScope.Hidden)
        || (not (isNull evaluating) && evaluating.Info.Hidden)

    let private runsOwn () =
        not (isNull evaluating)
        && (isNull currentScope || evaluating.Info.Id <> currentScope.OpenedUnder)

    // Mirrors `Scope.owner`: the running node owns what it creates, unless it opened the current root.
    let private ownerScope () =
        if runsOwn () then
            match scopes.TryGetValue evaluating.Info.ScopeId with
            | true, scope -> scope
            | _ -> null
        else
            currentScope

    let mutable private nextOrigin: obj = null

    /// The next node created takes `site` as its creation site.
    let originNext (site: obj) = nextOrigin <- site

    let created (node: ReactiveNode) (kind: DebugNodeKind) (peek: obj) =
        let info = newInfo kind node
        info.Peek <- peek
        info.Hidden <- isHidden ()
        let origin = nextOrigin
        nextOrigin <- null

        let owner = ownerScope ()

        if not (isNull owner) then
            info.ScopeId <- owner.Id

            if kind <> DebugNodeKind.Source then
                info.Scope <- scopeOf owner
            elif not info.Hidden then
                owner.Sources.Add(weakRef node)

                if owner.Sources.Count >= owner.SourcesLimit then
                    owner.Sources.RemoveAll(fun reference -> isNull (deref reference)) |> ignore
                    owner.SourcesLimit <- max 64 (owner.Sources.Count * 2)

        if captureOrigins && recording && not info.Hidden then
            info.Origin <-
                if isNull origin then
                    newError ()
                else
                    origin

        if recording && not info.Hidden then
            let update = openUpdate true "" ""
            info.CreatedIn <- update.Id
            update.Created.Add info.Id

    let mutable private nextBinding: string = null
    let mutable private nextTarget: obj = null

    let bindNext (binding: string) (target: obj) =
        nextBinding <- binding
        nextTarget <- target

    let takeBinding () =
        let taken = nextBinding, nextTarget
        nextBinding <- null
        nextTarget <- null
        taken

    let attachBinding (node: ReactiveNode) (binding: string) (target: obj) =
        let info = infoOf node
        info.Binding <- binding
        info.Target <- target
        let existing = targets.get target

        if isNull existing then
            targets.set (target, ResizeArray [ info.Id ]) |> ignore
        else
            (unbox<ResizeArray<int>> existing).Add info.Id

    let describeScope (label: string) (detail: obj) =
        pendingScopeLabel <- label
        pendingScopeDetail <- detail

    let previewOf (info: NodeInfo) =
        if isNull info.Peek then
            ""
        else
            previewValue (peekValue info)

    let private bindingResult (info: NodeInfo) : string =
        let target = info.Target

        if isNull info.Binding || isNull target then
            ""
        else
            try
                if info.Binding.StartsWith "prop:" then
                    previewValue target?(info.Binding.Substring 5)
                else
                    describeWrite info.Binding target
            with _ ->
                ""

    let private currentDepth () =
        if isNull evaluating then
            0
        else
            evaluating.Depth + 1

    let captureSite () : obj =
        if enabled && recording && captureOrigins then
            newError ()
        else
            null

    /// `captureSite`, also while not recording.
    let captureSiteAlways () : obj =
        if enabled && captureOrigins then
            newError ()
        else
            null

    let mutable private missed = 0

    /// Writes made while Debug was enabled but not recording.
    let missedWrites () = missed

    let writingFrom (site: obj) (fn: unit -> unit) =
        if isNull site then
            fn ()
        else
            let outer = writeSite
            writeSite <- site

            try
                fn ()
            finally
                writeSite <- outer

    let write (node: ReactiveNode) (before: obj) (after: obj) =
        let info =
            if recording && not (isHidden ()) then
                infoOf node
            else
                null

        if not recording && not (isHidden ()) then
            let target = tryInfoOf node

            if isNull target || not target.Hidden then
                missed <- missed + 1

            if not (isNull target) && not target.Hidden then
                target.Missed <- target.Missed + 1

        if recording && isHidden () && isNull evaluating then
            let target = tryInfoOf node

            if not (isNull target) && not target.Hidden then
                (openUpdate false "" "").IsMount <- false

        if not (isNull info) && not info.Hidden then
            let locate =
                captureOrigins
                && (
                    match current with
                    | Some update -> update.Located < maxLocated
                    | None -> true
                )

            let writeLabel, location =
                if locate then
                    let origin =
                        if isNull writeSite then
                            newError ()
                        else
                            writeSite

                    match siteOf origin with
                    | _, "", _ ->
                        match libraryFileOf origin with
                        | "" -> "", ""
                        | file -> "write in " + file, ""
                    | _, site, location -> "write at " + site, location
                else
                    "", ""

            let outside = not (hasTrigger ()) && isNull evaluating

            let update =
                if outside then
                    openUpdate false writeLabel location
                else
                    openUpdate false "" ""

            if locate then
                update.Located <- update.Located + 1

            let trigger = triggerNow ()
            info.LastUpdate <- update.Id
            info.Missed <- 0

            let relabel () =
                update.Trigger <-
                    if writeLabel = "" then
                        "write"
                    else
                        writeLabel

                update.TriggerLocation <- location

            if update.IsMount then
                update.IsMount <- false

                if update.Trigger = "build" && not (isNull trigger) then
                    update.Trigger <- trigger
                elif update.Trigger = "build" then
                    relabel ()
            elif update.Trigger = "dispose" && isNull trigger && isNull evaluating then
                relabel ()

            if
                not (isNull trigger)
                && isNull evaluating
                && update.TriggerLocation = ""
                && update.Trigger = trigger
            then
                update.TriggerLocation <- location

            addStep
                update
                DebugStepKind.Write
                info
                -1
                (if isNull evaluating then
                     -1
                 else
                     evaluating.Info.Id)
                true
                (previewValue before)
                (previewValue after)
                0.0
                0
                location

    let dirtied (observer: ReactiveNode) (source: ReactiveNode) =
        let id = currentUpdateId ()

        if id >= 0 then
            let info = infoOf observer

            if info.CauseUpdate <> id then
                info.CauseUpdate <- id
                info.CauseId <- (infoOf source).Id

    let beginEval (node: ReactiveNode) : EvalFrame =
        let info = infoOf node

        let before =
            if
                recording
                && not info.Hidden
                && info.Kind = DebugNodeKind.Computed
                && info.Runs > 0
            then
                previewOf info
            else
                ""

        let started =
            if recording then
                now ()
            else
                0.0

        let frame = EvalFrame(info, evaluating, started, before, currentDepth ())

        // The run is recorded before what it creates, so a full update never drops the opener.
        if recording && not info.Hidden && not (isHidden ()) then
            let update = openUpdate true "" ""

            if update.Steps.Count < maxSteps then
                frame.Slot <- update.Steps.Count
                frame.SlotUpdate <- update.Id

                addStep
                    update
                    (if info.Kind = DebugNodeKind.Effect then
                         DebugStepKind.Run
                     else
                         DebugStepKind.Evaluate)
                    info
                    (if info.CauseUpdate >= 0 then
                         info.CauseId
                     else
                         -1)
                    -1
                    false
                    before
                    ""
                    0.0
                    frame.Depth
                    ""

        evaluating <- frame
        frame

    let endEval (frame: EvalFrame) (completed: bool) (changed: bool) =
        evaluating <- frame.Prev
        let info = frame.Info
        info.Runs <- info.Runs + 1
        let causeUpdate = info.CauseUpdate
        info.CauseUpdate <- -1

        if recording && not info.Hidden then
            let duration = now () - frame.Started
            info.Time <- info.Time + duration
            let update = openUpdate true "" ""
            info.LastUpdate <- update.Id
            info.Missed <- 0

            let cause =
                if causeUpdate >= 0 then
                    info.CauseId
                else
                    -1

            let isEffect = info.Kind = DebugNodeKind.Effect

            let after =
                if not completed then
                    "threw"
                elif isEffect then
                    bindingResult info
                else
                    previewOf info

            let changed = completed && (isEffect || changed || info.Runs = 1)

            if
                frame.SlotUpdate = update.Id
                && frame.Slot < update.Steps.Count
                && update.Steps.[frame.Slot].NodeId = info.Id
            then
                update.Steps.[frame.Slot] <-
                    { update.Steps.[frame.Slot] with
                        CauseId = cause
                        Changed = changed
                        After = after
                        Duration = duration
                    }
            else
                addStep
                    update
                    (if isEffect then
                         DebugStepKind.Run
                     else
                         DebugStepKind.Evaluate)
                    info
                    cause
                    -1
                    changed
                    frame.Before
                    after
                    duration
                    frame.Depth
                    ""
        elif not info.Hidden then
            info.Missed <- info.Missed + 1

    let private openForDisposal () =
        match current with
        | Some update -> update
        | None ->
            let update = openUpdate true "" ""
            update.IsMount <- false

            if isNull (triggerNow ()) then
                update.Trigger <- "dispose"

            update

    let nodeDisposed (node: ReactiveNode) =
        let info = tryInfoOf node

        if not (isNull info) && not info.Disposed then
            info.Disposed <- true
            registry.Remove info.Id |> ignore

            if not (isNull info.Target) then
                let ids = targets.get info.Target

                if not (isNull ids) then
                    (unbox<ResizeArray<int>> ids).Remove info.Id |> ignore

            if recording && not info.Hidden then
                (openForDisposal ()).Disposed.Add info.Id

    /// Forget an effect that ran once and was not kept, as if it never existed.
    let discard (node: ReactiveNode) =
        let info = tryInfoOf node

        if not (isNull info) then
            nodeDisposed node

            match current with
            | Some update ->
                update.Created.Remove info.Id |> ignore
                update.Disposed.Remove info.Id |> ignore
                let kept = update.Steps.FindAll(fun step -> step.NodeId <> info.Id)

                if kept.Count <> update.Steps.Count then
                    update.Steps.Clear()

                    for i in 0 .. kept.Count - 1 do
                        update.Steps.Add
                            { kept.[i] with
                                Order = i
                            }
            | None -> ()

    let scopeOpened (scope: obj) : ScopeInfo =
        let previous = currentScope

        let displayOnly = runsOwn ()
        let parent = ownerScope ()

        let hidden = isHidden ()

        let label =
            if isNull pendingScopeLabel then
                "Signal.root"
            else
                pendingScopeLabel

        let detail = pendingScopeDetail
        pendingScopeLabel <- null
        pendingScopeDetail <- null

        let info = ScopeInfo(nextScopeId, weakRef scope, label, detail, parent, hidden)
        info.Generation <- generation

        if not (isNull evaluating) then
            info.OpenedUnder <- evaluating.Info.Id

        if not (isNull parent) && not displayOnly then
            scopeParents.set (scope, scopeOf parent) |> ignore

        nextScopeId <- nextScopeId + 1
        scopeInfos.set (scope, info) |> ignore
        scopes.[info.Id] <- info
        collectedScopes?register (scope, info.Id)

        if isNull parent then
            roots.Add info
        else
            parent.Children.Add info

        if recording && not hidden then
            let update = openUpdate true "" ""
            info.CreatedIn <- update.Id
            update.ScopesCreated <- update.ScopesCreated + 1

        currentScope <- info
        previous

    let scopeClosed (previous: ScopeInfo) =
        currentScope <-
            if isNull previous || previous.Generation = generation then
                previous
            else
                null

    let renameCurrentScope (label: string) =
        if not (isNull currentScope) then
            currentScope.Label <- label

    let scopeDisposed (scope: obj) =
        let info = scopeInfoOf scope

        if not (isNull info) && not info.Disposed then
            retire info

            if recording && not info.Hidden then
                let update = openForDisposal ()
                update.ScopesDisposed <- update.ScopesDisposed + 1

    let flushed () =
        match current with
        | Some update when not update.IsMount ->
            // A flush inside a run belongs to the update of that run.
            if isNull evaluating then
                close ()
            else
                microtask close
        | _ -> ()

    let clearUpdates () =
        updates.Clear()
        taskFlushes.Clear()
        keptPerTask.Clear()
        recorded <- 0

    let reset () =
        recording <- true
        captureOrigins <- true
        generation <- generation + 1
        nodeInfos <- newWeakMap ()
        scopeInfos <- newWeakMap ()
        scopeParents <- newWeakMap ()
        targets <- newWeakMap ()
        current <- None
        updates.Clear()
        taskFlushes.Clear()
        keptPerTask.Clear()
        recorded <- 0
        registry.Clear()
        scopes.Clear()
        roots.Clear()
        currentScope <- null
        evaluating <- null
        pendingScopeLabel <- null
        pendingScopeDetail <- null
        nextBinding <- null
        nextTarget <- null
        nextOrigin <- null
        trigger <- null
        pendingTrigger <- Unchecked.defaultof<_>
