import { Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
//#region ../src/Fable.Ripple/DebugTypes.fs.js
/**
* `source`, `computed` or `effect`.
*/
function DebugNodeKindModule_name(kind) {
	switch (kind) {
		case 0: return "source";
		case 1: return "computed";
		default: return "effect";
	}
}
/**
* One step of an update, in the order it completed.
*/
var DebugStep = class extends Record {
	constructor(Order, Kind, NodeId, CauseId, WriterId, Changed, Before, After, Duration, Depth, Location) {
		super();
		this.Order = Order | 0;
		this.Kind = Kind;
		this.NodeId = NodeId | 0;
		this.CauseId = CauseId | 0;
		this.WriterId = WriterId | 0;
		this.Changed = Changed;
		this.Before = Before;
		this.After = After;
		this.Duration = Duration;
		this.Depth = Depth | 0;
		this.Location = Location;
	}
};
/**
* Everything that happened between a cause and the moment the graph settled. A
* snapshot: it does not change once the update has settled.
*/
var DebugUpdate = class extends Record {
	constructor(Id, Task, Trigger, TriggerLocation, IsMount, Started, Duration, Steps, Dropped, Created, Disposed, ScopesCreated, ScopesDisposed) {
		super();
		this.Id = Id | 0;
		this.Task = Task | 0;
		this.Trigger = Trigger;
		this.TriggerLocation = TriggerLocation;
		this.IsMount = IsMount;
		this.Started = Started;
		this.Duration = Duration;
		this.Steps = Steps;
		this.Dropped = Dropped | 0;
		this.Created = Created;
		this.Disposed = Disposed;
		this.ScopesCreated = ScopesCreated | 0;
		this.ScopesDisposed = ScopesDisposed | 0;
	}
};
//#endregion
export { DebugNodeKindModule_name, DebugStep, DebugUpdate };

//# sourceMappingURL=DebugTypes.fs.js.map