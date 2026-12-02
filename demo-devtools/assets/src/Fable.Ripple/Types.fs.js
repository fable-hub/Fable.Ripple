import { defaultOf } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Operators_InvalidOp } from "../../demo/fable_modules/fable-library-js.5.28.0/FSharp.Core.js";
import { ReactiveNode, ReactiveNode__get_Flags, ReactiveNode__get_Fn } from "./ReactiveNode.fs.js";
import { Diagnostics_enabled, Diagnostics_write } from "./Internal/Diagnostics.fs.js";
import { dispose } from "./Internal/Graph.fs.js";
import { track, updateIfNecessary } from "./Internal/Tracking.fs.js";
import { notifyChange } from "./Internal/Scheduler.fs.js";
//#region ../src/Fable.Ripple/Types.fs.js
/**
* The reactive node and the writable handle. A **source** (`Var.create`) is a
* `Var<'T>` you read and write; a **computed** is the same node type built with a
* recompute function but handed back read-only as a `Signal<'T>`. ONE runtime
* class backs both, so every read stays monomorphic (no dispatch, no hidden-class
* polymorphism). Reading `.Value` inside a computation registers a dependency.
*/
var Var$1 = class extends ReactiveNode {
	constructor(initial, compute, equals) {
		super(compute == null ? 0 : 66, compute == null ? defaultOf() : (() => {
			return compute;
		})());
		this.equals = equals;
		this.value = initial;
	}
	get Value() {
		return Var$1__get_Value(this);
	}
	Peek() {
		return Var$1__Peek(this);
	}
	Recompute() {
		const this$ = this;
		if (ReactiveNode__get_Fn(this$) == null) return false;
		else {
			const nv = ReactiveNode__get_Fn(this$)();
			if (this$.equals(this$.value, nv)) return false;
			else {
				this$.value = nv;
				return true;
			}
		}
	}
};
function Var$1_$ctor_Z4606F8CC(initial, compute, equals) {
	return new Var$1(initial, compute, equals);
}
/**
* The current value. Reading tracks a dependency and pulls the signal up to
* date; setting notifies observers when the value differs. A computed is only
* handed out as a read-only `Signal<'T>`; writing one through a downcast throws.
*/
function Var$1__get_Value(this$) {
	track(this$);
	updateIfNecessary(this$);
	return this$.value;
}
/**
* The current value. Reading tracks a dependency and pulls the signal up to
* date; setting notifies observers when the value differs. A computed is only
* handed out as a read-only `Signal<'T>`; writing one through a downcast throws.
*/
function Var$1__set_Value_2B595(this$, v) {
	if ((ReactiveNode__get_Flags(this$) & 64) !== 0) throw Operators_InvalidOp("Cannot write to a computed signal.");
	if (!this$.equals(this$.value, v)) {
		if (Diagnostics_enabled()) Diagnostics_write(this$, this$.value, v);
		this$.value = v;
		notifyChange(this$);
	}
}
function Var$1__get_Current(_) {
	return _.value;
}
/**
* Read the current value without registering a dependency.
*/
function Var$1__Peek(this$) {
	updateIfNecessary(this$);
	return this$.value;
}
/**
* This source as a read-only <c>Signal</c>. Rarely needed: every
* <c>Signal</c> parameter accepts a <c>Var</c> directly. Use it to store a
* source in the same collection as derived signals.
*/
function Var$1__get_Signal(this$) {
	return this$;
}
/**
* Side-effecting node: re-runs `fn` (re-tracking its reads) whenever a signal it
* read changes. Backs `Signal.effect` / `Signal.subscribe`.
*/
var Effect = class extends ReactiveNode {
	constructor(fn) {
		super(6, fn);
	}
	Recompute() {
		const this$ = this;
		if (!(ReactiveNode__get_Fn(this$) == null)) ReactiveNode__get_Fn(this$)();
		return false;
	}
	Dispose() {
		dispose(this);
	}
};
function Effect_$ctor_3A5B6456(fn) {
	return new Effect(fn);
}
//#endregion
export { Effect, Effect_$ctor_3A5B6456, Var$1, Var$1_$ctor_Z4606F8CC, Var$1__Peek, Var$1__get_Current, Var$1__get_Signal, Var$1__get_Value, Var$1__set_Value_2B595 };

//# sourceMappingURL=Types.fs.js.map