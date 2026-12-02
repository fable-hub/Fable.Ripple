module internal Fable.Ripple.Devtools.Panel

open Fable.Ripple
open Fable.Ripple.Dom
open Fable.Ripple.Devtools.Layout

type Tab =
    | Updates
    | Graph
    | Owners

type Theme =
    | System
    | Light
    | Dark

module Theme =
    let attribute theme =
        match theme with
        | System -> "system"
        | Light -> "light"
        | Dark -> "dark"

    let parse value =
        match value with
        | "light" -> Light
        | "dark" -> Dark
        | _ -> System

type State =
    {
        Open: Var<bool>
        Tab: Var<Tab>
        Tick: Var<int>
        /// Bumped after the garbage collector reclaimed recorded nodes.
        Collected: Var<int>
        Follow: Var<bool>
        SelectedUpdate: Var<int>
        SelectedTask: Var<int>
        SelectedNode: Var<int>
        SelectedScope: Var<int>
        Replay: Var<int>
        Playing: Var<bool>
        Picking: Var<bool>
        Recording: Var<bool>
        Background: Var<bool>
        Flash: Var<bool>
        Theme: Var<Theme>
        ShowBuilds: Var<bool>
        Search: Var<string>
        /// `Tick`, at most once a second: the node list follows it.
        ListTick: Var<int>
        /// `Search`, once typing paused.
        Query: Var<string>
        /// Writes not recorded, as (the last update before them, how many).
        Gaps: Var<(int * int) list>
        Height: Var<float>
        Dock: Var<bool>
        Expanded: Var<Set<int>>
        /// How many child scopes each scope lists, when more than the default; -1 for the roots.
        ScopeLimits: Var<Map<int, int>>
        FlowView: Viewport.View
        GraphView: Viewport.View
    }

let create () =
    let height =
        match System.Double.TryParse(Page.load "rdt-height") with
        | true, h when h > 120.0 -> max 160.0 (min (Page.innerHeight () - 60.0) h)
        | _ -> 360.0

    {
        Open = Var.create (Page.loadFlag "rdt-open")
        Tab = Var.create Updates
        Tick = Var.create 0
        Collected = Var.create 0
        Follow = Var.create true
        SelectedUpdate = Var.create -1
        SelectedTask = Var.create -1
        SelectedNode = Var.create -1
        SelectedScope = Var.create -1
        Replay = Var.create System.Int32.MaxValue
        Playing = Var.create false
        Picking = Var.create false
        Recording = Var.create true
        Background = Var.create (Page.loadFlag "rdt-background")
        Flash = Var.create (Page.loadFlag "rdt-flash")
        Theme = Var.create (Theme.parse (Page.load "rdt-theme"))
        ShowBuilds = Var.create true
        Search = Var.create ""
        ListTick = Var.create 0
        Query = Var.create ""
        Gaps = Var.create []
        Height = Var.create height
        Dock = Var.create (Page.load "rdt-dock" <> "0")
        Expanded = Var.create Set.empty
        ScopeLimits = Var.create Map.empty
        FlowView = Viewport.create ()
        GraphView = Viewport.create ()
    }

let mutable private visibleCache = (-1, false, [||])

let private visibleUpdates (s: State) =
    let tick = s.Tick.Value
    let showBuilds = s.ShowBuilds.Value

    match visibleCache with
    | cachedTick, cachedBuilds, cached when cachedTick = tick && cachedBuilds = showBuilds -> cached
    | _ ->
        let visible =
            Debug.updates ()
            |> Array.filter (fun u -> showBuilds || not u.IsMount)
            |> Array.rev

        visibleCache <- (tick, showBuilds, visible)
        visible

let private currentUpdateId (s: State) =
    if s.Follow.Value then
        match visibleUpdates s with
        | [||] -> -1
        | updates -> updates.[0].Id
    else
        s.SelectedUpdate.Value

let private summary (u: DebugUpdate) =
    let mutable writes = 0
    let mutable recomputed = 0
    let mutable cut = 0
    let mutable runs = 0

    for step in u.Steps do
        match step.Kind with
        | DebugStepKind.Write -> writes <- writes + 1
        | DebugStepKind.Evaluate ->
            recomputed <- recomputed + 1

            if not step.Changed then
                cut <- cut + 1
        | _ -> runs <- runs + 1

    [
        if writes > 0 then
            string writes
            + (if writes = 1 then
                   " write"
               else
                   " writes")
        if recomputed > 0 then
            string recomputed + " recomputed"
        if cut > 0 then
            string cut + " cut off"
        if runs > 0 then
            string runs
            + (if runs = 1 then
                   " effect"
               else
                   " effects")
        if u.Created.Length > 0 then
            "+" + string u.Created.Length + " nodes"
        if u.Disposed.Length > 0 then
            "−" + string u.Disposed.Length + " nodes"
        formatMs u.Duration
    ]
    |> String.concat " · "

let private plural (n: int) (one: string) (many: string) =
    string n
    + " "
    + (if n = 1 then
           one
       else
           many)

let private pressed (flag: unit -> bool) =
    attr.custom (
        "aria-pressed",
        fun () ->
            if flag () then
                "true"
            else
                "false"
    )

let private pressedAs (name: string) (flag: unit -> bool) =
    attr.custom (
        name,
        fun () ->
            if flag () then
                "true"
            else
                "false"
    )

let private toggleButton (flag: Var<bool>) (title: string) (label: string) =
    Html.button
        [
            attr.className "rdt-btn"
            attr.toggleClass ("rdt-on", (fun () -> flag.Value))
            pressed (fun () -> flag.Value)
            attr.title title
            on.click (fun _ -> flag.Value <- not flag.Value)
            Html.text label
        ]

let private select (s: State) (id: int) =
    if id >= 0 then
        s.SelectedNode.Value <- id

let private showUpdate (s: State) (id: int) =
    Signal.batch (fun () ->
        s.Follow.Value <- false
        s.SelectedTask.Value <- -1
        s.SelectedUpdate.Value <- id
        s.Replay.Value <- System.Int32.MaxValue
        s.Playing.Value <- false
        s.Tab.Value <- Updates
    )

(*
    Names inferred from the generated code
*)

/// Bumped when inferred names arrive, so every label is read again.
let private nameVersion = Var.create 0
let private requested = System.Collections.Generic.HashSet<int>()
let mutable private namesPending = false

let private resolvedSites = System.Collections.Generic.Dictionary<string, string>()

/// The F# `File.fs:line` of a JavaScript location, once its source map has loaded. Empty before.
let sourceOf (location: string) =
    match resolvedSites.TryGetValue location with
    | true, site -> site
    | _ -> ""

let mutable private resolving = 0
let private namesWaiters = ResizeArray<unit -> unit>()

let private bumpNames () =
    if not namesPending then
        namesPending <- true

        Page.animationFrame (fun () ->
            namesPending <- false
            Layout.resetCache ()
            Debug.mute (fun () -> nameVersion.Value <- nameVersion.Value + 1)
        )

let private settled () =
    resolving <- resolving - 1

    if resolving = 0 && namesWaiters.Count > 0 then
        let waiting = namesWaiters.ToArray()
        namesWaiters.Clear()

        for reply in waiting do
            reply ()

let private requestNameAt (id: int) (location: string) (canInfer: bool) =
    if location <> "" && requested.Add id then
        resolving <- resolving + 1

        Page.resolveSourceOption
            location
            (fun found ->
                match found with
                | Some l ->
                    resolvedSites.[location] <- l.File + ":" + string l.Line

                    if canInfer && not (isNull l.Name) then
                        Debug.inferName id l.Name

                    bumpNames ()
                | None -> ()

                settled ()
            )

let private requestedLocations = System.Collections.Generic.HashSet<string>()

/// Resolve the trigger and write locations of `update`, for tooltips and `why()`.
let resolveUpdate (update: DebugUpdate) =
    let ask (location: string) =
        if
            location <> ""
            && not (resolvedSites.ContainsKey location)
            && requestedLocations.Add location
        then
            Page.resolveSourceOption
                location
                (fun found ->
                    match found with
                    | Some l -> resolvedSites.[location] <- l.File + ":" + string l.Line
                    | None -> ()
                )

    ask update.TriggerLocation

    for step in update.Steps do
        if step.Kind = DebugStepKind.Write then
            ask step.Location

let private requestName (b: DebugBrief) =
    requestNameAt b.Id b.Location (not b.IsNamed && isNull b.Binding)

let private nameQueue = System.Collections.Generic.Queue<int>()
let mutable private nameScheduled = false

let private nameOne (id: int) =
    if not (requested.Contains id) then
        let location, canInfer = Debug.siteForNaming id
        requestNameAt id location canInfer

let rec private nameSlice () =
    let started = Fable.Ripple.Internal.Diagnostics.now ()

    while nameQueue.Count > 0 && Fable.Ripple.Internal.Diagnostics.now () - started < 8.0 do
        nameOne (nameQueue.Dequeue())

    if nameQueue.Count > 0 then
        Page.later 0 nameSlice |> ignore
    else
        nameScheduled <- false

/// Resolve the creation site, and so the inferred name, of every live node, a slice at a time.
let nameSoon () =
    if not nameScheduled then
        nameScheduled <- true

        Page.later
            300
            (fun () ->
                nameQueue.Clear()

                for id in Debug.nodes () do
                    if not (requested.Contains id) then
                        nameQueue.Enqueue id

                nameSlice ()
            )
        |> ignore

/// Calls back once every live node has its site resolved.
let whenNamed (reply: unit -> unit) =
    for id in Debug.nodes () do
        nameOne id

    if resolving = 0 then
        reply ()
    else
        namesWaiters.Add reply

/// `Debug.brief`, asking for the node's inferred name if it has none yet.
let private brief (id: int) =
    let b = Debug.brief id
    b |> Option.iter requestName
    b

let private hoverIds (ids: int seq) (label: string) =
    Page.highlight (Page.targetsOf ids) label

let private resolved (location: string) (render: Page.SourceLocation option -> DomItem) =
    if location = "" then
        render None
    else
        let found: Var<Page.SourceLocation option> = Var.create None
        Page.resolveSource location (fun l -> found.Value <- Some l)
        Html.dynamic (fun () -> render found.Value)

