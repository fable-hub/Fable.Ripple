---
title: Elements and attributes
---

An element takes one list holding everything: children, attributes and event handlers, in any order.

```fsharp
Html.article
    [
        attr.className "card"
        Html.h2 "Title"
        Html.p "Body text."
    ]
```

Everything on this page follows one rule: a value is static, a function is reactive, and a signal passed directly is reactive too.

## Text

Text-bearing elements are overloaded. A `string`{fsharp} is static. A `Var`{fsharp} or `Signal`{fsharp} passed directly updates with it. `Html.text`{fsharp} takes a function for text computed from several signals. It also takes an `int`{fsharp} or a `float`{fsharp}, a function that returns one, or a signal of one:

```fsharp live preset=app
open Fable.Ripple
open Fable.Ripple.Dom

let app () =
    let count = Var.create 0

    Html.div
        [
            Html.button
                [
                    on.click (fun _ -> count.Value <- count.Value + 1)
                    Html.text "Count"
                ]

            Html.p "A static line."
            Html.p [ Html.text (fun () -> $"A computed line: count is %d{count.Value}.") ]
            Html.p [ Html.text (fun () -> count.Value * 2) ]
            Html.p count
        ]

Html.mount "app" app |> ignore
```

## Attributes

The same three forms apply to attributes:

```fsharp live preset=app
open Fable.Ripple
open Fable.Ripple.Dom

let app () =
    let enabled = Var.create false

    Html.div
        [
            Html.button
                [
                    on.click (fun _ -> enabled.Value <- not enabled.Value)
                    Html.text "Toggle"
                ]
            Html.p
                [
                    attr.style (fun () ->
                        if enabled.Value then
                            "color: seagreen"
                        else
                            "color: gray"
                    )
                    Html.text (fun () -> if enabled.Value then "enabled" else "disabled")
                ]
        ]

Html.mount "app" app |> ignore
```

## Classes

Beyond `attr.className`{fsharp}, these helpers cover the common shapes:

- `attr.classes [ "card"; "wide" ]`{fsharp} - a list joined with spaces.
- `attr.classList [ "card"; "wide" ]`{fsharp} - a list of names, all added. A function form re-evaluates it.
- `attr.classList [ "card", true; "active", false ]`{fsharp} - names paired with conditions. A function form re-evaluates them.
- `attr.toggleClass ("active", fun () -> isActive.Value)`{fsharp} - one name, one reactive condition.

`className`{fsharp} and `classes`{fsharp} own the attribute and write it whole. `classList`{fsharp} and `toggleClass`{fsharp} add and remove only their own names, so a static base class and a reactive toggle sit on the same element. A function form removes a name only if that same binding added it:

```fsharp live preset=app
open Fable.Ripple
open Fable.Ripple.Dom

let app () =
    let selected = Var.create false

    Html.div
        [
            Html.button
                [
                    on.click (fun _ -> selected.Value <- not selected.Value)
                    Html.text "Select"
                ]

            Html.p
                [
                    attr.className "card"
                    attr.toggleClass ("active", selected)
                    Html.text "card stays; active comes and goes"
                ]
        ]

Html.mount "app" app |> ignore
```

## Styles

`attr.style`{fsharp} owns the `style` attribute and writes it whole - as a string, a reactive string, or a list of `property, value` pairs:

```fsharp
attr.style [ "color", "seagreen"; "font-weight", "bold" ]
```

`attr.styleProperty`{fsharp} sets a single property through the `setProperty`{js} DOM API. The name can be a CSS custom property, and a base `attr.style`{fsharp} on the same element is left alone:

```fsharp live preset=app
open Fable.Ripple
open Fable.Ripple.Dom

let app () =
    let percent = Var.create 40

    Html.div
        [
            Html.button
                [
                    on.click (fun _ -> percent.Value <- min 100 (percent.Value + 20))
                    Html.text "More"
                ]

            Html.div
                [
                    attr.style "width: 200px; height: 8px; background: lightgray"

                    Html.div
                        [
                            attr.style "height: 8px; background: seagreen; width: var(--fill)"
                            attr.styleProperty ("--fill", fun () -> string percent.Value + "%")
                        ]
                ]
        ]

Html.mount "app" app |> ignore
```

The value takes the same three forms as an attribute: a literal, a thunk, or a signal. A reactive one writes to the DOM only when the value changed.

## Form properties

`attr.value`{fsharp}, `attr.checked'`{fsharp}, `attr.disabled`{fsharp}, `attr.hidden`{fsharp}, `attr.selected`{fsharp}, `attr.readOnly`{fsharp}, `attr.required`{fsharp}, `attr.multiple`{fsharp} and `attr.isOpen`{fsharp} set DOM properties rather than attributes - what a running page reads:

```fsharp live preset=app
open Fable.Ripple
open Fable.Ripple.Dom

let app () =
    let saving = Var.create false

    Html.div
        [
            Html.label
                [
                    Html.input
                        [
                            attr.type' "checkbox"
                            attr.bindChecked saving
                        ]
                    Html.text "saving"
                ]

            Html.button
                [
                    attr.disabled saving
                    Html.text "Save"
                ]
        ]

Html.mount "app" app |> ignore
```

## ARIA attributes

`attr.aria`{fsharp} sets an `aria-*` attribute. The name does not include the `aria-` prefix:

```fsharp
attr.aria ("label", "Close")
attr.aria ("expanded", isOpen)
attr.aria ("current", fun () -> active.Value)
```

The value is a string or a `bool`{fsharp}, given as a value, a signal or a function. A `bool`{fsharp} is written as `"true"`{fsharp} or `"false"`{fsharp}.

## Custom attributes

`attr.custom`{fsharp} sets an attribute the DSL has no name for:

```fsharp
attr.custom ("popovertarget", "menu")
```

It calls `setAttribute`{js}, so it writes the markup rather than the live property. For a name that is a form property, use the named member above.

Give it a number rather than a string when the value is numeric:

```fsharp
attr.custom ("data-count", fun () -> total.Value)
```

The binding compares the number and formats it only when it changed, so a re-run that produces
the same value costs a comparison rather than a string. `svgAttr.custom`{fsharp} takes the same
shapes.

## Refs

`attr.ref`{fsharp} hands you the raw `HTMLElement`{fsharp} - to attach an observer or mount a third-party widget:

```fsharp
Html.div [ attr.ref (fun el -> el.textContent <- "reached directly") ]
```

It runs while the element is being built, inside the enclosing scope, so a `Signal.onCleanup`{fsharp} registered in it tears down with the element.

The element is not in the document yet. `focus()`{fsharp} does nothing, `getBoundingClientRect()`{fsharp} returns zeros, and `dialog.showModal()`{fsharp} throws.

`attr.onMount`{fsharp} runs after the element is in the document. Use it for focus, measurements and widgets that need a connected element:

```fsharp
Html.input [ attr.onMount (fun el -> el.focus ()) ]
```

The callback runs in its own scope, which is disposed with the element. Effects and `Signal.onCleanup`{fsharp} registered in it tear down with the element. When the element is removed in the same task that created it, the callback does not run.

## SVG

The `Svg`{fsharp} type mirrors `Html`{fsharp} for elements in the SVG namespace, with `svgAttr`{fsharp} for their attributes. See [SVG](svg.md).
