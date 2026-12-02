module Fable.Ripple.Tests.Main

open type Scriptorium.Quill.Runner
open type Scriptorium.Quill.Test

[<EntryPoint>]
let main _ =

    let tests =
        // Debug.tests switch the global Diagnostics on, which slows the timed tests of the other suites.
        testSequenced (
            "Fable.Ripple",
            [
                KeyMap.tests
                Signal.tests
                Ownership.tests
#if DEBUG
                Debug.tests
#endif
            ]
        )

    runTests tests