let private sourceText (location: string) (fallback: string) =
    resolved
        location
        (fun found ->
            match found with
            | Some l -> Html.span [ Html.text (l.File + ":" + string l.Line) ]
            | None -> Html.span [ Html.text fallback ]
        )

/// `trigger`, with a `write at` site in F# once its source map has loaded.
let private triggerTitle (trigger: string) (location: string) =
    match sourceOf location with
    | "" -> trigger
    | source when trigger.StartsWith "write at " -> "write at " + source
    | source -> trigger + " → write at " + source

/// A long file name keeps its start and its end, so the line number stays visible.
let private shortFile (file: string) =
    if file.Length <= 22 then
        file
    else
        file.Substring(0, 10) + "…" + file.Substring(file.Length - 10)

/// `focusable` is false inside list rows and graph boxes: <kbd>O</kbd> on the row opens it.
let private locationLink (focusable: bool) (l: Page.SourceLocation) =
    Html.span
        [
            attr.className "rdt-link"
            attr.tabIndex (
                if focusable then
                    0
                else
                    -1
            )
            if focusable then
                attr.role "button"
            attr.title ("Open " + l.Path + ":" + string l.Line + " in the editor")
            on.click (fun event ->
                Page.stopPropagation event
                Page.openInEditor l.Path l.Line l.Column
            )
            Html.text (shortFile l.File + ":" + string l.Line)
        ]

let private writeAt (focusable: bool) (location: string) =
    resolved
        location
        (function
        | Some l ->
            Html.span
                [
                    Html.text "write at "
                    locationLink focusable l
                ]
        | None -> Html.none
        )

let private triggerText (focusable: bool) (trigger: string) (location: string) =
    let isWrite = trigger = "write" || trigger.StartsWith "write at "

    resolved
        location
        (fun found ->
            match found with
            | Some l when isWrite ->
                Html.span
                    [
                        Html.text "write at "
                        locationLink focusable l
                    ]
            | Some l ->
                Html.span
                    [
                        attr.className "rdt-trig"
                        attr.title (trigger + " → write at " + l.File + ":" + string l.Line)
                        Html.span
                            [
                                attr.className "rdt-trig-what"
                                Html.text trigger
                            ]
                        Html.span
                            [
                                attr.className "rdt-trig-where"
                                Html.text "\u00a0→ write at "
                                locationLink focusable l
                            ]
                    ]
            | None -> Html.span [ Html.text trigger ]
        )

(*
    Canvas: boxes and edges laid out by Layout
*)

let private colWidth = 250.0
let private rowHeight = 66.0
let private boxWidth = 220.0
let private boxHeight = 54.0
let private pad = 18.0

let private boxX (b: Box) = pad + float b.Layer * colWidth
let private boxY (b: Box) = pad + float b.Row * rowHeight

/// The box's title, read again when names are inferred.
let private boxTitle (b: Box) =
    nameVersion.Value |> ignore

    match
        (if b.Ids.Length > 0 && b.Status <> Status.More then
             Debug.brief b.Ids.[0]
         else
             None)
    with
    | Some brief when b.Ids.Length > 1 -> brief.Label + "  ×" + string b.Ids.Length
    | Some brief -> brief.Label
    | None -> b.Title

let private canvas (s: State) (view: Viewport.View) (layout: Layout) (replay: bool) =
    let focusedNode = Page.focusedBox ()

    if not (isNull focusedNode) then
        Page.animationFrame (fun () -> Page.focusBox focusedNode)

    let width = pad * 2.0 + float layout.Columns * colWidth
    let height = pad * 2.0 + float (max 1 layout.Rows) * rowHeight
    let byKey = layout.Boxes |> Array.map (fun b -> b.Key, b) |> dict

    let edgePath (e: Edge) =
        let a = byKey.[e.From]
        let b = byKey.[e.To]
        let x1 = boxX a + boxWidth
        let y1 = boxY a + boxHeight / 2.0
        let x2 = boxX b
        let y2 = boxY b + boxHeight / 2.0
        let bend = max 40.0 ((x2 - x1) / 2.0)

        sprintf
            "M %.1f %.1f C %.1f %.1f, %.1f %.1f, %.1f %.1f"
            x1
            y1
            (x1 + bend)
            y1
            (x2 - bend)
            y2
            (x2 - 6.0)
            y2

    let frames =
        layout.Boxes |> Array.map (fun b -> b.Layer) |> Array.distinct |> Array.sort

    let replayItems (layer: int) =
        if replay then
            [
                attr.toggleClass ("rdt-faded", (fun () -> layer > s.Replay.Value))
                attr.toggleClass (
                    "rdt-current",
                    fun () -> s.Replay.Value <> System.Int32.MaxValue && layer = s.Replay.Value
                )
            ]
        else
            []

    let focus =
        layout.Boxes
        |> Array.tryFind (fun b -> b.Status = Status.Focus)
        |> Option.map (fun b ->
            (if b.Ids.Length > 0 then
                 b.Ids.[0]
             else
                 -1),
            boxX b + boxWidth / 2.0,
            boxY b + boxHeight / 2.0
        )

    let surface = Viewport.Surface(view, width, height, focus)
    Signal.onCleanup surface.Dispose

    let zoomButton (title: string) (label: string) (action: unit -> unit) =
        Html.button
            [
                attr.className "rdt-btn"
                attr.title title
                attr.aria ("label", title)
                on.click (fun _ -> action ())
                Html.text label
            ]

    Html.div
        [
            attr.className "rdt-canvas-scroll"
            attr.ref surface.Container
            Html.div
                [
                    attr.className "rdt-zoom"
                    zoomButton "Zoom out" "−" (fun () -> surface.ZoomBy(1.0 / 1.25))
                    Html.button
                        [
                            attr.className "rdt-btn rdt-zoom-level"
                            attr.title "Actual size"
                            on.click (fun _ -> surface.Reset())
                            Html.text (fun () -> sprintf "%.0f%%" (view.Scale.Value * 100.0))
                        ]
                    zoomButton "Zoom in" "+" (fun () -> surface.ZoomBy 1.25)
                    zoomButton "Fit the graph in the view" "Fit" surface.Fit
                ]
            Html.div
                [
                    attr.className "rdt-canvas"
                    attr.ref surface.Content
                    attr.style (sprintf "width:%.0fpx;height:%.0fpx" width height)
                    Svg.svg
                        [
                            attr.className "rdt-edges"
                            attr.custom ("width", sprintf "%.0f" width)
                            attr.custom ("height", sprintf "%.0f" height)
                            Svg.defs
                                [
                                    Svg.marker
                                        [
                                            attr.id "rdt-arrow"
                                            attr.custom ("viewBox", "0 0 10 10")
                                            attr.custom ("refX", "4")
                                            attr.custom ("refY", "5")
                                            attr.custom ("markerWidth", "7")
                                            attr.custom ("markerHeight", "7")
                                            attr.custom ("orient", "auto-start-reverse")
                                            Svg.path
                                                [
                                                    attr.custom ("d", "M 0 0 L 10 5 L 0 10 z")
                                                    attr.custom ("fill", "#6b7280")
                                                ]
                                        ]
                                ]
                            yield!
                                layout.Edges
                                |> Array.toList
                                |> List.map (fun e ->
                                    let target = byKey.[e.To]

                                    Svg.path
                                        [
                                            attr.custom ("d", edgePath e)
                                            attr.custom ("marker-end", "url(#rdt-arrow)")
                                            attr.className (
                                                "rdt-edge"
                                                + (
                                                    match e.Kind with
                                                    | EdgeKind.Trigger -> " rdt-trigger-edge"
                                                    | EdgeKind.EffectWrite -> " rdt-write"
                                                    | EdgeKind.Built -> " rdt-built-edge"
                                                    | _ -> ""
                                                )
                                                + (if target.Status = Status.Recent then
                                                       " rdt-live"
                                                   else
                                                       "")
                                            )
                                            yield! replayItems target.Layer
                                        ]
                                )
                        ]
                    yield!
                        layout.Boxes
                        |> Array.toList
                        |> List.map (fun b ->
                            Html.div
                                [
                                    attr.className (
                                        sprintf
                                            "rdt-box rdt-kind-%d rdt-status-%d"
                                            b.Kind
                                            (int b.Status)
                                    )
                                    attr.style (sprintf "left:%.0fpx;top:%.0fpx" (boxX b) (boxY b))
                                    if b.Ids.Length > 0 then
                                        attr.custom ("data-node", string b.Ids.[0])
                                    attr.toggleClass (
                                        "rdt-selected",
                                        fun () ->
                                            b.Ids.Length > 0
                                            && Array.contains s.SelectedNode.Value b.Ids
                                    )
                                    yield! replayItems b.Layer
                                    attr.title (
                                        (if b.Status = Status.Trigger then
                                             triggerTitle b.Title b.Location
                                         else
                                             b.Title)
                                        + "\n"
                                        + b.Detail
                                        + (
                                            match sourceOf b.Location with
                                            | "" when b.Meta = "" -> ""
                                            | "" -> "\n" + b.Meta
                                            | source -> "\n" + source
                                        )
                                    )
                                    on.click (fun _ ->
                                        if b.Ids.Length > 0 then
                                            select s b.Ids.[0]
                                    )
                                    on.dblClick (fun _ ->
                                        if b.Ids.Length > 0 then
                                            s.GraphView.CentredOn <- -1

                                            Signal.batch (fun () ->
                                                select s b.Ids.[0]
                                                s.Tab.Value <- Graph
                                            )
                                    )
                                    if b.Ids.Length > 0 then
                                        attr.tabIndex 0
                                        attr.role "button"
                                    on.mouseEnter (fun _ -> hoverIds b.Ids b.Title)
                                    on.focus (fun _ -> hoverIds b.Ids b.Title)
                                    on.mouseLeave (fun _ -> Page.hide ())
                                    on.blur (fun _ -> Page.hide ())
                                    Html.div
                                        [
                                            attr.className "rdt-box-title"
                                            if b.Status = Status.Trigger then
                                                triggerText false b.Title b.Location
                                            else
                                                Html.text (fun () -> boxTitle b)
                                        ]
                                    Html.div
                                        [
                                            attr.className "rdt-box-detail"
                                            Html.text b.Detail
                                        ]
                                    if
                                        b.Status <> Status.Trigger
                                        && (b.Meta <> ""
                                            || b.Time <> ""
                                            || b.Location <> ""
                                            || b.WriteLocation <> "")
                                    then
                                        Html.div
                                            [
                                                attr.className "rdt-box-meta"
                                                if b.WriteLocation <> "" then
                                                    writeAt false b.WriteLocation
                                                else
                                                    sourceText b.Location b.Meta
                                                Html.text (
                                                    if b.Time = "" then
                                                        ""
                                                    else
                                                        "  " + b.Time
                                                )
                                            ]
                                ]
                        )
                ]
        ],
    frames

