module Fable.Ripple.Dom.Test.Components.Lists

open Fable.Ripple
open Fable.Ripple.Dom

type private Row =
    {
        Id: int
        Name: string
    }

let private keyedList () : DomItem =
    let rows =
        Var.create
            [|
                {
                    Id = 1
                    Name = "one"
                }
                {
                    Id = 2
                    Name = "two"
                }
                {
                    Id = 3
                    Name = "three"
                }
            |]

    let mutable nextId = 4
    let builds = Var.create 0
    let cleanups = Var.create 0

    let button (id: string) (onClick: unit -> unit) =
        Html.button
            [
                attr.id id
                on.click (fun _ -> onClick ())
                Html.text id
            ]

    Html.div
        [
            button "reverse" (fun () -> rows.Value <- Array.rev rows.Value)

            button
                "append"
                (fun () ->
                    rows.Value <-
                        Array.append
                            rows.Value
                            [|
                                {
                                    Id = nextId
                                    Name = "new"
                                }
                            |]

                    nextId <- nextId + 1
                )

            button "remove-first" (fun () -> rows.Value <- Array.tail rows.Value)

            button "clear" (fun () -> rows.Value <- [||])

            // Keys disjoint from every current row: the full-replace path.
            button
                "replace"
                (fun () ->
                    rows.Value <-
                        [|
                            {
                                Id = nextId
                                Name = "fresh"
                            }
                            {
                                Id = nextId + 1
                                Name = "fresher"
                            }
                        |]

                    nextId <- nextId + 2
                )

            Html.ul
                [
                    attr.id "list"

                    Html.each (
                        rows,
                        _.Id,
                        (fun row ->
                            builds.Value <- builds.Peek() + 1
                            Signal.onCleanup (fun () -> cleanups.Value <- cleanups.Peek() + 1)

                            Html.li
                                [
                                    attr.custom ("data-id", string row.Id)
                                    Html.span [ Html.text row.Name ]
                                    Html.input []
                                ]
                        )
                    )
                ]

            Html.output
                [
                    attr.id "builds"
                    Html.text builds
                ]
            Html.output
                [
                    attr.id "cleanups"
                    Html.text cleanups
                ]
        ]

let private eachPosition () : DomItem =
    // Starts EMPTY, so the first rows arrive after the following sibling has
    // already been appended.
    let items = Var.create ([||]: string[])

    Html.div
        [
            attr.id "host"
            Html.span
                [
                    attr.className "before"
                    Html.text "BEFORE"
                ]
            Html.each (
                items,
                id,
                (fun x ->
                    Html.span
                        [
                            attr.className "item"
                            Html.text x
                        ]
                )
            )
            Html.span
                [
                    attr.className "after"
                    Html.text "AFTER"
                ]
            Html.button
                [
                    attr.id "fill"
                    on.click (fun _ ->
                        items.Value <-
                            [|
                                "a"
                                "b"
                            |]
                    )
                    Html.text "fill"
                ]
            Html.button
                [
                    attr.id "clear"
                    on.click (fun _ -> items.Value <- [||])
                    Html.text "clear"
                ]
        ]

let private tupleKeyedList () : DomItem =
    let items =
        Var.create
            [|
                1, "a"
                2, "b"
                3, "c"
            |]

    let builds = Var.create 0

    Html.div
        [
            Html.button
                [
                    attr.id "reverse"
                    on.click (fun _ ->
                        items.Value <- items.Value |> Array.rev |> Array.map (fun (n, s) -> n, s)
                    )
                    Html.text "reverse"
                ]
            Html.ul
                [
                    attr.id "list"
                    Html.each (
                        items,
                        (fun (n, s) -> (n, s)),
                        (fun (n, _) ->
                            builds.Value <- builds.Peek() + 1

                            Html.li
                                [
                                    attr.custom ("data-id", string n)
                                    Html.input []
                                ]
                        )
                    )
                ]
            Html.output
                [
                    attr.id "builds"
                    Html.text builds
                ]
        ]

