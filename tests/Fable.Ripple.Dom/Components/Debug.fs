module Fable.Ripple.Dom.Test.Components.Debug

open Glutinum.Web
open Fable.Core.JsInterop
open Fable.Ripple
open Fable.Ripple.Dom

#if DEBUG
// Recording must be on before a component mounts, so its mount scope is recorded.
do Debug.enable ()

let private nodesWith (binding: string) =
    Debug.nodes ()
    |> Array.choose Debug.node
    |> Array.filter (fun n -> n.Binding = binding)

let private targetId (n: DebugNode) : string =
    match n.Target with
    | null -> ""
    | target when n.Binding = "text" -> target?parentElement?id
    | target -> target?id

let private bindings () : DomItem =
    let text = Var.create "a"
    let result = Var.create ""

    Html.div
        [
            Html.span
                [
                    attr.id "text-target"
                    Html.text text
                ]
            Html.div
                [
                    attr.id "attr-target"
                    attr.custom ("data-x", fun () -> text.Value)
                ]
            Html.button
                [
                    attr.id "check"
                    on.click (fun _ ->
                        let texts = nodesWith "text" |> Array.map targetId
                        let attrs = nodesWith "attr:data-x" |> Array.map targetId

                        result.Value <-
                            "text:"
                            + string (Array.contains "text-target" texts)
                            + " attr:"
                            + string (Array.contains "attr-target" attrs)
                    )
                    Html.text "Check"
                ]
            Html.output
                [
                    attr.id "result"
                    Html.text result
                ]
        ]

let private clickTrigger () : DomItem =
    let count = Var.create 0
    let result = Var.create ""

    Html.div
        [
            Html.button
                [
                    attr.id "inc"
                    on.click (fun _ -> count.Value <- count.Value + 1)
                    Html.text "Add one"
                ]
            Html.button
                [
                    attr.id "check"
                    on.click (fun _ ->
                        Debug.settle ()
                        let all = Debug.updates ()

                        result.Value <-
                            all
                            |> Array.tryFindBack (fun u -> not u.IsMount)
                            |> Option.map (fun u -> u.Trigger)
                            |> Option.defaultValue "none"
                    )
                    Html.text "Check"
                ]
            Html.output
                [
                    attr.id "result"
                    Html.text result
                ]
        ]

let rec private scopesUnder (id: int) : DebugScope list =
    match Debug.scope id with
    | Some scope -> scope :: (scope.Children |> Array.toList |> List.collect scopesUnder)
    | None -> []

let private allScopes () =
    Debug.rootScopes () |> Array.toList |> List.collect scopesUnder

let private rows () : DomItem =
    let items =
        Var.create
            [|
                1
                2
                3
            |]

    let result = Var.create ""

    Html.div
        [
            Html.ul [ Html.each (items, id, (fun item -> Html.li [ Html.text (string item) ])) ]
            Html.button
                [
                    attr.id "check"
                    on.click (fun _ ->
                        let rows = allScopes () |> List.filter (fun s -> s.Label = "row")

                        result.Value <-
                            "rows:"
                            + string rows.Length
                            + " nested:"
                            + string (rows |> List.forall (fun s -> s.ParentId >= 0))
                            + " keys:"
                            + (rows
                               |> List.map (fun s -> s.Detail)
                               |> List.sort
                               |> String.concat ",")
                    )
                    Html.text "Check"
                ]
            Html.output
                [
                    attr.id "result"
                    Html.text result
                ]
        ]

let private dynamicScope () : DomItem =
    let flag = Var.create true
    let result = Var.create ""

    Html.div
        [
            Html.dynamic (fun () ->
                if flag.Value then
                    Html.span [ Html.text "on" ]
                else
                    Html.span [ Html.text "off" ]
            )
            Html.button
                [
                    attr.id "check"
                    on.click (fun _ ->
                        result.Value <-
                            "dynamic:"
                            + string (allScopes () |> List.exists (fun s -> s.Label = "dynamic"))
                    )
                    Html.text "Check"
                ]
            Html.output
                [
                    attr.id "result"
                    Html.text result
                ]
        ]

let private documentListener () : DomItem =
    let result = Var.create ""

    Base.listen (unbox Exports.document) "keyup" (fun _ -> result.Value <- "handled")

    Html.div
        [
            Html.button
                [
                    attr.id "check"
                    on.click (fun _ ->
                        Exports.document.dispatchEvent (Exports.Event.Create "keyup") |> ignore
                    )
                    Html.text "Check"
                ]
            Html.output
                [
                    attr.id "result"
                    Html.text result
                ]
        ]

[<Fable.Core.Emit("(() => { const warn = console.warn; const calls = []; console.warn = (...args) => { calls.push(args.join(' ')); warn(...args) }; return { calls, restore: () => { console.warn = warn } } })()")>]
let private captureWarnings () : obj = Fable.Core.Util.jsNative

let private topLevelRowRead () : DomItem =
    let captured = captureWarnings ()
    Signal.onCleanup (fun () -> captured?restore ())

    let items =
        Var.create
            [|
                1
                2
            |]

    let result = Var.create ""

    let warnings () =
        (captured?calls: string[])
        |> Array.filter (fun w -> w.StartsWith "Html.eachInPlace:")
        |> Array.length

    Html.div
        [
            Html.ul
                [
                    attr.id "inside"
                    Html.eachInPlace (
                        items,
                        id,
                        (fun row -> Html.li [ Html.text (fun () -> string row.Value) ])
                    )
                ]
            Html.ul
                [
                    attr.id "top-level"
                    Html.eachInPlace (
                        items,
                        id,
                        (fun row ->
                            let value = row.Value
                            Html.li [ Html.text (fun () -> string value) ]
                        )
                    )
                ]
            Html.button
                [
                    attr.id "check"
                    on.click (fun _ -> result.Value <- string (warnings ()))
                    Html.text "Check"
                ]
            Html.output
                [
                    attr.id "result"
                    Html.text result
                ]
        ]

let all: (string * (unit -> DomItem)) list =
    [
        "DebugTopLevelRow", topLevelRowRead
        "DebugBindings", bindings
        "DebugClickTrigger", clickTrigger
        "DebugRows", rows
        "DebugDynamic", dynamicScope
        "DebugDocumentListener", documentListener
    ]
#else
let all: (string * (unit -> DomItem)) list = []
#endif