(*
    Updates tab
*)

let private updateRow (s: State) (u: DebugUpdate) =
    Html.div
        [
            attr.className (
                if u.IsMount then
                    "rdt-update rdt-build"
                else
                    "rdt-update"
            )
            attr.toggleClass ("rdt-selected", (fun () -> currentUpdateId s = u.Id))
            attr.toggleClass ("rdt-item", true)
            attr.role "option"
            attr.tabIndex -1
            pressedAs "aria-selected" (fun () -> currentUpdateId s = u.Id)
            on.click (fun _ -> showUpdate s u.Id)
            Html.div
                [
                    attr.className "rdt-update-title"
                    Html.span
                        [
                            attr.className "rdt-update-id"
                            Html.text ("#" + string u.Id)
                        ]
                    Html.span
                        [
                            attr.className "rdt-update-trigger"
                            attr.title (triggerTitle u.Trigger u.TriggerLocation)
                            triggerText false u.Trigger u.TriggerLocation
                        ]
                ]
            Html.div
                [
                    attr.className "rdt-update-meta"
                    Html.text (summary u)
                ]
        ]

type private Entry =
    | Flushes of task: int * count: int
    | Update of DebugUpdate
    | Gap of after: int * writes: int

let private entries (s: State) =
    let updates = visibleUpdates s
    let result = ResizeArray<Entry>()
    let mutable i = 0

    while i < updates.Length do
        let u = updates.[i]
        let mutable j = i

        while j + 1 < updates.Length
              && updates.[j + 1].Task = u.Task
              && not updates.[j + 1].IsMount do
            j <- j + 1

        if j > i && not u.IsMount then
            result.Add(Flushes(u.Task, j - i + 1))

        for k in i..j do
            result.Add(Update updates.[k])

        i <- j + 1

    for (after, writes) in s.Gaps.Value do
        let index =
            result.FindIndex(fun entry ->
                match entry with
                | Update u -> u.Id <= after
                | _ -> false
            )

        let index =
            if index < 0 then
                result.Count
            elif
                index > 0
                && (
                    match result.[index - 1] with
                    | Flushes _ -> true
                    | _ -> false
                )
            then
                index - 1
            else
                index

        result.Insert(index, Gap(after, writes))

    result.ToArray()

let private entryKey (entry: Entry) =
    match entry with
    | Flushes(task, count) -> "t" + string task + ":" + string count
    | Update u -> "u" + string u.Id
    | Gap(after, writes) -> "g" + string after + ":" + string writes

let private showTask (s: State) (task: int) =
    Signal.batch (fun () ->
        s.Follow.Value <- false
        s.SelectedTask.Value <- task
        s.Replay.Value <- System.Int32.MaxValue
        s.Playing.Value <- false
        s.Tab.Value <- Updates
    )

let private entryView (s: State) (entry: Entry) =
    match entry with
    | Update u -> updateRow s u
    | Gap(_, writes) ->
        Html.div
            [
                attr.className "rdt-gap"
                attr.title
                    "Recording was off because the panel was closed or Recording was paused. To record while the panel is closed, turn on While closed."
                Html.text ("⋯ " + plural writes "write" "writes" + " not recorded")
            ]
    | Flushes(task, count) ->
        let total = max count (Debug.flushesIn task)

        Html.div
            [
                attr.className "rdt-task rdt-item"
                attr.role "option"
                attr.tabIndex -1
                attr.toggleClass ("rdt-selected", (fun () -> s.SelectedTask.Value = task))
                pressedAs "aria-selected" (fun () -> s.SelectedTask.Value = task)
                attr.title
                    "These updates ran in the same JavaScript task, and each update flushed separately. To make them one update with one flush, wrap the writes in Signal.batch."
                on.click (fun _ -> showTask s task)
                Html.text (
                    "⚠ "
                    + string total
                    + " flushes in one task: not batched"
                    + (if total > count then
                           " (" + string count + " kept)"
                       else
                           "")
                )
            ]

let private updateList (s: State) =
    Html.div
        [
            attr.className "rdt-side"
            Html.div
                [
                    attr.className "rdt-side-tools"
                    toggleButton s.Follow "Always show the latest update" "Follow"
                    toggleButton
                        s.ShowBuilds
                        "Show the updates that only built nodes (mounts, first runs)"
                        "Builds"
                ]
            Html.show (
                (fun () -> not s.Recording.Value),
                fun () ->
                    Html.div
                        [
                            attr.className "rdt-paused"
                            Html.text "Recording is paused. Press Recording to resume."
                        ]
            )
            Html.div
                [
                    attr.className "rdt-scroll rdt-list"
                    attr.role "listbox"
                    attr.aria ("label", "Updates, newest first")
                    attr.tabIndex 0
                    Html.each (
                        (fun () ->
                            s.Tick.Value |> ignore
                            entries s
                        ),
                        entryKey,
                        entryView s
                    )
                    Html.show (
                        (fun () -> (visibleUpdates s).Length = 0 && s.Recording.Value),
                        fun () ->
                            Html.div
                                [
                                    attr.className "rdt-hint"
                                    Html.text
                                        "Nothing recorded yet. Use the page. Each write and its results appear here."
                                ]
                    )
                ]
        ]

let private legend () =
    let item (cls: string) (text: string) =
        Html.span
            [
                Html.elem "i" [ attr.className cls ]
                Html.text text
            ]

    Html.div
        [
            attr.className "rdt-legend"
            item "rdt-status-1" "written"
            item "rdt-status-2" "changed"
            item "rdt-status-3" "cut off (unchanged)"
            item "rdt-status-4" "effect ran"
            item "rdt-leg-edge" "caused"
            item "rdt-leg-edge rdt-leg-trigger" "cause → write"
            item "rdt-leg-edge rdt-leg-effect-write" "written by an effect"
            item "rdt-leg-edge rdt-leg-built" "created by"
        ]

let private flowView (s: State) (u: DebugUpdate) =
    let layout = Layout.flow u
    let view, frames = canvas s s.FlowView layout true

    let stepTo (index: int) =
        if index >= frames.Length then
            s.Replay.Value <- System.Int32.MaxValue
        else
            s.Replay.Value <- frames.[max 0 index]

    let frameIndex () =
        let r = s.Replay.Value

        if r = System.Int32.MaxValue then
            frames.Length
        else
            max 0 (System.Array.IndexOf(frames, r))

    let mutable timer = -1.0

    let stop () =
        if timer >= 0.0 then
            Page.stopEvery timer
            timer <- -1.0

        s.Playing.Value <- false

    let play () =
        stop ()
        s.Playing.Value <- true
        stepTo 0

        timer <-
            Page.every
                (fun () ->
                    let next = frameIndex () + 1

                    if next >= frames.Length then
                        stepTo frames.Length
                        stop ()
                    else
                        stepTo next
                )
                420

    Signal.onCleanup stop

    Html.div
        [
            attr.className "rdt-main"
            Html.div
                [
                    attr.className "rdt-main-head"
                    Html.span
                        [
                            attr.className "rdt-main-title"
                            Html.text (
                                if s.SelectedTask.Peek() >= 0 then
                                    "task from #" + string u.Id + "  "
                                else
                                    "#" + string u.Id + "  "
                            )
                            triggerText true u.Trigger u.TriggerLocation
                        ]
                    Html.span
                        [
                            attr.className "rdt-main-sub"
                            Html.text (summary u)
                        ]
                    if u.Dropped > 0 then
                        Html.span
                            [
                                attr.className "rdt-main-sub"
                                attr.title
                                    "The panel records a maximum of 20,000 steps for each update. It counts the steps after that but does not record them."
                                Html.text (string u.Dropped + " steps not recorded")
                            ]
                    legend ()
                    Html.div
                        [
                            attr.className "rdt-replay"
                            Html.button
                                [
                                    attr.className "rdt-btn"
                                    attr.title "Replay the update, one column at a time"
                                    on.click (fun _ ->
                                        if s.Playing.Value then
                                            stop ()
                                        else
                                            play ()
                                    )
                                    Html.text (fun () ->
                                        if s.Playing.Value then
                                            "❚❚ Pause"
                                        else
                                            "▶ Replay"
                                    )
                                ]
                            Html.button
                                [
                                    attr.className "rdt-btn"
                                    attr.title "Previous column"
                                    attr.aria ("label", "Previous column")
                                    on.click (fun _ ->
                                        stop ()
                                        stepTo (max 0 (frameIndex () - 1))
                                    )
                                    Html.text "◀"
                                ]
                            Html.button
                                [
                                    attr.className "rdt-btn"
                                    attr.title "Next column"
                                    attr.aria ("label", "Next column")
                                    on.click (fun _ ->
                                        stop ()
                                        stepTo (frameIndex () + 1)
                                    )
                                    Html.text "▶"
                                ]
                            Html.input
                                [
                                    attr.type' "range"
                                    attr.aria ("label", "Replay column")
                                    attr.custom ("min", "0")
                                    attr.custom ("max", string frames.Length)
                                    attr.value (fun () -> string (frameIndex ()))
                                    on.input (fun (v: string) ->
                                        stop ()
                                        stepTo (int v)
                                    )
                                ]
                            Html.span
                                [
                                    Html.text (fun () ->
                                        let i = frameIndex ()

                                        if i >= frames.Length then
                                            "all " + string frames.Length + " columns"
                                        else
                                            "column "
                                            + string (i + 1)
                                            + " / "
                                            + string frames.Length
                                    )
                                ]
                        ]
                ]
            if layout.Boxes.Length = 0 then
                Html.div
                    [
                        attr.className "rdt-empty"
                        Html.text
                            "This update created or disposed nodes. It did not evaluate a node."
                    ]
            else
                view
        ]

