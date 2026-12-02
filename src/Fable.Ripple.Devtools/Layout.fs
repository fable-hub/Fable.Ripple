module internal Fable.Ripple.Devtools.Layout

open System.Collections.Generic
open Fable.Ripple

type Status =
    | Trigger = 0
    | Written = 1
    | Changed = 2
    | Unchanged = 3
    | Ran = 4
    | Initial = 5
    | Idle = 6
    | Threw = 7
    | Focus = 8
    | More = 9
    | Recent = 10

type EdgeKind =
    | Read = 0
    /// From the cause of an update to the write it made.
    | Trigger = 1
    /// From an effect to the source it wrote.
    | EffectWrite = 2
    /// From a run to the first run of a node it created.
    | Built = 3

type Box =
    {
        Key: int
        Ids: int[]
        Kind: int
        Title: string
        Detail: string
        Meta: string
        Status: Status
        Order: int
        Layer: int
        mutable Row: int
        Target: obj
        Location: string
        WriteLocation: string
        Time: string
    }

type Edge =
    {
        From: int
        To: int
        Kind: EdgeKind
    }

type Layout =
    {
        Boxes: Box[]
        Edges: Edge[]
        Columns: int
        Rows: int
    }

let maxRowsPerLayer = 40

let mutable private briefs = Dictionary<int, DebugBrief option>()
let mutable private previousBriefs = Dictionary<int, DebugBrief option>()

/// Called with every brief the layouts read, so the panel can resolve its name.
let mutable onBrief: DebugBrief -> unit = ignore

let private knownLabels = Dictionary<int, string>()

let private briefOf (id: int) =
    match briefs.TryGetValue id with
    | true, b -> b
    | _ ->
        let b =
            match previousBriefs.TryGetValue id with
            | true, b -> b
            | _ -> Debug.brief id

        match b with
        | Some brief ->
            onBrief brief

            if knownLabels.Count > 100000 then
                knownLabels.Clear()

            knownLabels.[id] <- brief.Label
        | None -> ()

        briefs.[id] <- b
        b

/// The label node `id` had when a layout last read it. Still answers once the node is gone.
let knownLabel (id: int) : string option =
    match knownLabels.TryGetValue id with
    | true, label -> Some label
    | _ -> None

let private nextGeneration () =
    previousBriefs <- briefs
    briefs <- Dictionary()

let resetCache () =
    briefs.Clear()
    previousBriefs.Clear()

let labelKey (brief: DebugBrief) =
    if brief.IsNamed then
        "n:" + brief.Label
    elif not (isNull brief.Binding) then
        "b:" + brief.Binding + "@" + brief.Tag
    else
        "k:" + string (int brief.Kind) + "@" + brief.Site

let formatMs (ms: float) =
    if ms < 1.0 then
        (System.Math.Round(ms, 2)).ToString() + " ms"
    else
        (System.Math.Round(ms, 1)).ToString() + " ms"

/// `before → after`, cut to start a little before the first difference when both
/// share a long prefix, so the change stays visible.
let change (before: string) (after: string) =
    let mutable i = 0

    while i < before.Length && i < after.Length && before.[i] = after.[i] do
        i <- i + 1

    if i > 24 then
        let start = i - 12
        "…" + before.Substring start + " → …" + after.Substring start
    else
        before + " → " + after

let describeStep (step: DebugStep) =
    match step.Kind with
    | DebugStepKind.Write -> change step.Before step.After
    | DebugStepKind.Evaluate when step.After = "threw" -> "threw"
    | DebugStepKind.Evaluate when not step.Changed -> "unchanged: " + step.After
    | DebugStepKind.Evaluate when step.Before = "" -> step.After
    | DebugStepKind.Evaluate -> change step.Before step.After
    | _ when step.After = "threw" -> "threw"
    | _ when step.After = "" -> "ran"
    | _ -> "wrote " + step.After

let private statusOf (update: DebugUpdate) (step: DebugStep) =
    match step.Kind with
    | DebugStepKind.Write -> Status.Written
    | _ when step.After = "threw" -> Status.Threw
    | DebugStepKind.Evaluate when not step.Changed -> Status.Unchanged
    | DebugStepKind.Evaluate when step.Before = "" -> Status.Initial
    | DebugStepKind.Evaluate -> Status.Changed
    | _ when step.CauseId < 0 && update.IsMount -> Status.Initial
    | _ -> Status.Ran

