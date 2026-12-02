module Fable.Ripple.Dom.Test.Tests.Rendering

open Scriptorium.Nib.Browser

open type Scriptorium.Nib.Browser.UserEvents
open type Fable.Ripple.Dom.Test.RippleDomTest
open type Scriptorium.Quill.Test

let tests =
    testList (
        "Rendering",
        [
            testComponent (
                "text follows a thunk and a signal",
                "ReactiveText",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#thunk") (haveText "Hello Ada")
                        do! assertLocator (root.locator "#signal") (haveText "Ada")
                        do! click (root.locator "#rename")
                        do! assertLocator (root.locator "#thunk") (haveText "Hello Grace")
                        do! assertLocator (root.locator "#signal") (haveText "Grace")
                    }
            )

            testComponent (
                "text takes numbers: static, from a thunk, from a signal and in a template",
                "NumericText",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#static") (haveText "42 2.5")
                        do! assertLocator (root.locator "#thunk") (haveText "10 1")
                        do! assertLocator (root.locator "#signal") (haveText "1 0.5")
                        do! assertLocator (root.locator "#rows") (haveText "1")
                        do! click (root.locator "#bump")
                        do! assertLocator (root.locator "#thunk") (haveText "20 2.5")
                        do! assertLocator (root.locator "#signal") (haveText "2 1.25")
                        do! assertLocator (root.locator "#rows") (haveText "12")
                    }
            )

            testComponent (
                "attributes follow thunks and signals, literals stay",
                "ReactiveAttributes",
                fun root ->
                    promise {
                        let target = root.locator "#target"

                        do!
                            assertLocator
                                target
                                (haveAttribute "data-state" "off"
                                 >>. haveAttribute "aria-label" "disabled"
                                 >>. haveCSS "color" "rgb(0, 0, 255)"
                                 >>. beEnabled)

                        do! click (root.locator "#toggle")

                        do!
                            assertLocator
                                target
                                (haveAttribute "data-state" "on"
                                 >>. haveAttribute "aria-label" "enabled"
                                 >>. haveCSS "color" "rgb(255, 0, 0)"
                                 >>. beDisabled
                                 >>. haveAttribute "title" "literal")
                    }
            )

            testComponent (
                "innerHTML renders markup and follows a thunk and a signal",
                "InnerHtml",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#static i") (haveText "static")
                        do! assertLocator (root.locator "#thunk span b") (haveText "bold")
                        do! assertLocator (root.locator "#signal b") (haveText "bold")
                        do! click (root.locator "#change")
                        do! assertLocator (root.locator "#thunk span em") (haveText "emphasis")
                        do! assertLocator (root.locator "#signal em") (haveText "emphasis")
                        do! assertLocator (root.locator "#signal b") (haveCount 0)
                    }
            )

            testComponent (
                "classList toggles one token and keeps the base class",
                "ClassList",
                fun root ->
                    promise {
                        let chip = root.locator "#chip"
                        do! assertLocator chip (haveClass "chip")
                        do! click (root.locator "#active")
                        do! assertLocator chip (haveClass "chip is-active")
                        do! click (root.locator "#danger")
                        do! assertLocator chip (containClass "chip is-active is-danger")
                        do! click (root.locator "#active")
                        do! assertLocator chip (haveClass "chip is-danger")
                    }
            )

            testComponent (
                "classList from a name list adds its own tokens and removes only those",
                "ClassListNames",
                fun root ->
                    promise {
                        let chip = root.locator "#chip"
                        do! assertLocator chip (haveClass "chip btn btn-ghost btn-sm")
                        do! click (root.locator "#flag")
                        do! assertLocator chip (haveClass "chip btn btn-ghost btn-sm is-flagged")
                        do! click (root.locator "#size")
                        do! assertLocator chip (haveClass "chip btn btn-ghost is-flagged btn-lg")
                        do! click (root.locator "#flag")
                        do! assertLocator chip (haveClass "chip btn btn-ghost btn-lg")
                    }
            )

            testComponent (
                "classList leaves a class added from outside alone",
                "ClassListNames",
                fun root ->
                    promise {
                        let chip = root.locator "#chip"
                        do! click (root.locator "#outside")
                        do! assertLocator chip (haveClass "chip btn btn-ghost btn-sm from-outside")
                        do! click (root.locator "#size")
                        do! assertLocator chip (haveClass "chip btn btn-ghost from-outside btn-lg")
                        do! click (root.locator "#size")
                        do! assertLocator chip (haveClass "chip btn btn-ghost from-outside btn-sm")
                    }
            )

            testComponent (
                "styleProperty sets custom properties and keeps the base style",
                "StyleProperty",
                fun root ->
                    promise {
                        let box = root.locator "#box"

                        do!
                            assertLocator
                                box
                                (haveCSS "height" "10px"
                                 >>. haveCSS "width" "20px"
                                 >>. haveCSS "color" "rgb(0, 128, 0)")

                        do! click (root.locator "#grow")
                        do! click (root.locator "#widen")

                        do!
                            assertLocator
                                box
                                (haveCSS "height" "15px"
                                 >>. haveCSS "width" "40px"
                                 >>. haveCSS "color" "rgb(0, 128, 0)")
                    }
            )

            testComponent (
                "an event handler flushes its writes once",
                "EventBatching",
                fun root ->
                    promise {
                        let runs = root.locator "#runs"
                        do! assertLocator runs (haveText "1")
                        do! click (root.locator "#handler")
                        do! assertLocator runs (haveText "2")
                    }
            )

            testComponent (
                "writes outside a handler flush one by one",
                "EventBatching",
                fun root ->
                    promise {
                        do! click (root.locator "#timeout")
                        do! assertLocator (root.locator "#runs") (haveText "3")
                    }
            )

            testComponent (
                "a fragment splices its children and Html.none renders nothing",
                "Fragment",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#parent > *") (haveCount 3)
                        do! assertLocator (root.locator "#parent") (haveText "abc")
                    }
            )

            testComponent (
                "Html.node adopts a node built outside the library",
                "ForeignNode",
                fun root ->
                    promise { do! assertLocator (root.locator "#host > em") (haveText "adopted") }
            )

            testComponent (
                "attr.ref receives the element",
                "Ref",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#field") (haveAttribute "data-ref" "input")
                    }
            )

            testComponent (
                "onMount runs with the element in the document, and its cleanups run on removal",
                "OnMount",
                fun root ->
                    promise {
                        do! click (root.locator "#toggle")
                        do! assertLocator (root.locator "#ref") (haveText "false")
                        do! assertLocator (root.locator "#mount") (haveText "true")
                        do! assertLocator (root.locator "#field") beFocused
                        do! click (root.locator "#toggle")
                        do! assertLocator (root.locator "#cleanups") (haveText "1")
                        do! click (root.locator "#toggle")
                        do! assertLocator (root.locator "#field") beFocused
                        do! assertLocator (root.locator "#cleanups") (haveText "1")
                    }
            )

            testComponent (
                "aria writes booleans as true and false, and follows signals and functions",
                "AriaStates",
                fun root ->
                    promise {
                        let toggle = root.locator "#toggle"
                        do! assertLocator toggle (haveAttribute "aria-hidden" "false")
                        do! assertLocator toggle (haveAttribute "aria-expanded" "false")
                        do! assertLocator toggle (haveAttribute "aria-pressed" "false")
                        do! assertLocator toggle (haveAttribute "aria-label" "closed")
                        do! assertLocator toggle (haveAttribute "aria-description" "closed!")
                        do! click toggle
                        do! assertLocator toggle (haveAttribute "aria-expanded" "true")
                        do! assertLocator toggle (haveAttribute "aria-pressed" "true")
                        do! assertLocator toggle (haveAttribute "aria-label" "open")
                        do! assertLocator toggle (haveAttribute "aria-description" "open!")
                    }
            )

            testComponent (
                "Svg elements are created in the SVG namespace",
                "Svg",
                fun root ->
                    promise {
                        do!
                            assertLocator
                                (root.locator "#ns")
                                (haveText "http://www.w3.org/2000/svg")
                    }
            )

            testComponent (
                "a number-valued attribute renders and follows its signal",
                "NumericAttributes",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#seg") (haveAttribute "x1" "10")
                        do! assertLocator (root.locator "#seg") (haveAttribute "stroke-width" "2")
                        do! assertLocator (root.locator "#canvas") (haveAttribute "width" "120")
                        do! click (root.locator "#bump-x")
                        do! assertLocator (root.locator "#seg") (haveAttribute "x1" "11")
                        do! assertLocator (root.locator "#seg") (haveAttribute "stroke-width" "2.2")
                    }
            )

            testComponent (
                "a number-valued attribute does not write when the number is unchanged",
                "NumericAttributes",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#box") (haveAttribute "data-n" "10")
                        do! click (root.locator "#bump-other")
                        do! assertLocator (root.locator "#writes") (haveText "0")
                        do! click (root.locator "#bump-x")
                        do! assertLocator (root.locator "#box") (haveAttribute "data-n" "11")
                        do! assertLocator (root.locator "#writes") (haveText "1")
                    }
            )

            testComponent (
                "a number-valued binding works inside Html.template",
                "NumericTemplate",
                fun root ->
                    promise {
                        do!
                            assertLocator
                                (root.locator "#rows line:nth-child(1)")
                                (haveAttribute "x1" "0")

                        do!
                            assertLocator
                                (root.locator "#rows line:nth-child(3)")
                                (haveAttribute "x1" "2")

                        do! click (root.locator "#shift")

                        do!
                            assertLocator
                                (root.locator "#rows line:nth-child(1)")
                                (haveAttribute "x1" "10")

                        do!
                            assertLocator
                                (root.locator "#rows line:nth-child(3)")
                                (haveAttribute "x1" "12")
                    }
            )

            testList (
                "Html.mount",
                [
                    testComponent (
                        "mounts the view and keeps it reactive",
                        "MountDisposal",
                        fun root ->
                            promise {
                                do! assertLocator (root.locator "#inner") (haveCount 0)
                                do! click (root.locator "#mount")
                                do! assertLocator (root.locator "#inner") (haveText "0")
                                do! click (root.locator "#tick")
                                do! assertLocator (root.locator "#inner") (haveText "1")
                                do! click (root.locator "#measure")
                                do! assertLocator (root.locator "#observers") (haveText "1")
                            }
                    )

                    testComponent (
                        "disposing removes the element and tears the scope down",
                        "MountDisposal",
                        fun root ->
                            promise {
                                do! click (root.locator "#mount")
                                do! click (root.locator "#dispose")
                                do! assertLocator (root.locator "#inner") (haveCount 0)
                                do! assertLocator (root.locator "#cleanups") (haveText "1")
                                do! click (root.locator "#measure")
                                do! assertLocator (root.locator "#observers") (haveText "0")
                            }
                    )

                    testComponent (
                        "disposing twice is a no-op",
                        "MountDisposal",
                        fun root ->
                            promise {
                                do! click (root.locator "#mount")
                                do! click (root.locator "#dispose")
                                do! click (root.locator "#dispose")
                                do! assertLocator (root.locator "#cleanups") (haveText "1")
                                do! click (root.locator "#tick")
                                do! assertLocator (root.locator "#cleanups") (haveText "1")
                            }
                    )
                ]
            )
        ]
    )