let private updatesTab (s: State) (inspector: DomItem) =
    let shownUpdate = Signal.computed (fun () -> currentUpdateId s)

    let selectionDropped =
        Signal.computed (fun () ->
            s.Tick.Value |> ignore
            let task = s.SelectedTask.Value

            if task >= 0 then
                Debug.updates () |> Array.forall (fun u -> u.Task <> task)
            else
                let id = shownUpdate.Value
                id >= 0 && (Debug.update id).IsNone
        )

    Signal.subscribe
        (fun dropped ->
            if dropped then
                Signal.batch (fun () ->
                    s.SelectedTask.Value <- -1
                    s.SelectedUpdate.Value <- -1
                )
        )
        selectionDropped
    |> ignore

    Signal.subscribe
        (fun _ ->
            Signal.batch (fun () ->
                s.Replay.Value <- System.Int32.MaxValue
                s.Playing.Value <- false
            )
        )
        shownUpdate
    |> ignore

    Html.div
        [
            attr.className "rdt-body"
            updateList s
            Html.dynamic (fun () ->
                let task = s.SelectedTask.Value

                let id =
                    if task >= 0 then
                        -1
                    else
                        shownUpdate.Value

                let shown =
                    if task >= 0 then
                        match
                            Debug.updates ()
                            |> Array.filter (fun u -> u.Task = task && not u.IsMount)
                        with
                        | [||] -> None
                        | updates -> Some(Layout.merge updates)
                    else
                        Debug.update id

                match shown with
                | Some u -> Signal.untracked (fun () -> flowView s u)
                | None ->
                    Html.div
                        [
                            attr.className "rdt-main rdt-empty"
                            Html.text (
                                if Array.isEmpty (Debug.updates ()) then
                                    "Nothing recorded. Use the page to record an update."
                                else
                                    "Select an update on the left to see its writes, the values that they invalidated, and the effects that ran."
                            )
                        ]
            )
            inspector
        ]

(*
    Graph tab
*)

let private nodeRow (s: State) (b: DebugBrief) (value: string) =
    Html.div
        [
            attr.className (sprintf "rdt-node-row rdt-item rdt-kind-%d" (int b.Kind))
            attr.role "option"
            attr.tabIndex -1
            attr.toggleClass ("rdt-selected", (fun () -> s.SelectedNode.Value = b.Id))
            pressedAs "aria-selected" (fun () -> s.SelectedNode.Value = b.Id)
            on.click (fun _ -> select s b.Id)
            on.mouseEnter (fun _ -> hoverIds [ b.Id ] b.Label)
            on.focus (fun _ -> hoverIds [ b.Id ] b.Label)
            on.mouseLeave (fun _ -> Page.hide ())
            on.blur (fun _ -> Page.hide ())
            Html.span [ attr.className "rdt-dot" ]
            Html.span
                [
                    attr.className "rdt-row-label"
                    Html.text b.Label
                ]
            Html.span
                [
                    attr.className "rdt-row-id"
                    Html.text ("#" + string b.Id)
                ]
            Html.span
                [
                    attr.className "rdt-row-value"
                    Html.text value
                ]
        ]

type private Searchable =
    {
        Brief: DebugBrief
        Label: string
        Site: string
        File: string
    }

let private searchable = System.Collections.Generic.Dictionary<int, Searchable>()
let mutable private searchableVersion = -1

let private searchableOf (id: int) =
    match searchable.TryGetValue id with
    | true, found -> Some found
    | _ ->
        brief id
        |> Option.map (fun b ->
            let location =
                if b.Location = "" then
                    fst (Debug.siteForNaming id)
                else
                    b.Location

            let entry =
                {
                    Brief = b
                    Label = b.Label.ToLowerInvariant()
                    Site = b.Site.ToLowerInvariant()
                    File = (sourceOf location).ToLowerInvariant()
                }

            // An empty `File` means the source map had not loaded: look it up again next time.
            if entry.File <> "" || location = "" then
                searchable.[id] <- entry

            entry
        )

let private searchResults (s: State) =
    let query = s.Query.Value.Trim().ToLowerInvariant()
    let version = nameVersion.Value
    s.Collected.Value |> ignore
    s.ListTick.Value |> ignore

    if version <> searchableVersion then
        searchable.Clear()
        searchableVersion <- version

    // 0: the id, 1: the whole label, 2: part of the label, 3: the file; -1: no match.
    let rank (entry: Searchable) =
        let b = entry.Brief

        if query = "" then
            if b.IsNamed || isNull b.Binding then
                2
            else
                -1
        elif string b.Id = query || "#" + string b.Id = query then
            0
        elif entry.Label = query then
            1
        elif entry.Label.Contains query then
            2
        elif entry.Site.Contains query || entry.File.Contains query then
            3
        else
            -1

    let live = Debug.nodes ()

    if searchable.Count > 2 * live.Length + 1000 then
        searchable.Clear()

    let briefs =
        live
        |> Array.choose (fun id ->
            searchableOf id
            |> Option.bind (fun entry ->
                match rank entry with
                | -1 -> None
                | r -> Some(r, entry.Brief)
            )
        )
        |> Array.sortBy (fun (r, b) ->
            r,
            (if b.IsNamed then
                 0
             else
                 1),
            b.Id
        )
        |> Array.map snd

    let shown = Array.truncate 300 briefs

    Html.div
        [
            yield!
                shown
                |> Array.toList
                |> List.map (fun b ->
                    let value =
                        if b.Kind = DebugNodeKind.Effect then
                            ""
                        else
                            Debug.valueText b.Id

                    nodeRow s b value
                )
            if briefs.Length > shown.Length then
                Html.div
                    [
                        attr.className "rdt-more"
                        Html.text (
                            string (briefs.Length - shown.Length) + " more; refine the search"
                        )
                    ]
            if briefs.Length = 0 then
                Html.div
                    [
                        attr.className "rdt-hint"
                        Html.text "No node matches. Search by variable name, file, or #id."
                    ]
        ]

let private graphTab (s: State) (inspector: DomItem) =
    Html.div
        [
            attr.className "rdt-body"
            Html.div
                [
                    attr.className "rdt-side"
                    Html.div
                        [
                            attr.className "rdt-side-tools"
                            Html.input
                                [
                                    attr.type' "text"
                                    attr.placeholder "Search nodes, sites, #id"
                                    attr.aria ("label", "Search nodes")
                                    attr.custom ("data-rdt-search", "")
                                    attr.value (fun () -> s.Search.Value)
                                    on.input (fun (v: string) -> s.Search.Value <- v)
                                ]
                        ]
                    Html.div
                        [
                            attr.className "rdt-scroll rdt-list"
                            attr.role "listbox"
                            attr.aria ("label", "Nodes")
                            attr.tabIndex 0
                            Html.dynamic (fun () -> searchResults s)
                        ]
                ]
            Html.dynamic (fun () ->
                s.Tick.Value |> ignore
                let center = s.SelectedNode.Value

                match Debug.node center with
                | None ->
                    Html.div
                        [
                            attr.className "rdt-main rdt-empty"
                            Html.text
                                "Select a node, or use ⌖ to pick an element on the page. The graph shows what the node depends on and what depends on it."
                        ]
                | Some n ->
                    let latest =
                        match Debug.updates () with
                        | [||] -> -1
                        | all -> all.[all.Length - 1].Id

                    Signal.untracked (fun () ->
                        let layout = Layout.neighborhood center latest
                        let view, _ = canvas s s.GraphView layout false

                        Html.div
                            [
                                attr.className "rdt-main"
                                Html.div
                                    [
                                        attr.className "rdt-main-head"
                                        Html.span
                                            [
                                                attr.className "rdt-main-title"
                                                Html.text (fun () ->
                                                    nameVersion.Value |> ignore

                                                    match Debug.node n.Id with
                                                    | Some fresh ->
                                                        fresh.Label + "  #" + string n.Id
                                                    | None -> n.Label + "  #" + string n.Id
                                                )
                                            ]
                                        Html.span
                                            [
                                                attr.className "rdt-main-sub"
                                                Html.text
                                                    "depends on ← · → used by. Teal: ran in the latest update. Double-click a node to center it."
                                            ]
                                    ]
                                view
                            ]
                    )
            )
            inspector
        ]

(*
    Owners tab
*)

/// The nodes of scope `id` and of the scopes inside it, up to 400.
let private scopeNodes (id: int) =
    let found = ResizeArray<int>()

    let rec walk (id: int) =
        if found.Count < 400 then
            match Debug.scope id with
            | Some scope ->
                found.AddRange scope.Nodes
                scope.Children |> Array.iter walk
            | None -> ()

    walk id
    found

let private ancestorsOf (scopeId: int) : Set<int> =
    let rec climb (id: int) (acc: Set<int>) =
        match Debug.scope id with
        | Some scope when not (acc.Contains id) -> climb scope.ParentId (acc.Add id)
        | _ -> acc

    climb scopeId Set.empty

let private scopeStep = 60

let private scopeLimit (s: State) (id: int) =
    s.ScopeLimits.Value |> Map.tryFind id |> Option.defaultValue scopeStep

/// The child of `parentId` (-1 for the roots) on the way to the selected scope.
let private selectedChildOf (s: State) (parentId: int) =
    let seen = System.Collections.Generic.HashSet<int>()

    let rec climb (id: int) =
        match Debug.scope id with
        | Some scope when scope.ParentId = parentId -> id
        | Some scope when seen.Add id -> climb scope.ParentId
        | _ -> -1

    match s.SelectedScope.Value with
    | -1 -> -1
    | selected -> climb selected

