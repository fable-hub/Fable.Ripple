namespace Fable.Ripple.Internal

open Fable.Ripple

/// What is currently being evaluated, and therefore whose reads become
/// dependencies. Owns read tracking, recomputation and edge reconciliation.
module internal Tracking =

    // The node being (re-)evaluated, whose reads become dependencies.
    // `ValueNone` when nothing is tracking.
    let mutable private current: ReactiveNode voption = ValueNone

    // Reads are matched against `current`'s sources in order, so a stable graph
    // reuses its edges instead of rebuilding them.

    // The reads that diverged from the previous sources, collected from the first
    // mismatch on. `ValueNone` while the run still matches - the common case.
    let mutable private currentGets: ResizeArray<ReactiveNode> voption = ValueNone

    // How many leading sources this run has re-read in order; also where the
    // stale tail starts once reconciliation kicks in.
    let mutable private currentGetsIndex = 0

    // The node whose run `untracked` hid from `current`; it still owns what is created.
    let mutable private untrackedOwner: ReactiveNode = Unchecked.defaultof<_>

    /// The computed or effect whose run owns what is created now, or null.
    let ownerNode () : ReactiveNode =
        match current with
        | ValueSome n -> n
        | ValueNone -> untrackedOwner

    /// Record that `current` reads `node`. While reads arrive in the same order
    /// as the previous run, just advance the index (no edge mutation); on the
    /// first mismatch, collect the new tail into `currentGets`. A read of the
    /// source just recorded adds no edge.
    let track (node: ReactiveNode) =
        match current with
        | ValueNone -> ()
        | ValueSome cur ->
            match currentGets with
            | ValueNone ->
                if
                    currentGetsIndex > 0
                    && obj.ReferenceEquals(Graph.sourceAt cur (currentGetsIndex - 1), node)
                then
                    ()
                elif currentGetsIndex = Graph.sourceCount cur then
                    Graph.addSource cur node

                    // A disposed node never notifies, and its readers' teardown does not count it.
                    if not node.Disposed then
                        Graph.addObserver node cur

                    currentGetsIndex <- currentGetsIndex + 1
                elif obj.ReferenceEquals(Graph.sourceAt cur currentGetsIndex, node) then
                    currentGetsIndex <- currentGetsIndex + 1
                else
                    let g = ResizeArray<ReactiveNode>()
                    currentGets <- ValueSome g
                    g.Add node
            | ValueSome gets ->
                let last =
                    if gets.Count > 0 then
                        ValueSome gets.[gets.Count - 1]
                    elif currentGetsIndex > 0 then
                        ValueSome(Graph.sourceAt cur (currentGetsIndex - 1))
                    else
                        ValueNone

                match last with
                | ValueSome l when obj.ReferenceEquals(l, node) -> ()
                | _ -> gets.Add node

    /// Bring `node` up to date, recomputing only if a dependency truly changed.
    let rec updateIfNecessary (node: ReactiveNode) =
        if node.State = NodeState.Check then
            // A source that actually changed will flip us to Dirty; stop early then.
            let count = Graph.sourceCount node
            let mutable i = 0

            while node.State = NodeState.Check && i < count do
                updateIfNecessary (Graph.sourceAt node i)
                i <- i + 1

        if node.State = NodeState.Dirty then
            recompute node

            // A write made by this run can leave a source stale. A stale source doesn't
            // notify again, so an effect marked Clean above it would never be queued.
            if node.IsEffect then
                for i in 0 .. Graph.sourceCount node - 1 do
                    updateIfNecessary (Graph.sourceAt node i)

        node.State <- NodeState.Clean

    and private recompute (node: ReactiveNode) =
#if DEBUG
        let frame =
            if Diagnostics.enabled then
                Diagnostics.beginEval node
            else
                null
#endif

        let prevCurrent = current
        let prevGets = currentGets
        let prevIndex = currentGetsIndex
        let prevContext = Context.get ()
        current <- ValueSome node
        currentGets <- ValueNone
        currentGetsIndex <- 0
        Context.current <- node.Context
        node.Flags <- NodeFlags.countRun node.Flags
        let startCount = Graph.sourceCount node
        let mutable changed = false
        let mutable completed = false

        try
            changed <- (unbox<IRecompute> node).Recompute()

            // Reconcile edges only where the dependency set diverged, and only on
            // success - a partial `currentGets` from a throwing evaluation must
            // not touch the graph. A stable graph mutates nothing here.
            match currentGets with
            | ValueSome gets ->
                // Reads diverged at `currentGetsIndex`: drop the old tail, append new.
                Graph.unlinkSourcesTail node currentGetsIndex
                Graph.truncateSources node currentGetsIndex

                for i in 0 .. gets.Count - 1 do
                    let s = gets.[i]
                    Graph.addSource node s

                    if not s.Disposed then
                        Graph.addObserver s node
            | ValueNone ->
                // Read fewer sources than before: drop the stale tail.
                if Graph.sourceCount node > currentGetsIndex then
                    Graph.unlinkSourcesTail node currentGetsIndex
                    Graph.truncateSources node currentGetsIndex

            completed <- true
        finally
            if not completed && Graph.sourceCount node > startCount then
                Graph.unlinkSourcesTail node startCount
                Graph.truncateSources node startCount

            // Always restore the tracking globals, even if evaluation threw, so a
            // user exception cannot leave the engine wedged mid-computation. The
            // node stays dirty (its `State <- clean` is skipped) and retries later.
            current <- prevCurrent
            currentGets <- prevGets
            currentGetsIndex <- prevIndex
            Context.current <- prevContext

#if DEBUG
            if not (isNull frame) then
                Diagnostics.endEval frame completed changed
#endif

        if changed then
            Graph.iterObservers
                node
                (fun o ->
                    if int o.State < int NodeState.Dirty then
#if DEBUG
                        if Diagnostics.enabled && Diagnostics.recording then
                            Diagnostics.dirtied o node
#endif

                        o.State <- NodeState.Dirty
                )

    /// The node whose reads are being tracked, if any.
    let observer () : ReactiveNode voption = current

    let untracked (fn: unit -> 'a) =
        let prev = current
        let prevOwner = untrackedOwner

        if prev.IsSome then
            untrackedOwner <- prev.Value

        current <- ValueNone

        try
            fn ()
        finally
            current <- prev
            untrackedOwner <- prevOwner
