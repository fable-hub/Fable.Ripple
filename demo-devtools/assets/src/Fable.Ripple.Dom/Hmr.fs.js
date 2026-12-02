import { defaultOf, disposeSafe, getEnumerator, int32ToString } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef, Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { substring } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { value } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { addToSet, tryGetValue } from "../../demo/fable_modules/fable-library-js.5.28.0/MapUtil.js";
import { item } from "../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { cons, empty } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { filter, toArray } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { Diagnostics_describeScope, Diagnostics_enabled, Diagnostics_infoOf, NodeInfo__get_Name, NodeInfo__set_Name_Z721C83C5 } from "../Fable.Ripple/Internal/Diagnostics.fs.js";
import { Var$1, Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import { Signal_autorun, Signal_onCleanup, Signal_root, Signal_untracked, Var_create } from "../Fable.Ripple/Api.fs.js";
import { Base_Recording_active, Base_Recording_dependOn, Base_replaceTrackedNode, EmptyMarker } from "./Base.fs.js";
//#region ../src/Fable.Ripple.Dom/Hmr.fs.js
function key(url, name) {
	let url_1;
	const matchValue = url.indexOf("?") | 0;
	if (matchValue === -1) url_1 = url;
	else url_1 = substring(url, 0, matchValue | 0);
	return url_1 + "#" + name;
}
function componentName(k) {
	const hash = k.lastIndexOf("#") | 0;
	const path = substring(k, 0, hash);
	const file = substring(path, path.lastIndexOf("/") + 1 | 0);
	let file_1;
	const matchValue = file.indexOf(".") | 0;
	if (matchValue === -1) file_1 = file;
	else file_1 = substring(file, 0, matchValue | 0);
	return file_1 + "." + substring(k, hash + 1 | 0);
}
var stash = /* @__PURE__ */ new Map([]);
var Frame = class extends Record {
	constructor(Path, Counts, Seen) {
		super();
		this.Path = Path;
		this.Counts = Counts;
		this.Seen = Seen;
	}
};
function newFrame(path) {
	return new Frame(path, /* @__PURE__ */ new Map([]), /* @__PURE__ */ new Set([]));
}
var frame = newFrame("");
function place(k) {
	let n_1;
	let matchValue;
	const cell = new FSharpRef(0);
	matchValue = [tryGetValue(frame.Counts, k, cell), cell.contents];
	if (matchValue[0]) n_1 = matchValue[1] | 0;
	else n_1 = 0;
	frame.Counts.set(k, n_1 + 1 | 0);
	return frame.Path + "/" + k + "#" + int32ToString(n_1);
}
function enter(path) {
	const saved = frame;
	frame = newFrame(path);
	return saved;
}
function leave(saved) {
	let source, f1, objectArg;
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(stash, frame.Path, cell), cell.contents];
	if (matchValue[0]) {
		const bag = matchValue[1];
		const stale = toArray((source = bag.keys(), filter((f1 = (objectArg = frame.Seen, (item) => objectArg.has(item)), (arg) => !f1(arg)), source)));
		for (let idx = 0; idx <= (stale.length - 1 | 0); idx++) {
			const name = stale[idx] ?? item(idx, stale);
			bag.delete(name);
		}
	}
	frame = saved;
}
/**
* Keep a `Var` across a swap, keyed by the name it was bound to.
* 
* `create` runs only the first time. A type change between versions falls back to
* a fresh Var rather than throwing.
*/
function adopt(name, create) {
	addToSet(name, frame.Seen);
	const create_1 = () => {
		const fresh = create();
		if (Diagnostics_enabled()) {
			const info = Diagnostics_infoOf(fresh);
			if (NodeInfo__get_Name(info) == null) NodeInfo__set_Name_Z721C83C5(info, name);
		}
		return fresh;
	};
	let bag_2;
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(stash, frame.Path, cell), cell.contents];
	if (matchValue[0]) bag_2 = matchValue[1];
	else {
		const bag_1 = /* @__PURE__ */ new Map([]);
		stash.set(frame.Path, bag_1);
		bag_2 = bag_1;
	}
	let matchValue_1;
	const cell_1 = new FSharpRef(defaultOf());
	matchValue_1 = [tryGetValue(bag_2, name, cell_1), cell_1.contents];
	if (matchValue_1[0]) {
		const v = matchValue_1[1];
		if (v instanceof Var$1) return v;
		else {
			const fresh_1 = create_1();
			bag_2.set(name, fresh_1);
			return fresh_1;
		}
	} else {
		const fresh_2 = create_1();
		bag_2.set(name, fresh_2);
		return fresh_2;
	}
}
function capture(root) {
	let active;
	const pathTo = (n_mut, acc_mut) => {
		pathTo: while (true) {
			const n = n_mut, acc = acc_mut;
			if (n === root) return acc;
			else {
				const matchValue = n.parentNode;
				if (matchValue != null) {
					const p = matchValue;
					let i = 0;
					let c = p.firstChild;
					while (c != null && !(value(c) === n)) {
						i = i + 1 | 0;
						c = value(c).nextSibling;
					}
					const arg_1 = cons(i, acc);
					n_mut = p;
					acc_mut = arg_1;
					continue pathTo;
				} else return;
			}
			break;
		}
	};
	const matchValue_1 = document.activeElement;
	let matchResult, active_1;
	if (matchValue_1 != null) if (active = matchValue_1, !(root == null) && root.contains(active)) {
		matchResult = 0;
		active_1 = matchValue_1;
	} else matchResult = 1;
	else matchResult = 1;
	switch (matchResult) {
		case 0: {
			const option_1 = pathTo(active_1, empty());
			if (option_1 != null) return [
				option_1,
				active_1.selectionStart,
				active_1.selectionEnd
			];
			else return;
		}
		default: return;
	}
}
function restore(root, captured) {
	const option_1 = captured;
	if (option_1 != null) {
		const tupledArg = option_1;
		const path = tupledArg[0];
		const selStart = tupledArg[1];
		const selEnd = tupledArg[2];
		let node = root;
		let ok = !(root == null);
		const enumerator = getEnumerator(path);
		try {
			while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
				const i = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]() | 0;
				if (ok) {
					const children = node.childNodes;
					if (i < children.length) node = children.item(i);
					else ok = false;
				}
			}
		} finally {
			disposeSafe(enumerator);
		}
		if (ok && !(node == null)) {
			const el = node;
			if (!(el.focus == null)) {
				el.focus();
				if (!(selStart == null)) try {
					el.setSelectionRange(selStart, selEnd);
				} catch (matchValue) {}
			}
		}
	}
}
function boundaryOf(k, impl, args) {
	const path = place(k);
	if (Base_Recording_active()) {
		Base_Recording_dependOn(impl);
		const saved = enter(path);
		const item = Var$1__Peek(impl).apply(null, args);
		leave(saved);
		return item;
	} else {
		const build = (f) => {
			if (Diagnostics_enabled()) Diagnostics_describeScope("component", componentName(k));
			return Signal_root(() => {
				const saved_1 = enter(path);
				const item_1 = Signal_untracked(() => f.apply(null, args));
				leave(saved_1);
				return item_1;
			});
		};
		const patternInput = build(Var$1__get_Value(impl));
		const firstItem = patternInput[0];
		const firstDispose = patternInput[1];
		if (firstItem instanceof Node) {
			let current = firstItem;
			let dispose = firstDispose;
			let built = true;
			Signal_autorun(() => {
				const f_1 = Var$1__get_Value(impl);
				if (built) built = false;
				else {
					globalThis.__rebuilds = (globalThis.__rebuilds || 0) + 1;
					const t0 = performance.now();
					const parent = current.parentNode;
					const captured = capture(current);
					disposeSafe(dispose);
					const patternInput_1 = build(f_1);
					const next = patternInput_1[0];
					dispose = patternInput_1[1];
					if (next instanceof Node) {
						const fresh = next;
						const option_1 = parent;
						if (option_1 != null) {
							option_1.replaceChild(fresh, current);
							Base_replaceTrackedNode(current, fresh);
						}
						current = fresh;
						restore(current, captured);
					}
					(globalThis.__rebuildMs = globalThis.__rebuildMs || []).push(performance.now() - t0);
				}
			});
			Signal_onCleanup(() => {
				disposeSafe(dispose);
			});
			return current;
		} else {
			disposeSafe(firstDispose);
			return (parent_2) => {
				const startA = document.createComment("b[");
				const endA = document.createComment("]b");
				parent_2.appendChild(startA);
				parent_2.appendChild(endA);
				let current_1 = void 0;
				const clear = () => {
					const option_3 = current_1;
					if (option_3 != null) disposeSafe(option_3);
					current_1 = void 0;
					let n = startA.nextSibling;
					while (n != null && !(value(n) === endA)) {
						const next_1 = value(n).nextSibling;
						parent_2.removeChild(value(n));
						n = next_1;
					}
				};
				Signal_autorun(() => {
					const f_2 = Var$1__get_Value(impl);
					globalThis.__rebuilds = (globalThis.__rebuilds || 0) + 1;
					const captured_1 = capture(parent_2);
					const t0_1 = performance.now();
					clear();
					const patternInput_2 = build(f_2);
					const item_2 = patternInput_2[0];
					const dispose_1 = patternInput_2[1];
					if (item_2 instanceof EmptyMarker) {} else if (typeof item_2 === "function") {
						const run = item_2;
						if (item_2 != null && item_2.__splice === true) item_2(parent_2, endA);
						else run(parent_2);
					} else {
						const node_1 = item_2;
						parent_2.insertBefore(node_1, endA);
					}
					current_1 = dispose_1;
					restore(parent_2, captured_1);
					(globalThis.__rebuildMs = globalThis.__rebuildMs || []).push(performance.now() - t0_1);
				});
				Signal_onCleanup(clear);
			};
		}
	}
}
function define(url, name, fn) {
	const k = key(url, name);
	let impl;
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(globalThis.__RIPPLE_HMR__ || (globalThis.__RIPPLE_HMR__ = /* @__PURE__ */ new Map()), k, cell), cell.contents];
	if (matchValue[0]) {
		const v = matchValue[1];
		Var$1__set_Value_2B595(v, fn);
		impl = v;
	} else {
		const v_1 = Var_create(fn);
		(globalThis.__RIPPLE_HMR__ || (globalThis.__RIPPLE_HMR__ = /* @__PURE__ */ new Map())).set(k, v_1);
		impl = v_1;
	}
	return (...a) => boundaryOf(k, impl, a);
}
//#endregion
export { adopt, define };

//# sourceMappingURL=Hmr.fs.js.map