/// The first scopes up to the limit, plus the one leading to the selection, and a
/// button that lists more.
let private scopeChildren
    (s: State)
    (parentId: int)
    (ids: int[])
    (padding: int)
    (render: int -> DomItem)
    : DomItem
    =
    let shape =
        Signal.computedWith
            (fun (a: int * int) b -> a = b)
            (fun () ->
                let limit = scopeLimit s parentId

                let extra =
                    if ids.Length > limit then
                        match selectedChildOf s parentId with
                        | -1 -> -1
                        | child when
                            (Array.tryFindIndex ((=) child) ids |> Option.defaultValue 0) >= limit
                            ->
                            child
                        | _ -> -1
                    else
                        -1

                limit, extra
            )

    Html.dynamic (fun () ->
        let limit, extra = shape.Value

        Signal.untracked (fun () ->
            Html.div
                [
                    attr.role "none"
                    yield! ids |> Array.truncate limit |> Array.toList |> List.map render
                    let hidden =
                        ids.Length
                        - limit
                        - (if extra >= 0 then
                               1
                           else
                               0)

                    if extra >= 0 then
                        let skipped = System.Array.IndexOf(ids, extra) - limit

                        if skipped > 0 then
                            Html.div
                                [
                                    attr.className "rdt-more"
                                    attr.style (sprintf "padding-left:%dpx" padding)
                                    Html.text ("… " + plural skipped "scope" "scopes")
                                ]

                        render extra

                    if hidden > 0 then
                        Html.button
                            [
                                attr.className "rdt-more rdt-more-button"
                                attr.style (sprintf "padding-left:%dpx" padding)
                                on.click (fun _ ->
                                    s.ScopeLimits.Value <-
                                        s.ScopeLimits.Value.Add(parentId, limit + 200)
                                )
                                Html.text (
                                    string hidden
                                    + " more scopes: show "
                                    + string (min 200 (ids.Length - limit))
                                    + " more"
                                )
                            ]
                ]
        )
    )

let rec private scopeView (s: State) (id: int) (depth: int) : DomItem =
    let shape =
        Signal.computedWith
            (fun a b -> a = b)
            (fun () ->
                s.Tick.Value |> ignore
                nameVersion.Value, Debug.scope id
            )

    Html.dynamic (fun () ->
        match snd shape.Value with
        | None -> Html.none
        | Some scope ->
            Signal.untracked (fun () ->
                let hasContent =
                    scope.Nodes.Length > 0
                    || scope.Sources.Length > 0
                    || scope.Children.Length > 0

                let opened =
                    let counts = System.Collections.Generic.Dictionary<int, int>()

                    for child in scope.Children do
                        match Debug.openedBy child with
                        | -1 -> ()
                        | node ->
                            counts.[node] <-
                                (match counts.TryGetValue node with
                                 | true, n -> n
                                 | _ -> 0)
                                + 1

                    counts

                let label =
                    if isNull scope.Detail then
                        scope.Label
                    else
                        scope.Label + " " + scope.Detail

                Html.div
                    [
                        attr.role "none"
                        Html.div
                            [
                                attr.className "rdt-scope-row rdt-item"
                                attr.role "treeitem"
                                attr.tabIndex -1
                                attr.aria ("level", string (depth + 1))
                                attr.custom ("data-scope", string id)
                                if hasContent then
                                    pressedAs
                                        "aria-expanded"
                                        (fun () -> s.Expanded.Value.Contains id)
                                pressedAs "aria-selected" (fun () -> s.SelectedScope.Value = id)
                                attr.toggleClass (
                                    "rdt-selected",
                                    (fun () -> s.SelectedScope.Value = id)
                                )
                                attr.style (sprintf "padding-left:%dpx" (10 + depth * 14))
                                on.click (fun _ ->
                                    Signal.batch (fun () ->
                                        s.SelectedScope.Value <- id
                                        let expanded = s.Expanded.Value

                                        s.Expanded.Value <-
                                            if expanded.Contains id then
                                                expanded.Remove id
                                            else
                                                expanded.Add id
                                    )
                                )
                                on.mouseEnter (fun _ ->
                                    Page.highlightRange (Page.targetsOf (scopeNodes id)) label
                                )
                                on.focus (fun _ ->
                                    Page.highlightRange (Page.targetsOf (scopeNodes id)) label
                                )
                                on.mouseLeave (fun _ -> Page.hide ())
                                on.blur (fun _ -> Page.hide ())
                                Html.span
                                    [
                                        attr.className "rdt-caret"
                                        attr.aria ("hidden", "true")
                                        Html.text (fun () ->
                                            if not hasContent then
                                                "·"
                                            elif s.Expanded.Value.Contains id then
                                                "▾"
                                            else
                                                "▸"
                                        )
                                    ]
                                Html.span
                                    [
                                        attr.className "rdt-scope-label"
                                        Html.text scope.Label
                                    ]
                                if not (isNull scope.Detail) then
                                    Html.span
                                        [
                                            attr.className "rdt-scope-detail"
                                            Html.text scope.Detail
                                        ]
                                Html.span
                                    [
                                        attr.className "rdt-scope-count"
                                        Html.text (
                                            plural scope.Nodes.Length "node" "nodes"
                                            + (if scope.Sources.Length > 0 then
                                                   " · "
                                                   + plural
                                                       scope.Sources.Length
                                                       "source"
                                                       "sources"
                                               else
                                                   "")
                                            + (if scope.Children.Length > 0 then
                                                   " · "
                                                   + plural scope.Children.Length "scope" "scopes"
                                               else
                                                   "")
                                        )
                                    ]
                            ]
                        Html.show (
                            (fun () -> s.Expanded.Value.Contains id),
                            fun () ->
                                Html.div
                                    [
                                        attr.role "group"
                                        let listed = Array.append scope.Sources scope.Nodes

                                        yield!
                                            listed
                                            |> Array.truncate 40
                                            |> Array.toList
                                            |> List.choose brief
                                            |> List.map (fun b ->
                                                Html.div
                                                    [
                                                        attr.className (
                                                            sprintf
                                                                "rdt-node-row rdt-item rdt-kind-%d"
                                                                (int b.Kind)
                                                        )
                                                        attr.role "treeitem"
                                                        attr.tabIndex -1
                                                        attr.aria ("level", string (depth + 2))
                                                        attr.custom (
                                                            "data-owner-node",
                                                            string b.Id
                                                        )
                                                        attr.style (
                                                            sprintf
                                                                "padding-left:%dpx"
                                                                (24 + depth * 14)
                                                        )
                                                        attr.toggleClass (
                                                            "rdt-selected",
                                                            (fun () ->
                                                                s.SelectedNode.Value = b.Id
                                                            )
                                                        )
                                                        on.click (fun _ -> select s b.Id)
                                                        on.mouseEnter (fun _ ->
                                                            hoverIds [ b.Id ] b.Label
                                                        )
                                                        on.mouseLeave (fun _ -> Page.hide ())
                                                        Html.span [ attr.className "rdt-dot" ]
                                                        Html.span
                                                            [
                                                                attr.className "rdt-row-label"
                                                                Html.text b.Label
                                                            ]
                                                        match opened.TryGetValue b.Id with
                                                        | true, n ->
                                                            Html.span
                                                                [
                                                                    attr.className
                                                                        "rdt-scope-count"
                                                                    Html.text (
                                                                        "opens "
                                                                        + plural
                                                                            n
                                                                            "scope"
                                                                            "scopes"
                                                                    )
                                                                ]
                                                        | _ -> ()
                                                    ]
                                            )

                                        if listed.Length > 40 then
                                            Html.div
                                                [
                                                    attr.className "rdt-more"
                                                    Html.text (
                                                        string (listed.Length - 40)
                                                        + " more nodes"
                                                    )
                                                ]

                                        scopeChildren
                                            s
                                            id
                                            scope.Children
                                            (24 + depth * 14)
                                            (fun child -> scopeView s child (depth + 1))
                                    ]
                        )
                    ]
            )
    )

let private ownersTab (s: State) (inspector: DomItem) =
    let rootShape =
        Signal.computedWith
            (fun (a: int[]) b -> a = b)
            (fun () ->
                s.Tick.Value |> ignore
                Debug.rootScopes ()
            )

    Signal.subscribe
        (fun id ->
            match Debug.node id with
            | Some n when n.ScopeId >= 0 ->
                Signal.batch (fun () ->
                    s.Expanded.Value <- s.Expanded.Peek() + ancestorsOf n.ScopeId
                    s.SelectedScope.Value <- n.ScopeId
                )
            | _ -> ()
        )
        s.SelectedNode
    |> ignore

    Signal.subscribe
        (fun id ->
            if id >= 0 then
                Page.revealScope id

            Page.revealOwnerNode (s.SelectedNode.Peek())
        )
        s.SelectedScope
    |> ignore

    Html.div
        [
            attr.className "rdt-body"
            Html.div
                [
                    attr.className "rdt-main"
                    Html.div
                        [
                            attr.className "rdt-main-head"
                            Html.span
                                [
                                    attr.className "rdt-main-title"
                                    Html.text "Owners"
                                ]
                            Html.span
                                [
                                    attr.className "rdt-main-sub"
                                    Html.text
                                        "Each mount, list row and dynamic branch owns the nodes that it created. It disposes them when it is removed."
                                ]
                        ]
                    Html.div
                        [
                            attr.className "rdt-scroll rdt-tree rdt-list"
                            attr.role "tree"
                            attr.aria ("label", "Scopes")
                            attr.tabIndex 0
                            Html.dynamic (fun () ->
                                let roots = rootShape.Value

                                Signal.untracked (fun () ->
                                    match roots with
                                    | [||] ->
                                        Html.div
                                            [
                                                attr.className "rdt-hint"
                                                Html.text
                                                    "No scope yet. Html.mount, list rows and dynamic branches open scopes."
                                            ]
                                    | roots ->
                                        Html.div
                                            [
                                                scopeChildren
                                                    s
                                                    -1
                                                    roots
                                                    10
                                                    (fun id -> scopeView s id 0)
                                            ]
                                )
                            )
                        ]
                ]
            inspector
        ]

(*
    Inspector
*)

let private kindBadge (kind: DebugNodeKind) =
    Html.span
        [
            attr.className (sprintf "rdt-badge rdt-kind-%d" (int kind))
            Html.text (DebugNodeKind.name kind)
        ]

let private nodeLink (s: State) (id: int) =
    match Debug.node id with
    | None ->
        Html.div
            [
                attr.className "rdt-row"
                Html.span
                    [
                        attr.className "rdt-row-label"
                        Html.text (
                            "#"
                            + string id
                            + (if Debug.isMuted id then
                                   " (muted)"
                               else
                                   " (disposed)")
                        )
                    ]
            ]
    | Some n ->
        Html.div
            [
                attr.className (sprintf "rdt-row rdt-kind-%d" (int n.Kind))
                attr.tabIndex 0
                attr.role "button"
                on.click (fun _ -> select s id)
                on.mouseEnter (fun _ -> hoverIds [ id ] n.Label)
                on.mouseLeave (fun _ -> Page.hide ())
                Html.span [ attr.className "rdt-dot" ]
                Html.span
                    [
                        attr.className "rdt-row-label"
                        Html.text n.Label
                    ]
                Html.span
                    [
                        attr.className "rdt-row-value"
                        Html.text (
                            if n.Kind = DebugNodeKind.Effect then
                                ""
                            else
                                n.Value
                        )
                    ]
            ]

