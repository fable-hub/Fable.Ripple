import { clear, defaultOf, disposeSafe, equals } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { min } from "../../demo/fable_modules/fable-library-js.5.28.0/Double.js";
import { fill, item, setItem } from "../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { Diagnostics_attachBinding, Diagnostics_describeScope, Diagnostics_enabled } from "../Fable.Ripple/Internal/Diagnostics.fs.js";
import { dispose } from "../Fable.Ripple/Internal/Graph.fs.js";
import { observer } from "../Fable.Ripple/Internal/Tracking.fs.js";
import { Signal_computedWith, Signal_effect, Signal_onCleanup, Signal_root } from "../Fable.Ripple/Api.fs.js";
import "./DomDescription.fs.js";
import { Base_trackNode } from "./Base.fs.js";
import { KeyMap$2_$ctor, KeyMap$2__Clear, KeyMap$2__Delete_2B595, KeyMap$2__Get_2B595, KeyMap$2__Set_5BDDA1 } from "../Fable.Ripple/Internal/KeyMap.fs.js";
//#region ../src/Fable.Ripple.Dom/Dom.fs.js
var Row$1 = class extends Record {
	constructor(Node$, Dispose, Seen, Index) {
		super();
		this.Node = Node$;
		this.Dispose = Dispose;
		this.Seen = Seen | 0;
		this.Index = Index | 0;
	}
};
function markLis(src, keep) {
	const n = src.length | 0;
	const tails = new Int32Array(n);
	const prev = new Int32Array(n);
	let len = 0;
	for (let i = 0; i <= (n - 1 | 0); i++) {
		const v = (src[i] ?? item(i, src)) | 0;
		if (v >= 0) {
			let lo = 0;
			let hi = len;
			while (lo < hi) {
				const mid = ~~((lo + hi | 0) / 2);
				if (item(tails[mid] ?? item(mid, tails), src) < v) lo = mid + 1 | 0;
				else hi = mid | 0;
			}
			setItem(prev, i, (lo > 0 ? item(lo - 1 | 0, tails) : -1) | 0);
			setItem(tails, lo, i | 0);
			if (lo === len) len = len + 1 | 0;
		}
	}
	if (len > 0) {
		let k = item(len - 1 | 0, tails);
		while (k >= 0) {
			setItem(keep, k, true);
			k = (prev[k] ?? item(k, prev)) | 0;
		}
	}
}
var unseen = {};
var WatchedRow$1 = class {
	constructor(inner, atTopLevel, warn) {
		this.inner = inner;
		this.atTopLevel = atTopLevel;
		this.warn = warn;
	}
	get Value() {
		const _ = this;
		if (_.atTopLevel()) _.warn();
		return _.inner.Value;
	}
	Peek() {
		return this.inner.Peek();
	}
};
function WatchedRow$1_$ctor_Z6C0227AC(inner, atTopLevel, warn) {
	return new WatchedRow$1(inner, atTopLevel, warn);
}
function keyedEachWith(parent, anchor, getItems, keyOf, render, renderCell) {
	const byKey = KeyMap$2_$ctor();
	let indexed = false;
	let order = [];
	let rows = [];
	let generation = 0;
	let previous = [];
	const replaced = [];
	const signalRows = !(renderCell == null);
	const source = signalRows ? Signal_computedWith((_arg, _arg_1) => false, getItems) : defaultOf();
	const positions = signalRows ? Signal_computedWith((_arg_2, _arg_3) => false, () => {
		const items = source.Value;
		const map = KeyMap$2_$ctor();
		for (let i = 0; i <= (items.length - 1 | 0); i++) KeyMap$2__Set_5BDDA1(map, keyOf(items[i] ?? item(i, items)), i + 1 | 0);
		return map;
	}) : defaultOf();
	const itemSignal = (item$1) => {
		const key = keyOf(item$1);
		let last = item$1;
		return Signal_computedWith(equals, () => {
			const items_1 = source.Value;
			const position = KeyMap$2__Get_2B595(positions.Value, key) | 0;
			if (position > 0) last = item(position - 1 | 0, items_1);
			return last;
		});
	};
	let rendering = void 0;
	let warned = false;
	const atTopLevel = () => {
		const rendering_1 = rendering;
		const matchValue = observer();
		let matchResult, list, reader;
		const copyOfStruct = rendering_1;
		if (copyOfStruct != null) {
			const copyOfStruct_1 = matchValue;
			if (copyOfStruct_1 != null) {
				matchResult = 0;
				list = copyOfStruct;
				reader = copyOfStruct_1;
			} else matchResult = 1;
		} else matchResult = 1;
		switch (matchResult) {
			case 0: return list === reader;
			default: return false;
		}
	};
	const warn = () => {
		if (!warned) {
			warned = true;
			console.warn("Html.eachInPlace: the row was read at the top level of the render function, so the value is frozen and the row does not update. Read it inside a binding: Html.text (fun () -> row.Value.Name).");
		}
	};
	const renderRow = (item_1) => {
		const previous_1 = rendering;
		rendering = observer();
		try {
			return renderCell(WatchedRow$1_$ctor_Z6C0227AC(itemSignal(item_1), atTopLevel, warn));
		} finally {
			rendering = previous_1;
		}
	};
	const make = (item_2, index) => {
		if (Diagnostics_enabled()) Diagnostics_describeScope("row", keyOf(item_2));
		const patternInput = Signal_root(() => signalRows ? renderRow(item_2) : render(item_2));
		const node = patternInput[0];
		const dispose = patternInput[1];
		const row = new Row$1(node, dispose, 0, index);
		Base_trackNode(node, (fresh) => {
			row.Node = fresh;
		});
		return row;
	};
	const reindex = () => {
		if (!indexed) {
			for (let i_1 = 0; i_1 <= (order.length - 1 | 0); i_1++) KeyMap$2__Set_5BDDA1(byKey, order[i_1] ?? item(i_1, order), rows[i_1] ?? item(i_1, rows));
			indexed = true;
		}
	};
	const isAppendOf = (newKeys, items_2) => {
		if (order.length > newKeys.length) return false;
		else {
			let ok = true;
			let i_2 = 0;
			while (ok && i_2 < order.length) {
				let newKeys_1, items_3, newIndex, oldIndex;
				if (!(newKeys_1 = newKeys, items_3 = items_2, newIndex = i_2 | 0, oldIndex = i_2 | 0, (previous[oldIndex] ?? item(oldIndex, previous)) === (items_3[newIndex] ?? item(newIndex, items_3)) ? true : equals(order[oldIndex] ?? item(oldIndex, order), newKeys_1[newIndex] ?? item(newIndex, newKeys_1)) && (replaced.push(newIndex), replaced.push(oldIndex), true))) ok = false;
				i_2 = i_2 + 1 | 0;
			}
			if (!ok) clear(replaced);
			return ok;
		}
	};
	const isSameBetween = (newKeys_2, items_4, first, last_1) => {
		const noted = replaced.length | 0;
		let ok_1 = true;
		let i_3 = first;
		while (ok_1 && i_3 <= last_1) {
			let newKeys_3, items_5, newIndex_1, oldIndex_1;
			if (!(newKeys_3 = newKeys_2, items_5 = items_4, newIndex_1 = i_3 | 0, oldIndex_1 = i_3 | 0, (previous[oldIndex_1] ?? item(oldIndex_1, previous)) === (items_5[newIndex_1] ?? item(newIndex_1, items_5)) ? true : equals(order[oldIndex_1] ?? item(oldIndex_1, order), newKeys_3[newIndex_1] ?? item(newIndex_1, newKeys_3)) && (replaced.push(newIndex_1), replaced.push(oldIndex_1), true))) ok_1 = false;
			i_3 = i_3 + 1 | 0;
		}
		if (!ok_1) replaced.splice(noted, replaced.length - noted | 0);
		return ok_1;
	};
	const isDisjoint = (newKeys_4) => {
		reindex();
		let dj = true;
		let i_4 = 0;
		while (dj && i_4 < newKeys_4.length) {
			if (!(KeyMap$2__Get_2B595(byKey, newKeys_4[i_4] ?? item(i_4, newKeys_4)) == null)) dj = false;
			i_4 = i_4 + 1 | 0;
		}
		return dj;
	};
	const removeAllRowNodes = () => {
		const owned = (anchor != null ? order.length + 1 | 0 : order.length) | 0;
		if (~~parent.childNodes.length === owned) {
			parent.textContent = "";
			const option_1 = anchor;
			if (option_1 != null) {
				const anchor_1 = option_1;
				parent.appendChild(anchor_1);
			}
		} else for (let i_5 = 0; i_5 <= (rows.length - 1 | 0); i_5++) parent.removeChild((rows[i_5] ?? item(i_5, rows)).Node);
	};
	const reconcile = (items_6) => {
		const n = items_6.length | 0;
		const newKeys_5 = new Array(n);
		for (let i_6 = 0; i_6 <= (n - 1 | 0); i_6++) newKeys_5[i_6] = keyOf(items_6[i_6] ?? item(i_6, items_6));
		const diffMiddle = (start, endOld, endNew) => {
			const newRows = fill(new Array(n), 0, n, null);
			for (let i_7 = 0; i_7 <= (start - 1 | 0); i_7++) setItem(newRows, i_7, rows[i_7] ?? item(i_7, rows));
			let oi = order.length - 1 | 0;
			let ni = n - 1 | 0;
			while (ni > endNew) {
				setItem(newRows, ni, rows[oi] ?? item(oi, rows));
				oi = oi - 1 | 0;
				ni = ni - 1 | 0;
			}
			generation = generation + 1 | 0;
			const count = endNew - start + 1 | 0;
			const srcIdx = count > 0 ? new Int32Array(count) : new Int32Array([]);
			for (let i_8 = start; i_8 <= endNew; i_8++) {
				let newKeys_6, items_7, newIndex_2, oldIndex_2, e_1;
				const k_1 = newKeys_5[i_8] ?? item(i_8, newKeys_5);
				if (i_8 <= endOld && (newKeys_6 = newKeys_5, items_7 = items_6, newIndex_2 = i_8 | 0, oldIndex_2 = i_8 | 0, (previous[oldIndex_2] ?? item(oldIndex_2, previous)) === (items_7[newIndex_2] ?? item(newIndex_2, items_7)) ? true : equals(order[oldIndex_2] ?? item(oldIndex_2, order), newKeys_6[newIndex_2] ?? item(newIndex_2, newKeys_6)) && (replaced.push(newIndex_2), replaced.push(oldIndex_2), true))) {
					const e = rows[i_8] ?? item(i_8, rows);
					e.Seen = generation | 0;
					setItem(newRows, i_8, e);
					setItem(srcIdx, i_8 - start | 0, i_8 | 0);
				} else {
					reindex();
					const matchValue_2 = KeyMap$2__Get_2B595(byKey, k_1);
					let matchResult_1;
					if (matchValue_2 != null) if (e_1 = matchValue_2, e_1.Index < order.length && item(e_1.Index, rows) === e_1 && equals(item(e_1.Index, order), k_1)) matchResult_1 = 0;
					else matchResult_1 = 1;
					else matchResult_1 = 1;
					switch (matchResult_1) {
						case 0: {
							const e_2 = matchValue_2;
							const items_8 = items_6;
							const newIndex_3 = i_8 | 0;
							const oldIndex_3 = e_2.Index | 0;
							if (!((previous[oldIndex_3] ?? item(oldIndex_3, previous)) === (items_8[newIndex_3] ?? item(newIndex_3, items_8)))) {
								replaced.push(newIndex_3);
								replaced.push(oldIndex_3);
							}
							e_2.Seen = generation | 0;
							setItem(newRows, i_8, e_2);
							setItem(srcIdx, i_8 - start | 0, e_2.Index | 0);
							break;
						}
						case 1: {
							const e_3 = make(items_6[i_8] ?? item(i_8, items_6), i_8);
							e_3.Seen = generation | 0;
							KeyMap$2__Set_5BDDA1(byKey, k_1, e_3);
							setItem(newRows, i_8, e_3);
							setItem(srcIdx, i_8 - start | 0, -1);
							break;
						}
					}
				}
			}
			for (let i_9 = start; i_9 <= endOld; i_9++) {
				const e_4 = rows[i_9] ?? item(i_9, rows);
				if (e_4.Seen !== generation) {
					disposeSafe(e_4.Dispose);
					parent.removeChild(e_4.Node);
					if (indexed) KeyMap$2__Delete_2B595(byKey, order[i_9] ?? item(i_9, order));
				}
			}
			const keep = count > 0 ? fill(new Array(count), 0, count, false) : [];
			if (count > 0) markLis(srcIdx, keep);
			let nextSibling = (endNew + 1 | 0) < n ? item(endNew + 1 | 0, newRows).Node : anchor;
			for (let i_10 = endNew; i_10 >= start; i_10--) {
				const node_1 = (newRows[i_10] ?? item(i_10, newRows)).Node;
				if (!item(i_10 - start | 0, keep)) parent.insertBefore(node_1, nextSibling);
				nextSibling = node_1;
			}
			order = newKeys_5;
			rows = newRows;
			for (let i_11 = start; i_11 <= (n - 1 | 0); i_11++) (newRows[i_11] ?? item(i_11, newRows)).Index = i_11 | 0;
		};
		if (n === 0) {
			if (order.length > 0) {
				for (let i_12 = 0; i_12 <= (rows.length - 1 | 0); i_12++) disposeSafe((rows[i_12] ?? item(i_12, rows)).Dispose);
				removeAllRowNodes();
				KeyMap$2__Clear(byKey);
				indexed = false;
				order = [];
				rows = [];
			}
		} else if (isAppendOf(newKeys_5, items_6)) {
			if (n > order.length) {
				const frag = document.createDocumentFragment();
				const newRows_1 = fill(new Array(n), 0, n, null);
				for (let i_13 = 0; i_13 <= (order.length - 1 | 0); i_13++) setItem(newRows_1, i_13, rows[i_13] ?? item(i_13, rows));
				for (let i_14 = order.length; i_14 <= (n - 1 | 0); i_14++) {
					const e_5 = make(items_6[i_14] ?? item(i_14, items_6), i_14);
					if (indexed) KeyMap$2__Set_5BDDA1(byKey, newKeys_5[i_14] ?? item(i_14, newKeys_5), e_5);
					setItem(newRows_1, i_14, e_5);
					frag.appendChild(e_5.Node);
				}
				parent.insertBefore(frag, anchor);
				rows = newRows_1;
			}
			order = newKeys_5;
		} else {
			let start_1 = 0;
			const lim = min(order.length, n) | 0;
			let trimming = true;
			while (trimming) {
				while (start_1 < lim && (previous[start_1] ?? item(start_1, previous)) === (items_6[start_1] ?? item(start_1, items_6))) start_1 = start_1 + 1 | 0;
				if (start_1 < lim && equals(order[start_1] ?? item(start_1, order), newKeys_5[start_1] ?? item(start_1, newKeys_5))) {
					replaced.push(start_1);
					replaced.push(start_1);
					start_1 = start_1 + 1 | 0;
				} else trimming = false;
			}
			let endOld_1 = order.length - 1 | 0;
			let endNew_1 = n - 1 | 0;
			trimming = true;
			while (trimming) {
				while (endOld_1 >= start_1 && endNew_1 >= start_1 && (previous[endOld_1] ?? item(endOld_1, previous)) === (items_6[endNew_1] ?? item(endNew_1, items_6))) {
					endOld_1 = endOld_1 - 1 | 0;
					endNew_1 = endNew_1 - 1 | 0;
				}
				if (endOld_1 >= start_1 && endNew_1 >= start_1 && equals(order[endOld_1] ?? item(endOld_1, order), newKeys_5[endNew_1] ?? item(endNew_1, newKeys_5))) {
					replaced.push(endNew_1);
					replaced.push(endOld_1);
					endOld_1 = endOld_1 - 1 | 0;
					endNew_1 = endNew_1 - 1 | 0;
				} else trimming = false;
			}
			if (endOld_1 === endNew_1 && start_1 < endNew_1 && equals(order[start_1] ?? item(start_1, order), newKeys_5[endNew_1] ?? item(endNew_1, newKeys_5)) && equals(order[endNew_1] ?? item(endNew_1, order), newKeys_5[start_1] ?? item(start_1, newKeys_5)) && isSameBetween(newKeys_5, items_6, start_1 + 1 | 0, endNew_1 - 1 | 0)) {
				const items_9 = items_6;
				const newIndex_4 = start_1 | 0;
				const oldIndex_4 = endNew_1 | 0;
				if (!((previous[oldIndex_4] ?? item(oldIndex_4, previous)) === (items_9[newIndex_4] ?? item(newIndex_4, items_9)))) {
					replaced.push(newIndex_4);
					replaced.push(oldIndex_4);
				}
				const items_10 = items_6;
				const newIndex_5 = endNew_1 | 0;
				const oldIndex_5 = start_1 | 0;
				if (!((previous[oldIndex_5] ?? item(oldIndex_5, previous)) === (items_10[newIndex_5] ?? item(newIndex_5, items_10)))) {
					replaced.push(newIndex_5);
					replaced.push(oldIndex_5);
				}
				const a_1 = rows[start_1] ?? item(start_1, rows);
				const b_1 = rows[endNew_1] ?? item(endNew_1, rows);
				const afterB = b_1.Node.nextSibling;
				parent.insertBefore(b_1.Node, a_1.Node);
				parent.insertBefore(a_1.Node, afterB);
				setItem(rows, start_1, b_1);
				setItem(rows, endNew_1, a_1);
				b_1.Index = start_1 | 0;
				a_1.Index = endNew_1 | 0;
				order = newKeys_5;
			} else if (start_1 === 0 && endNew_1 === (n - 1 | 0) && isDisjoint(newKeys_5)) {
				for (let i_15 = 0; i_15 <= (rows.length - 1 | 0); i_15++) disposeSafe((rows[i_15] ?? item(i_15, rows)).Dispose);
				removeAllRowNodes();
				const frag_1 = document.createDocumentFragment();
				const newRows_2 = fill(new Array(n), 0, n, null);
				for (let i_16 = 0; i_16 <= (n - 1 | 0); i_16++) {
					const e_6 = make(items_6[i_16] ?? item(i_16, items_6), i_16);
					setItem(newRows_2, i_16, e_6);
					frag_1.appendChild(e_6.Node);
				}
				parent.insertBefore(frag_1, anchor);
				KeyMap$2__Clear(byKey);
				indexed = false;
				rows = newRows_2;
				order = newKeys_5;
			} else diffMiddle(start_1, endOld_1, endNew_1);
		}
	};
	const refresh = (items_11) => {
		let p = 0;
		while (p < replaced.length) {
			const i_17 = (replaced[p] ?? item(p, replaced)) | 0;
			const item_3 = items_11[i_17] ?? item(i_17, items_11);
			if (!equals(item(item(p + 1 | 0, replaced), previous), item_3)) {
				const row_1 = rows[i_17] ?? item(i_17, rows);
				const fresh_1 = make(item_3, i_17);
				fresh_1.Seen = row_1.Seen | 0;
				parent.insertBefore(fresh_1.Node, row_1.Node);
				disposeSafe(row_1.Dispose);
				parent.removeChild(row_1.Node);
				setItem(rows, i_17, fresh_1);
				if (indexed) KeyMap$2__Set_5BDDA1(byKey, order[i_17] ?? item(i_17, order), fresh_1);
			}
			p = p + 2 | 0;
		}
		clear(replaced);
	};
	const sub = Signal_effect(() => {
		let n_1;
		const items_12 = signalRows ? source.Value : getItems();
		const changedInPlace = previous === items_12;
		if (changedInPlace) previous = (n_1 = order.length | 0, fill(new Array(n_1), 0, n_1, unseen));
		clear(replaced);
		reconcile(items_12);
		if (signalRows ? true : changedInPlace) clear(replaced);
		else refresh(items_12);
		previous = items_12;
	});
	if (Diagnostics_enabled()) Diagnostics_attachBinding(sub, "each", parent);
	const disposeAll = () => {
		disposeSafe(sub);
		for (let i_18 = 0; i_18 <= (rows.length - 1 | 0); i_18++) {
			disposeSafe((rows[i_18] ?? item(i_18, rows)).Dispose);
			parent.removeChild((rows[i_18] ?? item(i_18, rows)).Node);
		}
		KeyMap$2__Clear(byKey);
		indexed = false;
		order = [];
		rows = [];
		previous = [];
		if (signalRows) {
			dispose(positions);
			dispose(source);
		}
	};
	Signal_onCleanup(disposeAll);
	return { Dispose() {
		disposeAll();
	} };
}
/**
* Render `items` into `parent` (rows placed before `anchor`, `None` to
* append). Each row's `render` runs in its own `Signal.root`, disposed
* when the row leaves or the enclosing scope tears down. A row whose key
* survives but whose item is no longer equal is rendered again.
*/
function keyedEach(parent, anchor, getItems, keyOf, render) {
	return keyedEachWith(parent, anchor, getItems, keyOf, render, defaultOf());
}
//#endregion
export { keyedEach };

//# sourceMappingURL=Dom.fs.js.map