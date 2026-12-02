module Fable.Ripple.Dom.Test.Components.Rendering

open System
open Glutinum.Web
open type Glutinum.Web.Exports
open Fable.Core
open Fable.Core.JsInterop
open Fable.Ripple
open Fable.Ripple.Dom

let private reactiveText () : DomItem =
    let name = Var.create "Ada"

    Html.div
        [
            Html.output
                [
                    attr.id "thunk"
                    Html.text (fun () -> "Hello " + name.Value)
                ]
            Html.output
                [
                    attr.id "signal"
                    Html.text name
                ]
            Html.button
                [
                    attr.id "rename"
                    on.click (fun _ -> name.Value <- "Grace")
                    Html.text "Rename"
                ]
        ]

let private reactiveAttributes () : DomItem =
    let enabled = Var.create false

    Html.div
        [
            Html.button
                [
                    attr.id "target"
                    attr.title "literal"
                    attr.custom (
                        "data-state",
                        (fun () ->
                            if enabled.Value then
                                "on"
                            else
                                "off"
                        )
                    )
                    attr.custom (
                        "aria-label",
                        Signal.map
                            (fun on ->
                                if on then
                                    "enabled"
                                else
                                    "disabled"
                            )
                            enabled
                    )
                    attr.disabled (fun () -> enabled.Value)
                    attr.style (fun () ->
                        if enabled.Value then
                            "color: rgb(255, 0, 0)"
                        else
                            "color: rgb(0, 0, 255)"
                    )
                    Html.text "Target"
                ]
            Html.button
                [
                    attr.id "toggle"
                    on.click (fun _ -> enabled.Value <- not enabled.Value)
                    Html.text "Toggle"
                ]
        ]

let private innerHtml () : DomItem =
    let markup = Var.create "<b>bold</b>"

    Html.div
        [
            Html.div
                [
                    attr.id "static"
                    attr.innerHTML "<i>static</i>"
                ]
            Html.div
                [
                    attr.id "thunk"
                    attr.innerHTML (fun () -> "<span>" + markup.Value + "</span>")
                ]
            Html.div
                [
                    attr.id "signal"
                    attr.innerHTML markup
                ]
            Html.button
                [
                    attr.id "change"
                    on.click (fun _ -> markup.Value <- "<em>emphasis</em>")
                    Html.text "Change"
                ]
        ]

let private classList () : DomItem =
    let active = Var.create false
    let danger = Var.create false

    Html.div
        [
            Html.div
                [
                    attr.id "chip"
                    attr.className "chip"
                    attr.classList (fun () -> [ "is-active", active.Value ])
                    attr.toggleClass ("is-danger", (fun () -> danger.Value))
                    Html.text "chip"
                ]
            Html.button
                [
                    attr.id "active"
                    on.click (fun _ -> active.Value <- not active.Value)
                    Html.text "Active"
                ]
            Html.button
                [
                    attr.id "danger"
                    on.click (fun _ -> danger.Value <- not danger.Value)
                    Html.text "Danger"
                ]
        ]

let private classListNames () : DomItem =
    let large = Var.create false
    let flagged = Var.create false

    Html.div
        [
            Html.div
                [
                    attr.id "chip"
                    attr.className "chip"
                    attr.classList
                        [
                            "btn"
                            "btn-ghost"
                        ]
                    attr.classList (fun () ->
                        [
                            if large.Value then
                                "btn-lg"
                            else
                                "btn-sm"
                        ]
                    )
                    attr.toggleClass ("is-flagged", (fun () -> flagged.Value))
                    Html.text "chip"
                ]
            Html.button
                [
                    attr.id "size"
                    on.click (fun _ -> large.Value <- not large.Value)
                    Html.text "Size"
                ]
            Html.button
                [
                    attr.id "flag"
                    on.click (fun _ -> flagged.Value <- not flagged.Value)
                    Html.text "Flag"
                ]
            Html.button
                [
                    attr.id "outside"
                    on.click (fun _ ->
                        match document.getElementById "chip" with
                        | Some chip -> chip.classList.add "from-outside"
                        | None -> ()
                    )
                    Html.text "Outside"
                ]
        ]

let private styleProperty () : DomItem =
    let height = Var.create 10
    let width = Var.create "20px"

    Html.div
        [
            Html.div
                [
                    attr.id "box"
                    attr.style
                        "height: var(--box-height); width: var(--box-width); color: var(--box-color)"
                    attr.styleProperty ("--box-height", fun () -> $"%d{height.Value}px")
                    attr.styleProperty ("--box-width", width)
                    attr.styleProperty ("--box-color", "rgb(0, 128, 0)")
                ]
            Html.button
                [
                    attr.id "grow"
                    on.click (fun _ -> height.Value <- height.Value + 5)
                    Html.text "Grow"
                ]
            Html.button
                [
                    attr.id "widen"
                    on.click (fun _ -> width.Value <- "40px")
                    Html.text "Widen"
                ]
        ]