let private arrange (boxes: ResizeArray<Box>) (edges: ResizeArray<Edge>) =
    let parents = Dictionary<int, ResizeArray<int>>()

    for e in edges do
        match parents.TryGetValue e.To with
        | true, list -> list.Add e.From
        | _ -> parents.[e.To] <- ResizeArray [ e.From ]

    let byKey = Dictionary<int, Box>()

    for b in boxes do
        byKey.[b.Key] <- b

    let layers =
        boxes |> Seq.map (fun b -> b.Layer) |> Seq.distinct |> Seq.sort |> Seq.toArray

    let mutable rows = 0

    for layer in layers do
        let inLayer =
            boxes
            |> Seq.filter (fun b -> b.Layer = layer)
            |> Seq.map (fun b ->
                let anchor =
                    match parents.TryGetValue b.Key with
                    | true, ps ->
                        let placed =
                            ps
                            |> Seq.choose (fun p ->
                                match byKey.TryGetValue p with
                                | true, pb when pb.Layer < layer -> Some(float pb.Row)
                                | _ -> None
                            )
                            |> Seq.toArray

                        if placed.Length = 0 then
                            1e9
                        else
                            Array.average placed
                    | _ -> 1e9

                b, anchor
            )
            |> Seq.sortBy (fun (b, anchor) -> anchor, b.Order)
            |> Seq.toArray

        inLayer |> Array.iteri (fun i (b, _) -> b.Row <- i)
        rows <- max rows inLayer.Length

    rows

let private finish (boxes: ResizeArray<Box>) (edges: ResizeArray<Edge>) =
    let rows = arrange boxes edges

    {
        Boxes = boxes.ToArray()
        Edges = edges.ToArray()
        Columns = (boxes |> Seq.map (fun b -> b.Layer) |> Seq.fold max 0) + 1
        Rows = rows
    }

let private capLayers (boxes: ResizeArray<Box>) (edges: ResizeArray<Edge>) (nextKey: int ref) =
    let byLayer = boxes |> Seq.groupBy (fun b -> b.Layer) |> Seq.toArray

    for layer, inLayer in byLayer do
        let inLayer = inLayer |> Seq.sortBy (fun b -> b.Order) |> Seq.toArray

        if inLayer.Length > maxRowsPerLayer then
            let dropped = inLayer.[maxRowsPerLayer - 1 ..]
            let droppedKeys = HashSet(dropped |> Seq.map (fun b -> b.Key))

            for b in dropped do
                boxes.Remove b |> ignore

            edges.RemoveAll(fun e -> droppedKeys.Contains e.From || droppedKeys.Contains e.To)
            |> ignore

            let count = dropped |> Array.sumBy (fun b -> b.Ids.Length)

            boxes.Add
                {
                    Key = nextKey.Value
                    Ids = dropped |> Array.collect (fun b -> b.Ids)
                    Kind = -1
                    Title = string dropped.Length + " more groups"
                    Detail = string count + " nodes"
                    Meta = ""
                    Status = Status.More
                    Order = (dropped |> Array.map (fun b -> b.Order) |> Array.min)
                    Layer = layer
                    Row = 0
                    Target = null
                    Location = ""
                    WriteLocation = ""
                    Time = ""
                }

            nextKey.Value <- nextKey.Value + 1

let merge (updates: DebugUpdate[]) : DebugUpdate =
    let first = updates.[0]
    let steps = ResizeArray<DebugStep>()
    let created = ResizeArray<int>()
    let disposed = ResizeArray<int>()

    for u in updates do
        for step in u.Steps do
            steps.Add
                { step with
                    Order = steps.Count
                }

        created.AddRange u.Created
        disposed.AddRange u.Disposed

    { first with
        Steps = steps.ToArray()
        Created = created.ToArray()
        Disposed = disposed.ToArray()
        Duration = updates |> Array.sumBy (fun u -> u.Duration)
        Dropped = updates |> Array.sumBy (fun u -> u.Dropped)
        ScopesCreated = updates |> Array.sumBy (fun u -> u.ScopesCreated)
        ScopesDisposed = updates |> Array.sumBy (fun u -> u.ScopesDisposed)
        IsMount = false
    }

