import { defaultOf, equals } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Context_current, Context_get, ReactiveNode__get_Flags } from "./ReactiveNode.fs.js";
import { Diagnostics_attachBinding, Diagnostics_created, Diagnostics_discard, Diagnostics_enabled, Diagnostics_takeBinding } from "./Internal/Diagnostics.fs.js";
import { observerCount, sourceCount } from "./Internal/Graph.fs.js";
import { untracked, updateIfNecessary } from "./Internal/Tracking.fs.js";
import { batch } from "./Internal/Scheduler.fs.js";
import { Effect_$ctor_3A5B6456, Var$1_$ctor_Z4606F8CC, Var$1__get_Current } from "./Types.fs.js";
import { ScopeModule_onCleanup, ScopeModule_register, ScopeModule_root } from "./Internal/Scope.fs.js";
//#region ../src/Fable.Ripple/Api.fs.js
function Var_defaultEquals(a, b) {
	return equals(a, b);
}
/**
* Create a writable source with a custom cutoff equality (a write is
* a no-op when the new value is <paramref name="equals" /> the old).
*/
function Var_createWith(equals, initial) {
	const v = Var$1_$ctor_Z4606F8CC(initial, void 0, equals);
	if (Diagnostics_enabled()) Diagnostics_created(v, 0, () => Var$1__get_Current(v));
	return v;
}
/**
* Create a writable source (structural equality).
*/
function Var_create(initial) {
	return Var_createWith(Var_defaultEquals, initial);
}
function Signal_defaultEquals(a, b) {
	return equals(a, b);
}
/**
* A signal that never changes.
*/
function Signal_constant(value) {
	const v = Var$1_$ctor_Z4606F8CC(value, () => value, Signal_defaultEquals);
	if (Diagnostics_enabled()) Diagnostics_created(v, 1, () => Var$1__get_Current(v));
	ScopeModule_register(v);
	return v;
}
/**
* Create a cached derived signal with a custom cutoff equality.
*/
function Signal_computedWith(equals, f) {
	const v = Var$1_$ctor_Z4606F8CC(defaultOf(), f, equals);
	if (Diagnostics_enabled()) Diagnostics_created(v, 1, () => Var$1__get_Current(v));
	ScopeModule_register(v);
	return v;
}
/**
* Create a cached derived signal from an auto-tracked computation.
*/
function Signal_computed(f) {
	return Signal_computedWith(Signal_defaultEquals, f);
}
/**
* Derive a signal by mapping one signal (structural equality).
*/
function Signal_map(f, a) {
	return Signal_computed(() => f(a.Value));
}
/**
* Derive a signal by combining two signals (applicative, static deps).
*/
function Signal_map2(f, a, b) {
	return Signal_computed(() => f(a.Value, b.Value));
}
/**
* Derive a signal by combining three signals.
*/
function Signal_map3(f, a, b, c) {
	return Signal_computed(() => f(a.Value, b.Value, c.Value));
}
function Signal_autorunKept(fn) {
	const patternInput = Diagnostics_takeBinding();
	const target = patternInput[1];
	const binding = patternInput[0];
	const eff = Effect_$ctor_3A5B6456(fn);
	if (Diagnostics_enabled()) {
		Diagnostics_created(eff, 2, defaultOf());
		if (!(binding == null)) Diagnostics_attachBinding(eff, binding, target);
	}
	updateIfNecessary(eff);
	if ((sourceCount(eff) > 0 ? true : (ReactiveNode__get_Flags(eff) & 128) !== 0) ? true : (ReactiveNode__get_Flags(eff) & 256) !== 0) {
		ScopeModule_register(eff);
		return true;
	} else {
		if (Diagnostics_enabled()) Diagnostics_discard(eff);
		return false;
	}
}
/**
* Run `fn` now and re-run it whenever a signal it reads changes. The effect
* lives as long as the enclosing scope; there is no handle to dispose it earlier.
* A body that reads no signal on its first run is not kept.
*/
function Signal_autorun(fn) {
	if (!Signal_autorunKept(fn)) console.warn("Signal.autorun: the body read no signal on its first run, so it will not run again. Read the signals before any early return.");
}
/**
* Run `fn` now and re-run it whenever a signal it reads changes.
*/
function Signal_effect(fn) {
	const eff = Effect_$ctor_3A5B6456(fn);
	if (Diagnostics_enabled()) Diagnostics_created(eff, 2, defaultOf());
	ScopeModule_register(eff);
	updateIfNecessary(eff);
	return eff;
}
/**
* Run `handler` now with the current value and again on every change.
*/
function Signal_subscribe(handler, s) {
	return Signal_effect(() => {
		handler(s.Value);
	});
}
/**
* Coalesce multiple writes into a single flush.
*/
function Signal_batch(fn) {
	batch(fn);
}
/**
* Run `fn` without registering any of its reads as dependencies.
*/
function Signal_untracked(fn) {
	return untracked(fn);
}
/**
* Run `fn` inside a fresh scope; disposing the returned handle tears it down.
*/
function Signal_root(fn) {
	return ScopeModule_root(fn);
}
/**
* Register a cleanup callback with the current scope. Inside an effect or
* computed, it runs before the next run and when the node is disposed.
*/
function Signal_onCleanup(fn) {
	ScopeModule_onCleanup(fn);
}
/**
* The ambient context, see `withContext`. `null` outside one.
*/
function Signal_context() {
	return Context_current();
}
/**
* Run `fn` with `value` as the ambient context. Every effect and computed
* created inside captures it and runs under it again when it re-evaluates.
*/
function Signal_withContext(value, fn) {
	const prev = Context_get();
	Context_current(value);
	try {
		return fn();
	} finally {
		Context_current(prev);
	}
}
/**
* Number of live observers of a signal. Diagnostic.
*/
function Signal_observerCount(s) {
	return observerCount(s) | 0;
}
//#endregion
export { Signal_autorun, Signal_autorunKept, Signal_batch, Signal_computed, Signal_computedWith, Signal_constant, Signal_context, Signal_effect, Signal_map, Signal_map2, Signal_map3, Signal_observerCount, Signal_onCleanup, Signal_root, Signal_subscribe, Signal_untracked, Signal_withContext, Var_create, Var_createWith };

//# sourceMappingURL=Api.fs.js.map