let private itemUpdates () : DomItem =
    let rows =
        Var.create
            [|
                {
                    Id = 1
                    Name = "one"
                }
                {
                    Id = 2
                    Name = "two"
                }
                {
                    Id = 3
                    Name = "three"
                }
            |]

    let eachBuilds = Var.create 0
    let itemBuilds = Var.create 0

    let rename (row: Row) =
        if row.Id = 2 then
            { row with
                Name = "TWO"
            }
        else
            row

    let button (id: string) (onClick: unit -> unit) =
        Html.button
            [
                attr.id id
                on.click (fun _ -> onClick ())
                Html.text id
            ]

    Html.div
        [
            button "rename" (fun () -> rows.Value <- Array.map rename rows.Value)

            button
                "copy"
                (fun () ->
                    rows.Value <-
                        rows.Value
                        |> Array.map (fun row ->
                            { row with
                                Name = row.Name
                            }
                        )
                )

            button
                "rename-reverse"
                (fun () -> rows.Value <- rows.Value |> Array.map rename |> Array.rev)

            Html.ul
                [
                    attr.id "each"
                    Html.each (
                        rows,
                        _.Id,
                        (fun row ->
                            eachBuilds.Value <- eachBuilds.Peek() + 1

                            Html.li
                                [
                                    attr.custom ("data-id", string row.Id)
                                    Html.span
                                        [
                                            attr.className "name"
                                            Html.text row.Name
                                        ]
                                    Html.input []
                                ]
                        )
                    )
                ]

            Html.ul
                [
                    attr.id "each-in-place"
                    Html.eachInPlace (
                        rows,
                        _.Id,
                        (fun row ->
                            itemBuilds.Value <- itemBuilds.Peek() + 1
                            let clicks = Var.create 0

                            Html.li
                                [
                                    attr.custom ("data-id", string row.Value.Id)
                                    Html.span
                                        [
                                            attr.className "name"
                                            Html.text (fun () -> row.Value.Name)
                                        ]
                                    Html.input []
                                    Html.button
                                        [
                                            attr.className "bump"
                                            on.click (fun _ -> clicks.Value <- clicks.Value + 1)
                                            Html.text clicks
                                        ]
                                ]
                        )
                    )
                ]

            Html.ul
                [
                    attr.id "template"
                    Html.template (
                        rows,
                        _.Id,
                        (fun row ->
                            Html.li
                                [
                                    attr.custom ("data-id", fun () -> string row.Value.Id)
                                    Html.span
                                        [
                                            attr.className "name"
                                            Html.text (fun () -> row.Value.Name)
                                        ]
                                ]
                        )
                    )
                ]

            Html.output
                [
                    attr.id "each-builds"
                    Html.text eachBuilds
                ]
            Html.output
                [
                    attr.id "in-place-builds"
                    Html.text itemBuilds
                ]
        ]

let private itemSignals () : DomItem =
    let version = Var.create 0

    let rows =
        Var.create
            [|
                {
                    Id = 1
                    Name = "a0"
                }
                {
                    Id = 2
                    Name = "b0"
                }
            |]

    let texts =
        Var.create
            [|
                {
                    Id = 1
                    Name = ""
                }
            |]

    let mutable mismatches = 0
    let report = Var.create 0

    Html.div
        [
            Html.button
                [
                    attr.id "bump"
                    on.click (fun _ ->
                        let next = version.Value + 1
                        version.Value <- next

                        rows.Value <-
                            rows.Value
                            |> Array.map (fun row ->
                                { row with
                                    Name = row.Name.Substring(0, 1) + string next
                                }
                            )
                    )
                    Html.text "bump"
                ]
            Html.button
                [
                    attr.id "report"
                    on.click (fun _ -> report.Value <- mismatches)
                    Html.text "report"
                ]
            Html.output
                [
                    attr.id "mismatches"
                    Html.text report
                ]

            Html.ul
                [
                    attr.id "consistent"
                    Html.eachInPlace (
                        rows,
                        _.Id,
                        (fun row ->
                            Html.li
                                [
                                    Html.text (fun () ->
                                        let v = string version.Value
                                        let name = row.Value.Name

                                        if not (name.EndsWith v) then
                                            mismatches <- mismatches + 1

                                        name
                                    )
                                ]
                        )
                    )
                ]

            Html.ul
                [
                    attr.id "write-back"
                    Html.eachInPlace (
                        texts,
                        _.Id,
                        (fun row ->
                            Html.li
                                [
                                    Html.input
                                        [
                                            attr.value (fun () -> row.Value.Name)
                                            on.input (fun (value: string) ->
                                                let id = row.Value.Id

                                                texts.Value <-
                                                    texts.Value
                                                    |> Array.map (fun text ->
                                                        if text.Id = id then
                                                            { text with
                                                                Name = value
                                                            }
                                                        else
                                                            text
                                                    )
                                            )
                                        ]
                                ]
                        )
                    )
                ]

            Html.output
                [
                    attr.id "texts"
                    Html.text (fun () -> texts.Value |> Array.map _.Name |> String.concat ",")
                ]
        ]

