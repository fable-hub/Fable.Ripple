import { clear } from "../../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { item } from "../../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { ReactiveNode__get_Disposed, ReactiveNode__get_FirstObserver, ReactiveNode__get_IsEffect, ReactiveNode__get_Queued, ReactiveNode__get_RestObservers, ReactiveNode__get_State, ReactiveNode__set_Queued_Z1FBCCD16, ReactiveNode__set_State_Z12CE0414 } from "../ReactiveNode.fs.js";
import { Diagnostics_dirtied, Diagnostics_enabled, Diagnostics_flushed, Diagnostics_recording } from "./Diagnostics.fs.js";
import { holdSweeps, releaseSweeps } from "./Graph.fs.js";
import { updateIfNecessary } from "./Tracking.fs.js";
//#region ../src/Fable.Ripple/Internal/Scheduler.fs.js
var pending = [];
var batchDepth = 0;
var flushing = false;
function stale(node, target) {
	if (ReactiveNode__get_State(node) < target) {
		const wasClean = ReactiveNode__get_State(node) === 0;
		ReactiveNode__set_State_Z12CE0414(node, target);
		if (ReactiveNode__get_IsEffect(node) && !ReactiveNode__get_Queued(node)) {
			ReactiveNode__set_Queued_Z1FBCCD16(node, true);
			pending.push(node);
		}
		if (wasClean) {
			const n = node;
			const option = ReactiveNode__get_FirstObserver(n);
			if (option != null) {
				const o_1 = option;
				if (!ReactiveNode__get_Disposed(o_1)) stale(o_1, 1);
			}
			const option_1 = ReactiveNode__get_RestObservers(n);
			if (option_1 != null) {
				const a = option_1;
				for (let i = 0, limit = a.length - 1 | 0; i <= limit; i++) {
					const o_1_1 = a[i] ?? item(i, a);
					if (!ReactiveNode__get_Disposed(o_1_1)) stale(o_1_1, 1);
				}
			}
		}
	}
}
function flush() {
	if (!flushing) {
		flushing = true;
		holdSweeps();
		let i = 0;
		try {
			while (i < pending.length) {
				const e = pending[i] ?? item(i, pending);
				i = i + 1 | 0;
				ReactiveNode__set_Queued_Z1FBCCD16(e, false);
				if (ReactiveNode__get_State(e) !== 0) updateIfNecessary(e);
			}
		} finally {
			for (let j = i, limit = pending.length - 1 | 0; j <= limit; j++) ReactiveNode__set_Queued_Z1FBCCD16(pending[j] ?? item(j, pending), false);
			clear(pending);
			flushing = false;
			releaseSweeps();
			Diagnostics_flushed();
		}
	}
}
/**
* A source's value changed: mark observers and flush unless batching.
*/
function notifyChange(source) {
	if (Diagnostics_enabled() && Diagnostics_recording()) {
		const n = source;
		const option = ReactiveNode__get_FirstObserver(n);
		if (option != null) {
			const o_1 = option;
			if (!ReactiveNode__get_Disposed(o_1)) Diagnostics_dirtied(o_1, source);
		}
		const option_1 = ReactiveNode__get_RestObservers(n);
		if (option_1 != null) {
			const a = option_1;
			for (let i = 0, limit = a.length - 1 | 0; i <= limit; i++) {
				const o_1_1 = a[i] ?? item(i, a);
				if (!ReactiveNode__get_Disposed(o_1_1)) Diagnostics_dirtied(o_1_1, source);
			}
		}
	}
	const n_1 = source;
	const option_2 = ReactiveNode__get_FirstObserver(n_1);
	if (option_2 != null) {
		const o_3 = option_2;
		if (!ReactiveNode__get_Disposed(o_3)) stale(o_3, 2);
	}
	const option_3 = ReactiveNode__get_RestObservers(n_1);
	if (option_3 != null) {
		const a_1 = option_3;
		for (let i_1 = 0, limit_1 = a_1.length - 1 | 0; i_1 <= limit_1; i_1++) {
			const o_1_2 = a_1[i_1] ?? item(i_1, a_1);
			if (!ReactiveNode__get_Disposed(o_1_2)) stale(o_1_2, 2);
		}
	}
	if (batchDepth === 0) flush();
}
function batch(fn) {
	batchDepth = batchDepth + 1 | 0;
	holdSweeps();
	try {
		fn();
	} finally {
		batchDepth = batchDepth - 1 | 0;
		try {
			if (batchDepth === 0) flush();
		} finally {
			releaseSweeps();
		}
	}
}
//#endregion
export { batch, flush, notifyChange };

//# sourceMappingURL=Scheduler.fs.js.map