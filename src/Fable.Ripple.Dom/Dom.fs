namespace Fable.Ripple.Dom

open System
open System.Collections.Generic
open Glutinum.Web
open type Glutinum.Web.Exports
open Fable.Core
open Fable.Ripple
open Fable.Ripple.Internal

/// Low-level DOM binding built directly on the signal core - no intermediate
/// VNode. Reactive bindings are `Signal.effect`s; list rows and dynamic subtrees
/// own a `Signal.root` scope so their effects/computeds tear down on removal.
module Dom =

    [<Emit("new Array($0)")>]
    let private newEmptyArray<'t> (n: int) : 't[] = jsNative

    [<Emit("$0[$1] = $2")>]
    let private setAt (a: 't[]) (i: int) (v: 't) : unit = jsNative

    let el (tag: string) : HTMLElement = document.createElement tag

    /// Static text child.
    let text (parent: Node) (s: string) =
        parent.appendChild (document.createTextNode s) |> ignore

    /// Reactive text child: re-runs only when a signal it reads changes.
    let bindText (parent: Node) (f: unit -> string) =
        let t = document.createTextNode ""
        parent.appendChild t |> ignore
        Binding.autorunOn "text" "" t (fun () -> t.nodeValue <- Some(f ()))

    /// Reactive attribute.
    let bindAttr (e: HTMLElement) (name: string) (f: unit -> string) =
        Binding.autorunOn "attr" name e (fun () -> e.setAttribute (name, f ()))

    (*
        Keyed list reconciliation (Solid `<For>` model): the list is driven by a
        signal of items; on change we diff by key and create / remove / move DOM,
        reusing the element (and its per-row scope) for surviving keys. A row that
        only mutates its own signals never triggers this - only its bound effects.
    *)

    /// One rendered list row: its element, the scope owning its effects, and the
    /// bookkeeping the diff needs.
    type private Row<'a> =
        {
            mutable Node: HTMLElement
            Dispose: IDisposable
            /// Pass number in which this row was last claimed; rows left unstamped
            /// after a diff are the removals (replaces a per-pass HashSet).
            mutable Seen: int
            /// Current position in `order`/`rows`. Always valid - set at creation and
            /// refreshed whenever positions shift - so a reorder can recover where a
            /// row came from without touching the DOM.
            mutable Index: int
        }

    /// Mark the longest increasing subsequence of `src` in `keep` (values < 0 are
    /// newly created rows and can never take part). Rows in the LIS already sit in
    /// the right relative order, so a reorder only has to move everything else -
    /// which is what lets the placement pass skip the DOM entirely for most rows.
    let private markLis (src: int[]) (keep: bool[]) =
        let n = src.Length
        let tails = Array.zeroCreate<int> n // tails.[l] = index of the smallest tail of a length-(l+1) run
        let prev = Array.zeroCreate<int> n
        let mutable len = 0

        for i in 0 .. n - 1 do
            let v = src.[i]

            if v >= 0 then
                let mutable lo = 0
                let mutable hi = len

                while lo < hi do
                    let mid = (lo + hi) / 2

                    if src.[tails.[mid]] < v then
                        lo <- mid + 1
                    else
                        hi <- mid

                prev.[i] <-
                    if lo > 0 then
                        tails.[lo - 1]
                    else
                        -1

                tails.[lo] <- i

                if lo = len then
                    len <- len + 1

        if len > 0 then
            let mutable k = tails.[len - 1]

            while k >= 0 do
                keep.[k] <- true
                k <- prev.[k]

    let private unseen = obj ()

#if DEBUG
    /// A row signal that warns when it is read at the top level of the render function.
    type private WatchedRow<'a>(inner: Signal<'a>, atTopLevel: unit -> bool, warn: unit -> unit) =
        interface Signal<'a> with
            member _.Value =
                if atTopLevel () then
                    warn ()

                inner.Value

            member _.Peek() = inner.Peek()