let flow (update: DebugUpdate) : Layout =
    nextGeneration ()
    let steps = update.Steps
    let last = Dictionary<int, DebugStep>()
    let first = Dictionary<int, int>()
    let time = Dictionary<int, float>()
    let ids = ResizeArray<int>()

    for s in steps do
        if not (first.ContainsKey s.NodeId) then
            first.[s.NodeId] <- s.Order
            ids.Add s.NodeId

        last.[s.NodeId] <- s

        time.[s.NodeId] <-
            (match time.TryGetValue s.NodeId with
             | true, t -> t
             | _ -> 0.0)
            + (if s.Depth = 0 || s.Kind = DebugStepKind.Run then
                   s.Duration
               else
                   0.0)

    let triggerParent = -1
    let noParent = -2

    // Runs are recorded when they start, so the run one level up is the latest one before.
    let builtBy = Dictionary<int, int>()
    let created = HashSet<int>(update.Created)
    let atDepth = Dictionary<int, int>()

    for s in steps do
        if s.Kind <> DebugStepKind.Write then
            if s.CauseId < 0 && s.Depth > 0 && created.Contains s.NodeId then
                match atDepth.TryGetValue(s.Depth - 1) with
                | true, opener when opener <> s.NodeId && not (builtBy.ContainsKey s.NodeId) ->
                    builtBy.[s.NodeId] <- opener
                | _ -> ()

            atDepth.[s.Depth] <- s.NodeId

    let parentOf (id: int) =
        let s = last.[id]

        if s.Kind = DebugStepKind.Write then
            if s.WriterId >= 0 && last.ContainsKey s.WriterId then
                s.WriterId, true
            else
                triggerParent, true
        elif s.CauseId >= 0 && s.CauseId <> id && last.ContainsKey s.CauseId then
            s.CauseId, false
        else
            match builtBy.TryGetValue id with
            | true, opener when last.ContainsKey opener -> opener, false
            | _ -> noParent, false

    let layers = Dictionary<int, int>()
    let visiting = HashSet<int>()

    // Iterative: a causal chain can be thousands of steps deep.
    let layerOf (id: int) =
        let chain = ResizeArray<int>()
        let mutable cursor = id
        let mutable baseLayer = -1

        while baseLayer < 0 do
            if cursor < 0 then
                baseLayer <- 0
            else
                match layers.TryGetValue cursor with
                | true, l -> baseLayer <- l
                | _ when not (visiting.Add cursor) -> baseLayer <- 1
                | _ ->
                    chain.Add cursor
                    cursor <- fst (parentOf cursor)

        let mutable l = baseLayer

        for i in chain.Count - 1 .. -1 .. 0 do
            l <- l + 1
            layers.[chain.[i]] <- l
            visiting.Remove chain.[i] |> ignore

        if chain.Count = 0 then
            baseLayer
        else
            l

    for id in ids do
        layerOf id |> ignore

    let boxes = ResizeArray<Box>()
    let edges = ResizeArray<Edge>()
    let nextKey = ref 1
    let groupOf = Dictionary<int, int>()
    let groups = Dictionary<string, ResizeArray<int>>()
    let groupOrder = ResizeArray<string>()
    let groupIndex = Dictionary<string, int>()

    let hasTrigger =
        not update.IsMount
        || (steps |> Array.exists (fun s -> s.Kind = DebugStepKind.Write && s.WriterId < 0))

    if hasTrigger then
        boxes.Add
            {
                Key = 0
                Ids = [||]
                Kind = -1
                Title = update.Trigger
                Detail = ""
                Meta = ""
                Status = Status.Trigger
                Order = -1
                Layer = 0
                Row = 0
                Target = null
                Location = update.TriggerLocation
                WriteLocation = ""
                Time = ""
            }

    groupOf.[triggerParent] <- 0

    let sorted = ids |> Seq.sortBy (fun id -> layers.[id], first.[id]) |> Seq.toArray

    for id in sorted do
        let parent, _ = parentOf id

        let parentGroup =
            match groupOf.TryGetValue parent with
            | true, g -> g
            | _ -> -2

        let step = last.[id]

        let label =
            match briefOf id with
            | Some b -> labelKey b
            | None -> "d:" + string (int step.Kind)

        let key =
            string layers.[id]
            + "|"
            + string parentGroup
            + "|"
            + string (int step.Kind)
            + "|"
            + string (int (statusOf update step))
            + "|"
            + label

        match groups.TryGetValue key with
        | true, list -> list.Add id
        | _ ->
            groups.[key] <- ResizeArray [ id ]
            groupIndex.[key] <- groupOrder.Count
            groupOrder.Add key

        groupOf.[id] <- -(groupIndex.[key] + 1000)

    let keyOfGroup = Dictionary<string, int>()

    for key in groupOrder do
        let members = groups.[key]
        let id0 = members.[0]
        let step = last.[id0]
        let brief = briefOf id0
        let boxKey = nextKey.Value
        nextKey.Value <- boxKey + 1
        keyOfGroup.[key] <- boxKey

        for id in members do
            groupOf.[id] <- boxKey

        let title =
            let name =
                match brief with
                | Some b -> b.Label
                | None ->
                    match knownLabel id0 with
                    | Some label -> label + " (disposed)"
                    | None -> "#" + string id0 + " (disposed)"

            if members.Count > 1 then
                name + "  ×" + string members.Count
            else
                name

        let detail =
            if members.Count = 1 then
                describeStep step
            else
                let changedValues =
                    members
                    |> Seq.map (fun id -> describeStep last.[id])
                    |> Seq.distinct
                    |> Seq.truncate 2
                    |> Seq.toArray

                if changedValues.Length = 1 then
                    changedValues.[0]
                else
                    changedValues.[0] + ", …"

        let total = members |> Seq.sumBy (fun id -> time.[id])

        boxes.Add
            {
                Key = boxKey
                Ids = members.ToArray()
                Kind =
                    match brief with
                    | Some b -> int b.Kind
                    | None ->
                        if step.Kind = DebugStepKind.Run then
                            2
                        elif step.Kind = DebugStepKind.Evaluate then
                            1
                        else
                            0
                Title = title
                Detail = detail
                Meta =
                    match brief with
                    | Some b when members.Count = 1 && step.Kind <> DebugStepKind.Run -> b.Site
                    | _ -> ""
                Status = statusOf update step
                Order = members |> Seq.map (fun id -> first.[id]) |> Seq.min
                Layer = layers.[id0]
                Row = 0
                Target =
                    match brief with
                    | Some b -> b.Target
                    | None -> null
                Location =
                    match brief with
                    | Some b when step.Kind <> DebugStepKind.Run -> b.Location
                    | _ -> ""
                WriteLocation =
                    if step.Kind = DebugStepKind.Write then
                        match
                            members
                            |> Seq.map (fun id -> last.[id].Location)
                            |> Seq.distinct
                            |> Seq.toArray
                        with
                        | [| location |] -> location
                        | _ -> ""
                    else
                        ""
                Time =
                    if total < 0.01 then
                        ""
                    else
                        formatMs total
            }

    let seen = HashSet<string>()

    for id in sorted do
        let parent, isWrite = parentOf id

        if parent <> noParent && (parent <> triggerParent || hasTrigger) then
            let fromKey = groupOf.[parent]
            let toKey = groupOf.[id]
            let pair = string fromKey + ">" + string toKey

            if seen.Add pair then
                edges.Add
                    {
                        From = fromKey
                        To = toKey
                        Kind =
                            if not isWrite then
                                match builtBy.TryGetValue id with
                                | true, opener when opener = parent -> EdgeKind.Built
                                | _ -> EdgeKind.Read
                            elif parent = triggerParent then
                                EdgeKind.Trigger
                            else
                                EdgeKind.EffectWrite
                    }

    capLayers boxes edges nextKey

    if update.Disposed.Length > 0 || update.ScopesDisposed > 0 then
        boxes.Add
            {
                Key = nextKey.Value
                Ids = update.Disposed
                Kind = -1
                Title = "disposed  ×" + string update.Disposed.Length
                Detail =
                    if update.ScopesDisposed = 0 then
                        ""
                    elif update.ScopesDisposed = 1 then
                        "1 scope"
                    else
                        string update.ScopesDisposed + " scopes"
                Meta = ""
                Status = Status.More
                Order = System.Int32.MaxValue
                Layer = 0
                Row = 0
                Target = null
                Location = ""
                WriteLocation = ""
                Time = ""
            }

        nextKey.Value <- nextKey.Value + 1

    finish boxes edges

