import { clear } from "../../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { value } from "../../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { item, setItem } from "../../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { Owner_disposeOwned, ReactiveNode__get_Affected, ReactiveNode__get_DeadObservers, ReactiveNode__get_Disposed, ReactiveNode__get_FirstObserver, ReactiveNode__get_FirstSource, ReactiveNode__get_Flags, ReactiveNode__get_RestObservers, ReactiveNode__get_RestSources, ReactiveNode__set_Affected_Z1FBCCD16, ReactiveNode__set_DeadObservers_Z524259A4, ReactiveNode__set_Disposed_Z1FBCCD16, ReactiveNode__set_FirstObserver_Z46457FEC, ReactiveNode__set_FirstSource_Z46457FEC, ReactiveNode__set_Queued_Z1FBCCD16, ReactiveNode__set_RestObservers_6EF2C44D, ReactiveNode__set_RestSources_6EF2C44D, ReactiveNode__set_State_Z12CE0414 } from "../ReactiveNode.fs.js";
import { Diagnostics_enabled, Diagnostics_nodeDisposed } from "./Diagnostics.fs.js";
//#region ../src/Fable.Ripple/Internal/Graph.fs.js
function sourceCount(n) {
	if (ReactiveNode__get_FirstSource(n) != null) {
		const matchValue_1 = ReactiveNode__get_RestSources(n);
		if (matchValue_1 == null) return 1;
		else return 1 + matchValue_1.length | 0;
	} else return 0;
}
/**
* Logical source `i` (caller guarantees `0 <= i < sourceCount n`).
*/
function sourceAt(n, i) {
	let copyOfStruct_1;
	if (i === 0) return value(ReactiveNode__get_FirstSource(n));
	else return item(i - 1 | 0, (copyOfStruct_1 = ReactiveNode__get_RestSources(n), value(copyOfStruct_1)));
}
function ensureRestSources(n) {
	const matchValue = ReactiveNode__get_RestSources(n);
	if (matchValue == null) {
		const a_1 = [];
		ReactiveNode__set_RestSources_6EF2C44D(n, a_1);
		return a_1;
	} else return matchValue;
}
function addSource(n, s) {
	if (ReactiveNode__get_FirstSource(n) != null) ensureRestSources(n).push(s);
	else ReactiveNode__set_FirstSource_Z46457FEC(n, s);
}
/**
* Keep the first `len` logical sources, drop the rest (keeps the overflow
* array allocated but empty, so a stable regrow reuses it).
*/
function truncateSources(n, len) {
	if (len <= 0) {
		ReactiveNode__set_FirstSource_Z46457FEC(n, void 0);
		const option = ReactiveNode__get_RestSources(n);
		if (option != null) clear(option);
	} else {
		const option_1 = ReactiveNode__get_RestSources(n);
		if (option_1 != null) {
			const a_1 = option_1;
			while (a_1.length > (len - 1 | 0)) a_1.splice(a_1.length - 1 | 0, 1);
		}
	}
}
function observerSlots(n) {
	if (ReactiveNode__get_FirstObserver(n) != null) {
		const matchValue_1 = ReactiveNode__get_RestObservers(n);
		if (matchValue_1 == null) return 1;
		else return 1 + matchValue_1.length | 0;
	} else return 0;
}
/**
* Live observers of `n` (disposed entries awaiting a sweep are not counted).
*/
function observerCount(n) {
	return observerSlots(n) - ReactiveNode__get_DeadObservers(n) | 0;
}
function ensureRestObservers(n) {
	const matchValue = ReactiveNode__get_RestObservers(n);
	if (matchValue == null) {
		const a_1 = [];
		ReactiveNode__set_RestObservers_6EF2C44D(n, a_1);
		return a_1;
	} else return matchValue;
}
function addObserver(n, o) {
	if (ReactiveNode__get_FirstObserver(n) != null) ensureRestObservers(n).push(o);
	else ReactiveNode__set_FirstObserver_Z46457FEC(n, o);
}
/**
* Swap-remove `o` from `n`'s observers (order is irrelevant).
*/
function removeObserver(n, o) {
	let f, a;
	const matchValue = ReactiveNode__get_FirstObserver(n);
	if (matchValue == null) {} else if (f = matchValue, f === o) {
		const matchValue_1 = ReactiveNode__get_RestObservers(n);
		let matchResult;
		if (matchValue_1 != null) if (a = matchValue_1, a.length > 0) matchResult = 0;
		else matchResult = 1;
		else matchResult = 1;
		switch (matchResult) {
			case 0: {
				const a_1 = matchValue_1;
				ReactiveNode__set_FirstObserver_Z46457FEC(n, item(a_1.length - 1 | 0, a_1));
				a_1.splice(a_1.length - 1 | 0, 1);
				break;
			}
			case 1:
				ReactiveNode__set_FirstObserver_Z46457FEC(n, void 0);
				break;
		}
	} else {
		const option = ReactiveNode__get_RestObservers(n);
		if (option != null) {
			const a_2 = option;
			let i = 0;
			let go = true;
			while (go && i < a_2.length) if ((a_2[i] ?? item(i, a_2)) === o) {
				setItem(a_2, i, item(a_2.length - 1 | 0, a_2));
				a_2.splice(a_2.length - 1 | 0, 1);
				go = false;
			} else i = i + 1 | 0;
		}
	}
}
/**
* Keep only the observers of `n` satisfying `keep`, compacting in place with
* no allocation: the first kept edge fills `FirstObserver` (promoting one out
* of the overflow if needed), the rest are compacted into `RestObservers` by a
* write cursor. `w <= readIdx` always, so writes never clobber unread slots.
*/
function compactObservers(n, keep) {
	const matchValue = ReactiveNode__get_FirstObserver(n);
	if (matchValue != null) {
		const f0 = matchValue;
		let newFirst = keep(f0) ? f0 : void 0;
		const option = ReactiveNode__get_RestObservers(n);
		if (option != null) {
			const rest = option;
			let w = 0;
			for (let readIdx = 0, limit = rest.length - 1 | 0; readIdx <= limit; readIdx++) {
				const o = rest[readIdx] ?? item(readIdx, rest);
				if (keep(o)) if (newFirst != null) {
					setItem(rest, w, o);
					w = w + 1 | 0;
				} else newFirst = o;
			}
			while (rest.length > w) rest.splice(rest.length - 1 | 0, 1);
		}
		ReactiveNode__set_FirstObserver_Z46457FEC(n, newFirst);
	}
}
function sweepDeadObservers(n) {
	const dead = ReactiveNode__get_DeadObservers(n) | 0;
	if (dead > 0) {
		const slots = observerSlots(n) | 0;
		if (dead >= slots) {
			ReactiveNode__set_FirstObserver_Z46457FEC(n, void 0);
			ReactiveNode__set_RestObservers_6EF2C44D(n, void 0);
			ReactiveNode__set_DeadObservers_Z524259A4(n, 0);
		} else if (Math.imul(2, dead) >= slots) {
			compactObservers(n, (o) => !ReactiveNode__get_Disposed(o));
			ReactiveNode__set_DeadObservers_Z524259A4(n, 0);
		}
	}
}
var sweepQueue = [];
var sweepHolds = 0;
var readerLists = [];
var deadReaders = 0;
var sweptReaders = 0;
function noteDeadReader() {
	deadReaders = deadReaders + 1 | 0;
}
function noteDeadObserver(source) {
	ReactiveNode__set_DeadObservers_Z524259A4(source, ReactiveNode__get_DeadObservers(source) + 1 | 0);
	if (!ReactiveNode__get_Affected(source)) {
		ReactiveNode__set_Affected_Z1FBCCD16(source, true);
		sweepQueue.push(source);
	}
}
/**
* Nests; the outermost `releaseSweeps` runs the queued checks.
*/
function holdSweeps() {
	sweepHolds = sweepHolds + 1 | 0;
}
/**
* Release a hold; the last one runs the queued sweep checks.
*/
function releaseSweeps() {
	sweepHolds = sweepHolds - 1 | 0;
	if (sweepHolds === 0 && sweepQueue.length > 0) {
		for (let i = 0, limit = sweepQueue.length - 1 | 0; i <= limit; i++) {
			const source = sweepQueue[i] ?? item(i, sweepQueue);
			ReactiveNode__set_Affected_Z1FBCCD16(source, false);
			sweepDeadObservers(source);
		}
		clear(sweepQueue);
	}
	if (sweepHolds === 0 && deadReaders !== sweptReaders) {
		sweptReaders = deadReaders | 0;
		for (let i_1 = 0, limit_1 = readerLists.length - 1 | 0; i_1 <= limit_1; i_1++) (readerLists[i_1] ?? item(i_1, readerLists))(deadReaders);
	}
}
/**
* Unlink `node` from each of its sources at or after `fromIndex`.
*/
function unlinkSourcesTail(node, fromIndex) {
	const n = node;
	const fromIdx = fromIndex | 0;
	if (fromIdx <= 0) {
		const option = ReactiveNode__get_FirstSource(n);
		if (option != null) removeObserver(option, node);
	}
	const option_1 = ReactiveNode__get_RestSources(n);
	if (option_1 != null) {
		const a = option_1;
		const start = (fromIdx <= 1 ? 0 : fromIdx - 1 | 0) | 0;
		for (let i = start, limit = a.length - 1 | 0; i <= limit; i++) removeObserver(a[i] ?? item(i, a), node);
	}
}
/**
* Unlink a node from the graph entirely (used to dispose subscriptions).
*/
function dispose(node) {
	if (Diagnostics_enabled()) Diagnostics_nodeDisposed(node);
	Owner_disposeOwned(node);
	const n = node;
	{
		const option = ReactiveNode__get_FirstSource(n);
		if (option != null) removeObserver(option, node);
	}
	const option_1 = ReactiveNode__get_RestSources(n);
	if (option_1 != null) {
		const a = option_1;
		for (let i = 0, limit = a.length - 1 | 0; i <= limit; i++) removeObserver(a[i] ?? item(i, a), node);
	}
	ReactiveNode__set_FirstSource_Z46457FEC(node, void 0);
	const option_2 = ReactiveNode__get_RestSources(node);
	if (option_2 != null) clear(option_2);
	ReactiveNode__set_State_Z12CE0414(node, 0);
	ReactiveNode__set_Queued_Z1FBCCD16(node, false);
	ReactiveNode__set_Disposed_Z1FBCCD16(node, true);
	if ((ReactiveNode__get_Flags(node) & 128) !== 0) noteDeadReader();
}
//#endregion
export { addObserver, addSource, compactObservers, dispose, holdSweeps, noteDeadObserver, noteDeadReader, observerCount, readerLists, releaseSweeps, removeObserver, sourceAt, sourceCount, truncateSources, unlinkSourcesTail };

//# sourceMappingURL=Graph.fs.js.map