namespace Fable.Ripple

/// What a reactive node is.
type DebugNodeKind =
    /// A `Var`: written by the application.
    | Source = 0
    /// A derived signal, recomputed on read when a dependency changed.
    | Computed = 1
    /// An effect: re-runs when a dependency changed. DOM bindings are effects.
    | Effect = 2

[<RequireQualifiedAccess>]
module DebugNodeKind =

    /// `source`, `computed` or `effect`.
    let name (kind: DebugNodeKind) =
        match kind with
        | DebugNodeKind.Source -> "source"
        | DebugNodeKind.Computed -> "computed"
        | _ -> "effect"

/// What one step of an update did.
type DebugStepKind =
    /// A source was written.
    | Write = 0
    /// A computed was recomputed.
    | Evaluate = 1
    /// An effect ran.
    | Run = 2

/// One step of an update, in the order it completed.
type DebugStep =
    {
        /// Position in the update, from 0.
        Order: int
        Kind: DebugStepKind
        NodeId: int
        /// The node whose change made this one run, possibly in an earlier update. -1 for
        /// a write, a first run, or a node that ran without being invalidated.
        CauseId: int
        /// For a write, the computed or effect that was running when it happened. -1
        /// when the write came from outside the graph (an event handler, a timer).
        WriterId: int
        /// For a computed, whether the value changed. `false` means the equality cutoff
        /// stopped the propagation here.
        Changed: bool
        /// The value before the step.
        Before: string
        /// The value after the step. For a DOM binding, what the binding wrote.
        After: string
        /// Milliseconds, including the nodes evaluated during this one.
        Duration: float
        /// How many evaluations were running when this one started.
        Depth: int
        /// For a write, where it was made, as `url:line:column`. Empty when unknown, and
        /// for the other steps.
        Location: string
    }

/// Everything that happened between a cause and the moment the graph settled. A
/// snapshot: it does not change once the update has settled.
type DebugUpdate =
    {
        Id: int
        /// Updates with the same task ran in the same JavaScript task, before the
        /// browser could paint.
        Task: int
        /// What started the update: the DOM event, or the place a write came from.
        Trigger: string
        /// Where the first write of the update came from, as `url:line:column`. Empty
        /// when unknown.
        TriggerLocation: string
        /// The update only built nodes and ran them for the first time: a mount, a list
        /// row. False when it wrote a source from outside any computed or effect.
        IsMount: bool
        /// `performance.now()` when the update opened.
        Started: float
        /// Milliseconds from the first step to the moment the update settled.
        Duration: float
        Steps: DebugStep[]
        /// Steps not recorded because the update exceeded the step limit.
        Dropped: int
        /// Ids of the nodes created during the update.
        Created: int[]
        /// Ids of the nodes disposed during the update.
        Disposed: int[]
        /// Number of scopes opened during the update.
        ScopesCreated: int
        /// Number of scopes disposed during the update.
        ScopesDisposed: int
    }