#endif

    let private keyedEachWith
        (parent: Node)
        (anchor: Node option)
        (getItems: unit -> 'a[])
        (keyOf: 'a -> 'k)
        (render: 'a -> HTMLElement)
        (renderCell: Signal<'a> -> HTMLElement)
        : IDisposable
        =
        // Key -> row, needed only to resolve a key that moved. The append fast path
        // never looks anything up, so the index is built on demand the first time a
        // real diff runs (one Dictionary insert per row is ~4% of a mount) and kept
        // current from then on.
        let byKey = Fable.Ripple.Internal.KeyMap<'k, Row<'a>>()
        let mutable indexed = false
        let mutable order: 'k[] = [||]
        // Rows parallel to `order`, so the diff can reach a row by index instead
        // of hashing its key.
        let mutable rows: Row<'a>[] = [||]
        let mutable generation = 0
        // The items of the last reconcile, parallel to `order`.
        let mutable previous: 'a[] = [||]
        // Pairs of new and old index of the surviving rows whose item is another object.
        let replaced = ResizeArray<int>()
        let signalRows = not (isNull (box renderCell))

        let source: Signal<'a[]> =
            if signalRows then
                Signal.computedWith (fun _ _ -> false) getItems
            else
                Unchecked.defaultof<_>

        let positions: Signal<KeyMap<'k, int>> =
            if signalRows then
                Signal.computedWith
                    (fun _ _ -> false)
                    (fun () ->
                        let items = source.Value
                        let map = KeyMap<'k, int>()

                        for i in 0 .. items.Length - 1 do
                            map.Set(keyOf items.[i], i + 1)

                        map
                    )
            else
                Unchecked.defaultof<_>

        let itemSignal (item: 'a) : Signal<'a> =
            let key = keyOf item
            let mutable last = item

            Signal.computedWith
                (fun a b -> obj.Equals(a, b))
                (fun () ->
                    let items = source.Value
                    // Positions are stored from 1: a missing key reads as 0 once compiled.
                    let position = positions.Value.Get key

                    // A key that left keeps its last item until its row is disposed.
                    if position > 0 then
                        last <- items.[position - 1]

                    last
                )

#if DEBUG
        // The list effect, while a row's render function runs at its top level.
        let mutable rendering: ReactiveNode voption = ValueNone
        let mutable warned = false

        let atTopLevel () =
            match rendering, Tracking.observer () with
            | ValueSome list, ValueSome reader -> obj.ReferenceEquals(list, reader)
            | _ -> false

        let warn () =
            if not warned then
                warned <- true

                Fable.Core.JS.console.warn (
                    "Html.eachInPlace: the row was read at the top level of the render function, so the value is frozen and the row does not update. Read it inside a binding: Html.text (fun () -> row.Value.Name)."
                )

        let renderRow (item: 'a) =
            let previous = rendering
            rendering <- Tracking.observer ()

            try
                renderCell (WatchedRow(itemSignal item, atTopLevel, warn))
            finally
                rendering <- previous
#else
        let renderRow (item: 'a) = renderCell (itemSignal item)
#endif

        let make (item: 'a) (index: int) : Row<'a> =
#if DEBUG
            if Diagnostics.enabled then
                Diagnostics.describeScope "row" (box (keyOf item))
#endif

            let node, dispose =
                Signal.root (fun () ->
                    if signalRows then
                        renderRow item
                    else
                        render item
                )

            let row =
                {
                    Node = node
                    Dispose = dispose
                    Seen = 0
                    Index = index
                }

#if DEBUG
            Base.trackNode node (fun fresh -> row.Node <- unbox fresh)
#endif

            row

        /// Fill `byKey` from the current rows. Called only when a diff actually
        /// needs key lookups; a mount that only ever appends never pays for it.
        let reindex () =
            if not indexed then
                for i in 0 .. order.Length - 1 do
                    byKey.Set(order.[i], rows.[i])

                indexed <- true

        // Is the previous order a prefix of the new keys (a pure append / a fresh
        // build from empty)? Then we can skip the full diff entirely.
        let inline note (items: 'a[]) (newIndex: int) (oldIndex: int) =
            if not (obj.ReferenceEquals(previous.[oldIndex], items.[newIndex])) then
                replaced.Add newIndex
                replaced.Add oldIndex

        // `keyOf` is assumed pure: the same item has the same key.
        let inline sameKey (newKeys: 'k[]) (items: 'a[]) (newIndex: int) (oldIndex: int) =
            if obj.ReferenceEquals(previous.[oldIndex], items.[newIndex]) then
                true
            elif obj.Equals(order.[oldIndex], newKeys.[newIndex]) then
                replaced.Add newIndex
                replaced.Add oldIndex
                true
            else
                false

        let isAppendOf (newKeys: 'k[]) (items: 'a[]) =
            if order.Length > newKeys.Length then
                false
            else
                let mutable ok = true
                let mutable i = 0

                while ok && i < order.Length do
                    if not (sameKey newKeys items i i) then
                        ok <- false

                    i <- i + 1

                if not ok then
                    replaced.Clear()

                ok

        let isSameBetween (newKeys: 'k[]) (items: 'a[]) (first: int) (last: int) =
            let noted = replaced.Count
            let mutable ok = true
            let mutable i = first

            while ok && i <= last do
                if not (sameKey newKeys items i i) then
                    ok <- false

                i <- i + 1

            if not ok then
                replaced.RemoveRange(noted, replaced.Count - noted)

            ok

        // Are the new keys disjoint from the current ones? Builds the key index
        // (reused by the diff if we fall through). Early-exits on the first shared
        // key, so a reorder/edit - which shares its ends - pays almost nothing.
        let isDisjoint (newKeys: 'k[]) =
            reindex ()
            let mutable dj = true
            let mutable i = 0

            while dj && i < newKeys.Length do
                if byKey.Has newKeys.[i] then
                    dj <- false

                i <- i + 1

            dj

        // A Range delete over the (always contiguous) row span was measured
        // slower than both branches.
        let removeAllRowNodes () =
            let owned =
                if anchor.IsSome then
                    order.Length + 1
                else
                    order.Length

            if int parent.childNodes.length = owned then
                parent.textContent <- Some ""
                anchor |> Option.iter (fun anchor -> parent.appendChild anchor |> ignore)
            else
                for i in 0 .. rows.Length - 1 do
                    parent.removeChild rows.[i].Node |> ignore

        let reconcile (items: 'a[]) =
            let n = items.Length
            let newKeys = newEmptyArray<'k> n

            // Fable's bounds-checked `setItem` is slow here. The writes stay in range: `newKeys` has length `n` and `i` stops at `n - 1`.
            for i in 0 .. n - 1 do
                setAt newKeys i (keyOf items.[i])

            // The general middle diff (prefix/suffix already trimmed), factored out
            // so the fast paths can bypass it entirely.
            let diffMiddle (start: int) (endOld: int) (endNew: int) =
                let newRows = Array.zeroCreate<Row<'a>> n

                for i in 0 .. start - 1 do
                    newRows.[i] <- rows.[i]

                let mutable oi = order.Length - 1
                let mutable ni = n - 1

                while ni > endNew do
                    newRows.[ni] <- rows.[oi]
                    oi <- oi - 1
                    ni <- ni - 1

                // Claim (or create) each row of the new middle, stamping it so the
                // removal pass below can spot the rows nobody claimed.
                generation <- generation + 1
                let count = endNew - start + 1

                // Old position of the row now at each new middle slot (-1 = created
                // this pass), the input to the LIS below.
                let srcIdx =
                    if count > 0 then
                        Array.zeroCreate<int> count
                    else
                        [||]

                for i in start..endNew do
                    let k = newKeys.[i]

                    // Same key still at this index - the bulk of a swap or an
                    // in-place edit - so reuse the row without hashing.
                    if i <= endOld && sameKey newKeys items i i then
                        let e = rows.[i]
                        e.Seen <- generation
                        newRows.[i] <- e
                        srcIdx.[i - start] <- i
                    else
                        // First key that actually has to be looked up - only now is
                        // the index worth building. A pure removal, or an edit
                        // confined to the ends, never reaches here at all.
                        reindex ()

                        match byKey.TryGet k with
                        // An item whose key was changed by mutation leaves a stale entry, as the reference compare skips its key.
                        | ValueSome e when
                            e.Index < order.Length
                            && obj.ReferenceEquals(rows.[e.Index], e)
                            && obj.Equals(order.[e.Index], k)
                            ->
                            note items i e.Index
                            e.Seen <- generation
                            newRows.[i] <- e
                            srcIdx.[i - start] <- e.Index
                        | _ ->
                            let e = make items.[i] i
                            e.Seen <- generation
                            byKey.Set(k, e)
                            newRows.[i] <- e
                            srcIdx.[i - start] <- -1

                // Removals can only come from the old middle: prefix/suffix keys are
                // identical on both sides, and keys are unique. Reached by index via
                // `rows`, so this costs no hashing beyond the keys actually dropped.
                for i in start..endOld do
                    let e = rows.[i]

                    if e.Seen <> generation then
                        e.Dispose.Dispose()
                        parent.removeChild e.Node |> ignore

                        // Nothing to unindex if the index was never built.
                        if indexed then
                            byKey.Delete order.[i]

                // Rows on the longest increasing subsequence of old positions are
                // already correctly ordered relative to each other, so only the rest
                // move. This is what removes the per-row `parentNode`/`nextSibling`
                // probes: a distant swap now touches the DOM twice, not 1000 times.
                let keep =
                    if count > 0 then
                        Array.zeroCreate<bool> count
                    else
                        [||]

                if count > 0 then
                    markLis srcIdx keep

                // Place only the middle, back-to-front. Kept rows still advance
                // `nextSibling`, since they are the reference for the row to their left.
                let mutable nextSibling =
                    if endNew + 1 < n then
                        Some(newRows.[endNew + 1].Node :> Node)
                    else
                        anchor

                for i in endNew .. -1 .. start do
                    let node = newRows.[i].Node

                    if not keep.[i - start] then
                        parent.insertBefore (node, nextSibling) |> ignore

                    nextSibling <- Some node

                order <- newKeys
                rows <- newRows

                // Indices shift from `start` on (the prefix keeps its own).
                for i in start .. n - 1 do
                    newRows.[i].Index <- i

            // Fast path: clearing the whole list. Every row scope still has to be
            // disposed, but the nodes can go in a single DOM operation when the list
            // owns the parent (no sibling content besides its anchor) instead of
            // N removeChild calls.
            if n = 0 then
                if order.Length > 0 then
                    for i in 0 .. rows.Length - 1 do
                        rows.[i].Dispose.Dispose()

                    removeAllRowNodes ()
                    byKey.Clear()
                    indexed <- false
                    order <- [||]
                    rows <- [||]

            // Fast path: pure append (incl. first build). Create only the new tail
            // and insert it in one DocumentFragment - O(added), not O(list).
            else if isAppendOf newKeys items then
                if n > order.Length then
                    let frag = document.createDocumentFragment ()
                    let newRows = Array.zeroCreate<Row<'a>> n

                    for i in 0 .. order.Length - 1 do
                        newRows.[i] <- rows.[i]

                    for i in order.Length .. n - 1 do
                        let e = make items.[i] i

                        // Only keep the index current if one already exists; an
                        // append-only mount never builds it at all.
                        if indexed then
                            byKey.Set(newKeys.[i], e)

                        newRows.[i] <- e
                        frag.appendChild e.Node |> ignore

                    parent.insertBefore (frag, anchor) |> ignore
                    rows <- newRows

                order <- newKeys
            else
                // Trim the common prefix and suffix: those rows keep their key, their
                // entry and their DOM position, so only the middle needs diffing. A
                // removal or an edit at one end collapses to (almost) no work.
                let mutable start = 0
                let lim = min order.Length n

                let mutable trimming = true

                while trimming do
                    while start < lim && obj.ReferenceEquals(previous.[start], items.[start]) do
                        start <- start + 1

                    if start < lim && obj.Equals(order.[start], newKeys.[start]) then
                        replaced.Add start
                        replaced.Add start
                        start <- start + 1
                    else
                        trimming <- false

                let mutable endOld = order.Length - 1
                let mutable endNew = n - 1

                trimming <- true

                while trimming do
                    while endOld >= start
                          && endNew >= start
                          && obj.ReferenceEquals(previous.[endOld], items.[endNew]) do
                        endOld <- endOld - 1
                        endNew <- endNew - 1

                    if
                        endOld >= start
                        && endNew >= start
                        && obj.Equals(order.[endOld], newKeys.[endNew])
                    then
                        replaced.Add endNew
                        replaced.Add endOld
                        endOld <- endOld - 1
                        endNew <- endNew - 1
                    else
                        trimming <- false

                // Full-replace fast path: no common prefix or suffix AND the key sets
                // are disjoint, so the diff would remove every old row and create
                // every new one. Batch it as clear + one DocumentFragment (like the
                // append path) instead of 2N removeChild/insertBefore calls.
                if
                    endOld = endNew
                    && start < endNew
                    && obj.Equals(order.[start], newKeys.[endNew])
                    && obj.Equals(order.[endNew], newKeys.[start])
                    && isSameBetween newKeys items (start + 1) (endNew - 1)
                then
                    note items start endNew
                    note items endNew start
                    let a = rows.[start]
                    let b = rows.[endNew]
                    let afterB: Node option = unbox b.Node.nextSibling
                    parent.insertBefore (b.Node, Some(a.Node :> Node)) |> ignore
                    parent.insertBefore (a.Node, afterB) |> ignore
                    rows.[start] <- b
                    rows.[endNew] <- a
                    b.Index <- start
                    a.Index <- endNew
                    order <- newKeys
                else if start = 0 && endNew = n - 1 && isDisjoint newKeys then
                    for i in 0 .. rows.Length - 1 do
                        rows.[i].Dispose.Dispose()

                    removeAllRowNodes ()

                    let frag = document.createDocumentFragment ()
                    let newRows = Array.zeroCreate<Row<'a>> n

                    for i in 0 .. n - 1 do
                        let e = make items.[i] i
                        newRows.[i] <- e
                        frag.appendChild e.Node |> ignore

                    parent.insertBefore (frag, anchor) |> ignore
                    byKey.Clear()
                    indexed <- false
                    rows <- newRows
                    order <- newKeys
                else
                    diffMiddle start endOld endNew

        let refresh (items: 'a[]) =
            let mutable p = 0

            while p < replaced.Count do
                let i = replaced.[p]
                let item = items.[i]

                if not (obj.Equals(previous.[replaced.[p + 1]], item)) then
                    let row = rows.[i]
                    let fresh = make item i
                    fresh.Seen <- row.Seen
                    parent.insertBefore (fresh.Node, Some(row.Node :> Node)) |> ignore
                    row.Dispose.Dispose()
                    parent.removeChild row.Node |> ignore
                    rows.[i] <- fresh

                    if indexed then
                        byKey.Set(order.[i], fresh)

                p <- p + 2

            replaced.Clear()

        let sub =
            Signal.effect (fun () ->
                let items =
                    if signalRows then
                        source.Value
                    else
                        getItems ()

                // The same array, changed in place: what it held before is gone.
                let changedInPlace = obj.ReferenceEquals(previous, items)

                if changedInPlace then
                    previous <- Array.create order.Length (unbox<'a> unseen)

                replaced.Clear()
                reconcile items

                if signalRows || changedInPlace then
                    replaced.Clear()
                else
                    refresh items

                previous <- items
            )

#if DEBUG
        if Diagnostics.enabled then
            Diagnostics.attachBinding (unbox sub) "each" (box parent)
#endif

        let disposeAll () =
            sub.Dispose()

            // Walk `rows`, not `byKey` - the index may never have been built.
            for i in 0 .. rows.Length - 1 do
                rows.[i].Dispose.Dispose()
                parent.removeChild rows.[i].Node |> ignore

            byKey.Clear()
            indexed <- false
            order <- [||]
            rows <- [||]
            previous <- [||]

            if signalRows then
                Graph.dispose (unbox<ReactiveNode> positions)
                Graph.dispose (unbox<ReactiveNode> source)

        // Tear the whole list down with the enclosing component scope, too.
        Signal.onCleanup disposeAll

        { new IDisposable with
            member _.Dispose() = disposeAll ()
        }

    /// Render `items` into `parent` (rows placed before `anchor`, `None` to
    /// append). Each row's `render` runs in its own `Signal.root`, disposed
    /// when the row leaves or the enclosing scope tears down. A row whose key
    /// survives but whose item is no longer equal is rendered again.
    let keyedEach
        (parent: Node)
        (anchor: Node option)
        (getItems: unit -> 'a[])
        (keyOf: 'a -> 'k)
        (render: 'a -> HTMLElement)
        : IDisposable
        =
        keyedEachWith parent anchor getItems keyOf render Unchecked.defaultof<_>

    /// `keyedEach` whose `render` gets a signal of the row's item: a row whose
    /// key survives keeps its element and its scope, and the signal takes the new item.
    let keyedEachInPlace
        (parent: Node)
        (anchor: Node option)
        (getItems: unit -> 'a[])
        (keyOf: 'a -> 'k)
        (render: Signal<'a> -> HTMLElement)
        : IDisposable
        =
        keyedEachWith parent anchor getItems keyOf Unchecked.defaultof<_> render