let private eventBatching () : DomItem =
    let a = Var.create 0
    let b = Var.create 0
    let runs = Var.create 0

    Signal.effect (fun () ->
        a.Value + b.Value |> ignore
        runs.Value <- runs.Peek() + 1
    )
    |> ignore

    let writeBoth () =
        a.Value <- a.Value + 1
        b.Value <- b.Value + 1

    Html.div
        [
            Html.button
                [
                    attr.id "handler"
                    on.click (fun _ -> writeBoth ())
                    Html.text "From a handler"
                ]
            Html.button
                [
                    attr.id "timeout"
                    on.click (fun _ -> window.setTimeout (writeBoth, 0) |> ignore)
                    Html.text "From a timeout"
                ]
            Html.output
                [
                    attr.id "runs"
                    Html.text runs
                ]
        ]

let private fragment () : DomItem =
    Html.div
        [
            attr.id "parent"
            Html.fragment
                [
                    Html.span [ Html.text "a" ]
                    Html.span [ Html.text "b" ]
                    Html.span [ Html.text "c" ]
                ]
            Html.none
        ]

let private foreignNode () : DomItem =
    let em: Glutinum.Web.HTMLElement = document.createElement "em"
    em.textContent <- "adopted"

    Html.div
        [
            attr.id "host"
            Html.node em
        ]

let private reference () : DomItem =
    Html.input
        [
            attr.id "field"
            attr.ref (fun el -> el.setAttribute ("data-ref", el.tagName.ToLowerInvariant()))
        ]

let private svg () : DomItem =
    let ns = Var.create ""

    Html.div
        [
            Svg.svg [ Svg.rect [ attr.ref (fun el -> ns.Value <- defaultArg el.namespaceURI "") ] ]
            Html.output
                [
                    attr.id "ns"
                    Html.text ns
                ]
        ]

let private mountDisposal () : DomItem =
    let ticks = Var.create 0
    let cleanups = Var.create 0
    let observers = Var.create 0
    let mutable handle: IDisposable option = None

    let inner () =
        Signal.onCleanup (fun () -> cleanups.Value <- cleanups.Value + 1)

        Html.div
            [
                attr.id "inner"
                Html.text (fun () -> string ticks.Value)
            ]

    Html.div
        [
            Html.div [ attr.id "slot" ]

            Html.button
                [
                    attr.id "mount"
                    on.click (fun _ ->
                        if handle.IsNone then
                            handle <- Some(Html.mount "slot" inner)
                    )
                    Html.text "Mount"
                ]

            Html.button
                [
                    attr.id "dispose"
                    on.click (fun _ -> handle |> Option.iter (fun d -> d.Dispose()))
                    Html.text "Dispose"
                ]

            Html.button
                [
                    attr.id "tick"
                    on.click (fun _ -> ticks.Value <- ticks.Value + 1)
                    Html.text "Tick"
                ]

            // Snapshot on demand: `observerCount` reads no signal, so an effect
            // around it would never re-run.
            Html.button
                [
                    attr.id "measure"
                    on.click (fun _ -> observers.Value <- Signal.observerCount ticks.Signal)
                    Html.text "Measure"
                ]

            Html.output
                [
                    attr.id "cleanups"
                    Html.text (fun () -> string cleanups.Value)
                ]

            Html.output
                [
                    attr.id "observers"
                    Html.text (fun () -> string observers.Value)
                ]
        ]

[<Emit("""(function (el, name, sink) {
    new MutationObserver(function (records) { sink(records.length); })
        .observe(el, { attributes: true, attributeFilter: [name] });
})($0, $1, $2)""")>]
let private countAttributeWrites (element: Element) (name: string) (sink: int -> unit) : unit =
    jsNative

let private numericAttributes () : DomItem =
    let x = Var.create 10.0
    let other = Var.create 0
    let writes = Var.create 0

    Html.div
        [
            Svg.svg
                [
                    attr.id "canvas"
                    svgAttr.custom ("width", fun () -> 120.0)

                    Svg.line
                        [
                            attr.id "seg"
                            svgAttr.custom ("x1", fun () -> x.Value)
                            svgAttr.custom ("stroke-width", fun () -> x.Value / 5.0)
                        ]
                ]

            Html.div
                [
                    attr.id "box"

                    attr.custom (
                        "data-n",
                        fun () ->
                            // re-runs when `other` changes, but the number is the same
                            other.Value |> ignore
                            x.Value
                    )

                    // after the binding, so the first write is not counted
                    attr.ref (fun element ->
                        countAttributeWrites
                            element
                            "data-n"
                            (fun n -> writes.Value <- writes.Value + n)
                    )
                ]

            Html.button
                [
                    attr.id "bump-x"
                    on.click (fun _ -> x.Value <- x.Value + 1.0)
                    Html.text "x"
                ]

            Html.button
                [
                    attr.id "bump-other"
                    on.click (fun _ -> other.Value <- other.Value + 1)
                    Html.text "other"
                ]

            Html.output
                [
                    attr.id "writes"
                    Html.text (fun () -> string writes.Value)
                ]
        ]