let neighborhood (center: int) (latestUpdate: int) : Layout =
    nextGeneration ()
    let nodes = Dictionary<int, DebugNode>()

    let load (id: int) =
        match nodes.TryGetValue id with
        | true, n -> Some n
        | _ ->
            match Debug.node id with
            | Some n ->
                nodes.[id] <- n
                Some n
            | None -> None

    let upstream = HashSet<int>()
    let queue = Queue<int>()
    queue.Enqueue center
    upstream.Add center |> ignore

    while queue.Count > 0 && upstream.Count < 80 do
        let id = queue.Dequeue()

        match load id with
        | Some n ->
            for s in n.Sources do
                if upstream.Add s then
                    queue.Enqueue s
        | None -> ()

    let downstream = HashSet<int>()
    let mutable frontier = [ center ]
    let mutable omitted = 0

    for _ in 1..2 do
        let next = ResizeArray<int>()

        for id in frontier do
            match load id with
            | Some n ->
                for o in n.Observers do
                    if not (upstream.Contains o) && not (downstream.Contains o) then
                        if downstream.Count < 400 then
                            downstream.Add o |> ignore
                            next.Add o
                        else
                            omitted <- omitted + 1
            | None -> ()

        frontier <- List.ofSeq next

    let all =
        Seq.append upstream downstream
        |> Seq.filter (fun id -> (load id).IsSome)
        |> Seq.toArray

    let inSet = HashSet(all)
    let layers = Dictionary<int, int>()
    let visiting = HashSet<int>()

    let rec layerOf (id: int) =
        match layers.TryGetValue id with
        | true, l -> l
        | _ ->
            if not (visiting.Add id) then
                0
            else
                let n = nodes.[id]
                let parents = n.Sources |> Array.filter inSet.Contains

                let l =
                    if parents.Length = 0 then
                        0
                    else
                        1 + (parents |> Array.map layerOf |> Array.max)

                visiting.Remove id |> ignore
                layers.[id] <- l
                l

    for id in all do
        layerOf id |> ignore

    let boxes = ResizeArray<Box>()
    let edges = ResizeArray<Edge>()
    let boxOf = Dictionary<int, int>()
    let groups = Dictionary<string, ResizeArray<int>>()
    let groupKeys = ResizeArray<string>()

    for id in all |> Array.sortBy (fun id -> layers.[id], id) do
        let n = nodes.[id]

        let key =
            if upstream.Contains id then
                "u" + string id
            else
                let parents =
                    n.Sources
                    |> Array.filter inSet.Contains
                    |> Array.map string
                    |> String.concat ","

                let label =
                    match briefOf id with
                    | Some b -> labelKey b
                    | None -> string id

                "d"
                + string layers.[id]
                + "|"
                + label
                + "|"
                + (if downstream.Count > 30 then
                       ""
                   else
                       parents)

        match groups.TryGetValue key with
        | true, list -> list.Add id
        | _ ->
            groups.[key] <- ResizeArray [ id ]
            groupKeys.Add key

    let mutable nextKey = 1

    for key in groupKeys do
        let members = groups.[key]
        let n = nodes.[members.[0]]
        let boxKey = nextKey
        nextKey <- nextKey + 1

        for id in members do
            boxOf.[id] <- boxKey

        let ranRecently =
            members
            |> Seq.exists (fun id -> nodes.[id].LastUpdate = latestUpdate && latestUpdate >= 0)

        boxes.Add
            {
                Key = boxKey
                Ids = members.ToArray()
                Kind = int n.Kind
                Title =
                    if members.Count > 1 then
                        n.Label + "  ×" + string members.Count
                    else
                        n.Label
                Detail =
                    if n.Kind = DebugNodeKind.Effect then
                        (if n.Runs = 1 then
                             "ran once"
                         else
                             "ran " + string n.Runs + " times")
                    else
                        n.Value
                Meta =
                    if members.Count = 1 && n.Site <> "" then
                        n.Site
                    else
                        ""
                Status =
                    if members.Contains center then
                        Status.Focus
                    elif ranRecently then
                        Status.Recent
                    else
                        Status.Idle
                Order = layers.[members.[0]]
                Layer = layers.[members.[0]]
                Row = 0
                Target = n.Target
                Location =
                    if members.Count = 1 then
                        n.Location
                    else
                        ""
                WriteLocation = ""
                Time = ""
            }

    let seen = HashSet<string>()

    for id in all do
        for s in nodes.[id].Sources do
            if inSet.Contains s then
                let pair = string boxOf.[s] + ">" + string boxOf.[id]

                if boxOf.[s] <> boxOf.[id] && seen.Add pair then
                    edges.Add
                        {
                            From = boxOf.[s]
                            To = boxOf.[id]
                            Kind = EdgeKind.Read
                        }

    if omitted > 0 then
        boxes.Add
            {
                Key = nextKey
                Ids = [||]
                Kind = -1
                Title = string omitted + " more observers"
                Detail = "not shown"
                Meta = ""
                Status = Status.More
                Order = 0
                Layer = (layers.Values |> Seq.fold max 0)
                Row = 0
                Target = null
                Location = ""
                WriteLocation = ""
                Time = ""
            }

    let nextRef = ref (nextKey + 1)
    capLayers boxes edges nextRef
    finish boxes edges