/// None stands for the middle of a long path.
let private ownerPath (scopeId: int) : DebugScope option list =
    let seen = System.Collections.Generic.HashSet<int>()

    let rec walk (id: int) (acc: DebugScope list) =
        match Debug.scope id with
        | Some scope when seen.Add id -> walk scope.ParentId (scope :: acc)
        | _ -> acc

    let path = walk scopeId []

    if path.Length > 12 then
        (path |> List.take 4 |> List.map Some)
        @ [ None ]
        @ (path |> List.skip (path.Length - 7) |> List.map Some)
    else
        path |> List.map Some

let private section (title: string) (items: DomItem list) =
    Html.div
        [
            attr.className "rdt-section"
            Html.elem "h4" [ Html.text title ]
            yield! items
        ]

/// The update the Updates tab shows when the user chose one, else None.
let private viewedUpdate (s: State) : DebugUpdate option =
    let task = s.SelectedTask.Value

    if task >= 0 then
        match Debug.updates () |> Array.filter (fun u -> u.Task = task && not u.IsMount) with
        | [||] -> None
        | updates -> Some(Layout.merge updates)
    elif not s.Follow.Value && s.SelectedUpdate.Value >= 0 then
        Debug.update s.SelectedUpdate.Value
    else
        None

let private whySection (s: State) (n: DebugNode) (viewed: DebugUpdate option) =
    let inViewed =
        viewed
        |> Option.bind (fun u -> Debug.whyIn u n.Id |> Option.map (fun steps -> u, steps))

    let verb =
        if n.Kind = DebugNodeKind.Source then
            "change"
        else
            "run"

    let chain, title =
        match inViewed with
        | Some(u, steps) -> Some(u, steps), "Why did it " + verb + " in #" + string u.Id
        | None ->
            match Debug.why n.Id with
            | Some(u, steps) ->
                let title =
                    match viewed with
                    | Some v ->
                        "Did not "
                        + verb
                        + " in #"
                        + string v.Id
                        + "; last "
                        + verb
                        + " #"
                        + string u.Id
                    | None when n.Missed > 0 -> "Last recorded " + verb + " (#" + string u.Id + ")"
                    | None -> "Why did it last " + verb + " (#" + string u.Id + ")"

                Some(u, steps), title
            | None -> None, "Why did it " + verb

    let missedNote =
        if n.Missed = 0 || inViewed.IsSome then
            Html.none
        else
            Html.div
                [
                    attr.className "rdt-hint rdt-missed"
                    Html.text (
                        plural
                            n.Missed
                            (if n.Kind = DebugNodeKind.Source then
                                 "write"
                             else
                                 "run")
                            (if n.Kind = DebugNodeKind.Source then
                                 "writes"
                             else
                                 "runs")
                        + " not recorded since"
                        + (if n.Kind = DebugNodeKind.Effect then
                               ""
                           else
                               ", value now " + n.Value)
                        + ". Recording was off or paused."
                    )
                ]

    match chain with
    | None ->
        section
            title
            [
                missedNote
                Html.div
                    [
                        attr.className "rdt-hint"
                        Html.text (
                            if n.LastUpdate >= 0 && (Debug.update n.LastUpdate).IsNone then
                                "Its last update, #"
                                + string n.LastUpdate
                                + ", was dropped: the panel keeps the last 400 tasks."
                            elif n.Kind = DebugNodeKind.Source then
                                "Not written since recording started."
                            else
                                "Not in any recorded update."
                        )
                    ]
            ]
    | Some(update, steps) ->
        section
            title
            [
                missedNote
                Html.div
                    [
                        attr.className "rdt-chain"
                        Html.div
                            [
                                attr.className "rdt-chain-step rdt-kind--1"
                                attr.tabIndex 0
                                attr.role "button"
                                on.click (fun _ -> showUpdate s update.Id)
                                Html.div
                                    [
                                        attr.className "rdt-chain-label"
                                        triggerText false update.Trigger update.TriggerLocation
                                        Html.text ("  (update #" + string update.Id + ")")
                                    ]
                            ]
                        yield!
                            steps
                            |> List.map (fun step ->
                                let found = brief step.NodeId

                                let label =
                                    match found with
                                    | Some b -> b.Label
                                    | None -> "#" + string step.NodeId

                                let kind =
                                    match found with
                                    | Some b -> int b.Kind
                                    | None -> 0

                                Html.div
                                    [
                                        attr.className (sprintf "rdt-chain-step rdt-kind-%d" kind)
                                        attr.tabIndex 0
                                        attr.role "button"
                                        on.click (fun _ -> select s step.NodeId)
                                        on.mouseEnter (fun _ -> hoverIds [ step.NodeId ] label)
                                        on.mouseLeave (fun _ -> Page.hide ())
                                        Html.div
                                            [
                                                attr.className "rdt-chain-label"
                                                Html.text (
                                                    (match step.Kind with
                                                     | DebugStepKind.Write -> "write "
                                                     | DebugStepKind.Evaluate -> "recompute "
                                                     | _ -> "run ")
                                                    + label
                                                )
                                            ]
                                        Html.div
                                            [
                                                attr.className "rdt-chain-detail"
                                                Html.text (Layout.describeStep step)
                                                if
                                                    step.Kind = DebugStepKind.Write
                                                    && step.Location <> ""
                                                then
                                                    Html.span
                                                        [
                                                            attr.className "rdt-chain-where"
                                                            writeAt false step.Location
                                                        ]
                                            ]
                                    ]
                            )
                    ]
            ]

let private historySection (s: State) (id: int) =
    let updates = Debug.updates ()
    let found = ResizeArray<DebugUpdate * DebugStep>()
    let mutable i = updates.Length - 1

    while found.Count < 10 && i >= 0 do
        let u = updates.[i]
        let mutable k = u.Steps.Length - 1

        while k >= 0 && u.Steps.[k].NodeId <> id do
            k <- k - 1

        if k >= 0 then
            found.Add(u, u.Steps.[k])

        i <- i - 1

    let entries = List.ofSeq found

    section
        "History"
        [
            if entries.IsEmpty then
                Html.div
                    [
                        attr.className "rdt-hint"
                        Html.text "No recorded change."
                    ]
            yield!
                entries
                |> List.map (fun (u, step) ->
                    Html.div
                        [
                            attr.className "rdt-row"
                            attr.tabIndex 0
                            attr.role "button"
                            on.click (fun _ -> showUpdate s u.Id)
                            Html.span
                                [
                                    attr.className "rdt-update-id"
                                    Html.text ("#" + string u.Id)
                                ]
                            Html.span
                                [
                                    attr.className "rdt-row-value"
                                    attr.title (triggerTitle u.Trigger u.TriggerLocation)
                                    Html.text (Layout.describeStep step)
                                ]
                        ]
                )
        ]

/// A link to update `id`, or plain text once the update was dropped.
let private updateLink (s: State) (id: int) (prefix: string) =
    if (Debug.update id).IsSome then
        Html.span
            [
                attr.className "rdt-link"
                attr.tabIndex 0
                attr.role "button"
                on.click (fun _ -> showUpdate s id)
                Html.text (prefix + string id)
            ]
    else
        Html.span
            [
                attr.title "Dropped: the panel keeps the last 400 tasks"
                Html.text (prefix + string id + " (dropped)")
            ]

let private sourceLine (n: DebugNode) =
    Html.div
        [
            attr.className "rdt-insp-site"
            Html.text (
                if n.Site = "" && n.CreatedIn < 0 then
                    "created before recording started: reload with the panel open to record it"
                elif n.Site = "" then
                    "creation site unknown"
                elif n.Function = "" then
                    "created at "
                else
                    "created in " + n.Function + " at "
            )
            resolved
                n.Location
                (function
                | Some location ->
                    Html.span
                        [
                            attr.className "rdt-link"
                            attr.tabIndex 0
                            attr.role "button"
                            attr.title (
                                "Open "
                                + location.Path
                                + " in the editor ("
                                + n.Site
                                + " in the JavaScript)"
                            )
                            on.click (fun _ ->
                                Page.openInEditor location.Path location.Line location.Column
                            )
                            Html.text (location.File + ":" + string location.Line)
                        ]
                | None -> Html.span [ Html.text n.Site ]
                )
        ]

