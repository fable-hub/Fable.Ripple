import { compareArrays, comparePrimitives, createAtom, defaultOf, disposeSafe, equals, getEnumerator, int32ToString, numberHash, round, safeHash, stringHash } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef, Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { op_UnaryNegation_Int32 } from "../../demo/fable_modules/fable-library-js.5.28.0/Int32.js";
import { float64ToString, getCharAtIndex, join, substring } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { DebugStep, DebugUpdate } from "../Fable.Ripple/DebugTypes.fs.js";
import { max } from "../../demo/fable_modules/fable-library-js.5.28.0/Double.js";
import { addToSet, getItemFromDict, tryGetValue } from "../../demo/fable_modules/fable-library-js.5.28.0/MapUtil.js";
import { addRangeInPlace, average, collect, contains, equalsWith, item, iterateIndexed, map, max as max$1, min, removeAllInPlace, removeInPlace, sortBy, sumBy } from "../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { Queue$1_$ctor, Queue$1__Dequeue, Queue$1__Enqueue_2B595, Queue$1__get_Count } from "../../demo/fable_modules/fable-library-js.5.28.0/System.Collections.Generic.js";
import { ofSeq, singleton } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { append, choose, exists, filter, fold, map as map$1, min as min$1, sort, sortBy as sortBy$1, sumBy as sumBy$1, toArray, truncate } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { distinct, groupBy } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq2.js";
import { Debug_brief, Debug_node } from "../Fable.Ripple/Debug.fs.js";
//#region ../src/Fable.Ripple.Devtools/Layout.fs.js
var Box = class extends Record {
	constructor(Key, Ids, Kind, Title, Detail, Meta, Status, Order, Layer, Row, Target, Location, WriteLocation, Time) {
		super();
		this.Key = Key | 0;
		this.Ids = Ids;
		this.Kind = Kind | 0;
		this.Title = Title;
		this.Detail = Detail;
		this.Meta = Meta;
		this.Status = Status;
		this.Order = Order | 0;
		this.Layer = Layer | 0;
		this.Row = Row | 0;
		this.Target = Target;
		this.Location = Location;
		this.WriteLocation = WriteLocation;
		this.Time = Time;
	}
};
var Edge = class extends Record {
	constructor(From, To, Kind) {
		super();
		this.From = From | 0;
		this.To = To | 0;
		this.Kind = Kind;
	}
};
var Layout = class extends Record {
	constructor(Boxes, Edges, Columns, Rows) {
		super();
		this.Boxes = Boxes;
		this.Edges = Edges;
		this.Columns = Columns | 0;
		this.Rows = Rows | 0;
	}
};
var briefs = /* @__PURE__ */ new Map([]);
var previousBriefs = /* @__PURE__ */ new Map([]);
var onBrief = createAtom((value) => {});
var knownLabels = /* @__PURE__ */ new Map([]);
function briefOf(id) {
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(briefs, id, cell), cell.contents];
	if (matchValue[0]) return matchValue[1];
	else {
		let b_2;
		let matchValue_1;
		const cell_1 = new FSharpRef(defaultOf());
		matchValue_1 = [tryGetValue(previousBriefs, id, cell_1), cell_1.contents];
		if (matchValue_1[0]) b_2 = matchValue_1[1];
		else b_2 = Debug_brief(id);
		if (b_2 == null) {} else {
			const brief = b_2;
			onBrief()(brief);
			if (knownLabels.size > 1e5) knownLabels.clear();
			knownLabels.set(id, brief.Label);
		}
		briefs.set(id, b_2);
		return b_2;
	}
}
/**
* The label node `id` had when a layout last read it. Still answers once the node is gone.
*/
function knownLabel(id) {
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(knownLabels, id, cell), cell.contents];
	if (matchValue[0]) return matchValue[1];
	else return;
}
function nextGeneration() {
	previousBriefs = briefs;
	briefs = /* @__PURE__ */ new Map([]);
}
function resetCache() {
	briefs.clear();
	previousBriefs.clear();
}
function labelKey(brief) {
	if (brief.IsNamed) return "n:" + brief.Label;
	else if (!(brief.Binding == null)) return "b:" + brief.Binding + "@" + brief.Tag;
	else return "k:" + int32ToString(brief.Kind) + "@" + brief.Site;
}
function formatMs(ms) {
	let copyOfStruct, copyOfStruct_1;
	if (ms < 1) return (copyOfStruct = round(ms, 2), float64ToString(copyOfStruct)) + " ms";
	else return (copyOfStruct_1 = round(ms, 1), float64ToString(copyOfStruct_1)) + " ms";
}
/**
* `before → after`, cut to start a little before the first difference when both
* share a long prefix, so the change stays visible.
*/
function change(before, after) {
	let i = 0;
	while (i < before.length && i < after.length && (before[i] ?? getCharAtIndex(before, i)) === (after[i] ?? getCharAtIndex(after, i))) i = i + 1 | 0;
	if (i > 24) {
		const start = i - 12 | 0;
		return "…" + substring(before, start) + " → …" + substring(after, start);
	} else return before + " → " + after;
}
function describeStep(step) {
	switch (step.Kind) {
		case 0: return change(step.Before, step.After);
		case 1: if (step.After === "threw") return "threw";
		else if (!step.Changed) return "unchanged: " + step.After;
		else if (step.Before === "") return step.After;
		else return change(step.Before, step.After);
		default: switch (step.After) {
			case "threw": return "threw";
			case "": return "ran";
			default: return "wrote " + step.After;
		}
	}
}
function statusOf(update, step) {
	const matchValue = step.Kind;
	let matchResult;
	switch (matchValue) {
		case 0:
			matchResult = 0;
			break;
		case 1:
			if (step.After === "threw") matchResult = 1;
			else if (!step.Changed) matchResult = 2;
			else if (step.Before === "") matchResult = 3;
			else matchResult = 4;
			break;
		default: if (step.After === "threw") matchResult = 1;
		else if (step.CauseId < 0 && update.IsMount) matchResult = 5;
		else matchResult = 6;
	}
	switch (matchResult) {
		case 0: return 1;
		case 1: return 7;
		case 2: return 3;
		case 3: return 5;
		case 4: return 2;
		case 5: return 5;
		default: return 4;
	}
}
function arrange(boxes, edges) {
	const parents = /* @__PURE__ */ new Map([]);
	let enumerator = getEnumerator(edges);
	try {
		while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
			const e = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
			let matchValue;
			const cell = new FSharpRef(defaultOf());
			matchValue = [tryGetValue(parents, e.To, cell), cell.contents];
			if (matchValue[0]) matchValue[1].push(e.From);
			else parents.set(e.To, [e.From]);
		}
	} finally {
		disposeSafe(enumerator);
	}
	const byKey = /* @__PURE__ */ new Map([]);
	let enumerator_1 = getEnumerator(boxes);
	try {
		while (enumerator_1["System.Collections.IEnumerator.MoveNext"]()) {
			const b = enumerator_1["System.Collections.Generic.IEnumerator`1.get_Current"]();
			byKey.set(b.Key, b);
		}
	} finally {
		disposeSafe(enumerator_1);
	}
	const layers = toArray(sort(distinct(map$1((b_1) => b_1.Layer | 0, boxes), {
		Equals: (x, y) => x === y,
		GetHashCode: (x) => numberHash(x) | 0
	}), { Compare: (x_1, y_1) => comparePrimitives(x_1, y_1) | 0 }));
	let rows = 0;
	for (let idx = 0; idx <= (layers.length - 1 | 0); idx++) {
		const layer = (layers[idx] ?? item(idx, layers)) | 0;
		const inLayer = toArray(sortBy$1((tupledArg) => {
			const b_4 = tupledArg[0];
			return [tupledArg[1], b_4.Order];
		}, map$1((b_3) => {
			let anchor;
			let matchValue_1;
			const cell_1 = new FSharpRef(defaultOf());
			matchValue_1 = [tryGetValue(parents, b_3.Key, cell_1), cell_1.contents];
			if (matchValue_1[0]) {
				const ps = matchValue_1[1];
				const placed = toArray(choose((p) => {
					let pb;
					let matchValue_2;
					const cell_2 = new FSharpRef(defaultOf());
					matchValue_2 = [tryGetValue(byKey, p, cell_2), cell_2.contents];
					let matchResult;
					if (matchValue_2[0]) if (pb = matchValue_2[1], pb.Layer < layer) matchResult = 0;
					else matchResult = 1;
					else matchResult = 1;
					switch (matchResult) {
						case 0: return matchValue_2[1].Row;
						default: return;
					}
				}, ps));
				anchor = placed.length === 0 ? 1e9 : average(placed, {
					GetZero: () => 0,
					Add: (x_3, y_2) => x_3 + y_2,
					DivideByInt: (x_2, i) => x_2 / i
				});
			} else anchor = 1e9;
			return [b_3, anchor];
		}, filter((b_2) => b_2.Layer === layer, boxes)), { Compare: (x_4, y_3) => compareArrays(x_4, y_3) | 0 }));
		iterateIndexed((i_1, tupledArg_1) => {
			const b_5 = tupledArg_1[0];
			b_5.Row = i_1 | 0;
		}, inLayer);
		rows = max(rows, inLayer.length) | 0;
	}
	return rows | 0;
}
function finish(boxes, edges) {
	const rows = arrange(boxes, edges) | 0;
	return new Layout(boxes.slice(), edges.slice(), fold((e, e_1) => max(e, e_1) | 0, 0, map$1((b) => b.Layer | 0, boxes)) + 1 | 0, rows);
}
function capLayers(boxes, edges, nextKey) {
	const byLayer = toArray(groupBy((b) => b.Layer | 0, boxes, {
		Equals: (x, y) => x === y,
		GetHashCode: (x) => numberHash(x) | 0
	}));
	for (let idx = 0; idx <= (byLayer.length - 1 | 0); idx++) {
		const forLoopVar = byLayer[idx] ?? item(idx, byLayer);
		const layer = forLoopVar[0] | 0;
		const inLayer = forLoopVar[1];
		const inLayer_1 = toArray(sortBy$1((b_1) => b_1.Order | 0, inLayer, { Compare: (x_1, y_1) => comparePrimitives(x_1, y_1) | 0 }));
		if (inLayer_1.length > 40) {
			const dropped = inLayer_1.slice(Math.max(39, 0), inLayer_1.length);
			const droppedKeys = new Set(map$1((b_2) => b_2.Key | 0, dropped));
			for (let idx_1 = 0; idx_1 <= (dropped.length - 1 | 0); idx_1++) removeInPlace(dropped[idx_1] ?? item(idx_1, dropped), boxes, {
				Equals: equals,
				GetHashCode: (x_2) => safeHash(x_2) | 0
			});
			removeAllInPlace((e) => droppedKeys.has(e.From) ? true : droppedKeys.has(e.To), edges);
			const count = sumBy((b_4) => b_4.Ids.length | 0, dropped, {
				GetZero: () => 0,
				Add: (x_3, y_3) => x_3 + y_3 | 0
			}) | 0;
			boxes.push(new Box(nextKey.contents, collect((b_5) => b_5.Ids, dropped, Int32Array), -1, int32ToString(dropped.length) + " more groups", int32ToString(count) + " nodes", "", 9, min(map((b_6) => b_6.Order | 0, dropped, Int32Array), { Compare: (x_4, y_4) => comparePrimitives(x_4, y_4) | 0 }), layer, 0, defaultOf(), "", "", ""));
			nextKey.contents = nextKey.contents + 1 | 0;
		}
	}
}
function merge(updates) {
	const first = updates[0] ?? item(0, updates);
	const steps = [];
	const created = [];
	const disposed = [];
	for (let idx = 0; idx <= (updates.length - 1 | 0); idx++) {
		const u = updates[idx] ?? item(idx, updates);
		const arr = u.Steps;
		for (let idx_1 = 0; idx_1 <= (arr.length - 1 | 0); idx_1++) {
			const step = arr[idx_1] ?? item(idx_1, arr);
			steps.push(new DebugStep(steps.length, step.Kind, step.NodeId, step.CauseId, step.WriterId, step.Changed, step.Before, step.After, step.Duration, step.Depth, step.Location));
		}
		addRangeInPlace(u.Created, created);
		addRangeInPlace(u.Disposed, disposed);
	}
	const Steps = steps.slice();
	const Created = created.slice();
	const Disposed = disposed.slice();
	return new DebugUpdate(first.Id, first.Task, first.Trigger, first.TriggerLocation, false, first.Started, sumBy((u_1) => u_1.Duration, updates, {
		GetZero: () => 0,
		Add: (x, y) => x + y
	}), Steps, sumBy((u_2) => u_2.Dropped | 0, updates, {
		GetZero: () => 0,
		Add: (x_1, y_1) => x_1 + y_1 | 0
	}), Created, Disposed, sumBy((u_3) => u_3.ScopesCreated | 0, updates, {
		GetZero: () => 0,
		Add: (x_2, y_2) => x_2 + y_2 | 0
	}), sumBy((u_4) => u_4.ScopesDisposed | 0, updates, {
		GetZero: () => 0,
		Add: (x_3, y_3) => x_3 + y_3 | 0
	}));
}
function flow(update) {
	nextGeneration();
	const steps = update.Steps;
	const last = /* @__PURE__ */ new Map([]);
	const first = /* @__PURE__ */ new Map([]);
	const time = /* @__PURE__ */ new Map([]);
	const ids = [];
	for (let idx = 0; idx <= (steps.length - 1 | 0); idx++) {
		let matchValue, cell, t;
		const s = steps[idx] ?? item(idx, steps);
		if (!first.has(s.NodeId)) {
			first.set(s.NodeId, s.Order);
			ids.push(s.NodeId);
		}
		last.set(s.NodeId, s);
		time.set(s.NodeId, (matchValue = (cell = new FSharpRef(0), [tryGetValue(time, s.NodeId, cell), cell.contents]), matchValue[0] ? (t = matchValue[1], t) : 0) + ((s.Depth === 0 ? true : s.Kind === 2) ? s.Duration : 0));
	}
	const triggerParent = -1;
	const noParent = -2;
	const builtBy = /* @__PURE__ */ new Map([]);
	const created = new Set(update.Created);
	const atDepth = /* @__PURE__ */ new Map([]);
	for (let idx_1 = 0; idx_1 <= (steps.length - 1 | 0); idx_1++) {
		let opener;
		const s_1 = steps[idx_1] ?? item(idx_1, steps);
		if (s_1.Kind !== 0) {
			if (s_1.CauseId < 0 && s_1.Depth > 0 && created.has(s_1.NodeId)) {
				let matchValue_1;
				const cell_1 = new FSharpRef(0);
				matchValue_1 = [tryGetValue(atDepth, s_1.Depth - 1 | 0, cell_1), cell_1.contents];
				let matchResult;
				if (matchValue_1[0]) if (opener = matchValue_1[1] | 0, opener !== s_1.NodeId && !builtBy.has(s_1.NodeId)) matchResult = 0;
				else matchResult = 1;
				else matchResult = 1;
				switch (matchResult) {
					case 0: {
						const opener_1 = matchValue_1[1] | 0;
						builtBy.set(s_1.NodeId, opener_1);
						break;
					}
				}
			}
			atDepth.set(s_1.Depth, s_1.NodeId);
		}
	}
	const parentOf = (id) => {
		let opener_2;
		const s_2 = getItemFromDict(last, id);
		if (s_2.Kind === 0) if (s_2.WriterId >= 0 && last.has(s_2.WriterId)) return [s_2.WriterId, true];
		else return [triggerParent, true];
		else if (s_2.CauseId >= 0 && s_2.CauseId !== id && last.has(s_2.CauseId)) return [s_2.CauseId, false];
		else {
			let matchValue_2;
			const cell_2 = new FSharpRef(0);
			matchValue_2 = [tryGetValue(builtBy, id, cell_2), cell_2.contents];
			let matchResult_1;
			if (matchValue_2[0]) if (opener_2 = matchValue_2[1] | 0, last.has(opener_2)) matchResult_1 = 0;
			else matchResult_1 = 1;
			else matchResult_1 = 1;
			switch (matchResult_1) {
				case 0: return [matchValue_2[1] | 0, false];
				default: return [noParent, false];
			}
		}
	};
	const layers = /* @__PURE__ */ new Map([]);
	const visiting = /* @__PURE__ */ new Set([]);
	const layerOf = (id_1) => {
		const chain = [];
		let cursor = id_1;
		let baseLayer = -1;
		while (baseLayer < 0) if (cursor < 0) baseLayer = 0;
		else {
			let matchValue_3;
			const cell_3 = new FSharpRef(0);
			matchValue_3 = [tryGetValue(layers, cursor, cell_3), cell_3.contents];
			if (matchValue_3[0]) baseLayer = matchValue_3[1] | 0;
			else if (!addToSet(cursor, visiting)) baseLayer = 1;
			else {
				chain.push(cursor);
				cursor = parentOf(cursor)[0] | 0;
			}
		}
		let l_1 = baseLayer;
		for (let i = chain.length - 1 | 0; i >= 0; i--) {
			l_1 = l_1 + 1 | 0;
			layers.set(chain[i] ?? item(i, chain), l_1);
			visiting.delete(chain[i] ?? item(i, chain));
		}
		if (chain.length === 0) return baseLayer | 0;
		else return l_1 | 0;
	};
	let enumerator = getEnumerator(ids);
	try {
		while (enumerator["System.Collections.IEnumerator.MoveNext"]()) layerOf(enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]() | 0);
	} finally {
		disposeSafe(enumerator);
	}
	const boxes = [];
	const edges = [];
	const nextKey = new FSharpRef(1);
	const groupOf = /* @__PURE__ */ new Map([]);
	const groups = /* @__PURE__ */ new Map([]);
	const groupOrder = [];
	const groupIndex = /* @__PURE__ */ new Map([]);
	const hasTrigger = !update.IsMount ? true : steps.some((s_3) => {
		if (s_3.Kind === 0) return s_3.WriterId < 0;
		else return false;
	});
	if (hasTrigger) boxes.push(new Box(0, new Int32Array([]), -1, update.Trigger, "", "", 0, -1, 0, 0, defaultOf(), update.TriggerLocation, "", ""));
	groupOf.set(triggerParent, 0);
	const sorted = toArray(sortBy$1((id_3) => [getItemFromDict(layers, id_3), getItemFromDict(first, id_3)], ids, { Compare: (x, y) => compareArrays(x, y) | 0 }));
	for (let idx_2 = 0; idx_2 <= (sorted.length - 1 | 0); idx_2++) {
		const id_4 = (sorted[idx_2] ?? item(idx_2, sorted)) | 0;
		const parent = parentOf(id_4)[0] | 0;
		let parentGroup;
		let matchValue_4;
		const cell_4 = new FSharpRef(0);
		matchValue_4 = [tryGetValue(groupOf, parent, cell_4), cell_4.contents];
		if (matchValue_4[0]) parentGroup = matchValue_4[1] | 0;
		else parentGroup = -2;
		const step = getItemFromDict(last, id_4);
		let label;
		const matchValue_5 = briefOf(id_4);
		if (matchValue_5 == null) label = "d:" + int32ToString(step.Kind);
		else label = labelKey(matchValue_5);
		const key = int32ToString(getItemFromDict(layers, id_4)) + "|" + int32ToString(parentGroup) + "|" + int32ToString(step.Kind) + "|" + int32ToString(statusOf(update, step)) + "|" + label;
		let matchValue_6;
		const cell_5 = new FSharpRef(defaultOf());
		matchValue_6 = [tryGetValue(groups, key, cell_5), cell_5.contents];
		if (matchValue_6[0]) matchValue_6[1].push(id_4);
		else {
			groups.set(key, [id_4]);
			groupIndex.set(key, groupOrder.length);
			groupOrder.push(key);
		}
		groupOf.set(id_4, op_UnaryNegation_Int32(getItemFromDict(groupIndex, key) + 1e3 | 0));
	}
	const keyOfGroup = /* @__PURE__ */ new Map([]);
	let enumerator_1 = getEnumerator(groupOrder);
	try {
		while (enumerator_1["System.Collections.IEnumerator.MoveNext"]()) {
			let b_2, b_4, b_5, b_7, matchValue_8, location;
			const key_1 = enumerator_1["System.Collections.Generic.IEnumerator`1.get_Current"]();
			const members = getItemFromDict(groups, key_1);
			const id0 = (members[0] ?? item(0, members)) | 0;
			const step_1 = getItemFromDict(last, id0);
			const brief = briefOf(id0);
			const boxKey = nextKey.contents | 0;
			nextKey.contents = boxKey + 1 | 0;
			keyOfGroup.set(key_1, boxKey);
			let enumerator_2 = getEnumerator(members);
			try {
				while (enumerator_2["System.Collections.IEnumerator.MoveNext"]()) {
					const id_5 = enumerator_2["System.Collections.Generic.IEnumerator`1.get_Current"]() | 0;
					groupOf.set(id_5, boxKey);
				}
			} finally {
				disposeSafe(enumerator_2);
			}
			let title;
			let name;
			if (brief == null) {
				const matchValue_7 = knownLabel(id0);
				if (matchValue_7 == null) name = "#" + int32ToString(id0) + " (disposed)";
				else name = matchValue_7 + " (disposed)";
			} else name = brief.Label;
			title = members.length > 1 ? name + "  ×" + int32ToString(members.length) : name;
			let detail;
			if (members.length === 1) detail = describeStep(step_1);
			else {
				const changedValues = toArray(truncate(2, distinct(map$1((id_6) => describeStep(getItemFromDict(last, id_6)), members), {
					Equals: (x_1, y_1) => x_1 === y_1,
					GetHashCode: (x_1) => stringHash(x_1) | 0
				})));
				detail = changedValues.length === 1 ? changedValues[0] ?? item(0, changedValues) : (changedValues[0] ?? item(0, changedValues)) + ", …";
			}
			const total = sumBy$1((id_7) => getItemFromDict(time, id_7), members, {
				GetZero: () => 0,
				Add: (x_2, y_2) => x_2 + y_2
			});
			boxes.push(new Box(boxKey, members.slice(), brief == null ? step_1.Kind === 2 ? 2 : step_1.Kind === 1 ? 1 : 0 : (b_2 = brief, b_2.Kind), title, detail, brief != null ? members.length === 1 && step_1.Kind !== 2 ? (b_4 = brief, b_4.Site) : "" : "", statusOf(update, step_1), min$1(map$1((id_8) => getItemFromDict(first, id_8) | 0, members), { Compare: (x_3, y_3) => comparePrimitives(x_3, y_3) | 0 }), getItemFromDict(layers, id0), 0, brief == null ? defaultOf() : (b_5 = brief, b_5.Target), brief != null ? step_1.Kind !== 2 ? (b_7 = brief, b_7.Location) : "" : "", step_1.Kind === 0 ? (matchValue_8 = toArray(distinct(map$1((id_9) => getItemFromDict(last, id_9).Location, members), {
				Equals: (x_4, y_4) => x_4 === y_4,
				GetHashCode: (x_4) => stringHash(x_4) | 0
			})), !equalsWith((x_5, y_5) => x_5 === y_5, matchValue_8, defaultOf()) && matchValue_8.length === 1 ? (location = matchValue_8[0] ?? item(0, matchValue_8), location) : "") : "", total < .01 ? "" : formatMs(total)));
		}
	} finally {
		disposeSafe(enumerator_1);
	}
	const seen = /* @__PURE__ */ new Set([]);
	for (let idx_3 = 0; idx_3 <= (sorted.length - 1 | 0); idx_3++) {
		let matchValue_9, cell_6, opener_4;
		const id_10 = (sorted[idx_3] ?? item(idx_3, sorted)) | 0;
		const patternInput_1 = parentOf(id_10);
		const parent_1 = patternInput_1[0] | 0;
		const isWrite = patternInput_1[1];
		if (parent_1 !== noParent && (parent_1 !== triggerParent ? true : hasTrigger)) {
			const fromKey = getItemFromDict(groupOf, parent_1) | 0;
			const toKey = getItemFromDict(groupOf, id_10) | 0;
			if (addToSet(int32ToString(fromKey) + ">" + int32ToString(toKey), seen)) edges.push(new Edge(fromKey, toKey, !isWrite ? (matchValue_9 = (cell_6 = new FSharpRef(0), [tryGetValue(builtBy, id_10, cell_6), cell_6.contents]), matchValue_9[0] ? (opener_4 = matchValue_9[1] | 0, opener_4 === parent_1) ? (matchValue_9[1] | 0, 3) : 0 : 0) : parent_1 === triggerParent ? 1 : 2));
		}
	}
	capLayers(boxes, edges, nextKey);
	if (update.Disposed.length > 0 ? true : update.ScopesDisposed > 0) {
		boxes.push(new Box(nextKey.contents, update.Disposed, -1, "disposed  ×" + int32ToString(update.Disposed.length), update.ScopesDisposed === 0 ? "" : update.ScopesDisposed === 1 ? "1 scope" : int32ToString(update.ScopesDisposed) + " scopes", "", 9, 2147483647, 0, 0, defaultOf(), "", "", ""));
		nextKey.contents = nextKey.contents + 1 | 0;
	}
	return finish(boxes, edges);
}
function neighborhood(center, latestUpdate) {
	nextGeneration();
	const nodes = /* @__PURE__ */ new Map([]);
	const load = (id) => {
		let matchValue;
		const cell = new FSharpRef(defaultOf());
		matchValue = [tryGetValue(nodes, id, cell), cell.contents];
		if (matchValue[0]) return matchValue[1];
		else {
			const matchValue_1 = Debug_node(id);
			if (matchValue_1 == null) return;
			else {
				const n_1 = matchValue_1;
				nodes.set(id, n_1);
				return n_1;
			}
		}
	};
	const upstream = /* @__PURE__ */ new Set([]);
	const queue = Queue$1_$ctor();
	Queue$1__Enqueue_2B595(queue, center);
	addToSet(center, upstream);
	while (Queue$1__get_Count(queue) > 0 && upstream.size < 80) {
		const matchValue_2 = load(Queue$1__Dequeue(queue) | 0);
		if (matchValue_2 == null) {} else {
			const arr = matchValue_2.Sources;
			for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
				const s = (arr[idx] ?? item(idx, arr)) | 0;
				if (addToSet(s, upstream)) Queue$1__Enqueue_2B595(queue, s);
			}
		}
	}
	const downstream = /* @__PURE__ */ new Set([]);
	let frontier = singleton(center);
	let omitted = 0;
	for (let forLoopVar = 1; forLoopVar <= 2; forLoopVar++) {
		const next = [];
		const enumerator = getEnumerator(frontier);
		try {
			while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
				const matchValue_3 = load(enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]() | 0);
				if (matchValue_3 == null) {} else {
					const arr_1 = matchValue_3.Observers;
					for (let idx_1 = 0; idx_1 <= (arr_1.length - 1 | 0); idx_1++) {
						const o = (arr_1[idx_1] ?? item(idx_1, arr_1)) | 0;
						if (!upstream.has(o) && !downstream.has(o)) if (downstream.size < 400) {
							addToSet(o, downstream);
							next.push(o);
						} else omitted = omitted + 1 | 0;
					}
				}
			}
		} finally {
			disposeSafe(enumerator);
		}
		frontier = ofSeq(next);
	}
	const all = toArray(filter((id_3) => load(id_3) != null, append(upstream, downstream)));
	const inSet = new Set(all);
	const layers = /* @__PURE__ */ new Map([]);
	const visiting = /* @__PURE__ */ new Set([]);
	const layerOf = (id_4) => {
		let matchValue_4;
		const cell_1 = new FSharpRef(0);
		matchValue_4 = [tryGetValue(layers, id_4, cell_1), cell_1.contents];
		if (matchValue_4[0]) return matchValue_4[1] | 0;
		else if (!addToSet(id_4, visiting)) return 0;
		else {
			const parents = getItemFromDict(nodes, id_4).Sources.filter((item) => inSet.has(item));
			const l_1 = (parents.length === 0 ? 0 : 1 + max$1(map(layerOf, parents, Int32Array), { Compare: (x, y) => comparePrimitives(x, y) | 0 }) | 0) | 0;
			visiting.delete(id_4);
			layers.set(id_4, l_1);
			return l_1 | 0;
		}
	};
	for (let idx_2 = 0; idx_2 <= (all.length - 1 | 0); idx_2++) layerOf((all[idx_2] ?? item(idx_2, all)) | 0);
	const boxes = [];
	const edges = [];
	const boxOf = /* @__PURE__ */ new Map([]);
	const groups = /* @__PURE__ */ new Map([]);
	const groupKeys = [];
	const arr_2 = sortBy((id_6) => [getItemFromDict(layers, id_6), id_6], all, { Compare: (x_1, y_1) => compareArrays(x_1, y_1) | 0 });
	for (let idx_3 = 0; idx_3 <= (arr_2.length - 1 | 0); idx_3++) {
		const id_7 = (arr_2[idx_3] ?? item(idx_3, arr_2)) | 0;
		const n_5 = getItemFromDict(nodes, id_7);
		let key;
		if (upstream.has(id_7)) key = "u" + int32ToString(id_7);
		else {
			const parents_1 = join(",", map(int32ToString, n_5.Sources.filter((item_1) => inSet.has(item_1))));
			let label;
			const matchValue_5 = briefOf(id_7);
			if (matchValue_5 == null) label = int32ToString(id_7);
			else label = labelKey(matchValue_5);
			key = "d" + int32ToString(getItemFromDict(layers, id_7)) + "|" + label + "|" + (downstream.size > 30 ? "" : parents_1);
		}
		let matchValue_6;
		const cell_2 = new FSharpRef(defaultOf());
		matchValue_6 = [tryGetValue(groups, key, cell_2), cell_2.contents];
		if (matchValue_6[0]) matchValue_6[1].push(id_7);
		else {
			groups.set(key, [id_7]);
			groupKeys.push(key);
		}
	}
	let nextKey = 1;
	let enumerator_1 = getEnumerator(groupKeys);
	try {
		while (enumerator_1["System.Collections.IEnumerator.MoveNext"]()) {
			const members = getItemFromDict(groups, enumerator_1["System.Collections.Generic.IEnumerator`1.get_Current"]());
			const n_6 = getItemFromDict(nodes, members[0] ?? item(0, members));
			const boxKey = nextKey | 0;
			nextKey = nextKey + 1 | 0;
			let enumerator_2 = getEnumerator(members);
			try {
				while (enumerator_2["System.Collections.IEnumerator.MoveNext"]()) {
					const id_8 = enumerator_2["System.Collections.Generic.IEnumerator`1.get_Current"]() | 0;
					boxOf.set(id_8, boxKey);
				}
			} finally {
				disposeSafe(enumerator_2);
			}
			const ranRecently = exists((id_9) => {
				if (getItemFromDict(nodes, id_9).LastUpdate === latestUpdate) return latestUpdate >= 0;
				else return false;
			}, members);
			boxes.push(new Box(boxKey, members.slice(), n_6.Kind, members.length > 1 ? n_6.Label + "  ×" + int32ToString(members.length) : n_6.Label, n_6.Kind === 2 ? n_6.Runs === 1 ? "ran once" : "ran " + int32ToString(n_6.Runs) + " times" : n_6.Value, members.length === 1 && n_6.Site !== "" ? n_6.Site : "", contains(center, members, {
				Equals: (x_2, y_2) => x_2 === y_2,
				GetHashCode: (x_2) => numberHash(x_2) | 0
			}) ? 8 : ranRecently ? 10 : 6, getItemFromDict(layers, members[0] ?? item(0, members)), getItemFromDict(layers, members[0] ?? item(0, members)), 0, n_6.Target, members.length === 1 ? n_6.Location : "", "", ""));
		}
	} finally {
		disposeSafe(enumerator_1);
	}
	const seen = /* @__PURE__ */ new Set([]);
	for (let idx_4 = 0; idx_4 <= (all.length - 1 | 0); idx_4++) {
		const id_10 = (all[idx_4] ?? item(idx_4, all)) | 0;
		const arr_3 = getItemFromDict(nodes, id_10).Sources;
		for (let idx_5 = 0; idx_5 <= (arr_3.length - 1 | 0); idx_5++) {
			const s_1 = (arr_3[idx_5] ?? item(idx_5, arr_3)) | 0;
			if (inSet.has(s_1)) {
				const pair = int32ToString(getItemFromDict(boxOf, s_1)) + ">" + int32ToString(getItemFromDict(boxOf, id_10));
				if (getItemFromDict(boxOf, s_1) !== getItemFromDict(boxOf, id_10) && addToSet(pair, seen)) edges.push(new Edge(getItemFromDict(boxOf, s_1), getItemFromDict(boxOf, id_10), 0));
			}
		}
	}
	if (omitted > 0) boxes.push(new Box(nextKey, new Int32Array([]), -1, int32ToString(omitted) + " more observers", "not shown", "", 9, 0, fold((e, e_1) => max(e, e_1) | 0, 0, layers.values()), 0, defaultOf(), "", "", ""));
	capLayers(boxes, edges, new FSharpRef(nextKey + 1 | 0));
	return finish(boxes, edges);
}
//#endregion
export { Box, Edge, Layout, change, describeStep, flow, formatMs, knownLabel, labelKey, merge, neighborhood, onBrief, resetCache };

//# sourceMappingURL=Layout.fs.js.map