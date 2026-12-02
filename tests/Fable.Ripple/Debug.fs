module Fable.Ripple.Tests.Debug

open Scriptorium.Nib.Assertion

open type Scriptorium.Quill.Test
open Scriptorium.Quill.Prelude

open Fable.Core.JsInterop
open Fable.Ripple

let private fresh () =
    Debug.reset ()
    Debug.enable ()

let private last () =
    Debug.settle ()
    let all = Debug.updates ()
    all.[all.Length - 1]

[<Fable.Core.Emit("({ get boom() { throw new Error('boom') } })")>]
let private throwingGetter () : obj = Fable.Core.Util.jsNative

let private siteAt (line: int) : obj =
    createObj [ "stack" ==> ("Error\n    at view (/app/View.fs.js:" + string line + ":1)") ]

[<Fable.Core.Emit("(() => { const v8 = process.getBuiltinModule('v8'); v8.setFlagsFromString('--expose-gc'); process.getBuiltinModule('vm').runInNewContext('gc')(); })()")>]
let private collectGarbage () : unit = Fable.Core.Util.jsNative

[<Fable.Core.Emit("(() => { const warn = console.warn; const calls = []; console.warn = (...args) => calls.push(args.join(' ')); try { $0() } finally { console.warn = warn } return calls })()")>]
let private warningsOf (fn: unit -> unit) : string[] = Fable.Core.Util.jsNative

let private stepsOf (update: DebugUpdate) (id: int) =
    update.Steps |> Seq.filter (fun s -> s.NodeId = id) |> Seq.toList