let private numericTemplate () : DomItem =
    let offset = Var.create 0.0
    let rows = Signal.map (fun (o: float) -> Array.init 3 id) offset

    Html.div
        [
            Svg.svg
                [
                    attr.id "rows"

                    Html.template (
                        rows,
                        id,
                        fun (row: Signal<int>) ->
                            Svg.line
                                [ svgAttr.custom ("x1", fun () -> offset.Value + float row.Value) ]
                    )
                ]

            Html.button
                [
                    attr.id "shift"
                    on.click (fun _ -> offset.Value <- offset.Value + 10.0)
                    Html.text "shift"
                ]
        ]

let private numericText () : DomItem =
    let count = Var.create 1
    let ratio = Var.create 0.5

    Html.div
        [
            Html.output
                [
                    attr.id "static"
                    Html.text 42
                    Html.text " "
                    Html.text 2.5
                ]
            Html.output
                [
                    attr.id "thunk"
                    Html.text (fun () -> count.Value * 10)
                    Html.text " "
                    Html.text (fun () -> ratio.Value * 2.0)
                ]
            Html.output
                [
                    attr.id "signal"
                    Html.text count
                    Html.text " "
                    Html.text ratio
                ]
            Html.div
                [
                    attr.id "rows"
                    Html.template (
                        Signal.map (fun (n: int) -> Array.init n (fun i -> i + 1)) count,
                        id,
                        fun (row: Signal<int>) -> Html.span [ Html.text (fun () -> row.Value) ]
                    )
                ]
            Html.button
                [
                    attr.id "bump"
                    on.click (fun _ ->
                        count.Value <- count.Value + 1
                        ratio.Value <- 1.25
                    )
                    Html.text "bump"
                ]
        ]

let private onMount () : DomItem =
    let visible = Var.create false
    let refConnected = Var.create ""
    let mountConnected = Var.create ""
    let cleanups = Var.create 0

    Html.div
        [
            Html.button
                [
                    attr.id "toggle"
                    on.click (fun _ -> visible.Value <- not visible.Value)
                ]
            Html.show (
                visible,
                fun () ->
                    Html.input
                        [
                            attr.id "field"
                            attr.ref (fun el -> refConnected.Value <- string el.isConnected)
                            attr.onMount (fun el ->
                                mountConnected.Value <- string el.isConnected
                                el.focus ()
                                Signal.onCleanup (fun () -> cleanups.Value <- cleanups.Peek() + 1)
                            )
                        ]
            )
            Html.output
                [
                    attr.id "ref"
                    Html.text refConnected
                ]
            Html.output
                [
                    attr.id "mount"
                    Html.text mountConnected
                ]
            Html.output
                [
                    attr.id "cleanups"
                    Html.text (fun () -> string cleanups.Value)
                ]
        ]

let private ariaStates () : DomItem =
    let isOpen = Var.create false
    let label = Var.create "closed"

    Html.div
        [
            Html.button
                [
                    attr.id "toggle"
                    attr.aria ("hidden", false)
                    attr.aria ("expanded", isOpen)
                    attr.aria ("pressed", (fun () -> isOpen.Value))
                    attr.aria ("label", label)
                    attr.aria ("description", (fun () -> label.Value + "!"))

                    on.click (fun _ ->
                        isOpen.Value <- not isOpen.Value

                        label.Value <-
                            if isOpen.Value then
                                "open"
                            else
                                "closed"
                    )
                ]
        ]

let all: (string * (unit -> DomItem)) list =
    [
        "ReactiveText", reactiveText
        "NumericText", numericText
        "ReactiveAttributes", reactiveAttributes
        "InnerHtml", innerHtml
        "ClassList", classList
        "ClassListNames", classListNames
        "StyleProperty", styleProperty
        "EventBatching", eventBatching
        "Fragment", fragment
        "ForeignNode", foreignNode
        "Ref", reference
        "Svg", svg
        "NumericAttributes", numericAttributes
        "NumericTemplate", numericTemplate
        "MountDisposal", mountDisposal
        "OnMount", onMount
        "AriaStates", ariaStates
    ]
