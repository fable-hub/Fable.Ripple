module Fable.Ripple.Dom.Test.Tests.Lists

open Scriptorium.Nib.Browser

open type Scriptorium.Nib.Browser.UserEvents
open type Fable.Ripple.Dom.Test.RippleDomTest
open type Scriptorium.Quill.Test

let tests =
    testList (
        "Html.each",
        [
            testComponent (
                "renders one element per item, in order",
                "KeyedList",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#list > li") (haveCount 3)

                        do!
                            assertLocator
                                (root.locator "#list > li:nth-child(1)")
                                (haveAttribute "data-id" "1")

                        do!
                            assertLocator
                                (root.locator "#list > li:nth-child(3)")
                                (haveAttribute "data-id" "3")
                    }
            )

            testComponent (
                "reordering moves the existing elements",
                "KeyedList",
                fun root ->
                    promise {
                        do! fill (root.locator "#list > li[data-id='2'] input", "kept")
                        do! click (root.locator "#reverse")

                        do!
                            assertLocator
                                (root.locator "#list > li:nth-child(1)")
                                (haveAttribute "data-id" "3")

                        do!
                            assertLocator
                                (root.locator "#list > li[data-id='2'] input")
                                (haveValue "kept")

                        do! assertLocator (root.locator "#builds") (haveText "3")
                    }
            )

            testComponent (
                "reordering matches structurally equal keys",
                "TupleKeyedList",
                fun root ->
                    promise {
                        do! fill (root.locator "#list > li[data-id='2'] input", "kept")
                        do! click (root.locator "#reverse")

                        do!
                            assertLocator
                                (root.locator "#list > li:nth-child(1)")
                                (haveAttribute "data-id" "3")

                        do!
                            assertLocator
                                (root.locator "#list > li[data-id='2'] input")
                                (haveValue "kept")

                        do! assertLocator (root.locator "#builds") (haveText "3")
                    }
            )

            testComponent (
                "appending builds only the new item",
                "KeyedList",
                fun root ->
                    promise {
                        do! click (root.locator "#append")
                        do! assertLocator (root.locator "#list > li") (haveCount 4)
                        do! assertLocator (root.locator "#builds") (haveText "4")
                    }
            )

            testComponent (
                "removing an item runs its cleanup once",
                "KeyedList",
                fun root ->
                    promise {
                        do! click (root.locator "#remove-first")
                        do! assertLocator (root.locator "#list > li") (haveCount 2)
                        do! assertLocator (root.locator "#list > li[data-id='1']") (haveCount 0)
                        do! assertLocator (root.locator "#cleanups") (haveText "1")
                        do! assertLocator (root.locator "#builds") (haveText "3")
                    }
            )
            testComponent (
                "each that starts empty inserts later rows at its own position",
                "EachPosition",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#host") (haveText "BEFOREAFTERfillclear")
                        do! click (root.locator "#fill")
                        do! assertLocator (root.locator "#host") (haveText "BEFOREabAFTERfillclear")
                    }
            )

            testComponent (
                "clearing a list that owns its parent runs every cleanup and keeps its place",
                "KeyedList",
                fun root ->
                    promise {
                        do! click (root.locator "#clear")
                        do! assertLocator (root.locator "#list > li") (haveCount 0)
                        do! assertLocator (root.locator "#cleanups") (haveText "3")

                        // Rows added after the clear still land inside the list.
                        do! click (root.locator "#append")
                        do! assertLocator (root.locator "#list > li") (haveCount 1)

                        do!
                            assertLocator
                                (root.locator "#list > li:nth-child(1)")
                                (haveAttribute "data-id" "4")

                        // Full replace (disjoint keys) takes the same path.
                        do! click (root.locator "#replace")
                        do! assertLocator (root.locator "#list > li") (haveCount 2)
                        do! assertLocator (root.locator "#cleanups") (haveText "4")
                        do! click (root.locator "#append")

                        do!
                            assertLocator
                                (root.locator "#list > li:nth-child(3)")
                                (haveAttribute "data-id" "7")
                    }
            )

            testComponent (
                "clearing a list between siblings leaves the siblings in place",
                "EachPosition",
                fun root ->
                    promise {
                        do! click (root.locator "#fill")
                        do! click (root.locator "#clear")
                        do! assertLocator (root.locator "#host") (haveText "BEFOREAFTERfillclear")
                        do! click (root.locator "#fill")
                        do! assertLocator (root.locator "#host") (haveText "BEFOREabAFTERfillclear")
                    }
            )

            testComponent (
                "each builds a row again when its item changes",
                "ItemUpdates",
                fun root ->
                    promise {
                        do! fill (root.locator "#each > li[data-id='1'] input", "kept")
                        do! click (root.locator "#rename")

                        do!
                            assertLocator
                                (root.locator "#each > li[data-id='2'] .name")
                                (haveText "TWO")

                        do! assertLocator (root.locator "#each > li") (haveCount 3)

                        do!
                            assertLocator
                                (root.locator "#each > li:nth-child(2)")
                                (haveAttribute "data-id" "2")

                        do!
                            assertLocator
                                (root.locator "#each > li[data-id='1'] input")
                                (haveValue "kept")

                        do! assertLocator (root.locator "#each-builds") (haveText "4")
                    }
            )

            testComponent (
                "each keeps a row whose item is replaced by an equal one",
                "ItemUpdates",
                fun root ->
                    promise {
                        do! fill (root.locator "#each > li[data-id='2'] input", "kept")
                        do! click (root.locator "#copy")

                        do!
                            assertLocator
                                (root.locator "#each > li[data-id='2'] input")
                                (haveValue "kept")

                        do! assertLocator (root.locator "#each-builds") (haveText "3")
                    }
            )

            testComponent (
                "each builds a changed row again in its new position",
                "ItemUpdates",
                fun root ->
                    promise {
                        do! click (root.locator "#rename-reverse")

                        do!
                            assertLocator
                                (root.locator "#each > li:nth-child(1)")
                                (haveAttribute "data-id" "3")

                        do!
                            assertLocator
                                (root.locator "#each > li:nth-child(2) .name")
                                (haveText "TWO")

                        do!
                            assertLocator
                                (root.locator "#each > li:nth-child(3)")
                                (haveAttribute "data-id" "1")

                        do! assertLocator (root.locator "#each-builds") (haveText "4")
                    }
            )

            testComponent (
                "eachInPlace updates a changed row in place and keeps its state",
                "ItemUpdates",
                fun root ->
                    promise {
                        do! fill (root.locator "#each-in-place > li[data-id='2'] input", "kept")
                        do! click (root.locator "#each-in-place > li[data-id='2'] .bump")
                        do! click (root.locator "#rename")

                        do!
                            assertLocator
                                (root.locator "#each-in-place > li[data-id='2'] .name")
                                (haveText "TWO")

                        do!
                            assertLocator
                                (root.locator "#each-in-place > li[data-id='2'] input")
                                (haveValue "kept")

                        do!
                            assertLocator
                                (root.locator "#each-in-place > li[data-id='2'] .bump")
                                (haveText "1")

                        do! assertLocator (root.locator "#in-place-builds") (haveText "3")
                    }
            )

            testComponent (
                "eachInPlace updates a changed row that moved",
                "ItemUpdates",
                fun root ->
                    promise {
                        do! fill (root.locator "#each-in-place > li[data-id='2'] input", "kept")
                        do! click (root.locator "#rename-reverse")

                        do!
                            assertLocator
                                (root.locator "#each-in-place > li:nth-child(1)")
                                (haveAttribute "data-id" "3")

                        do!
                            assertLocator
                                (root.locator "#each-in-place > li:nth-child(2) .name")
                                (haveText "TWO")

                        do!
                            assertLocator
                                (root.locator "#each-in-place > li:nth-child(2) input")
                                (haveValue "kept")

                        do! assertLocator (root.locator "#in-place-builds") (haveText "3")
                    }
            )

            testComponent (
                "template clones a changed row again",
                "ItemUpdates",
                fun root ->
                    promise {
                        do! click (root.locator "#rename")

                        do!
                            assertLocator
                                (root.locator "#template > li[data-id='2'] .name")
                                (haveText "TWO")

                        do! click (root.locator "#rename-reverse")

                        do!
                            assertLocator
                                (root.locator "#template > li:nth-child(1)")
                                (haveAttribute "data-id" "3")

                        do!
                            assertLocator
                                (root.locator "#template > li:nth-child(2) .name")
                                (haveText "TWO")
                    }
            )

            testComponent (
                "an eachInPlace row never sees its previous item next to a newer signal",
                "ItemSignals",
                fun root ->
                    promise {
                        do! click (root.locator "#bump")
                        do! click (root.locator "#bump")

                        do!
                            assertLocator
                                (root.locator "#consistent > li:nth-child(1)")
                                (haveText "a2")

                        do! click (root.locator "#report")
                        do! assertLocator (root.locator "#mismatches") (haveText "0")
                    }
            )

            testComponent (
                "an eachInPlace row keeps its input while typing writes back into the items",
                "ItemSignals",
                fun root ->
                    promise {
                        do! (root.locator "#write-back input").pressSequentially "abc"
                        do! assertLocator (root.locator "#texts") (haveText "abc")
                        do! assertLocator (root.locator "#write-back input") (haveValue "abc")
                    }
            )

            testComponent (
                "signals derived from an eachInPlace row never see its previous item",
                "ItemConsistency",
                fun root ->
                    promise {
                        do! click (root.locator "#noise")
                        do! click (root.locator "#update")
                        do! click (root.locator "#noise")
                        do! click (root.locator "#update")
                        do! assertLocator (root.locator "#mapped > li") (haveText "a2")
                        do! assertLocator (root.locator "#nested span") (haveText "c2")
                        do! assertLocator (root.locator "#filtered > li") (haveText "a2")
                        do! click (root.locator "#report")
                        do! assertLocator (root.locator "#mismatches") (haveText "0")
                    }
            )

            testComponent (
                "each moves the rows of an array swapped in place",
                "InPlaceList",
                fun root ->
                    promise {
                        do! click (root.locator "#swap")
                        do! assertLocator (root.locator "#list") (haveText "n3n2n1")
                        do! assertLocator (root.locator "#builds") (haveText "3")
                    }
            )

            testComponent (
                "each keeps working after an item changes its key in place",
                "RekeyedItem",
                fun root ->
                    promise {
                        do! click (root.locator "#rotate")
                        do! click (root.locator "#rekey")
                        do! click (root.locator "#remove")
                        do! assertLocator (root.locator "#list") (haveText "bcd")
                        do! click (root.locator "#prepend")
                        do! assertLocator (root.locator "#list") (haveText "newbcd")
                    }
            )

            testComponent (
                "an eachInPlace row takes an item that is None",
                "InPlaceList",
                fun root ->
                    promise {
                        do! assertLocator (root.locator "#options") (haveText "1")
                        do! click (root.locator "#none")
                        do! assertLocator (root.locator "#options") (haveText "none")
                    }
            )

            testComponent (
                "a removed eachInPlace row keeps its own item, and an emptied list still updates",
                "RemovedRows",
                fun root ->
                    promise {
                        do! click (root.locator "#remove-middle")
                        do! assertLocator (root.locator "#list") (haveText "*13")
                        do! click (root.locator "#empty")
                        do! assertLocator (root.locator "#list > li") (haveCount 0)
                        do! click (root.locator "#refill")
                        do! assertLocator (root.locator "#list") (haveText "4")
                        do! click (root.locator "#report")
                        do! assertLocator (root.locator "#wrong") (haveText "0")
                    }
            )

        ]
    )
