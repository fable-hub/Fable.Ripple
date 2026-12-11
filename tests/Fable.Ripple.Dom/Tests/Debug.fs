module Fable.Ripple.Dom.Test.Tests.Debug

open Scriptorium.Nib.Browser

open type Scriptorium.Nib.Browser.UserEvents
open type Fable.Ripple.Dom.Test.RippleDomTest
open type Scriptorium.Quill.Test

let private checkGives (name: string) (componentName: string) (expected: string) =
    testComponent (
        name,
        componentName,
        fun root ->
            promise {
                do! click (root.locator "#check")
                do! assertLocator (root.locator "#result") (haveText expected)
            }
    )

let tests =
    testList (
        "Debug",
        [
            checkGives
                "eachInPlace warns once when a row is read at the top level of the render function"
                "DebugTopLevelRow"
                "1"

            checkGives
                "text and attr bindings report their kind and target"
                "DebugBindings"
                "text:true attr:true"

            testComponent (
                "a click is labelled with the button and its text",
                "DebugClickTrigger",
                fun root ->
                    promise {
                        do! click (root.locator "#inc")
                        do! click (root.locator "#check")

                        do!
                            assertLocator
                                (root.locator "#result")
                                (haveText "click on <button#inc \"Add one\">")
                    }
            )

            checkGives
                "list rows open keyed row scopes under their mount"
                "DebugRows"
                "rows:3 nested:true keys:1,2,3"

            checkGives "a dynamic opens a dynamic scope" "DebugDynamic" "dynamic:true"

            checkGives
                "a listener on document works while recording"
                "DebugDocumentListener"
                "handled"
        ]
    )