type private Group =
    {
        GroupId: int
        Children: Row[]
    }

let private itemConsistency () : DomItem =
    let version = Var.create 0
    let noise = Var.create 0
    let tick = Var.create 0

    let named (prefix: string) (v: int) =
        {
            Id = 1
            Name = prefix + string v
        }

    let rows = Var.create [| named "a" 0 |]

    let groups =
        Var.create
            [|
                {
                    GroupId = 1
                    Children = [| named "c" 0 |]
                }
            |]

    let visible =
        Signal.computed (fun () ->
            noise.Value |> ignore
            rows.Value
        )

    let mutable mismatches = 0
    let report = Var.create 0

    let check (name: string) =
        if not (name.EndsWith(string version.Value)) then
            mismatches <- mismatches + 1

        name

    let button (id: string) (onClick: unit -> unit) =
        Html.button
            [
                attr.id id
                on.click (fun _ -> onClick ())
                Html.text id
            ]

    Html.div
        [
            button
                "update"
                (fun () ->
                    let next = version.Value + 1
                    version.Value <- next
                    rows.Value <- [| named "a" next |]

                    groups.Value <-
                        [|
                            {
                                GroupId = 1
                                Children = [| named "c" next |]
                            }
                        |]
                )
            button
                "noise"
                (fun () ->
                    tick.Value <- tick.Value + 1
                    noise.Value <- noise.Value + 1
                )
            button "report" (fun () -> report.Value <- mismatches)
            Html.output
                [
                    attr.id "mismatches"
                    Html.text report
                ]

            Html.ul
                [
                    attr.id "mapped"
                    Html.eachInPlace (
                        rows,
                        _.Id,
                        (fun row ->
                            let name = Signal.map _.Name row
                            Html.li [ Html.text (fun () -> check name.Value) ]
                        )
                    )
                ]

            Html.ul
                [
                    attr.id "nested"
                    Html.eachInPlace (
                        groups,
                        _.GroupId,
                        (fun group ->
                            Html.li
                                [
                                    Html.eachInPlace (
                                        (fun () -> group.Value.Children),
                                        (fun (child: Row) -> child.Id),
                                        (fun (child: Signal<Row>) ->
                                            Html.span
                                                [ Html.text (fun () -> check child.Value.Name) ]
                                        )
                                    )
                                ]
                        )
                    )
                ]

            Html.ul
                [
                    attr.id "filtered"
                    Html.eachInPlace (
                        visible,
                        _.Id,
                        (fun row ->
                            Html.li
                                [
                                    Html.text (fun () ->
                                        tick.Value |> ignore
                                        check row.Value.Name
                                    )
                                ]
                        )
                    )
                ]
        ]

