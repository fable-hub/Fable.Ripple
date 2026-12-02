namespace Fable.Ripple.Internal

open Fable.Ripple

/// Everything created inside one dynamic region - a component, a list row - so
/// it can be torn down as a unit. No weak references: disposal is explicit and deterministic.
type internal Scope() =

    // Only `Nodes` is eager. A scope always registers at least one
    // effect/computed, so making it lazy would buy nothing and add a check to
    // the hot registration path. Cleanups and Children are the exception (a
    // plain list-row has neither), so they stay `ValueNone` until their cold
    // paths allocate them.

    /// The computeds and effects registered with this scope, unlinked from
    /// their sources on teardown.
    member val First: ReactiveNode voption = ValueNone with get, set

    /// Callbacks from `Signal.onCleanup`, run before the nodes are unlinked.
    member val Cleanups: ResizeArray<unit -> unit> voption = ValueNone with get, set

    /// Scopes opened inside this one. Disposed first, so teardown runs innermost-out.
    member val Children: ResizeArray<Scope> voption = ValueNone with get, set

    /// Set once torn down, so a second `dispose` is a no-op and so a parent can
    /// tell a dead child from a live one.
    member val Disposed = false with get, set

    /// `Children.Count` at which the next sweep of dead children runs.
    member val CompactAt = 8 with get, set

    /// The cleanup list, allocated on first registration.
    member this.EnsureCleanups() =
        match this.Cleanups with
        | ValueSome a -> a
        | ValueNone ->
            let a = ResizeArray<unit -> unit>()
            this.Cleanups <- ValueSome a
            a

    /// The child list, allocated when this scope first nests another.
    member this.EnsureChildren() =
        match this.Children with
        | ValueSome a -> a
        | ValueNone ->
            let a = ResizeArray<Scope>()
            this.Children <- ValueSome a
            a

    /// Tear down: dispose child scopes, run cleanups, then unlink every
    /// registered computed/effect from its sources. Disposed nodes stay in their
    /// sources' observer lists until `Graph.releaseSweeps`; `Graph.iterObservers`
    /// skips them.
    ///
    /// Children are not detached one by one - the list is cleared wholesale.
    member private this.TearDown() =
        this.Disposed <- true

        this.Children
        |> ValueOption.iter (fun children ->
            for i in 0 .. children.Count - 1 do
                children.[i].TearDown()

            children.Clear()
        )

        this.Cleanups
        |> ValueOption.iter (fun cleanups ->
            for i in 0 .. cleanups.Count - 1 do
                cleanups.[i] ()

            cleanups.Clear()
        )

        let mutable cursor = this.First

#if DEBUG
        if Diagnostics.enabled then
            Diagnostics.scopeDisposed this

            while cursor.IsSome do
                Diagnostics.nodeDisposed cursor.Value
                cursor <- cursor.Value.NextOwned

            cursor <- this.First
#endif

        while cursor.IsSome do
            let node = cursor.Value
            node.Disposed <- true
            Owner.disposeOwned node

            if NodeFlags.has NodeFlags.External node.Flags then
                Graph.noteDeadReader ()

            cursor <- node.NextOwned

        cursor <- this.First
        this.First <- ValueNone

        // One count per edge: a node that read a source twice is listed twice in
        // its observers.
        while cursor.IsSome do
            let node = cursor.Value

            Graph.iterSourcesFrom
                node
                0
                (fun source ->
                    if not source.Disposed then
                        Graph.noteDeadObserver source
                )

            node.FirstSource <- ValueNone
            node.RestSources <- ValueNone
            node.State <- NodeState.Clean
            node.Queued <- false
            // The node stays referenced from its sources until the sweep.
            node.Fn <- null
            cursor <- node.NextOwned
            node.NextOwned <- ValueNone

    // Tear the scope down. Idempotent; a disposed child stays in its parent's
    // list until the next sweep, where `Disposed` is what marks it dead.
    interface System.IDisposable with
        member this.Dispose() =
            if not this.Disposed then
                Graph.holdSweeps ()

                try
                    this.TearDown()
                finally
                    Graph.releaseSweeps ()

/// Ownership: which scope new computeds/effects belong to, and how a scope is torn down.
module internal Scope =

    let mutable private currentScope: Scope = Unchecked.defaultof<_>

    // `Tracking.ownerNode` when the innermost open root started.
    let mutable private rootOwner: ReactiveNode = Unchecked.defaultof<_>

    let private owner () : Scope =
        let r = Tracking.ownerNode ()

        if isNull (box r) || obj.ReferenceEquals(r, rootOwner) then
            currentScope
        elif NodeFlags.has NodeFlags.HasOwned r.Flags then
            unbox<Scope> (Owner.getOwned r)
        else
            let s = new Scope()

            if not (NodeFlags.has NodeFlags.DisposesOwned r.Flags) then
                let run = r.Fn
                r.Flags <- r.Flags ||| NodeFlags.DisposesOwned

                r.Fn <-
                    box (fun () ->
                        Tracking.untracked (fun () -> Owner.disposeOwned r)
                        (unbox<unit -> obj> run) ()
                    )

            Owner.setOwned r s
            s

    /// Register a node with its owner scope, if any, so it is unlinked when
    /// that scope is disposed.
    let register (node: ReactiveNode) =
        let s = owner ()

        if not (isNull (box s)) then
            node.NextOwned <- s.First
            s.First <- ValueSome node

    /// Register a cleanup callback with the owner scope, if any.
    let onCleanup (fn: unit -> unit) =
        let s = owner ()

        if not (isNull (box s)) then
            s.EnsureCleanups().Add fn

    /// Drop the dead entries from `children`. A child is not unhooked when it is
    /// disposed - nothing in a scope points back at its parent - so without this
    /// a long-lived parent keeps one dead scope per list row ever rendered.
    let private compact (parent: Scope) (children: ResizeArray<Scope>) =
        let mutable w = 0

        for readIdx in 0 .. children.Count - 1 do
            let child = children.[readIdx]

            if not child.Disposed then
                children.[w] <- child
                w <- w + 1

        while children.Count > w do
            children.RemoveAt(children.Count - 1)

        parent.CompactAt <- max 8 (children.Count * 2)

    /// Tear a scope down. Idempotent.
    let dispose (scope: Scope) = (scope :> System.IDisposable).Dispose()

    /// Run `fn` inside a fresh scope nested under the current one. Returns its
    /// result and a disposer that tears the scope down.
    let root (fn: unit -> 'a) : 'a * System.IDisposable =
        let prevScope = currentScope
        let prevOwner = rootOwner
        let r = Tracking.ownerNode ()
        let s = new Scope()

        // A root made during a run is not owned.
        if
            not (isNull (box prevScope))
            && (isNull (box r) || obj.ReferenceEquals(r, prevOwner))
        then
            let p = prevScope
            let children = p.EnsureChildren()

            if children.Count >= p.CompactAt then
                compact p children

            children.Add s

        currentScope <- s
        rootOwner <- r

#if DEBUG
        let tracked = Diagnostics.enabled

        let previousInfo =
            if tracked then
                Diagnostics.scopeOpened s
            else
                null
#endif

        try
            fn (), (s :> System.IDisposable)
        finally
            currentScope <- prevScope
            rootOwner <- prevOwner

#if DEBUG
            if tracked then
                Diagnostics.scopeClosed previousInfo
#endif