let private inspectorView (s: State) (n: DebugNode) (viewed: DebugUpdate option) =
    let path = ownerPath n.ScopeId

    let siblings =
        if isNull n.Target then
            [||]
        else
            Debug.nodesAt n.Target |> Array.filter (fun id -> id <> n.Id)

    Html.div
        [
            Html.div
                [
                    attr.className "rdt-insp-head"
                    Html.div
                        [
                            attr.className "rdt-insp-title"
                            kindBadge n.Kind
                            Html.span [ Html.text n.Label ]
                            Html.span
                                [
                                    attr.className "rdt-update-id"
                                    Html.text ("  #" + string n.Id)
                                ]
                        ]
                    sourceLine n
                ]
            section
                "State"
                [
                    Html.div
                        [
                            attr.className "rdt-kv"
                            if n.Kind <> DebugNodeKind.Effect then
                                Html.span [ Html.text "Value" ]
                            if n.Kind <> DebugNodeKind.Effect then
                                Html.span
                                    [
                                        attr.className "rdt-mono"
                                        Html.text n.Value

                                        if n.Stale then
                                            Html.span
                                                [
                                                    attr.className "rdt-stale"
                                                    attr.title
                                                        "A source changed after this value was computed. The value is recomputed when the application reads it."
                                                    Html.text "stale"
                                                ]

                                        Html.button
                                            [
                                                attr.className "rdt-mini"
                                                attr.title "Log the value to the console"
                                                on.click (fun _ ->
                                                    Fable.Core.JS.console.log (
                                                        "#" + string n.Id,
                                                        Debug.value n.Id
                                                    )
                                                )
                                                Html.text "log"
                                            ]
                                    ]
                            if not (isNull n.Target) then
                                Html.span [ Html.text "Writes to" ]
                            if not (isNull n.Target) then
                                Html.span
                                    [
                                        Html.span
                                            [
                                                attr.className "rdt-link rdt-mono"
                                                attr.tabIndex 0
                                                attr.role "button"
                                                on.mouseEnter (fun _ ->
                                                    Page.highlight [ n.Target ] n.Label
                                                )
                                                on.mouseLeave (fun _ -> Page.hide ())
                                                on.click (fun _ -> Page.scrollTo n.Target)
                                                Html.text (Debug.describeTarget n.Target)
                                            ]
                                        Html.button
                                            [
                                                attr.className "rdt-mini"
                                                on.click (fun _ ->
                                                    Fable.Core.JS.console.log (n.Label, n.Target)
                                                )
                                                Html.text "log"
                                            ]
                                    ]
                            Html.span [ Html.text "Runs" ]
                            Html.span
                                [
                                    Html.text (
                                        if n.Kind = DebugNodeKind.Source then
                                            "-"
                                        else
                                            string n.Runs + " · " + formatMs n.Time + " total"
                                    )
                                ]
                            Html.span [ Html.text "Owner" ]
                            Html.span
                                [
                                    if path.IsEmpty then
                                        Html.text "none"
                                    yield!
                                        path
                                        |> List.mapi (fun i step ->
                                            let separator =
                                                if i > 0 then
                                                    " › "
                                                else
                                                    ""

                                            match step with
                                            | None -> Html.text (separator + "…")
                                            | Some scope ->
                                                Html.span
                                                    [
                                                        attr.className "rdt-link"
                                                        attr.tabIndex 0
                                                        attr.role "button"
                                                        on.click (fun _ ->
                                                            Signal.batch (fun () ->
                                                                s.Tab.Value <- Owners
                                                                s.SelectedScope.Value <- scope.Id

                                                                s.Expanded.Value <-
                                                                    s.Expanded.Value
                                                                    + ancestorsOf scope.Id
                                                            )
                                                        )
                                                        Html.text (
                                                            separator
                                                            + scope.Label
                                                            + (if isNull scope.Detail then
                                                                   ""
                                                               else
                                                                   " " + scope.Detail)
                                                        )
                                                    ]
                                        )
                                ]
                            Html.span [ Html.text "Updates" ]
                            Html.span
                                [
                                    if n.CreatedIn >= 0 then
                                        updateLink s n.CreatedIn "created #"
                                    if n.LastUpdate >= 0 then
                                        Html.text "  "
                                        updateLink s n.LastUpdate "last #"
                                ]
                        ]
                    Html.div
                        [
                            attr.style "margin-top:6px"
                            Html.button
                                [
                                    attr.className "rdt-mini"
                                    attr.style "margin-left:0"
                                    on.click (fun _ -> s.Tab.Value <- Graph)
                                    Html.text "show in graph"
                                ]
                        ]
                ]
            whySection s n viewed
            if n.Sources.Length > 0 then
                section
                    ("Depends on (" + string n.Sources.Length + ")")
                    (n.Sources |> Array.truncate 40 |> Array.toList |> List.map (nodeLink s))
            if n.Observers.Length > 0 then
                section
                    ("Used by (" + string n.Observers.Length + ")")
                    [
                        yield!
                            n.Observers
                            |> Array.truncate 40
                            |> Array.toList
                            |> List.map (nodeLink s)
                        if n.Observers.Length > 40 then
                            Html.div
                                [
                                    attr.className "rdt-more"
                                    Html.text (string (n.Observers.Length - 40) + " more")
                                ]
                    ]
            if siblings.Length > 0 then
                section
                    "Other bindings on this element"
                    (siblings |> Array.truncate 20 |> Array.toList |> List.map (nodeLink s))
            historySection s n.Id
        ]

let private goneView (s: State) (id: int) =
    let updates = Debug.updates ()

    let label = Layout.knownLabel id |> Option.defaultValue "node"

    let disposedIn =
        updates |> Array.tryFindBack (fun u -> Array.contains id u.Disposed)

    let lastStep =
        updates
        |> Array.rev
        |> Array.tryPick (fun u ->
            u.Steps
            |> Array.tryFindBack (fun step -> step.NodeId = id)
            |> Option.map (fun step -> u, step)
        )

    Html.div
        [
            Html.div
                [
                    attr.className "rdt-insp-head"
                    Html.div
                        [
                            attr.className "rdt-insp-title"
                            Html.span [ Html.text label ]
                            Html.span
                                [
                                    attr.className "rdt-update-id"
                                    Html.text ("  #" + string id)
                                ]
                        ]
                    Html.div
                        [
                            attr.className "rdt-insp-site"
                            if Debug.isMuted id then
                                Html.text "muted: the devtools do not show it"
                            else
                                match disposedIn with
                                | Some u ->
                                    Html.text "disposed in "
                                    updateLink s u.Id "#"
                                | None ->
                                    Html.text "disposed, or collected by the garbage collector"
                        ]
                ]
            match lastStep with
            | Some(u, step) ->
                section
                    "Last recorded"
                    [
                        Html.div
                            [
                                attr.className "rdt-row"
                                attr.tabIndex 0
                                attr.role "button"
                                on.click (fun _ -> showUpdate s u.Id)
                                Html.span
                                    [
                                        attr.className "rdt-update-id"
                                        Html.text ("#" + string u.Id)
                                    ]
                                Html.span
                                    [
                                        attr.className "rdt-row-value"
                                        Html.text (Layout.describeStep step)
                                    ]
                            ]
                    ]
            | None -> ()
        ]

let private inspector (s: State) =
    // Rebuilt only when what it shows changes, so keyboard focus inside it survives page updates.
    let shape =
        Signal.computedWith
            (fun a b -> a = b)
            (fun () ->
                s.Tick.Value |> ignore
                let id = s.SelectedNode.Value

                let viewedKey =
                    if s.SelectedTask.Value >= 0 then
                        -2 - s.SelectedTask.Value
                    elif not s.Follow.Value then
                        s.SelectedUpdate.Value
                    else
                        -1

                nameVersion.Value, id, viewedKey, Debug.updates().Length > 0, Debug.node id
            )

    Html.div
        [
            attr.className "rdt-inspector"
            attr.role "region"
            attr.aria ("label", "Inspector")
            Html.dynamic (fun () ->
                let _, id, _, _, node = shape.Value

                Signal.untracked (fun () ->
                    let viewed = viewedUpdate s
                    brief id |> ignore

                    match node with
                    | Some n -> inspectorView s n viewed
                    | None when id >= 0 -> goneView s id
                    | None ->
                        Html.div
                            [
                                attr.className "rdt-hint"
                                Html.text
                                    "Click a node to inspect it: its value, where it was created, why it last ran, what it depends on and what uses it."
                            ]
                )
            )
        ]

(*
    Picker
*)

let private picker (s: State) =
    let mutable moveHandler: Glutinum.Web.Event -> unit = ignore
    let mutable clickHandler: Glutinum.Web.Event -> unit = ignore
    let mutable keyHandler: Glutinum.Web.Event -> unit = ignore

    let stop () =
        Page.unlistenCapture "mousemove" moveHandler
        Page.unlistenCapture "click" clickHandler
        Page.unlistenCapture "keydown" keyHandler
        Page.hide ()
        Glutinum.Web.Exports.document.body.classList.remove "rdt-picking"

    let start () =
        Glutinum.Web.Exports.document.body.classList.add "rdt-picking"

        moveHandler <-
            fun event ->
                let target = Page.eventTarget event

                if Page.insideDevtools target then
                    Page.hide ()
                else
                    let element, ids = Page.nearestBindings target

                    if isNull element then
                        Page.highlight [ target ] "no binding"
                    else
                        let label =
                            match Debug.brief ids.[0] with
                            | Some b ->
                                b.Label
                                + " · "
                                + string ids.Length
                                + (if ids.Length = 1 then
                                       " binding"
                                   else
                                       " bindings")
                            | None -> string ids.Length + " bindings"

                        Page.highlight [ element ] label

        clickHandler <-
            fun event ->
                let target = Page.eventTarget event

                if not (Page.insideDevtools target) then
                    Page.swallow event
                    let _, ids = Page.nearestBindings target

                    if ids.Length = 0 then
                        Page.highlight
                            [ target ]
                            "No binding on this element or around it. Pick another, or press Esc"
                    else
                        Signal.batch (fun () ->
                            s.SelectedNode.Value <- ids.[0]
                            s.Tab.Value <- Graph
                            s.Picking.Value <- false
                        )

                        Page.focusPick ()

        keyHandler <-
            fun event ->
                if Page.eventKey event = "Escape" then
                    Page.swallow event
                    s.Picking.Value <- false
                    Page.focusPick ()

        Page.listenCapture "mousemove" moveHandler
        Page.listenCapture "click" clickHandler
        Page.listenCapture "keydown" keyHandler

    Signal.subscribe
        (fun picking ->
            if picking then
                start ()
            else
                stop ()
        )
        s.Picking
    |> ignore

    Signal.subscribe
        (fun isOpen ->
            if not isOpen then
                s.Picking.Value <- false
        )
        s.Open
    |> ignore

(*
    Shell
*)

let private tabId (tab: Tab) =
    match tab with
    | Updates -> "rdt-tab-updates"
    | Graph -> "rdt-tab-graph"
    | Owners -> "rdt-tab-owners"

let private tabButton (s: State) (tab: Tab) (label: string) =
    Html.button
        [
            attr.className "rdt-tab"
            attr.role "tab"
            attr.id (tabId tab)
            attr.aria ("controls", "rdt-tabpanel")
            attr.custom (
                "tabindex",
                fun () ->
                    if s.Tab.Value = tab then
                        "0"
                    else
                        "-1"
            )
            attr.custom ("data-tab", label)
            attr.toggleClass ("rdt-on", (fun () -> s.Tab.Value = tab))
            pressedAs "aria-selected" (fun () -> s.Tab.Value = tab)
            on.click (fun _ -> s.Tab.Value <- tab)
            Html.text label
        ]