let private inPlaceList () : DomItem =
    let rows =
        Var.createRef
            [|
                for id in 1..3 ->
                    {
                        Id = id
                        Name = "n" + string id
                    }
            |]

    let builds = Var.create 0
    let options = Var.create [| Some 1 |]

    Html.div
        [
            Html.button
                [
                    attr.id "swap"
                    on.click (fun _ ->
                        let a = rows.Value
                        let first = a.[0]
                        a.[0] <- a.[2]
                        a.[2] <- first
                        rows.Notify()
                    )
                    Html.text "swap"
                ]
            Html.button
                [
                    attr.id "none"
                    on.click (fun _ -> options.Value <- [| None |])
                    Html.text "none"
                ]
            Html.ul
                [
                    attr.id "list"
                    Html.each (
                        rows,
                        _.Id,
                        (fun row ->
                            builds.Value <- builds.Peek() + 1
                            Html.li [ Html.text row.Name ]
                        )
                    )
                ]
            Html.ul
                [
                    attr.id "options"
                    Html.eachInPlace (
                        options,
                        (fun _ -> 0),
                        (fun option ->
                            Html.li
                                [
                                    Html.text (fun () ->
                                        option.Value
                                        |> Option.map string
                                        |> Option.defaultValue "none"
                                    )
                                ]
                        )
                    )
                ]
            Html.output
                [
                    attr.id "builds"
                    Html.text builds
                ]
        ]

let private removedRows () : DomItem =
    let selected = Var.create 0

    let items =
        Var.create
            [|
                1
                2
                3
            |]

    let mutable wrong = 0
    let report = Var.create 0

    let button (id: string) (onClick: unit -> unit) =
        Html.button
            [
                attr.id id
                on.click (fun _ -> onClick ())
                Html.text id
            ]

    Html.div
        [
            button
                "remove-middle"
                (fun () ->
                    selected.Value <- 1

                    items.Value <-
                        [|
                            1
                            3
                        |]
                )
            button
                "empty"
                (fun () ->
                    selected.Value <- 2
                    items.Value <- [||]
                )
            button "refill" (fun () -> items.Value <- [| 4 |])
            button "report" (fun () -> report.Value <- wrong)
            Html.output
                [
                    attr.id "wrong"
                    Html.text report
                ]
            Html.ul
                [
                    attr.id "list"
                    Html.eachInPlace (
                        items,
                        id,
                        (fun row ->
                            let key = row.Peek()

                            Html.li
                                [
                                    Html.text (fun () ->
                                        let marker =
                                            if selected.Value = row.Value then
                                                "*"
                                            else
                                                ""

                                        if row.Value <> key then
                                            wrong <- wrong + 1

                                        marker + string row.Value
                                    )
                                ]
                        )
                    )
                ]
        ]

type private Editable(id: int, name: string) =
    member val Id = id with get, set
    member _.Name = name

let private rekeyedItem () : DomItem =
    let a = Editable(1, "a")

    let rows =
        Var.createRef
            [|
                a
                Editable(2, "b")
                Editable(3, "c")
                Editable(4, "d")
            |]

    let step id (update: unit -> unit) =
        Html.button
            [
                attr.id id
                on.click (fun _ -> update ())
                Html.text id
            ]

    Html.div
        [
            step
                "rotate"
                (fun () -> rows.Value <- Array.append rows.Value.[1..] [| rows.Value.[0] |])
            step
                "rekey"
                (fun () ->
                    a.Id <- 10
                    rows.Value <- Array.copy rows.Value
                )
            step
                "remove"
                (fun () ->
                    rows.Value <-
                        rows.Value |> Array.filter (fun x -> not (obj.ReferenceEquals(x, a)))
                )
            step
                "prepend"
                (fun () -> rows.Value <- Array.append [| Editable(1, "new") |] rows.Value)
            Html.ul
                [
                    attr.id "list"
                    Html.each (rows, _.Id, (fun row -> Html.li [ Html.text row.Name ]))
                ]
        ]

let all: (string * (unit -> DomItem)) list =
    [
        "TupleKeyedList", tupleKeyedList
        "KeyedList", keyedList
        "EachPosition", eachPosition
        "ItemUpdates", itemUpdates
        "ItemSignals", itemSignals
        "ItemConsistency", itemConsistency
        "InPlaceList", inPlaceList
        "RekeyedItem", rekeyedItem
        "RemovedRows", removedRows
    ]
