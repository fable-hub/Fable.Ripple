namespace Fable.Ripple.Dom

open System
open Glutinum.Web
open type Glutinum.Web.Exports
open Fable.Ripple
open Fable.Ripple.Internal
open Base

/// HTML elements, text, keyed lists, conditionals, fragments and mounting. Each
/// element takes one `DomItem list` where attributes (`attr.*`), events (`ev.*`) and
/// child elements live together.
type Html =

    /// Generic element by tag name.
    static member elem (tag: string) (items: DomItem list) : DomItem = createElement tag items

    (*
        Text (overloaded: static / reactive). FS1114: must precede the inline
        element overloads that expand `Html.text`.
    *)

    static member text(s: string) : DomItem =
        Child(document.createTextNode s :> Node)

    static member text(f: unit -> string) : DomItem =
        let t = document.createTextNode ""

        if Recording.active then
            Recording.text t f
        else
            let mutable prev: string = null

            Binding.autorunOn
                "text"
                ""
                t
                (fun () ->
                    let v = f ()

                    if not (obj.ReferenceEquals(v, prev)) then
                        prev <- v
                        t.nodeValue <- Some v
                )

        Child(t :> Node)

    // The DOM converts the number: a conversion in JS fills V8's number-to-string cache.
    static member text(n: int) : DomItem = Html.text (unbox<string> n)

    static member text(f: unit -> int) : DomItem = Html.text (unbox<unit -> string> f)

    static member text(n: float) : DomItem = Html.text (unbox<string> n)

    static member text(f: unit -> float) : DomItem = Html.text (unbox<unit -> string> f)

    /// Reactive text from a string signal.
    static member text(s: Signal<string>) : DomItem = Html.text (fun () -> s.Value)

    static member text(s: Signal<int>) : DomItem = Html.text (fun () -> s.Value)

    static member text(s: Signal<float>) : DomItem = Html.text (fun () -> s.Value)

    /// Reactive text from any signal source - a `Var` or a derived `Signal`, of any
    /// type (stringified). Forwards to the thunk overload above, keeping the
    /// internal `DomItem` construction out of the inlined body (so it inlines anywhere).
    static member inline text(s: Signal<'a>) : DomItem = Html.text (fun () -> string s.Value)

    (*
        Sections
    *)
    static member header(items: DomItem list) : DomItem = createElement "header" items
    static member header(s: string) : DomItem = createElement "header" [ Html.text s ]

    static member inline header(s: Signal<'a>) : DomItem = createElement "header" [ Html.text s ]

    static member footer(items: DomItem list) : DomItem = createElement "footer" items
    static member footer(s: string) : DomItem = createElement "footer" [ Html.text s ]

    static member inline footer(s: Signal<'a>) : DomItem = createElement "footer" [ Html.text s ]

    static member main(items: DomItem list) : DomItem = createElement "main" items
    static member section(items: DomItem list) : DomItem = createElement "section" items
    static member article(items: DomItem list) : DomItem = createElement "article" items
    static member aside(items: DomItem list) : DomItem = createElement "aside" items
    static member nav(items: DomItem list) : DomItem = createElement "nav" items
    static member h1(items: DomItem list) : DomItem = createElement "h1" items
    static member h1(s: string) : DomItem = createElement "h1" [ Html.text s ]

    static member inline h1(s: Signal<'a>) : DomItem = createElement "h1" [ Html.text s ]

    static member h2(items: DomItem list) : DomItem = createElement "h2" items
    static member h2(s: string) : DomItem = createElement "h2" [ Html.text s ]

    static member inline h2(s: Signal<'a>) : DomItem = createElement "h2" [ Html.text s ]

    static member h3(items: DomItem list) : DomItem = createElement "h3" items
    static member h3(s: string) : DomItem = createElement "h3" [ Html.text s ]

    static member inline h3(s: Signal<'a>) : DomItem = createElement "h3" [ Html.text s ]

    static member h4(items: DomItem list) : DomItem = createElement "h4" items
    static member h4(s: string) : DomItem = createElement "h4" [ Html.text s ]

    static member inline h4(s: Signal<'a>) : DomItem = createElement "h4" [ Html.text s ]

    static member h5(items: DomItem list) : DomItem = createElement "h5" items
    static member h5(s: string) : DomItem = createElement "h5" [ Html.text s ]

    static member inline h5(s: Signal<'a>) : DomItem = createElement "h5" [ Html.text s ]

    static member h6(items: DomItem list) : DomItem = createElement "h6" items
    static member h6(s: string) : DomItem = createElement "h6" [ Html.text s ]

    static member inline h6(s: Signal<'a>) : DomItem = createElement "h6" [ Html.text s ]

    static member hgroup(items: DomItem list) : DomItem = createElement "hgroup" items
    static member address(items: DomItem list) : DomItem = createElement "address" items
    static member search(items: DomItem list) : DomItem = createElement "search" items

    (*
        Grouping
    *)
    static member div(items: DomItem list) : DomItem = createElement "div" items
    static member p(items: DomItem list) : DomItem = createElement "p" items
    static member p(s: string) : DomItem = createElement "p" [ Html.text s ]

    static member inline p(s: Signal<'a>) : DomItem = createElement "p" [ Html.text s ]

    static member hr(items: DomItem list) : DomItem = createElement "hr" items
    static member pre(items: DomItem list) : DomItem = createElement "pre" items
    static member blockquote(items: DomItem list) : DomItem = createElement "blockquote" items

    static member blockquote(s: string) : DomItem =
        createElement "blockquote" [ Html.text s ]

    static member inline blockquote(s: Signal<'a>) : DomItem =
        createElement "blockquote" [ Html.text s ]

    static member ol(items: DomItem list) : DomItem = createElement "ol" items
    static member ul(items: DomItem list) : DomItem = createElement "ul" items
    static member li(items: DomItem list) : DomItem = createElement "li" items
    static member li(s: string) : DomItem = createElement "li" [ Html.text s ]

    static member inline li(s: Signal<'a>) : DomItem = createElement "li" [ Html.text s ]

    static member menu(items: DomItem list) : DomItem = createElement "menu" items
    static member dl(items: DomItem list) : DomItem = createElement "dl" items
    static member dt(items: DomItem list) : DomItem = createElement "dt" items
    static member dt(s: string) : DomItem = createElement "dt" [ Html.text s ]

    static member inline dt(s: Signal<'a>) : DomItem = createElement "dt" [ Html.text s ]

    static member dd(items: DomItem list) : DomItem = createElement "dd" items
    static member dd(s: string) : DomItem = createElement "dd" [ Html.text s ]

    static member inline dd(s: Signal<'a>) : DomItem = createElement "dd" [ Html.text s ]

    static member figure(items: DomItem list) : DomItem = createElement "figure" items
    static member figcaption(items: DomItem list) : DomItem = createElement "figcaption" items

    static member figcaption(s: string) : DomItem =
        createElement "figcaption" [ Html.text s ]

    static member inline figcaption(s: Signal<'a>) : DomItem =
        createElement "figcaption" [ Html.text s ]

    (*
        Text semantics
    *)
    static member a(items: DomItem list) : DomItem = createElement "a" items
    static member em(items: DomItem list) : DomItem = createElement "em" items
    static member em(s: string) : DomItem = createElement "em" [ Html.text s ]

    static member inline em(s: Signal<'a>) : DomItem = createElement "em" [ Html.text s ]

    static member strong(items: DomItem list) : DomItem = createElement "strong" items
    static member strong(s: string) : DomItem = createElement "strong" [ Html.text s ]

    static member inline strong(s: Signal<'a>) : DomItem = createElement "strong" [ Html.text s ]

    static member small(items: DomItem list) : DomItem = createElement "small" items
    static member small(s: string) : DomItem = createElement "small" [ Html.text s ]

    static member inline small(s: Signal<'a>) : DomItem = createElement "small" [ Html.text s ]

    static member s(items: DomItem list) : DomItem = createElement "s" items
    static member cite(items: DomItem list) : DomItem = createElement "cite" items
    static member cite(s: string) : DomItem = createElement "cite" [ Html.text s ]

    static member inline cite(s: Signal<'a>) : DomItem = createElement "cite" [ Html.text s ]

    static member q(items: DomItem list) : DomItem = createElement "q" items
    static member q(s: string) : DomItem = createElement "q" [ Html.text s ]

    static member inline q(s: Signal<'a>) : DomItem = createElement "q" [ Html.text s ]

    static member dfn(items: DomItem list) : DomItem = createElement "dfn" items
    static member abbr(items: DomItem list) : DomItem = createElement "abbr" items
    static member abbr(s: string) : DomItem = createElement "abbr" [ Html.text s ]

    static member inline abbr(s: Signal<'a>) : DomItem = createElement "abbr" [ Html.text s ]

    static member ruby(items: DomItem list) : DomItem = createElement "ruby" items
    static member rt(items: DomItem list) : DomItem = createElement "rt" items
    static member rp(items: DomItem list) : DomItem = createElement "rp" items
    static member data(items: DomItem list) : DomItem = createElement "data" items
    static member time(items: DomItem list) : DomItem = createElement "time" items
    static member code(items: DomItem list) : DomItem = createElement "code" items
    static member code(s: string) : DomItem = createElement "code" [ Html.text s ]

    static member inline code(s: Signal<'a>) : DomItem = createElement "code" [ Html.text s ]

    static member var(items: DomItem list) : DomItem = createElement "var" items
    static member var(s: string) : DomItem = createElement "var" [ Html.text s ]

    static member inline var(s: Signal<'a>) : DomItem = createElement "var" [ Html.text s ]

    static member samp(items: DomItem list) : DomItem = createElement "samp" items
    static member samp(s: string) : DomItem = createElement "samp" [ Html.text s ]

    static member inline samp(s: Signal<'a>) : DomItem = createElement "samp" [ Html.text s ]

    static member kbd(items: DomItem list) : DomItem = createElement "kbd" items
    static member kbd(s: string) : DomItem = createElement "kbd" [ Html.text s ]

    static member inline kbd(s: Signal<'a>) : DomItem = createElement "kbd" [ Html.text s ]

    static member sub(items: DomItem list) : DomItem = createElement "sub" items
    static member sup(items: DomItem list) : DomItem = createElement "sup" items
    static member i(items: DomItem list) : DomItem = createElement "i" items
    static member b(items: DomItem list) : DomItem = createElement "b" items
    static member u(items: DomItem list) : DomItem = createElement "u" items
    static member mark(items: DomItem list) : DomItem = createElement "mark" items
    static member mark(s: string) : DomItem = createElement "mark" [ Html.text s ]

    static member inline mark(s: Signal<'a>) : DomItem = createElement "mark" [ Html.text s ]

    static member bdi(items: DomItem list) : DomItem = createElement "bdi" items
    static member bdo(items: DomItem list) : DomItem = createElement "bdo" items
    static member span(items: DomItem list) : DomItem = createElement "span" items
    static member span(s: string) : DomItem = createElement "span" [ Html.text s ]

    static member inline span(s: Signal<'a>) : DomItem = createElement "span" [ Html.text s ]

    static member br(items: DomItem list) : DomItem = createElement "br" items
    static member wbr(items: DomItem list) : DomItem = createElement "wbr" items
    static member ins(items: DomItem list) : DomItem = createElement "ins" items
    static member del(items: DomItem list) : DomItem = createElement "del" items

    (*
        Embedded
    *)
    static member picture(items: DomItem list) : DomItem = createElement "picture" items
    static member source(items: DomItem list) : DomItem = createElement "source" items
    static member img(items: DomItem list) : DomItem = createElement "img" items
    static member iframe(items: DomItem list) : DomItem = createElement "iframe" items
    static member embed(items: DomItem list) : DomItem = createElement "embed" items
    static member object(items: DomItem list) : DomItem = createElement "object" items
    static member param(items: DomItem list) : DomItem = createElement "param" items
    static member video(items: DomItem list) : DomItem = createElement "video" items
    static member audio(items: DomItem list) : DomItem = createElement "audio" items
    static member track(items: DomItem list) : DomItem = createElement "track" items
    static member map(items: DomItem list) : DomItem = createElement "map" items
    static member area(items: DomItem list) : DomItem = createElement "area" items
    static member canvas(items: DomItem list) : DomItem = createElement "canvas" items

    (*
        Tables
    *)
    static member table(items: DomItem list) : DomItem = createElement "table" items
    static member caption(items: DomItem list) : DomItem = createElement "caption" items
    static member caption(s: string) : DomItem = createElement "caption" [ Html.text s ]

    static member inline caption(s: Signal<'a>) : DomItem = createElement "caption" [ Html.text s ]

    static member colgroup(items: DomItem list) : DomItem = createElement "colgroup" items
    static member col(items: DomItem list) : DomItem = createElement "col" items
    static member thead(items: DomItem list) : DomItem = createElement "thead" items
    static member tbody(items: DomItem list) : DomItem = createElement "tbody" items
    static member tfoot(items: DomItem list) : DomItem = createElement "tfoot" items
    static member tr(items: DomItem list) : DomItem = createElement "tr" items
    static member td(items: DomItem list) : DomItem = createElement "td" items
    static member td(s: string) : DomItem = createElement "td" [ Html.text s ]

    static member inline td(s: Signal<'a>) : DomItem = createElement "td" [ Html.text s ]

    static member th(items: DomItem list) : DomItem = createElement "th" items
    static member th(s: string) : DomItem = createElement "th" [ Html.text s ]

    static member inline th(s: Signal<'a>) : DomItem = createElement "th" [ Html.text s ]

    (*
        Forms
    *)
    static member form(items: DomItem list) : DomItem = createElement "form" items
    static member label(items: DomItem list) : DomItem = createElement "label" items
    static member input(items: DomItem list) : DomItem = createElement "input" items
    static member button(items: DomItem list) : DomItem = createElement "button" items
    static member select(items: DomItem list) : DomItem = createElement "select" items
    static member datalist(items: DomItem list) : DomItem = createElement "datalist" items
    static member optgroup(items: DomItem list) : DomItem = createElement "optgroup" items
    static member option(items: DomItem list) : DomItem = createElement "option" items
    static member option(s: string) : DomItem = createElement "option" [ Html.text s ]

    static member inline option(s: Signal<'a>) : DomItem = createElement "option" [ Html.text s ]

    static member textarea(items: DomItem list) : DomItem = createElement "textarea" items
    static member output(items: DomItem list) : DomItem = createElement "output" items
    static member output(s: string) : DomItem = createElement "output" [ Html.text s ]

    static member inline output(s: Signal<'a>) : DomItem = createElement "output" [ Html.text s ]

    static member progress(items: DomItem list) : DomItem = createElement "progress" items
    static member meter(items: DomItem list) : DomItem = createElement "meter" items
    static member fieldset(items: DomItem list) : DomItem = createElement "fieldset" items
    static member legend(items: DomItem list) : DomItem = createElement "legend" items
    static member legend(s: string) : DomItem = createElement "legend" [ Html.text s ]

    static member inline legend(s: Signal<'a>) : DomItem = createElement "legend" [ Html.text s ]

    (*
        Interactive
    *)
    static member details(items: DomItem list) : DomItem = createElement "details" items
    static member summary(items: DomItem list) : DomItem = createElement "summary" items
    static member summary(s: string) : DomItem = createElement "summary" [ Html.text s ]

    static member inline summary(s: Signal<'a>) : DomItem = createElement "summary" [ Html.text s ]

    static member dialog(items: DomItem list) : DomItem = createElement "dialog" items
    static member slot(items: DomItem list) : DomItem = createElement "slot" items

    /// Empty item, renders nothing.
    static member none: DomItem = Empty emptyMarker

    /// `render value` for `Some value`, `Html.none` for `None`.
    static member ofOption (render: 'a -> DomItem) (value: 'a option) : DomItem =
        match value with
        | Some value -> render value
        | None -> Html.none

    /// Splice a `Node` built elsewhere - SVG, a server-rendered fragment, or the
    /// output of a non-Fable library - as a child. Standard DOM rules apply: a node
    /// already mounted is *moved*, not copied.
    static member node(n: Node) : DomItem = Child n

    /// Group children with no wrapper element - splices `items` into the parent.
    static member fragment(items: DomItem list) : DomItem = Apply(fun e -> applyItems e items)

    static member private keyedList(build: Node -> Node -> unit) : DomItem =
        Apply(fun parent ->
            // An anchor, not `None`: rows are inserted before it rather than
            // appended, so a list that is empty when it is built still puts its
            // rows where it was declared instead of after its later siblings.
            let anchor = document.createComment "each" :> Node
            parent.appendChild anchor |> ignore

            let build (anchor: Node) = build anchor.parentNode.Value anchor

            if Recording.active then
                Recording.splice anchor build
            else
                build anchor
        )

    /// <summary>Reactive keyed list: one element per item, reconciled by key.</summary>
    /// <remarks>An item that keeps its key keeps its element. When the item under
    /// that key is no longer equal to the previous one, its element is built again
    /// with <c>render</c>: focus, typed text and state created in <c>render</c> are lost.
    /// An array changed in place and sent with <c>Notify</c> moves, adds and removes
    /// elements, but does not build an element again.
    /// Use <c>Html.eachInPlace</c> to update the element in place.</remarks>
    static member each(getItems: unit -> 'a[], keyOf: 'a -> 'k, render: 'a -> DomItem) : DomItem =
        Html.keyedList (fun parent anchor ->
            Dom.keyedEach parent (Some anchor) getItems keyOf (fun x -> toElement (render x))
            |> ignore
        )

    /// <summary>Reactive keyed list driven by a signal of items.</summary>
    /// <remarks>An item that keeps its key keeps its element. When the item under
    /// that key is no longer equal to the previous one, its element is built again
    /// with <c>render</c>: focus, typed text and state created in <c>render</c> are lost.
    /// An array changed in place and sent with <c>Notify</c> moves, adds and removes
    /// elements, but does not build an element again.
    /// Use <c>Html.eachInPlace</c> to update the element in place.</remarks>
    static member each(items: Signal<'a[]>, keyOf: 'a -> 'k, render: 'a -> DomItem) : DomItem =
        Html.each ((fun () -> items.Value), keyOf, render)

    /// <summary>Reactive keyed list whose <c>render</c> gets a signal of the item.</summary>
    /// <remarks><c>render</c> runs when a key is added. When the item under that key changes,
    /// the signal takes the new item and only the bindings that read it run again.
    /// The element, and any state created in <c>render</c>, are kept. Read the signal
    /// inside a binding: a read at the top level of <c>render</c> is frozen.</remarks>
    static member eachInPlace
        (getItems: unit -> 'a[], keyOf: 'a -> 'k, render: Signal<'a> -> DomItem)
        : DomItem
        =
        Html.keyedList (fun parent anchor ->
            Dom.keyedEachInPlace
                parent
                (Some anchor)
                getItems
                keyOf
                (fun x -> toElement (render x))
            |> ignore
        )

    /// <summary><c>eachInPlace</c> driven by a signal of items.</summary>
    /// <remarks><c>render</c> runs when a key is added. When the item under that key changes,
    /// the signal takes the new item and only the bindings that read it run again.
    /// The element, and any state created in <c>render</c>, are kept. Read the signal
    /// inside a binding: a read at the top level of <c>render</c> is frozen.</remarks>
    static member eachInPlace
        (items: Signal<'a[]>, keyOf: 'a -> 'k, render: Signal<'a> -> DomItem)
        : DomItem
        =
        Html.eachInPlace ((fun () -> items.Value), keyOf, render)

    /// <summary>Reactive keyed list whose row is described once: <c>render</c> runs one
    /// time against a row signal, and every item gets a clone of the result with the
    /// row's bindings attached.</summary>
    /// <remarks>Read the row inside a function only. When the item under a key is no
    /// longer equal to the previous one, its row is cloned again: focus and typed text
    /// are lost. An array changed in place and sent with <c>Notify</c> does not clone a
    /// row again. State created in <c>render</c> is shared by every row. Use
    /// <c>Html.eachInPlace</c> to update a row in place, or for state per row.</remarks>
    static member template
        (getItems: unit -> 'a[], keyOf: 'a -> 'k, render: Signal<'a> -> DomItem)
        : DomItem
        =
        Apply(fun parent ->
            let anchor = document.createComment "template" :> Node
            parent.appendChild anchor |> ignore

            let build (anchor: Node) =
#if DEBUG
                // A swap of a component used in `render` must re-record the skeleton.
                let mutable list: IDisposable = null
                let mutable dependencies: ResizeArray<Signal<obj>> = null

                Binding.autorunOn
                    "template"
                    ""
                    anchor
                    (fun () ->
                        if not (isNull list) then
                            list.Dispose()

                        Signal.untracked (fun () ->
                            let realise, deps = Template.compile render
                            dependencies <- deps

                            list <-
                                Dom.keyedEach
                                    anchor.parentNode.Value
                                    (Some anchor)
                                    getItems
                                    keyOf
                                    realise
                        )

                        for i in 0 .. dependencies.Count - 1 do
                            dependencies.[i].Value |> ignore
                    )
#else
                let realise, _ = Template.compile render

                Dom.keyedEach anchor.parentNode.Value (Some anchor) getItems keyOf realise
                |> ignore
#endif

            if Recording.active then
                Recording.splice anchor build
            else
                build anchor
        )

    /// <summary><c>template</c> driven by a signal of items.</summary>
    static member template
        (items: Signal<'a[]>, keyOf: 'a -> 'k, render: Signal<'a> -> DomItem)
        : DomItem
        =
        Html.template ((fun () -> items.Value), keyOf, render)

    /// Reactive subtree: rebuilds `f ()` in place whenever the signals it reads
    /// change; each rebuild runs in its own `Signal.root`, disposed on rebuild/
    /// teardown. Use it with a native `match`/`if` to switch views on a signal.
    static member dynamic(f: unit -> DomItem) : DomItem =
        Apply(fun parent ->
            let anchor = document.createComment "dynamic" :> Node
            parent.appendChild anchor |> ignore

            if Recording.active then
                Recording.splice
                    anchor
                    (fun anchor -> Html.dynamicAt anchor.parentNode.Value anchor f)
            else
                Html.dynamicAt parent anchor f
        )

    static member private dynamicAt (parent: Node) (anchor: Node) (f: unit -> DomItem) : unit =
        (
         // `Node option`, not `Node`: a branch may legitimately render nothing
         // (`Html.none`), leaving a scope to dispose but no node to remove.
         let mutable current: (Node option * IDisposable) option = None

         let clear () =
             current
             |> Option.iter (fun (node, dispose) ->
                 dispose.Dispose()
                 node |> Option.iter (fun n -> parent.removeChild n |> ignore)
             )

             current <- None

         Binding.autorunOn
             "dynamic"
             ""
             anchor
             (fun () ->
                 clear ()

#if DEBUG
                 if Diagnostics.enabled then
                     Diagnostics.describeScope
                         "dynamic"
                         (box ("in " + Diagnostics.describeDom (box parent)))
#endif

                 let node, dispose =
                     Signal.root (fun () ->
                         match f () with
                         | Apply _ -> failwith "Html.dynamic expects an element or Html.none"
                         | Child node -> Some node
                         | Empty _ -> None
                     )

                 node
                 |> Option.iter (fun n -> parent.insertBefore (n, Option.ofObj anchor) |> ignore)

                 current <- Some(node, dispose)

#if DEBUG
                 node
                 |> Option.iter (fun n ->
                     Base.trackNode
                         n
                         (fun fresh ->
                             current <- current |> Option.map (fun (_, d) -> Some fresh, d)
                         )
                 )
#endif
             )

         Signal.onCleanup clear)

    /// `switch` over a value computed by `read`, for a shape that depends on more
    /// than one signal without naming a derived signal for it.
    static member switchWith(read: unit -> 'T, f: 'T -> DomItem) : DomItem =
        let value = Signal.computed read

        Html.dynamic (fun () ->
            let current = value.Value
            Signal.untracked (fun () -> f current)
        )

    /// `switch` with tupled arguments.
    static member switchWith(s: Signal<'T>, f: 'T -> DomItem) : DomItem =
        Html.dynamic (fun () ->
            let current = s.Value
            Signal.untracked (fun () -> f current)
        )

    /// A subtree rebuilt from one signal source: `f` receives the value, and only
    /// that source can rebuild it.
    ///
    /// The branch runs untracked, so a signal read directly inside it is an
    /// ordinary read - the value at build time - rather than a second rebuild
    /// trigger. Bindings nested in the branch (`Html.text` with a function,
    /// reactive attributes) keep their own tracking and update in place.
    // The inlined body calls only into this file. Reaching across to another
    // assembly from here (`Signal.untracked`) makes the in-browser compiler fetch
    // that assembly's source by absolute path, which 404s.
    static member inline switch (s: Signal<'a>) (f: 'a -> DomItem) : DomItem =
        Html.switchWith (s, f)

    /// Reactive conditional: renders `whenTrue ()` while `cond` holds, otherwise
    /// nothing. The active branch is built fresh when it appears and disposed when
    /// it leaves; `cond` is auto-tracked, so it re-evaluates on signal changes.
    static member show(cond: unit -> bool, whenTrue: unit -> DomItem) : DomItem =
        Html.dynamic (fun () ->
            if cond () then
                whenTrue ()
            else
                Html.none
        )

    /// Reactive conditional with a fallback: `whenTrue ()` while `cond` holds,
    /// else `whenFalse ()`.
    static member show
        (cond: unit -> bool, whenTrue: unit -> DomItem, whenFalse: unit -> DomItem)
        : DomItem
        =
        Html.dynamic (fun () ->
            if cond () then
                whenTrue ()
            else
                whenFalse ()
        )

    /// `show` driven directly by a signal source (a `Var`/`Signal` of `bool`).
    static member show(cond: Signal<bool>, whenTrue: unit -> DomItem) : DomItem =
        Html.show ((fun () -> cond.Value), whenTrue)

    static member show
        (cond: Signal<bool>, whenTrue: unit -> DomItem, whenFalse: unit -> DomItem)
        : DomItem
        =
        Html.show ((fun () -> cond.Value), whenTrue, whenFalse)

    /// Realise a root item to its element.
    static member render(item: DomItem) : HTMLElement = toElement item

    /// Mount `view` into the element with the given id, inside its own
    /// `Signal.root`. Disposing the result tears that scope down and removes the
    /// mounted element; disposing twice is a no-op.
    ///
    /// `view` is a function, not a `DomItem`: a `DomItem` argument would be built -
    /// effects and all - before `mount` opened the scope that is meant to own it.
    static member mount (id: string) (view: unit -> DomItem) : IDisposable =
        let container =
            match document.getElementById id with
            | Some container -> container
            | None -> failwith $"Html.mount: no element with id '%s{id}'"

#if DEBUG
        if Diagnostics.enabled then
            Diagnostics.describeScope "mount" (box ("#" + id))
#endif

        let built, scope = Signal.root (fun () -> toElement (view ()))
        let mutable node = built :> Node

        container.appendChild node |> ignore

#if DEBUG
        Base.trackNode node (fun fresh -> node <- fresh)
#endif

        let mutable live = true

        { new IDisposable with
            member _.Dispose() =
                if live then
                    live <- false
                    scope.Dispose()
                    container.removeChild node |> ignore
        }