let private header (s: State) =
    Html.div
        [
            attr.className "rdt-header"
            Html.span
                [
                    attr.className "rdt-logo"
                    Html.elem "b" [ Html.text "◎ " ]
                    Html.text "Ripple"
                ]
            Html.div
                [
                    attr.className "rdt-tabs"
                    attr.role "tablist"
                    attr.aria ("label", "Views")
                    tabButton s Updates "Updates"
                    tabButton s Graph "Graph"
                    tabButton s Owners "Owners"
                ]
            Html.div [ attr.className "rdt-spacer" ]
            Html.span
                [
                    attr.className "rdt-stats"
                    Html.text (fun () ->
                        s.Tick.Value |> ignore
                        s.Collected.Value |> ignore

                        string (Debug.updates ()).Length
                        + " updates · "
                        + string (Debug.nodes ()).Length
                        + " live nodes"
                    )
                ]
            Html.span
                [
                    attr.id "rdt-pick"
                    attr.style "display:contents"
                    toggleButton
                        s.Picking
                        "Pick an element on the page to inspect its bindings (Esc to cancel)"
                        "⌖ Pick"
                ]
            toggleButton s.Flash "Outline the elements that each update writes to" "✦ Flash"
            Html.button
                [
                    attr.className "rdt-btn"
                    attr.toggleClass ("rdt-rec", (fun () -> s.Recording.Value))
                    pressed (fun () -> s.Recording.Value)
                    attr.title "Pause or resume recording"
                    attr.aria ("label", "Recording")
                    on.click (fun _ -> s.Recording.Value <- not s.Recording.Value)
                    Html.text (fun () ->
                        if s.Recording.Value then
                            "● Recording"
                        else
                            "○ Recording"
                    )
                ]
            toggleButton s.Background "Keep recording while the panel is closed" "While closed"
            toggleButton s.Dock "Reserve space for the panel at the bottom of the page" "Dock"
            Html.button
                [
                    attr.className "rdt-btn"
                    attr.title "Theme: system, light or dark"
                    on.click (fun _ ->
                        s.Theme.Value <-
                            match s.Theme.Value with
                            | System -> Light
                            | Light -> Dark
                            | Dark -> System
                    )
                    Html.text (fun () ->
                        match s.Theme.Value with
                        | System -> "◐ System"
                        | Light -> "☀ Light"
                        | Dark -> "☾ Dark"
                    )
                ]
            Html.button
                [
                    attr.className "rdt-btn"
                    attr.title "Forget the recorded updates"
                    on.click (fun _ ->
                        Debug.clear ()
                        Layout.resetCache ()

                        Signal.batch (fun () ->
                            s.SelectedUpdate.Value <- -1
                            s.SelectedTask.Value <- -1
                            s.SelectedNode.Value <- -1
                            s.Gaps.Value <- []
                            s.Follow.Value <- true
                            s.Tick.Value <- s.Tick.Value + 1
                        )
                    )
                    Html.text "Clear"
                ]
            Html.button
                [
                    attr.className "rdt-btn"
                    attr.title "Close (Alt+Shift+D)"
                    attr.aria ("label", "Close")
                    on.click (fun _ -> s.Open.Value <- false)
                    Html.text "✕"
                ]
        ]

let private resizer (s: State) =
    let mutable onMove: Glutinum.Web.Event -> unit = ignore
    let mutable onUp: Glutinum.Web.Event -> unit = ignore

    let setHeight (h: float) =
        s.Height.Value <- max 160.0 (min (Page.innerHeight () - 60.0) h)

    Html.div
        [
            attr.className "rdt-resize"
            attr.role "separator"
            attr.aria ("orientation", "horizontal")
            attr.aria ("label", "Panel height")
            attr.custom ("aria-valuenow", fun () -> sprintf "%.0f" s.Height.Value)
            attr.custom ("aria-valuemin", "160")
            attr.custom (
                "aria-valuemax",
                fun () ->
                    s.Height.Value |> ignore
                    sprintf "%.0f" (Page.innerHeight () - 60.0)
            )
            attr.tabIndex 0
            on.keyDown (fun event ->
                let target =
                    match event.key with
                    | "ArrowUp" -> Some(s.Height.Value + 24.0)
                    | "ArrowDown" -> Some(s.Height.Value - 24.0)
                    | "PageUp" -> Some(s.Height.Value + 120.0)
                    | "PageDown" -> Some(s.Height.Value - 120.0)
                    | "Home" -> Some 160.0
                    | "End" -> Some(Page.innerHeight ())
                    | _ -> None

                match target with
                | Some h ->
                    event.preventDefault ()
                    setHeight h
                    Page.save "rdt-height" (string s.Height.Value)
                | None -> ()
            )
            on.mouseDown (fun event ->
                event.preventDefault ()

                onMove <- fun e -> setHeight (Page.innerHeight () - Page.clientY e)

                onUp <-
                    fun _ ->
                        Page.unlistenCapture "mousemove" onMove
                        Page.unlistenCapture "mouseup" onUp
                        Page.save "rdt-height" (string s.Height.Value)

                Page.listenCapture "mousemove" onMove
                Page.listenCapture "mouseup" onUp
            )
        ]

let private onKey (s: State) (event: Glutinum.Web.KeyboardEvent) =
    let target = box event.target
    let key = event.key

    match key with
    | "Escape" when not (isNull (Page.dataOf target "data-rdt-search")) && s.Search.Value <> "" ->
        Page.swallow event
        s.Search.Value <- ""
    | "Escape" ->
        Page.swallow event
        s.Open.Value <- false
    | "ArrowRight"
    | "ArrowLeft" when Page.dataOf target "role" = "tab" ->
        let order =
            [|
                Updates
                Graph
                Owners
            |]

        let i = order |> Array.findIndex (fun t -> t = s.Tab.Value)

        let next =
            order.[(i
                    + (if key = "ArrowRight" then
                           1
                       else
                           order.Length - 1)) % order.Length]

        Page.swallow event
        s.Tab.Value <- next
        Page.animationFrame (fun () -> Page.focusById (tabId next))
    | "o"
    | "O" when not event.ctrlKey && not event.metaKey && not event.altKey ->
        let role = Page.dataOf target "role"

        if
            (role = "button" || role = "option" || role = "treeitem")
            && Page.clickInside target ".rdt-link"
        then
            Page.swallow event
    | "Enter"
    | " " ->
        let role = Page.dataOf target "role"
        let tag = (unbox<Glutinum.Web.Element> target).tagName

        if tag <> "BUTTON" && (role = "button" || role = "option" || role = "treeitem") then
            Page.swallow event
            Page.click target
    | "ArrowDown"
    | "ArrowUp"
    | "Home"
    | "End" ->
        let isSearch = not (isNull (Page.dataOf target "data-rdt-search"))

        let list =
            if isSearch then
                if key = "ArrowDown" then
                    match Page.closest target ".rdt-side" with
                    | null -> null
                    | side ->
                        box (
                            (unbox<Glutinum.Web.Element> side).querySelector ".rdt-list"
                            |> Option.toObj
                        )
                else
                    null
            else
                Page.closest target ".rdt-list"

        if Page.moveFocus list key then
            Page.swallow event
    | "ArrowRight"
    | "ArrowLeft" ->
        match Page.dataOf target "data-scope" with
        | null when key = "ArrowLeft" && Page.dataOf target "role" = "treeitem" ->
            Page.swallow event
            Page.focusParentTreeItem target
        | null -> ()
        | scope ->
            let id = int scope
            Page.swallow event

            if key = "ArrowRight" then
                s.Expanded.Value <- s.Expanded.Value.Add id
                Page.animationFrame (fun () -> Page.focusScope id)
            elif s.Expanded.Value.Contains id then
                s.Expanded.Value <- s.Expanded.Value.Remove id
                Page.animationFrame (fun () -> Page.focusScope id)
            else
                Page.focusParentTreeItem target
    | _ -> ()

let view (s: State) () =
    Layout.onBrief <- requestName
    picker s
    let mutable searchTimer = -1.0

    Signal.subscribe
        (fun (search: string) ->
            Page.cancelLater searchTimer

            if search = "" then
                s.Query.Value <- ""
            else
                searchTimer <- Page.later 100 (fun () -> s.Query.Value <- search)
        )
        s.Search
    |> ignore

    let mutable listTickPending = false

    Signal.subscribe
        (fun (_: int) ->
            if not listTickPending then
                listTickPending <- true

                Page.later
                    1000
                    (fun () ->
                        listTickPending <- false
                        Debug.mute (fun () -> s.ListTick.Value <- s.ListTick.Value + 1)
                    )
                |> ignore
        )
        s.Tick
    |> ignore

    let mutable rendered = false
    Page.animationFrame (fun () -> rendered <- true)

    Html.div
        [
            Html.show (
                (fun () -> not s.Open.Value),
                fun () ->
                    Html.button
                        [
                            attr.id "ripple-devtools-launcher"
                            attr.title "Ripple devtools (Alt+Shift+D)"
                            attr.ref (fun element ->
                                Page.animationFrame (fun () ->
                                    if
                                        rendered
                                        && Page.focusIsLost ()
                                        && not (Page.restoreFocus ())
                                    then
                                        element.focus ()
                                )
                            )
                            on.click (fun _ -> s.Open.Value <- true)
                            Html.text "◎ Ripple"
                        ]
            )
            Html.show (
                (fun () -> s.Open.Value),
                fun () ->
                    Html.div
                        [
                            attr.className "rdt-panel"
                            attr.role "region"
                            attr.aria ("label", "Ripple devtools")
                            attr.tabIndex -1
                            attr.ref (fun element ->
                                if rendered then
                                    Page.rememberFocus ()
                                    Page.focusSoon element
                            )
                            on.keyDown (onKey s)
                            attr.style (fun () -> sprintf "height:%.0fpx" s.Height.Value)
                            resizer s
                            header s
                            Html.div
                                [
                                    attr.className "rdt-tabpanel"
                                    attr.id "rdt-tabpanel"
                                    attr.role "tabpanel"
                                    attr.custom ("aria-labelledby", fun () -> tabId s.Tab.Value)
                                    Html.dynamic (fun () ->
                                        match s.Tab.Value with
                                        | Updates -> updatesTab s (inspector s)
                                        | Graph -> graphTab s (inspector s)
                                        | Owners -> ownersTab s (inspector s)
                                    )
                                ]
                        ]
            )
        ]
