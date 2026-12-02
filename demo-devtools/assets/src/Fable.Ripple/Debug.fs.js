import { clear, comparePrimitives, createAtom, createObj, defaultOf, disposeSafe, equals, int32ToString, stringHash, structuralHash } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef, Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { isNullOrEmpty, join, substring } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { value } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { DebugNodeKindModule_name } from "./DebugTypes.fs.js";
import { addToSet, tryGetValue } from "../../demo/fable_modules/fable-library-js.5.28.0/MapUtil.js";
import { equalsWith, item, removeAllInPlace, removeInPlace, truncate } from "../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { cons, empty, filter, map, toArray } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, empty as empty$1, filter as filter$1, iterate, map as map$1, singleton, toArray as toArray$1, toList, tryFind } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { Owner_getOwned, ReactiveNode__get_Disposed, ReactiveNode__get_FirstObserver, ReactiveNode__get_FirstSource, ReactiveNode__get_NextOwned, ReactiveNode__get_RestObservers, ReactiveNode__get_RestSources, ReactiveNode__get_State } from "./ReactiveNode.fs.js";
import { Diagnostics_captureOrigins, Diagnostics_clearUpdates, Diagnostics_describeBindingTarget, Diagnostics_describeDom, Diagnostics_enabled, Diagnostics_infoOf, Diagnostics_listeners, Diagnostics_liveIds, Diagnostics_missedWrites, Diagnostics_muted, Diagnostics_nodeById, Diagnostics_nodesAt, Diagnostics_offMessage, Diagnostics_peekOf, Diagnostics_peekValue, Diagnostics_previewOf, Diagnostics_previewValue, Diagnostics_recording, Diagnostics_roots, Diagnostics_scopeOf, Diagnostics_scopes, Diagnostics_siteOfInfo, Diagnostics_tagOf, Diagnostics_taskFlushes, Diagnostics_tryInfoOf, Diagnostics_updates, NodeInfo__get_Binding, NodeInfo__get_CreatedIn, NodeInfo__get_Hidden, NodeInfo__get_Id, NodeInfo__get_InferredName, NodeInfo__get_Kind, NodeInfo__get_LastUpdate, NodeInfo__get_Missed, NodeInfo__get_Name, NodeInfo__get_Node, NodeInfo__get_Runs, NodeInfo__get_ScopeId, NodeInfo__get_Target, NodeInfo__get_Time, NodeInfo__set_InferredName_Z721C83C5, ScopeInfo__get_Children, ScopeInfo__get_CreatedIn, ScopeInfo__get_Detail, ScopeInfo__get_Disposed, ScopeInfo__get_Hidden, ScopeInfo__get_Id, ScopeInfo__get_Label, ScopeInfo__get_OpenedUnder, ScopeInfo__get_Parent, ScopeInfo__get_Sources } from "./Internal/Diagnostics.fs.js";
import { Var$1__get_Current } from "./Types.fs.js";
import { Scope, Scope__get_Disposed, Scope__get_First } from "./Internal/Scope.fs.js";
import { FSharpSet__Add, FSharpSet__Contains, singleton as singleton$1 } from "../../demo/fable_modules/fable-library-js.5.28.0/Set.js";
import { distinct } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq2.js";
//#region ../src/Fable.Ripple/Debug.fs.js
/**
* A reactive node, read at the moment `Debug.node` was called.
*/
var DebugNode = class extends Record {
	constructor(Id, Kind, Label, IsNamed, Binding, Target, Value, Stale, Sources, Observers, ScopeId, Function$, Site, Location, Runs, Time, CreatedIn, LastUpdate, Missed) {
		super();
		this.Id = Id | 0;
		this.Kind = Kind;
		this.Label = Label;
		this.IsNamed = IsNamed;
		this.Binding = Binding;
		this.Target = Target;
		this.Value = Value;
		this.Stale = Stale;
		this.Sources = Sources;
		this.Observers = Observers;
		this.ScopeId = ScopeId | 0;
		this.Function = Function$;
		this.Site = Site;
		this.Location = Location;
		this.Runs = Runs | 0;
		this.Time = Time;
		this.CreatedIn = CreatedIn | 0;
		this.LastUpdate = LastUpdate | 0;
		this.Missed = Missed | 0;
	}
};
/**
* The parts of a node that are cheap to read, for lists and grouping.
*/
var DebugBrief = class extends Record {
	constructor(Id, Kind, Label, IsNamed, Binding, Target, Tag, Function$, Site, Location) {
		super();
		this.Id = Id | 0;
		this.Kind = Kind;
		this.Label = Label;
		this.IsNamed = IsNamed;
		this.Binding = Binding;
		this.Target = Target;
		this.Tag = Tag;
		this.Function = Function$;
		this.Site = Site;
		this.Location = Location;
	}
};
/**
* A scope: what one mount, list row or dynamic branch created.
*/
var DebugScope = class extends Record {
	constructor(Id, Label, Detail, ParentId, Nodes, Children, Sources, OpenedBy, CreatedIn) {
		super();
		this.Id = Id | 0;
		this.Label = Label;
		this.Detail = Detail;
		this.ParentId = ParentId | 0;
		this.Nodes = Nodes;
		this.Children = Children;
		this.Sources = Sources;
		this.OpenedBy = OpenedBy | 0;
		this.CreatedIn = CreatedIn | 0;
	}
};
function Debug_labelOf(info) {
	if (!(NodeInfo__get_Name(info) == null)) return NodeInfo__get_Name(info);
	else if (!(NodeInfo__get_Binding(info) == null)) {
		const target = Diagnostics_describeBindingTarget()(NodeInfo__get_Target(info));
		if (NodeInfo__get_Binding(info) === "text") return target;
		else if (target.startsWith("<!-- --> in ")) return NodeInfo__get_Binding(info) + substring(target, 8);
		else return NodeInfo__get_Binding(info) + " on " + target;
	} else {
		const fn = Diagnostics_siteOfInfo(info)[0];
		if (!(NodeInfo__get_InferredName(info) == null)) return NodeInfo__get_InferredName(info);
		else if (fn === "") return DebugNodeKindModule_name(NodeInfo__get_Kind(info));
		else return DebugNodeKindModule_name(NodeInfo__get_Kind(info)) + " in " + fn;
	}
}
function Debug_nodeOf(info) {
	const sources = [];
	const observers = [];
	const seenSources = /* @__PURE__ */ new Set([]);
	const seenObservers = /* @__PURE__ */ new Set([]);
	const node = NodeInfo__get_Node(info);
	const n = node;
	{
		const option = ReactiveNode__get_FirstSource(n);
		if (option != null) {
			const id = NodeInfo__get_Id(Diagnostics_infoOf(option)) | 0;
			if (addToSet(id, seenSources)) sources.push(id);
		}
	}
	const option_1 = ReactiveNode__get_RestSources(n);
	if (option_1 != null) {
		const a = option_1;
		for (let i = 0, limit = a.length - 1 | 0; i <= limit; i++) {
			const id = NodeInfo__get_Id(Diagnostics_infoOf(a[i] ?? item(i, a))) | 0;
			if (addToSet(id, seenSources)) sources.push(id);
		}
	}
	const n_1 = node;
	const option_2 = ReactiveNode__get_FirstObserver(n_1);
	if (option_2 != null) {
		const o_1 = option_2;
		if (!ReactiveNode__get_Disposed(o_1)) {
			const id_1 = NodeInfo__get_Id(Diagnostics_infoOf(o_1)) | 0;
			if (addToSet(id_1, seenObservers)) observers.push(id_1);
		}
	}
	const option_3 = ReactiveNode__get_RestObservers(n_1);
	if (option_3 != null) {
		const a_1 = option_3;
		for (let i_1 = 0, limit_1 = a_1.length - 1 | 0; i_1 <= limit_1; i_1++) {
			const o_1_1 = a_1[i_1] ?? item(i_1, a_1);
			if (!ReactiveNode__get_Disposed(o_1_1)) {
				const id_1 = NodeInfo__get_Id(Diagnostics_infoOf(o_1_1)) | 0;
				if (addToSet(id_1, seenObservers)) observers.push(id_1);
			}
		}
	}
	const patternInput = Diagnostics_siteOfInfo(info);
	const site = patternInput[1];
	const location = patternInput[2];
	const fn = patternInput[0];
	return new DebugNode(NodeInfo__get_Id(info), NodeInfo__get_Kind(info), Debug_labelOf(info), !(NodeInfo__get_Name(info) == null), NodeInfo__get_Binding(info), NodeInfo__get_Target(info), Diagnostics_previewOf(info), NodeInfo__get_Kind(info) === 1 && ReactiveNode__get_State(node) !== 0, sources.slice(), observers.slice(), NodeInfo__get_ScopeId(info), fn, site, location, NodeInfo__get_Runs(info), NodeInfo__get_Time(info), NodeInfo__get_CreatedIn(info), NodeInfo__get_LastUpdate(info), NodeInfo__get_Missed(info));
}
function Debug_infoById(id) {
	const node = Diagnostics_nodeById(id);
	if (node == null) return defaultOf();
	else return Diagnostics_infoOf(node);
}
/**
* Start recording. Call it before the application creates its signals, in a
* debug build only: nodes created earlier get no creation site.
*/
function Debug_enable() {
	Diagnostics_captureOrigins(true);
	if (!Diagnostics_enabled()) {
		Diagnostics_enabled(true);
		Diagnostics_peekOf((node) => (() => Var$1__get_Current(node)));
		Error.stackTraceLimit = Math.max(Error.stackTraceLimit || 0, 50);
	}
}
/**
* Pause or resume the recording of updates. The graph itself stays inspectable.
*/
function Debug_setRecording(on) {
	Diagnostics_recording(on);
}
/**
* Whether updates are being recorded. True unless `Debug.setRecording false` was called.
*/
function Debug_isRecording() {
	return Diagnostics_recording();
}
/**
* Forget the recorded updates. Nodes and scopes stay known.
*/
function Debug_clear() {
	Diagnostics_clearUpdates();
}
/**
* Give node `id` a name inferred from the generated code. A name given with
* `Debug.name` takes precedence, and `IsNamed` stays false.
*/
function Debug_inferName(id, name) {
	const info = Debug_infoById(id);
	if (!(info == null) && !isNullOrEmpty(name)) NodeInfo__set_InferredName_Z721C83C5(info, name);
}
/**
* Run `fn` without recording: the nodes and scopes it creates, and everything
* they do later, stay out of the devtools. The devtools panel runs under it.
*/
function Debug_mute(fn) {
	Diagnostics_muted(Diagnostics_muted() + 1 | 0);
	try {
		return fn();
	} finally {
		Diagnostics_muted(Diagnostics_muted() - 1 | 0);
	}
}
/**
* The recorded updates that have settled, oldest first. The oldest are dropped past
* 400 JavaScript tasks, and a task keeps its last 400 updates.
*/
function Debug_updates() {
	return Diagnostics_updates.slice();
}
/**
* The recorded update `id`, if it has settled and was not dropped yet.
*/
function Debug_update(id) {
	return tryFind((u) => u.Id === id, Diagnostics_updates);
}
/**
* `handler` receives each update once it has settled.
*/
function Debug_onUpdate(handler) {
	Diagnostics_listeners.push(handler);
	return { Dispose() {
		removeInPlace(handler, Diagnostics_listeners, {
			Equals: equals,
			GetHashCode: (x) => structuralHash(x) | 0
		});
	} };
}
/**
* Node `id` as it is now. None when it was collected, disposed or muted.
*/
function Debug_node(id) {
	const info = Debug_infoById(id);
	if ((info == null ? true : NodeInfo__get_Hidden(info)) ? true : ReactiveNode__get_Disposed(NodeInfo__get_Node(info))) return;
	else return Debug_nodeOf(info);
}
function Debug_brief(id) {
	const info = Debug_infoById(id);
	if (info == null ? true : NodeInfo__get_Hidden(info)) return;
	else {
		const patternInput = NodeInfo__get_Binding(info) == null ? Diagnostics_siteOfInfo(info) : [
			"",
			"",
			""
		];
		const site = patternInput[1];
		const location = patternInput[2];
		const fn = patternInput[0];
		return new DebugBrief(NodeInfo__get_Id(info), NodeInfo__get_Kind(info), Debug_labelOf(info), !(NodeInfo__get_Name(info) == null), NodeInfo__get_Binding(info), NodeInfo__get_Target(info), Diagnostics_tagOf()(NodeInfo__get_Target(info)), fn, site, location);
	}
}
/**
* Where node `id` was created, and whether a name may be inferred for it.
*/
function Debug_siteForNaming(id) {
	let info;
	const matchValue = Debug_infoById(id);
	if (equals(matchValue, defaultOf())) return ["", false];
	else if (info = matchValue, NodeInfo__get_Hidden(info)) return ["", false];
	else {
		const info_2 = matchValue;
		return [Diagnostics_siteOfInfo(info_2)[2], NodeInfo__get_Name(info_2) == null && NodeInfo__get_Binding(info_2) == null];
	}
}
/**
* The value of node `id` as the devtools show it, without the rest of `Debug.node`.
*/
function Debug_valueText(id) {
	const matchValue = Debug_infoById(id);
	if (equals(matchValue, defaultOf())) return "";
	else return Diagnostics_previewOf(matchValue);
}
/**
* How many writes were made while Debug was enabled and not recording.
*/
function Debug_missedWrites() {
	return Diagnostics_missedWrites() | 0;
}
/**
* Unformatted, for logging. Null for an effect.
*/
function Debug_value(id) {
	const info = Debug_infoById(id);
	if (info == null) return defaultOf();
	else return Diagnostics_peekValue(info);
}
/**
* The ids of the live nodes that are not muted.
*/
function Debug_nodes() {
	return Diagnostics_liveIds().filter((id) => {
		const info = Debug_infoById(id);
		if (!(info == null)) return !NodeInfo__get_Hidden(info);
		else return false;
	});
}
/**
* The ids of the bindings that write to `target`, an element or a text node.
*/
function Debug_nodesAt(target) {
	return Diagnostics_nodesAt(target);
}
/**
* Node `id` is live but muted with `Debug.mute`.
*/
function Debug_isMuted(id) {
	const info = Debug_infoById(id);
	if (!(info == null) && NodeInfo__get_Hidden(info)) return !ReactiveNode__get_Disposed(NodeInfo__get_Node(info));
	else return false;
}
/**
* The DOM element or text node `target`, described as the devtools label it.
*/
function Debug_describeTarget(target) {
	return Diagnostics_describeDom()(target);
}
function Debug_scopeGone(info) {
	const matchValue = Diagnostics_scopeOf(info);
	if (matchValue instanceof Scope) return Scope__get_Disposed(matchValue);
	else return true;
}
/**
* Scope `id` as it is now. None when it was disposed or muted.
*/
function Debug_scope(id) {
	let matchValue_3, text, detail, live, info;
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(Diagnostics_scopes, id, cell), cell.contents];
	let matchResult;
	if (matchValue[0]) if (info = matchValue[1], !ScopeInfo__get_Hidden(info) && !Debug_scopeGone(info)) matchResult = 0;
	else matchResult = 1;
	else matchResult = 1;
	switch (matchResult) {
		case 0: {
			const info_1 = matchValue[1];
			let nodes;
			const matchValue_1 = Diagnostics_scopeOf(info_1);
			if (matchValue_1 instanceof Scope) {
				const scope = matchValue_1;
				const ids = [];
				const walk = (scope_1) => {
					const owned = [];
					let cursor = Scope__get_First(scope_1);
					while (cursor != null) {
						owned.push(value(cursor));
						cursor = ReactiveNode__get_NextOwned(value(cursor));
					}
					for (let i = owned.length - 1 | 0; i >= 0; i--) {
						const node = owned[i] ?? item(i, owned);
						const nodeInfo = Diagnostics_infoOf(node);
						if (!NodeInfo__get_Hidden(nodeInfo)) ids.push(NodeInfo__get_Id(nodeInfo));
						const matchValue_2 = Owner_getOwned(node);
						if (matchValue_2 instanceof Scope) walk(matchValue_2);
					}
				};
				walk(scope);
				nodes = ids.slice();
			} else nodes = new Int32Array([]);
			return new DebugScope(ScopeInfo__get_Id(info_1), ScopeInfo__get_Label(info_1), (matchValue_3 = ScopeInfo__get_Detail(info_1), equals(matchValue_3, defaultOf()) ? defaultOf() : typeof matchValue_3 === "string" ? (text = matchValue_3, text) : (detail = matchValue_3, Diagnostics_previewValue(detail))), ScopeInfo__get_Parent(info_1) == null ? -1 : ScopeInfo__get_Id(ScopeInfo__get_Parent(info_1)), nodes, toArray$1(map$1((c_1) => ScopeInfo__get_Id(c_1) | 0, filter$1((c) => {
				if (!ScopeInfo__get_Disposed(c) && !ScopeInfo__get_Hidden(c)) return !Debug_scopeGone(c);
				else return false;
			}, ScopeInfo__get_Children(info_1)))), (live = [], removeAllInPlace((reference) => {
				const matchValue_4 = reference.deref();
				if (equals(matchValue_4, defaultOf())) return true;
				else {
					const matchValue_5 = Diagnostics_tryInfoOf(matchValue_4);
					if (equals(matchValue_5, defaultOf())) return true;
					else {
						const source_3 = matchValue_5;
						live.push(NodeInfo__get_Id(source_3));
						return false;
					}
				}
			}, ScopeInfo__get_Sources(info_1)), live.slice()), ScopeInfo__get_OpenedUnder(info_1), ScopeInfo__get_CreatedIn(info_1));
		}
		default: return;
	}
}
/**
* The node that was running when scope `scopeId` opened. -1 when none.
*/
function Debug_openedBy(scopeId) {
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(Diagnostics_scopes, scopeId, cell), cell.contents];
	if (matchValue[0]) {
		const info = matchValue[1];
		return ScopeInfo__get_OpenedUnder(info) | 0;
	} else return -1;
}
/**
* The live scopes opened outside any other scope, oldest first.
*/
function Debug_rootScopes() {
	return toArray$1(map$1((s_1) => ScopeInfo__get_Id(s_1) | 0, filter$1((s) => {
		if (!ScopeInfo__get_Hidden(s)) return !Debug_scopeGone(s);
		else return false;
	}, Diagnostics_roots)));
}
/**
* The steps of `update` from its cause to node `id`, oldest first. None when the
* node did not change or run in it.
*/
function Debug_whyIn(update, id) {
	const steps = update.Steps;
	const positions = /* @__PURE__ */ new Map([]);
	for (let k = 0; k <= (steps.length - 1 | 0); k++) {
		const nodeId = (steps[k] ?? item(k, steps)).NodeId | 0;
		let matchValue;
		const cell = new FSharpRef(defaultOf());
		matchValue = [tryGetValue(positions, nodeId, cell), cell.contents];
		if (matchValue[0]) matchValue[1].push(k);
		else positions.set(nodeId, [k]);
	}
	const find = (nodeId_1, index, after) => {
		let matchValue_1;
		const cell_1 = new FSharpRef(defaultOf());
		matchValue_1 = [tryGetValue(positions, nodeId_1, cell_1), cell_1.contents];
		if (matchValue_1[0]) {
			const list_1 = matchValue_1[1];
			let lo = 0;
			let hi = list_1.length;
			while (lo < hi) {
				const mid = ~~((lo + hi | 0) / 2);
				if ((list_1[mid] ?? item(mid, list_1)) < index ? true : after && (list_1[mid] ?? item(mid, list_1)) === index) lo = mid + 1 | 0;
				else hi = mid | 0;
			}
			if (after) if (lo < list_1.length) return (list_1[lo] ?? item(lo, list_1)) | 0;
			else return -1;
			else if (lo > 0) return item(lo - 1 | 0, list_1) | 0;
			else return -1;
		} else return -1;
	};
	let matchValue_2;
	const cell_2 = new FSharpRef(defaultOf());
	matchValue_2 = [tryGetValue(positions, id, cell_2), cell_2.contents];
	if (matchValue_2[0]) {
		const list_2 = matchValue_2[1];
		const walk = (index_1_mut, acc_mut, seen_mut) => {
			walk: while (true) {
				const index_1 = index_1_mut, acc = acc_mut, seen = seen_mut;
				const step = steps[index_1] ?? item(index_1, steps);
				const acc_1 = cons(step, acc);
				let parent;
				if (step.Kind === 0 && step.WriterId >= 0) {
					const matchValue_3 = find(step.WriterId, index_1, false) | 0;
					if (matchValue_3 === -1) parent = find(step.WriterId, index_1, true);
					else parent = matchValue_3 | 0;
				} else parent = step.Kind === 0 ? -1 : step.CauseId >= 0 ? find(step.CauseId, index_1, false) : -1;
				if (parent >= 0 && !FSharpSet__Contains(seen, (steps[parent] ?? item(parent, steps)).NodeId)) {
					index_1_mut = parent;
					acc_mut = acc_1;
					seen_mut = FSharpSet__Add(seen, (steps[parent] ?? item(parent, steps)).NodeId);
					continue walk;
				} else return acc_1;
				break;
			}
		};
		return walk(item(list_2.length - 1 | 0, list_2), empty(), singleton$1(id, { Compare: (x, y) => comparePrimitives(x, y) | 0 }));
	} else return;
}
/**
* Why node `id` last changed or ran: the steps from the write that started it
* to the node, oldest first, with the update they belong to.
*/
function Debug_why(id) {
	const updates = Diagnostics_updates;
	let result = void 0;
	let i = updates.length - 1 | 0;
	while (result == null && i >= 0) {
		const update = updates[i] ?? item(i, updates);
		const matchValue = Debug_whyIn(update, id);
		if (matchValue == null) {} else result = [update, matchValue];
		i = i - 1 | 0;
	}
	return result;
}
/**
* How many updates that wrote a source ran in JavaScript task `task`, including
* the ones no longer kept.
*/
function Debug_flushesIn(task) {
	let matchValue;
	const cell = new FSharpRef(0);
	matchValue = [tryGetValue(Diagnostics_taskFlushes, task, cell), cell.contents];
	if (matchValue[0]) return matchValue[1] | 0;
	else return 0;
}
function Debug_recordingOff() {
	return !(Diagnostics_enabled() && Diagnostics_recording());
}
var Debug_resolveLocations = createAtom((locations, reply) => {
	reply(locations);
});
var Debug_sourceNow = createAtom((_arg) => "");
var Debug_whenNamesReady = createAtom((reply) => {
	reply();
});
var Debug_printQueue = [];
function Debug_flushPrints() {
	while (Debug_printQueue.length > 0 && !((Debug_printQueue[0] ?? item(0, Debug_printQueue)).contents == null)) {
		console.log((Debug_printQueue[0] ?? item(0, Debug_printQueue)).contents);
		Debug_printQueue.splice(0, 1);
	}
}
function Debug_printLine(text) {
	Debug_printQueue.push(new FSharpRef(text));
	Debug_flushPrints();
}
function Debug_printWith(format) {
	const cell = new FSharpRef(defaultOf());
	Debug_printQueue.push(cell);
	const wanted = [];
	format((location) => {
		if (location !== "") wanted.push(location);
		return location;
	});
	const locations = toArray$1(distinct(wanted, {
		Equals: (x, y) => x === y,
		GetHashCode: (x) => stringHash(x) | 0
	}));
	Debug_resolveLocations()(locations, (resolved) => {
		const mapped = /* @__PURE__ */ new Map([]);
		for (let i = 0; i <= (locations.length - 1 | 0); i++) mapped.set(locations[i] ?? item(i, locations), resolved[i] ?? item(i, resolved));
		cell.contents = format((location_1) => {
			let matchValue;
			const cell_1 = new FSharpRef(defaultOf());
			matchValue = [tryGetValue(mapped, location_1, cell_1), cell_1.contents];
			if (matchValue[0]) return matchValue[1];
			else return location_1;
		});
		Debug_flushPrints();
	});
}
function Debug_labelWithId(id) {
	const matchValue = Debug_infoById(id);
	if (equals(matchValue, defaultOf())) return "#" + int32ToString(id);
	else return Debug_labelOf(matchValue) + " #" + int32ToString(id);
}
function Debug_stepLine(at, step) {
	const label = Debug_labelWithId(step.NodeId);
	switch (step.Kind) {
		case 0: return "write " + label + ": " + step.Before + " -> " + step.After + (step.Location === "" ? "" : " at " + at(step.Location));
		case 1: if (step.Before === "") return label + " computed: " + step.After;
		else return label + ": " + step.Before + " -> " + step.After;
		default: if (step.After === "") return label + " ran";
		else return label + " wrote " + step.After;
	}
}
function Debug_shownSteps(steps) {
	return filter((step) => {
		if (step.Kind !== 1) return true;
		else return step.Changed;
	}, steps);
}
function Debug_updateHeader(at, update) {
	const trigger = update.Trigger.startsWith("write at ") && update.TriggerLocation !== "" ? "write at " + at(update.TriggerLocation) : update.Trigger;
	return "update #" + int32ToString(update.Id) + " (" + trigger + ")" + ((update.TriggerLocation === "" ? true : trigger !== update.Trigger) ? "" : "\n  at " + at(update.TriggerLocation));
}
function Debug_missedNote(info) {
	if (NodeInfo__get_Missed(info) === 0) return "";
	else {
		const what = NodeInfo__get_Kind(info) === 0 ? NodeInfo__get_Missed(info) === 1 ? " write" : " writes" : NodeInfo__get_Missed(info) === 1 ? " run" : " runs";
		return "\n  " + int32ToString(NodeInfo__get_Missed(info)) + what + " not recorded since" + (NodeInfo__get_Kind(info) === 2 ? "" : ", value now " + Diagnostics_previewOf(info));
	}
}
function Debug_explainId(id) {
	const matchValue = Debug_why(id);
	if (matchValue != null) {
		const update = matchValue[0];
		const steps = matchValue[1];
		const info = Debug_infoById(id);
		let created;
		if (equals(info, defaultOf())) created = "";
		else {
			const matchValue_1 = Diagnostics_siteOfInfo(info);
			if (matchValue_1[2] === "") created = "";
			else created = matchValue_1[2];
		}
		let missed;
		if (equals(info, defaultOf())) missed = "";
		else missed = Debug_missedNote(info);
		const off = Debug_recordingOff() ? Diagnostics_offMessage() + "\n" : "";
		Debug_printWith((at) => off + "[ripple] " + (missed === "" ? "" : "last recorded change: ") + Debug_updateHeader(at, update) + "\n  " + join("\n  ", map((step) => Debug_stepLine(at, step), Debug_shownSteps(steps))) + missed + (created === "" ? "" : "\n  " + Debug_labelWithId(id) + " created at " + at(created)));
	} else if (Debug_infoById(id) == null) Debug_printLine("[ripple] no live node with id " + int32ToString(id));
	else if (Debug_recordingOff()) Debug_printLine(Diagnostics_offMessage());
	else Debug_printLine("[ripple] " + Debug_labelWithId(id) + ": nothing recorded for this node");
}
/**
* The live nodes whose name, given or inferred, is `name`.
*/
function Debug_idsNamed(name) {
	return Debug_nodes().filter((id) => {
		const matchValue = Debug_infoById(id);
		if (equals(matchValue, defaultOf())) return false;
		else {
			const info = matchValue;
			if (NodeInfo__get_Name(info) === name) return true;
			else if (NodeInfo__get_Name(info) == null) return NodeInfo__get_InferredName(info) === name;
			else return false;
		}
	});
}
var Debug_shownByName = 5;
function Debug_explainNamed(name) {
	Debug_whenNamesReady()(() => {
		const matchValue = Debug_idsNamed(name);
		if (!equalsWith((x, y) => x === y, matchValue, defaultOf()) && matchValue.length === 0) Debug_printLine("[ripple] no node named \"" + name + "\"");
		else {
			const ids = matchValue;
			truncate(Debug_shownByName, ids).forEach((id) => {
				Debug_explainId(id);
			});
			if (ids.length > Debug_shownByName) Debug_printLine("[ripple] " + int32ToString(ids.length - Debug_shownByName | 0) + " more nodes named \"" + name + "\" not shown: explain them by id");
		}
	});
}
var Debug_noTrace = { Dispose() {} };
/**
* Print every change of `signal` to the console, with the chain that caused it.
* While recording is off, prints that once and nothing more until it is on.
*/
function Debug_traceId(id) {
	if (Debug_infoById(id) == null) {
		Debug_printLine("[ripple] no live node with id " + int32ToString(id));
		return Debug_noTrace;
	} else {
		if (Debug_recordingOff()) Debug_printLine(Diagnostics_offMessage());
		const changed = (step) => {
			if (step.NodeId === id) if (step.Kind !== 1) return true;
			else return step.Changed;
			else return false;
		};
		return Debug_onUpdate((update) => {
			if (update.Steps.some(changed)) {
				const matchValue = Debug_whyIn(update, id);
				if (matchValue == null) {} else {
					const steps = matchValue;
					Debug_printWith((at) => "[ripple] trace " + Debug_labelWithId(id) + ": " + Debug_updateHeader(at, update) + "\n  " + join("\n  ", map((step_1) => Debug_stepLine(at, step_1), Debug_shownSteps(steps))));
				}
			}
		});
	}
}
/**
* Expose the read API as `globalThis.__RIPPLE_DEBUG__`, for the browser console.
*/
function Debug_exposeGlobal() {
	globalThis["__RIPPLE_DEBUG__"] = {
		updates: Debug_updates,
		node: (id) => {
			const matchValue = Debug_node(id);
			if (matchValue != null) {
				const n = matchValue;
				return {
					id: n.Id,
					kind: DebugNodeKindModule_name(n.Kind),
					label: n.Label,
					value: n.Value,
					binding: n.Binding,
					target: n.Target,
					sources: n.Sources,
					observers: n.Observers,
					scopeId: n.ScopeId,
					site: n.Site,
					location: n.Location,
					runs: n.Runs,
					createdIn: n.CreatedIn,
					lastUpdate: n.LastUpdate,
					missed: n.Missed
				};
			} else return defaultOf();
		},
		explain: (target) => {
			if (typeof target === "string") Debug_explainNamed(target);
			else if (typeof target === "number") Debug_explainId(target | 0);
			else Debug_printLine("[ripple] explain takes a node id or a name");
		},
		trace: (target_1) => {
			const handles = [];
			let stopped = false;
			const start = (ids) => {
				if (!stopped) ids.forEach((id_2) => {
					handles.push(Debug_traceId(id_2));
				});
			};
			if (typeof target_1 === "number") {
				const id_3 = target_1 | 0;
				start(new Int32Array([id_3]));
			} else if (typeof target_1 === "string") {
				const name_1 = target_1;
				Debug_whenNamesReady()(() => {
					const matchValue_1 = Debug_idsNamed(name_1);
					if (!equalsWith((x, y) => x === y, matchValue_1, defaultOf()) && matchValue_1.length === 0) Debug_printLine("[ripple] no node named \"" + name_1 + "\"");
					else start(matchValue_1);
				});
			} else Debug_printLine("[ripple] trace takes a node id or a name");
			return () => {
				stopped = true;
				iterate((h) => {
					disposeSafe(h);
				}, handles);
				clear(handles);
			};
		},
		value: Debug_value,
		why: (target_2) => {
			let id_6;
			if (typeof target_2 === "number") id_6 = target_2 | 0;
			else if (typeof target_2 === "string") {
				const matchValue_2 = Debug_idsNamed(target_2);
				if (!equalsWith((x_1, y_1) => x_1 === y_1, matchValue_2, defaultOf()) && matchValue_2.length === 0) id_6 = -1;
				else {
					const ids_2 = matchValue_2;
					id_6 = ids_2[0] ?? item(0, ids_2);
				}
			} else id_6 = -1;
			const source_1 = (location) => {
				const matchValue_3 = Debug_sourceNow()(location);
				if (matchValue_3 === "") return location;
				else return matchValue_3;
			};
			const matchValue_4 = Debug_why(id_6);
			if (matchValue_4 != null) {
				const update = matchValue_4[0];
				const steps = matchValue_4[1];
				return {
					update: update.Id,
					trigger: update.Trigger.startsWith("write at ") && update.TriggerLocation !== "" ? "write at " + source_1(update.TriggerLocation) : update.Trigger,
					location: source_1(update.TriggerLocation),
					jsLocation: update.TriggerLocation,
					steps: toArray(map((step) => createObj(toList(delay(() => append(singleton(["node", step.NodeId]), delay(() => append(singleton(["label", Debug_labelWithId(step.NodeId)]), delay(() => {
						let matchValue_5;
						return append(singleton(["kind", (matchValue_5 = step.Kind, matchValue_5 === 0 ? "write" : matchValue_5 === 1 ? "evaluate" : "run")]), delay(() => append(singleton(["changed", step.Changed]), delay(() => append(step.Kind === 2 ? singleton(["wrote", step.After]) : append(singleton(["before", step.Before]), delay(() => singleton(["after", step.After]))), delay(() => step.Kind === 0 ? append(singleton(["location", source_1(step.Location)]), delay(() => singleton(["jsLocation", step.Location]))) : empty$1()))))));
					}))))))), steps))
				};
			} else return defaultOf();
		},
		nodes: Debug_nodes,
		log: (id_7) => {
			console.log("#" + int32ToString(id_7), Debug_value(id_7));
		}
	};
}
//#endregion
export { DebugBrief, DebugNode, DebugScope, Debug_brief, Debug_clear, Debug_describeTarget, Debug_enable, Debug_explainId, Debug_explainNamed, Debug_exposeGlobal, Debug_flushesIn, Debug_idsNamed, Debug_inferName, Debug_isMuted, Debug_isRecording, Debug_missedWrites, Debug_mute, Debug_node, Debug_nodes, Debug_nodesAt, Debug_onUpdate, Debug_openedBy, Debug_resolveLocations, Debug_rootScopes, Debug_scope, Debug_setRecording, Debug_siteForNaming, Debug_sourceNow, Debug_traceId, Debug_update, Debug_updates, Debug_value, Debug_valueText, Debug_whenNamesReady, Debug_why, Debug_whyIn };

//# sourceMappingURL=Debug.fs.js.map