let tests =
    testSequenced (
        "Debug",
        [
            test (
                "autorun warns when its body reads no signal on its first run",
                fun _ ->
                    let ready = Var.create false
                    let mutable initialised = false

                    let warnings =
                        warningsOf (fun () ->
                            Signal.autorun (fun () ->
                                if initialised then
                                    ready.Value |> ignore
                            )
                        )

                    assertThat warnings.Length (isEqualTo 1)
                    assertThat (warnings.[0].StartsWith "Signal.autorun:") (isEqualTo true)
            )

            test (
                "autorun does not warn when its body reads a signal, and the binding variant never warns",
                fun _ ->
                    let ready = Var.create false

                    let warnings =
                        warningsOf (fun () ->
                            Signal.autorun (fun () -> ready.Value |> ignore)
                            Signal.autorunKept ignore |> ignore
                        )

                    assertThat warnings.Length (isEqualTo 0)
            )

            test (
                "a write records the write, the recomputation and the effect, with their causes",
                fun _ ->
                    fresh ()
                    let count = Var.create 1 |> Debug.name "count"
                    let doubled = Signal.map (fun x -> x * 2) count |> Debug.name "doubled"
                    let effect = Signal.effect (fun () -> doubled.Value |> ignore)
                    Debug.settle ()

                    count.Value <- 5
                    let update = last ()

                    let countId = Debug.idOf count
                    let doubledId = Debug.idOf doubled
                    let effectId = Debug.idOf effect

                    let write = stepsOf update countId |> List.exactlyOne
                    assertThat write.Kind (isEqualTo DebugStepKind.Write)
                    assertThat (write.Before, write.After) (isEqualTo ("1", "5"))

                    let evaluation = stepsOf update doubledId |> List.exactlyOne
                    assertThat evaluation.CauseId (isEqualTo countId)
                    assertThat evaluation.Changed (isEqualTo true)
                    assertThat (evaluation.Before, evaluation.After) (isEqualTo ("2", "10"))

                    let run = stepsOf update effectId |> List.exactlyOne
                    assertThat run.Kind (isEqualTo DebugStepKind.Run)
                    assertThat run.CauseId (isEqualTo doubledId)
                    Debug.disable ()
            )

            test (
                "the cutoff shows as an unchanged recomputation and the effect does not run",
                fun _ ->
                    fresh ()
                    let n = Var.create 2
                    let parity = Signal.map (fun x -> x % 2 = 0) n
                    let effect = Signal.effect (fun () -> parity.Value |> ignore)
                    Debug.settle ()

                    n.Value <- 4
                    let update = last ()

                    let evaluation = stepsOf update (Debug.idOf parity) |> List.exactlyOne
                    assertThat evaluation.Changed (isEqualTo false)
                    assertThat (stepsOf update (Debug.idOf effect)) (isEqualTo [])
                    Debug.disable ()
            )

            test (
                "a batch is one update with every write",
                fun _ ->
                    fresh ()
                    let a = Var.create 1
                    let b = Var.create 1
                    let sum = Signal.map2 (+) a b
                    Signal.effect (fun () -> sum.Value |> ignore) |> ignore
                    Debug.settle ()
                    let before = (Debug.updates ()).Length

                    Signal.batch (fun () ->
                        a.Value <- 2
                        b.Value <- 3
                    )

                    let update = last ()
                    assertThat ((Debug.updates ()).Length - before) (isEqualTo 1)

                    let writes =
                        update.Steps
                        |> Seq.filter (fun s -> s.Kind = DebugStepKind.Write)
                        |> Seq.length

                    assertThat writes (isEqualTo 2)
                    assertThat (stepsOf update (Debug.idOf sum)).Length (isEqualTo 1)
                    Debug.disable ()
            )

            test (
                "why walks from the effect back to the write, through the writer effect",
                fun _ ->
                    fresh ()
                    let input = Var.create 0 |> Debug.name "input"
                    let mirror = Var.create 0 |> Debug.name "mirror"
                    Signal.effect (fun () -> mirror.Value <- input.Value) |> ignore
                    let shown = Signal.map string mirror
                    let view = Signal.effect (fun () -> shown.Value |> ignore)
                    Debug.settle ()

                    input.Value <- 7
                    Debug.settle ()

                    match Debug.why (Debug.idOf view) with
                    | None -> failwith "no chain"
                    | Some(_, steps) ->
                        let labels =
                            steps
                            |> List.map (fun s ->
                                match Debug.node s.NodeId with
                                | Some n -> n.Label
                                | None -> "?"
                            )

                        assertThat
                            labels
                            (isEqualTo
                                [
                                    "input"
                                    "effect in Body"
                                    "mirror"
                                    "computed in Body"
                                    "effect in Body"
                                ])

                    Debug.disable ()
            )

            test (
                "muted nodes are hidden and their writes record nothing",
                fun _ ->
                    fresh ()
                    let hidden = Debug.mute (fun () -> Var.create 0)
                    let mirror = Debug.mute (fun () -> Signal.map id hidden)

                    Debug.mute (fun () -> Signal.effect (fun () -> mirror.Value |> ignore))
                    |> ignore

                    Debug.settle ()
                    let before = (Debug.updates ()).Length

                    hidden.Value <- 1
                    Debug.settle ()

                    assertThat (Debug.updates ()).Length (isEqualTo before)
                    assertThat (Debug.node (Debug.idOf hidden)) (isEqualTo None)
                    Debug.disable ()
            )

            test (
                "scopes list their nodes and children, and leave when disposed",
                fun _ ->
                    fresh ()
                    let source = Var.create 0

                    let _, outer =
                        Signal.root (fun () ->
                            Debug.nameScope "outer"
                            Signal.effect (fun () -> source.Value |> ignore) |> ignore

                            Signal.root (fun () ->
                                Debug.nameScope "inner"
                                Signal.computed (fun () -> source.Value + 1) |> ignore
                            )
                            |> ignore
                        )

                    let rootIds = Debug.rootScopes ()

                    let outerScope =
                        rootIds
                        |> Array.choose Debug.scope
                        |> Array.find (fun s -> s.Label = "outer")

                    assertThat outerScope.Nodes.Length (isEqualTo 1)

                    let inner = outerScope.Children |> Array.choose Debug.scope |> Array.exactlyOne
                    assertThat inner.Label (isEqualTo "inner")

                    outer.Dispose()

                    assertThat
                        (Debug.rootScopes ()
                         |> Array.choose Debug.scope
                         |> Array.exists (fun s -> s.Label = "outer"))
                        (isEqualTo false)

                    Debug.disable ()
            )

            test (
                "a value whose preview throws is still written",
                fun _ ->
                    fresh ()
                    let v = Var.create (obj ())
                    let value = throwingGetter ()
                    v.Value <- value
                    assertThat (obj.ReferenceEquals(v.Peek(), value)) (isEqualTo true)
                    Debug.disable ()
            )

            test (
                "a computed whose preview throws leaves no reader tracked",
                fun _ ->
                    fresh ()
                    let a = Var.create 0

                    let c =
                        Signal.map
                            (fun x ->
                                if x = 0 then
                                    obj ()
                                else
                                    throwingGetter ()
                            )
                            a

                    let _ = Signal.effect (fun () -> c.Value |> ignore)
                    a.Value <- 1
                    assertThat (Fable.Ripple.Internal.Tracking.observer ()).IsNone (isEqualTo true)
                    Debug.disable ()
            )

            test (
                "a selector reader records the selector as its cause",
                fun _ ->
                    fresh ()
                    let selected = Var.create 1
                    let isSelected = Signal.selector selected
                    let reader = Signal.effect (fun () -> isSelected 1 |> ignore)
                    Debug.settle ()

                    selected.Value <- 2
                    let update = last ()
                    let run = stepsOf update (Debug.idOf reader) |> List.exactlyOne
                    assertThat (run.CauseId >= 0) (isEqualTo true)

                    match Debug.why (Debug.idOf reader) with
                    | Some(_, steps) ->
                        assertThat (List.head steps).NodeId (isEqualTo (Debug.idOf selected))
                    | None -> failwith "no chain recorded"

                    Debug.disable ()
            )

            test (
                "a computed read after its write settled keeps the write as its cause",
                fun _ ->
                    fresh ()
                    let a = Var.create 1
                    let doubled = Signal.map (fun x -> x * 2) a
                    doubled.Value |> ignore
                    Debug.settle ()

                    a.Value <- 2
                    Debug.settle ()
                    doubled.Value |> ignore
                    let update = last ()
                    let evaluation = stepsOf update (Debug.idOf doubled) |> List.exactlyOne
                    assertThat evaluation.CauseId (isEqualTo (Debug.idOf a))
                    Debug.disable ()
            )

            test (
                "disabling inside a root does not leave the root open",
                fun _ ->
                    fresh ()

                    let _ =
                        Signal.root (fun () ->
                            Debug.nameScope "first"
                            Debug.disable ()
                        )

                    Debug.enable ()
                    let _ = Signal.root (fun () -> Debug.nameScope "second")

                    let second =
                        Debug.rootScopes ()
                        |> Array.choose Debug.scope
                        |> Array.tryFind (fun s -> s.Label = "second")

                    assertThat (second |> Option.map (fun s -> s.ParentId)) (isEqualTo (Some -1))
                    Debug.disable ()
            )

            test (
                "disabling inside a batch closes the update at the end of the batch",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let _ = Signal.effect (fun () -> a.Value |> ignore)
                    Debug.settle ()

                    Signal.batch (fun () ->
                        a.Value <- 1
                        Debug.disable ()
                    )

                    Debug.enable ()
                    a.Value <- 2
                    Debug.settle ()
                    let all = Debug.updates ()
                    let lastUpdate = all.[all.Length - 1]

                    assertThat
                        (lastUpdate.Steps |> Array.map (fun s -> s.Order))
                        (isEqualTo
                            [|
                                0
                                1
                            |])

                    Debug.disable ()
            )

            test (
                "a node created by a computed's run is in the computed's scope",
                fun _ ->
                    fresh ()
                    let src = Var.create 0
                    let mutable inner: Signal<int> = Unchecked.defaultof<_>

                    let c, _ =
                        Signal.root (fun () ->
                            Signal.computed (fun () ->
                                inner <- Signal.map id src
                                src.Value
                            )
                        )

                    let _, second = Signal.root (fun () -> c.Value |> ignore)

                    let scopeOf signal =
                        (Debug.node (Debug.idOf signal)).Value.ScopeId

                    assertThat (scopeOf inner) (isEqualTo (scopeOf c))
                    second.Dispose()
                    assertThat (Debug.node (Debug.idOf inner)).IsSome (isEqualTo true)
                    Debug.disable ()
            )

            test (
                "a root opened during a run is shown under the open scope, and outlives it",
                fun _ ->
                    fresh ()
                    let src = Var.create 0

                    let _, outer =
                        Signal.root (fun () ->
                            Debug.nameScope "outer"

                            Signal.autorun (fun () ->
                                src.Value |> ignore

                                Signal.root (fun () ->
                                    Debug.nameScope "inner"
                                    Signal.autorun (fun () -> src.Value |> ignore)
                                )
                                |> ignore
                            )
                        )

                    let outerScope =
                        Debug.rootScopes ()
                        |> Array.choose Debug.scope
                        |> Array.find (fun s -> s.Label = "outer")

                    let inner = outerScope.Children |> Array.choose Debug.scope |> Array.exactlyOne
                    assertThat inner.Label (isEqualTo "inner")
                    outer.Dispose()

                    let roots =
                        Debug.rootScopes ()
                        |> Array.choose Debug.scope
                        |> Array.map (fun s -> s.Label)

                    assertThat (Array.contains "inner" roots) (isEqualTo true)
                    Debug.disable ()
            )

            test (
                "a scope lists the nodes created by the runs of its effects",
                fun _ ->
                    fresh ()
                    let src = Var.create 0
                    let mutable made: Signal<int> = Unchecked.defaultof<_>

                    let _, root =
                        Signal.root (fun () ->
                            Debug.nameScope "owner"

                            Signal.autorun (fun () ->
                                made <- Signal.map id src
                                src.Value |> ignore
                            )
                        )

                    src.Value <- 1
                    let node = (Debug.node (Debug.idOf made)).Value
                    let scope = (Debug.scope node.ScopeId).Value
                    assertThat scope.Label (isEqualTo "owner")
                    assertThat (scope.Nodes |> Array.contains node.Id) (isEqualTo true)
                    root.Dispose()
                    Debug.disable ()
            )

            test (
                "nodes that exist at a reset are known again afterwards",
                fun _ ->
                    fresh ()
                    let a = Var.create 1
                    let _ = Signal.effect (fun () -> a.Value |> ignore)
                    Debug.settle ()
                    fresh ()

                    a.Value <- 2
                    let update = last ()

                    for step in update.Steps do
                        assertThat (Debug.node step.NodeId).IsSome (isEqualTo true)

                    Debug.disable ()
            )

            test (
                "disposing a root outside any update records a dispose update",
                fun _ ->
                    fresh ()
                    let src = Var.create 0

                    let _, root =
                        Signal.root (fun () -> Signal.autorun (fun () -> src.Value |> ignore))

                    Debug.settle ()

                    root.Dispose()
                    let update = last ()
                    assertThat update.Trigger (isEqualTo "dispose")
                    assertThat update.Disposed.Length (isEqualTo 1)
                    assertThat update.ScopesDisposed (isEqualTo 1)
                    Debug.disable ()
            )

            test (
                "a muted write to a visible source is not recorded as a mount",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let _ = Signal.effect (fun () -> a.Value |> ignore)
                    Debug.settle ()

                    Debug.mute (fun () -> a.Value <- 1)
                    let update = last ()
                    assertThat update.IsMount (isEqualTo false)
                    Debug.disable ()
            )

            test (
                "a node disposed while recording was off is not returned",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let effect = Signal.effect (fun () -> a.Value |> ignore)
                    let id = Debug.idOf effect
                    Debug.disable ()
                    effect.Dispose()
                    Debug.enable ()
                    assertThat (Debug.node id) (isEqualTo None)
                    Debug.disable ()
            )

            test (
                "the chain of a node can be read inside an older update",
                fun _ ->
                    fresh ()
                    let n = Var.create 2
                    let parity = Signal.map (fun x -> x % 2 = 0) n
                    let _ = Signal.effect (fun () -> parity.Value |> ignore)
                    Debug.settle ()

                    n.Value <- 4
                    let cutOff = last ()
                    n.Value <- 5
                    let flipped = last ()
                    let id = Debug.idOf parity

                    match Debug.whyIn cutOff id, Debug.why id with
                    | Some steps, Some(latest, _) ->
                        assertThat (List.last steps).Changed (isEqualTo false)
                        assertThat (List.head steps).NodeId (isEqualTo (Debug.idOf n))
                        assertThat latest.Id (isEqualTo flipped.Id)
                    | _ -> failwith "no chain recorded"

                    Debug.disable ()
            )

            test (
                "only the first writes of an update get a location",
                fun _ ->
                    fresh ()
                    let vars = Array.init 300 (fun _ -> Var.create 0)
                    Debug.settle ()

                    Signal.batch (fun () -> vars |> Array.iter (fun v -> v.Value <- 1))

                    let located =
                        (last ()).Steps
                        |> Array.filter (fun s -> s.Kind = DebugStepKind.Write && s.Location <> "")

                    assertThat located.Length (isEqualTo 200)
                    Debug.disable ()
            )

            test (
                "a write made by an effect while building turns the build into a write",
                fun _ ->
                    fresh ()
                    let src = Var.create 0
                    Debug.settle ()

                    Signal.root (fun () -> Signal.effect (fun () -> src.Value <- 42) |> ignore)
                    |> ignore

                    let update = last ()
                    assertThat update.IsMount (isEqualTo false)
                    assertThat (update.Trigger.StartsWith "write") (isEqualTo true)
                    Debug.disable ()
            )

            test (
                "an effect's run is recorded before the runs of the effects it creates",
                fun _ ->
                    fresh ()
                    let mutable outerId = -1
                    let innerIds = ResizeArray<int>()

                    Signal.root (fun () ->
                        let outer =
                            Signal.effect (fun () ->
                                for _ in 1..3 do
                                    innerIds.Add(Debug.idOf (Signal.effect (fun () -> ())))
                            )

                        outerId <- Debug.idOf outer
                    )
                    |> ignore

                    let steps = (last ()).Steps

                    let orderOf id =
                        steps |> Array.findIndex (fun s -> s.NodeId = id)

                    assertThat
                        (innerIds |> Seq.forall (fun id -> orderOf outerId < orderOf id))
                        (isEqualTo true)

                    Debug.disable ()
            )

            test (
                "writes made while recording is off are counted on the node",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let id = Debug.idOf a
                    Debug.settle ()

                    Debug.setRecording false
                    a.Value <- 1
                    a.Value <- 2
                    let missed = (Debug.node id).Value.Missed
                    Debug.setRecording true
                    a.Value <- 3
                    Debug.settle ()

                    assertThat (missed, (Debug.node id).Value.Missed) (isEqualTo (2, 0))
                    Debug.disable ()
            )

            test (
                "a write with only library code on the stack names the library file",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    Debug.settle ()

                    let library =
                        createObj
                            [
                                "stack"
                                ==> "Error\n    at go (/app/src/Fable.Ripple.Dom/Routing.fs.js:10:1)"
                            ]

                    Fable.Ripple.Internal.Diagnostics.writingFrom library (fun () -> a.Value <- 1)
                    let fromLibrary = (last ()).Trigger

                    let console =
                        createObj
                            [
                                "stack"
                                ==> "Error\n    at eval (eval at evaluate (:303:30), <anonymous>:1:1)"
                            ]

                    Fable.Ripple.Internal.Diagnostics.writingFrom console (fun () -> a.Value <- 2)
                    let fromConsole = (last ()).Trigger

                    assertThat
                        (fromLibrary, fromConsole)
                        (isEqualTo ("write in Routing.fs", "write"))

                    Debug.disable ()
            )

            test (
                "a write made under a captured site records that site",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    Debug.settle ()

                    let site =
                        createObj [ "stack" ==> "Error\n    at view (/app/Views/Form.fs.js:12:3)" ]

                    Fable.Ripple.Internal.Diagnostics.trigger <- "input on <input>"

                    try
                        Fable.Ripple.Internal.Diagnostics.writingFrom site (fun () -> a.Value <- 1)
                    finally
                        Fable.Ripple.Internal.Diagnostics.trigger <- null

                    assertThat (last ()).TriggerLocation (isEqualTo "/app/Views/Form.fs.js:12:3")
                    Debug.disable ()
            )

            test (
                "a write made during a DOM event records where it was made",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    Debug.settle ()

                    Fable.Ripple.Internal.Diagnostics.trigger <- "click on <button \"Add\">"

                    try
                        a.Value <- 1
                    finally
                        Fable.Ripple.Internal.Diagnostics.trigger <- null

                    let update = last ()
                    assertThat update.Trigger (isEqualTo "click on <button \"Add\">")
                    assertThat (update.TriggerLocation.Contains "Debug") (isEqualTo true)
                    Debug.disable ()
            )

            test (
                "flushes are counted per task beyond the kept updates",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let _ = Signal.effect (fun () -> a.Value |> ignore)
                    Debug.settle ()

                    for i in 1..450 do
                        a.Value <- i

                    Debug.settle ()
                    let all = Debug.updates ()
                    let task = all.[all.Length - 1].Task
                    assertThat (Debug.flushesIn task) (isEqualTo 450)
                    assertThat (all.Length < 450) (isEqualTo true)
                    Debug.disable ()
            )

            test (
                "an array preview keeps its length when truncated",
                fun _ ->
                    fresh ()

                    let people =
                        Var.create
                            [|
                                for i in 1..6 ->
                                    {|
                                        Id = i
                                        Name = "Person number " + string i
                                    |}
                            |]

                    let preview = (Debug.node (Debug.idOf people)).Value.Value
                    assertThat (preview.EndsWith "6 items|]") (isEqualTo true)
                    Debug.disable ()
            )

            test (
                "why follows a source written by an effect back to the effect and its cause",
                fun _ ->
                    fresh ()
                    let input = Var.create 0 |> Debug.name "input"
                    let mirror = Var.create 0 |> Debug.name "mirror"
                    let copier = Signal.effect (fun () -> mirror.Value <- input.Value)
                    Debug.settle ()

                    input.Value <- 1

                    match Debug.why (Debug.idOf mirror) with
                    | Some(_, steps) ->
                        assertThat
                            (steps |> List.map (fun s -> s.NodeId, s.Kind))
                            (isEqualTo
                                [
                                    Debug.idOf input, DebugStepKind.Write
                                    Debug.idOf copier, DebugStepKind.Run
                                    Debug.idOf mirror, DebugStepKind.Write
                                ])
                    | None -> failwith "no chain recorded"

                    Debug.disable ()
            )

            test (
                "F# lists are previewed as lists",
                fun _ ->
                    fresh ()

                    let items =
                        Var.create
                            [
                                1
                                2
                                3
                                4
                            ]

                    assertThat
                        (Debug.node (Debug.idOf items)).Value.Value
                        (isEqualTo "[1; 2; 3; …]")

                    Debug.disable ()
            )

            test (
                "a computed whose source changed is stale until it is read",
                fun _ ->
                    fresh ()
                    let a = Var.create 1
                    let doubled = Signal.map (fun x -> x * 2) a
                    doubled.Value |> ignore
                    let id = Debug.idOf doubled
                    assertThat (Debug.node id).Value.Stale (isEqualTo false)
                    a.Value <- 2
                    let node = (Debug.node id).Value
                    assertThat (node.Stale, node.Value) (isEqualTo (true, "2"))
                    doubled.Value |> ignore
                    assertThat (Debug.node id).Value.Stale (isEqualTo false)
                    Debug.disable ()
            )

            test (
                "values are previewed in F# notation",
                fun _ ->
                    fresh ()

                    let items =
                        Var.create
                            [|
                                Some 1
                                None
                            |]
                        |> Debug.name "items"

                    let choice = Var.create (Choice1Of2 "a")
                    let node = (Debug.node (Debug.idOf items)).Value
                    assertThat node.Value (isEqualTo "[|1; null|]")

                    assertThat
                        (Debug.node (Debug.idOf choice)).Value.Value
                        (isEqualTo "Choice1Of2(\"a\")")

                    Debug.disable ()
            )

            test (
                "maps and sets are previewed from their first entries",
                fun _ ->
                    fresh ()
                    let map = Var.create (Map.ofList [ for i in 1..1000 -> i, string i ])

                    let set =
                        Var.create (
                            Set.ofList
                                [
                                    1
                                    2
                                ]
                        )

                    assertThat
                        (Debug.node (Debug.idOf map)).Value.Value
                        (isEqualTo "map [(1, \"1\"); (2, \"2\"); (3, \"3\"); …]")

                    assertThat (Debug.node (Debug.idOf set)).Value.Value (isEqualTo "set [1; 2]")
                    Debug.disable ()
            )

            test (
                "a signal created before Debug.enable shows its value",
                fun _ ->
                    Debug.reset ()
                    Debug.disable ()
                    let early = Var.create 42
                    let doubled = Signal.map (fun x -> x * 2) early
                    doubled.Value |> ignore
                    Debug.enable ()

                    assertThat (Debug.value (Debug.idOf early)) (isEqualTo (box 42))
                    assertThat (Debug.node (Debug.idOf doubled)).Value.Value (isEqualTo "84")
                    Debug.disable ()
            )

            test (
                "a write after a dispose in the same update is labelled as a write",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let handle = Signal.effect (fun () -> a.Value |> ignore)
                    Debug.settle ()

                    handle.Dispose()
                    a.Value <- 1
                    let update = last ()

                    assertThat (update.Trigger.StartsWith "write") (isEqualTo true)

                    assertThat
                        (update.Steps |> Array.map (fun s -> s.Kind))
                        (isEqualTo [| DebugStepKind.Write |])

                    Debug.disable ()
            )

            test (
                "no write site is captured while recording is off",
                fun _ ->
                    fresh ()
                    Debug.setRecording false
                    let site = Fable.Ripple.Internal.Diagnostics.captureSite ()
                    Debug.setRecording true

                    assertThat (Operators.isNull site) (isEqualTo true)

                    assertThat
                        (Operators.isNull (Fable.Ripple.Internal.Diagnostics.captureSite ()))
                        (isEqualTo false)

                    Debug.disable ()
            )

            test (
                "reset forgets which bindings write to a target",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let target = createObj [ "id" ==> "target" ]

                    let _, root =
                        Signal.root (fun () ->
                            Fable.Ripple.Internal.Diagnostics.bindNext "attr:x" target
                            Signal.autorun (fun () -> a.Value |> ignore)
                        )

                    assertThat (Debug.nodesAt target).Length (isEqualTo 1)
                    Debug.reset ()
                    Debug.enable ()
                    assertThat (Debug.nodesAt target) (isEqualTo [||])
                    root.Dispose()
                    Debug.disable ()
            )

            test (
                "an onUpdate handler that always writes is stopped",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let mutable calls = 0

                    use _ =
                        Debug.onUpdate (fun _ ->
                            calls <- calls + 1
                            a.Value <- a.Value + 1
                        )

                    a.Value <- 1
                    Debug.settle ()

                    assertThat (calls <= 100) (isEqualTo true)
                    assertThat (calls > 1) (isEqualTo true)
                    Debug.disable ()
            )

            test (
                "an event is only described when it opens an update",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let mutable described = 0

                    let describe () =
                        described <- described + 1
                        "click on <button>"

                    Fable.Ripple.Internal.Diagnostics.duringEvent describe ignore
                    assertThat described (isEqualTo 0)

                    Fable.Ripple.Internal.Diagnostics.duringEvent describe (fun () -> a.Value <- 1)
                    assertThat described (isEqualTo 1)
                    assertThat (last ()).Trigger (isEqualTo "click on <button>")
                    Debug.disable ()
            )

            test (
                "a node read twice in a run lists that dependency once",
                fun _ ->
                    fresh ()
                    let a = Var.create 1
                    let b = Var.create 2
                    let sum = Signal.computed (fun () -> a.Value + b.Value + a.Value + b.Value)
                    sum.Value |> ignore

                    let node = (Debug.node (Debug.idOf sum)).Value

                    assertThat
                        node.Sources
                        (isEqualTo
                            [|
                                Debug.idOf a
                                Debug.idOf b
                            |])

                    assertThat
                        (Debug.node (Debug.idOf a)).Value.Observers
                        (isEqualTo [| Debug.idOf sum |])

                    Debug.disable ()
            )

            test (
                "a task with many updates drops its own oldest updates, not earlier tasks",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let b = Var.create 0
                    Debug.settle ()
                    Fable.Ripple.Internal.Diagnostics.endTask ()

                    b.Value <- 1
                    let first = last ()
                    Fable.Ripple.Internal.Diagnostics.endTask ()

                    for i in 1..450 do
                        a.Value <- i

                    Debug.settle ()
                    let all = Debug.updates ()

                    assertThat (all |> Array.exists (fun u -> u.Id = first.Id)) (isEqualTo true)
                    let loopTask = all.[all.Length - 1].Task

                    assertThat
                        (all |> Array.filter (fun u -> u.Task = loopTask)).Length
                        (isEqualTo 400)

                    assertThat (Debug.flushesIn (last ()).Task) (isEqualTo 450)
                    Debug.disable ()
            )

            test (
                "each write of an update records where it was made",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let b = Var.create 0
                    Debug.settle ()

                    Signal.batch (fun () ->
                        Fable.Ripple.Internal.Diagnostics.writingFrom
                            (siteAt 3)
                            (fun () -> a.Value <- 1)

                        Fable.Ripple.Internal.Diagnostics.writingFrom
                            (siteAt 7)
                            (fun () -> b.Value <- 1)
                    )

                    let update = last ()
                    let write (id: int) = stepsOf update id |> List.exactlyOne
                    assertThat (write (Debug.idOf a)).Location (isEqualTo "/app/View.fs.js:3:1")
                    assertThat (write (Debug.idOf b)).Location (isEqualTo "/app/View.fs.js:7:1")
                    Debug.disable ()
            )

            test (
                "a build that then writes is labelled a write when sites are off",
                fun _ ->
                    Debug.reset ()
                    Debug.enableWithoutSites ()
                    let a = Var.create 0
                    Signal.effect (fun () -> a.Value |> ignore) |> ignore
                    a.Value <- 1

                    let update = last ()
                    assertThat update.IsMount (isEqualTo false)
                    assertThat update.Trigger (isEqualTo "write")
                    Debug.disable ()
            )

            test (
                "an onUpdate handler that disposes itself does not hide the update from the next one",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    Debug.settle ()
                    let seen = ResizeArray<string>()
                    let mutable once: System.IDisposable = null

                    once <-
                        Debug.onUpdate (fun u ->
                            seen.Add("once " + string u.Id)
                            once.Dispose()
                        )

                    use second = Debug.onUpdate (fun u -> seen.Add("second " + string u.Id))
                    a.Value <- 1
                    let id = (last ()).Id

                    assertThat
                        (List.ofSeq seen)
                        (isEqualTo
                            [
                                "once " + string id
                                "second " + string id
                            ])

                    Debug.disable ()
            )

            test (
                "a node created after originNext takes that site",
                fun _ ->
                    fresh ()
                    Fable.Ripple.Internal.Diagnostics.originNext (siteAt 12)
                    let a = Var.create 0
                    let b = Var.create 0

                    assertThat
                        (Debug.node (Debug.idOf a)).Value.Location
                        (isEqualTo "/app/View.fs.js:12:1")

                    assertThat
                        ((Debug.node (Debug.idOf b)).Value.Location = "/app/View.fs.js:12:1")
                        (isEqualTo false)

                    Debug.disable ()
            )

            test (
                "a scope lists the sources created in it, and an unnamed root is labelled Signal.root",
                fun _ ->
                    fresh ()
                    let mutable source = Unchecked.defaultof<Var<int>>
                    let _, root = Signal.root (fun () -> source <- Var.create 0)

                    let scope =
                        Debug.rootScopes ()
                        |> Array.choose Debug.scope
                        |> Array.find (fun s -> s.Sources |> Array.contains (Debug.idOf source))

                    assertThat scope.Label (isEqualTo "Signal.root")
                    assertThat scope.Sources (isEqualTo [| Debug.idOf source |])
                    root.Dispose()
                    Debug.disable ()
            )

            test (
                "writes made while recording is off are counted",
                fun _ ->
                    fresh ()
                    let a = Var.create 0
                    let before = Debug.missedWrites ()
                    Debug.setRecording false
                    a.Value <- 1
                    a.Value <- 2
                    Debug.setRecording true
                    a.Value <- 3

                    assertThat (Debug.missedWrites () - before) (isEqualTo 2)
                    Debug.disable ()
            )

            test (
                "dictionaries, hash sets and JS maps and sets are previewed from their first entries",
                fun _ ->
                    fresh ()
                    let byInt = System.Collections.Generic.Dictionary<int, string>()
                    byInt.[1] <- "a"
                    let byPair = System.Collections.Generic.Dictionary<int * int, string>()
                    byPair.[(1, 2)] <- "a"

                    let hash =
                        System.Collections.Generic.HashSet<int * int>(
                            [
                                (1, 1)
                                (2, 2)
                                (3, 3)
                                (4, 4)
                            ]
                        )

                    let jsSet: obj = Fable.Core.JsInterop.emitJsExpr () "new Set([1])"

                    let preview (value: obj) =
                        (Debug.node (Debug.idOf (Var.create value))).Value.Value

                    assertThat (preview byInt) (isEqualTo "Map [(1, \"a\")]")
                    assertThat (preview byPair) (isEqualTo "dict [([|1; 2|], \"a\")]")

                    assertThat
                        (preview hash)
                        (isEqualTo "HashSet [[|1; 1|]; [|2; 2|]; [|3; 3|]; …]")

                    assertThat (preview jsSet) (isEqualTo "Set [1]")

                    assertThat
                        (preview (box [| [| [| "a" |] |] |]))
                        (isEqualTo "[|[|[|1 item|]|]|]")

                    Debug.disable ()
            )

            testAsync (
                "a scope drops the collected sources from its list",
                async {
                    fresh ()
                    let trig = Var.create 0
                    let mutable scopeId = -1

                    Signal.root (fun () ->
                        Signal.effect (fun () -> Var.create trig.Value |> ignore) |> ignore
                    )
                    |> ignore

                    scopeId <- (Debug.rootScopes ()).[0]

                    let write first last =
                        for i in first..last do
                            trig.Value <- i

                    write 1 1000

                    do! Async.Sleep 0
                    collectGarbage ()
                    do! Async.Sleep 0

                    write 1001 3000

                    let count = Fable.Ripple.Internal.Diagnostics.scopes.[scopeId].Sources.Count
                    assertThat (count < 2100) (isEqualTo true)
                    Debug.disable ()
                }
            )
        ]
    )
