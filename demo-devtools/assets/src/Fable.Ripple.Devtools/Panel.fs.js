import { clear, compareArrays, comparePrimitives, defaultOf, disposeSafe, equalArrays, equals, getEnumerator, int32ToString, numberHash } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef, Record, Union } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { fromString } from "../../demo/fable_modules/fable-library-js.5.28.0/Int32.js";
import { float64ToString, join, printf, substring, toText } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg, toNullable } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { DebugNodeKindModule_name } from "../Fable.Ripple/DebugTypes.fs.js";
import { max, min, tryParse } from "../../demo/fable_modules/fable-library-js.5.28.0/Double.js";
import { addToSet, getItemFromDict, tryGetValue } from "../../demo/fable_modules/fable-library-js.5.28.0/MapUtil.js";
import { addRangeInPlace, append, choose, contains, equalsWith, findIndex, indexOf, item, map, reverse, sort, sortBy, truncate, tryFind, tryFindBack, tryFindIndex, tryPick } from "../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { Queue$1_$ctor, Queue$1__Clear, Queue$1__Dequeue, Queue$1__Enqueue_2B595, Queue$1__get_Count } from "../../demo/fable_modules/fable-library-js.5.28.0/System.Collections.Generic.js";
import { append as append$1, choose as choose$1, cons, empty, isEmpty, length, map as map$1, mapIndexed, ofArray, ofSeq, singleton, skip, take } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { append as append$2, delay, empty as empty$1, singleton as singleton$1, toList } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import { FSharpSet__Add, FSharpSet__Contains, FSharpSet__Remove, FSharpSet_op_Addition, empty as empty$2 } from "../../demo/fable_modules/fable-library-js.5.28.0/Set.js";
import { Array_distinct } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq2.js";
import { Debug_brief, Debug_clear, Debug_describeTarget, Debug_flushesIn, Debug_inferName, Debug_isMuted, Debug_mute, Debug_node, Debug_nodes, Debug_nodesAt, Debug_openedBy, Debug_rootScopes, Debug_scope, Debug_siteForNaming, Debug_update, Debug_updates, Debug_value, Debug_valueText, Debug_why, Debug_whyIn } from "../Fable.Ripple/Debug.fs.js";
import { Signal_batch, Signal_computed, Signal_computedWith, Signal_onCleanup, Signal_subscribe, Signal_untracked, Var_create } from "../Fable.Ripple/Api.fs.js";
import { openInEditor } from "./sourceMap.js";
import { animationFrame, cancelLater, click, clickInside, clientY, closest, dataOf, eventKey, eventTarget, every, focusBox, focusById, focusIsLost, focusParentTreeItem, focusPick, focusScope, focusSoon, focusedBox, hide, highlight, highlightRange, innerHeight, insideDevtools, later, listenCapture, load, loadFlag, moveFocus, nearestBindings, rememberFocus, resolveSource, resolveSourceOption, restoreFocus, revealOwnerNode, revealScope, save, scrollTo, stopEvery, stopPropagation, swallow, targetsOf, unlistenCapture } from "./Page.fs.js";
import { Surface_$ctor_Z61081DF, Surface__Container_4EA22CA3, Surface__Content_4EA22CA3, Surface__Dispose, Surface__Fit, Surface__Reset, Surface__ZoomBy_5E38073B, create as create$1 } from "./Viewport.fs.js";
import { FSharpMap__Add, empty as empty$3, tryFind as tryFind$1 } from "../../demo/fable_modules/fable-library-js.5.28.0/Map.js";
import { describeStep, flow, formatMs, knownLabel, merge, neighborhood, onBrief, resetCache } from "./Layout.fs.js";
import { attr_aria_Z384F8060, attr_className_Z721C83C5, attr_custom_1B55B38A, attr_custom_Z384F8060, attr_id_Z721C83C5, attr_placeholder_Z721C83C5, attr_ref_7CBEC989, attr_role_Z721C83C5, attr_style_5106B011, attr_style_Z721C83C5, attr_tabIndex_Z524259A4, attr_title_Z721C83C5, attr_toggleClass_69695ADB, attr_toggleClass_Z55EFCE8F, attr_type$0027_Z721C83C5, attr_value_5106B011 } from "../Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_dynamic_70E9CA6A, Html_each_Z7426A257, Html_elem, Html_get_none, Html_input_Z714D7FBE, Html_show_Z593B4D6, Html_span_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../Fable.Ripple.Dom/Html.fs.js";
import { on_blur_41BEA0AA, on_click_2527B487, on_dblClick_2527B487, on_focus_41BEA0AA, on_input_41EFD311, on_keyDown_Z3CE1335, on_mouseDown_2527B487, on_mouseEnter_2527B487, on_mouseLeave_2527B487 } from "../Fable.Ripple.Dom/Events.fs.js";
import { Svg_defs_Z714D7FBE, Svg_marker_Z714D7FBE, Svg_path_Z714D7FBE, Svg_svg_Z714D7FBE } from "../Fable.Ripple.Dom/Svg.fs.js";
//#region ../src/Fable.Ripple.Devtools/Panel.fs.js
var Tab = class Tab extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Updates",
			"Graph",
			"Owners"
		];
	}
	static Updates = new Tab(0, []);
	static Graph = new Tab(1, []);
	static Owners = new Tab(2, []);
};
var Theme = class Theme extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"System",
			"Light",
			"Dark"
		];
	}
	static System = new Theme(0, []);
	static Light = new Theme(1, []);
	static Dark = new Theme(2, []);
};
function ThemeModule_attribute(theme) {
	switch (theme.tag) {
		case 1: return "light";
		case 2: return "dark";
		default: return "system";
	}
}
function ThemeModule_parse(value) {
	switch (value) {
		case "light": return Theme.Light;
		case "dark": return Theme.Dark;
		default: return Theme.System;
	}
}
var State = class extends Record {
	constructor(Open, Tab, Tick, Collected, Follow, SelectedUpdate, SelectedTask, SelectedNode, SelectedScope, Replay, Playing, Picking, Recording, Background, Flash, Theme, ShowBuilds, Search, ListTick, Query, Gaps, Height, Dock, Expanded, ScopeLimits, FlowView, GraphView) {
		super();
		this.Open = Open;
		this.Tab = Tab;
		this.Tick = Tick;
		this.Collected = Collected;
		this.Follow = Follow;
		this.SelectedUpdate = SelectedUpdate;
		this.SelectedTask = SelectedTask;
		this.SelectedNode = SelectedNode;
		this.SelectedScope = SelectedScope;
		this.Replay = Replay;
		this.Playing = Playing;
		this.Picking = Picking;
		this.Recording = Recording;
		this.Background = Background;
		this.Flash = Flash;
		this.Theme = Theme;
		this.ShowBuilds = ShowBuilds;
		this.Search = Search;
		this.ListTick = ListTick;
		this.Query = Query;
		this.Gaps = Gaps;
		this.Height = Height;
		this.Dock = Dock;
		this.Expanded = Expanded;
		this.ScopeLimits = ScopeLimits;
		this.FlowView = FlowView;
		this.GraphView = GraphView;
	}
};
function create() {
	let h;
	let height;
	let matchValue;
	const cell = new FSharpRef(0);
	matchValue = [tryParse(load("rdt-height"), 231, cell), cell.contents];
	let matchResult;
	if (matchValue[0]) if (h = matchValue[1], h > 120) matchResult = 0;
	else matchResult = 1;
	else matchResult = 1;
	switch (matchResult) {
		case 0: {
			const h_1 = matchValue[1];
			height = max(160, min(innerHeight() - 60, h_1));
			break;
		}
		default: height = 360;
	}
	return new State(Var_create(loadFlag("rdt-open")), Var_create(Tab.Updates), Var_create(0), Var_create(0), Var_create(true), Var_create(-1), Var_create(-1), Var_create(-1), Var_create(-1), Var_create(2147483647), Var_create(false), Var_create(false), Var_create(true), Var_create(loadFlag("rdt-background")), Var_create(loadFlag("rdt-flash")), Var_create(ThemeModule_parse(load("rdt-theme"))), Var_create(true), Var_create(""), Var_create(0), Var_create(""), Var_create(empty()), Var_create(height), Var_create(load("rdt-dock") !== "0"), Var_create(empty$2({ Compare: (x, y) => comparePrimitives(x, y) | 0 })), Var_create(empty$3({ Compare: (x_1, y_1) => comparePrimitives(x_1, y_1) | 0 })), create$1(), create$1());
}
var visibleCache = [
	-1,
	false,
	[]
];
function visibleUpdates(s) {
	let cachedTick, cachedBuilds, array;
	const tick = Var$1__get_Value(s.Tick) | 0;
	const showBuilds = Var$1__get_Value(s.ShowBuilds);
	if (cachedTick = visibleCache[0] | 0, cachedBuilds = visibleCache[1], visibleCache[2], cachedTick === tick && cachedBuilds === showBuilds) {
		visibleCache[0] | 0;
		visibleCache[1];
		return visibleCache[2];
	} else {
		const visible = reverse((array = Debug_updates(), array.filter((u) => {
			if (showBuilds) return true;
			else return !u.IsMount;
		})));
		visibleCache = [
			tick,
			showBuilds,
			visible
		];
		return visible;
	}
}
function currentUpdateId(s) {
	if (Var$1__get_Value(s.Follow)) {
		const matchValue = visibleUpdates(s);
		if (!equalsWith(equals, matchValue, defaultOf()) && matchValue.length === 0) return -1;
		else {
			const updates = matchValue;
			return (updates[0] ?? item(0, updates)).Id | 0;
		}
	} else return Var$1__get_Value(s.SelectedUpdate) | 0;
}
function summary(u) {
	let writes = 0;
	let recomputed = 0;
	let cut = 0;
	let runs = 0;
	const arr = u.Steps;
	for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
		const step = arr[idx] ?? item(idx, arr);
		switch (step.Kind) {
			case 0:
				writes = writes + 1 | 0;
				break;
			case 1:
				recomputed = recomputed + 1 | 0;
				if (!step.Changed) cut = cut + 1 | 0;
				break;
			default: runs = runs + 1 | 0;
		}
	}
	return join(" · ", toList(delay(() => append$2(writes > 0 ? singleton$1(int32ToString(writes) + (writes === 1 ? " write" : " writes")) : empty$1(), delay(() => append$2(recomputed > 0 ? singleton$1(int32ToString(recomputed) + " recomputed") : empty$1(), delay(() => append$2(cut > 0 ? singleton$1(int32ToString(cut) + " cut off") : empty$1(), delay(() => append$2(runs > 0 ? singleton$1(int32ToString(runs) + (runs === 1 ? " effect" : " effects")) : empty$1(), delay(() => append$2(u.Created.length > 0 ? singleton$1("+" + int32ToString(u.Created.length) + " nodes") : empty$1(), delay(() => append$2(u.Disposed.length > 0 ? singleton$1("−" + int32ToString(u.Disposed.length) + " nodes") : empty$1(), delay(() => singleton$1(formatMs(u.Duration)))))))))))))))));
}
function plural(n, one, many) {
	return int32ToString(n) + " " + (n === 1 ? one : many);
}
function pressed(flag) {
	return attr_custom_1B55B38A("aria-pressed", () => flag() ? "true" : "false");
}
function pressedAs(name, flag) {
	return attr_custom_1B55B38A(name, () => flag() ? "true" : "false");
}
function toggleButton(flag, title, label) {
	return Html_button_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-btn"),
		attr_toggleClass_69695ADB("rdt-on", () => Var$1__get_Value(flag)),
		pressed(() => Var$1__get_Value(flag)),
		attr_title_Z721C83C5(title),
		on_click_2527B487((_arg) => {
			Var$1__set_Value_2B595(flag, !Var$1__get_Value(flag));
		}),
		Html_text_Z721C83C5(label)
	]));
}
function select(s, id) {
	if (id >= 0) Var$1__set_Value_2B595(s.SelectedNode, id);
}
function showUpdate(s, id) {
	Signal_batch(() => {
		Var$1__set_Value_2B595(s.Follow, false);
		Var$1__set_Value_2B595(s.SelectedTask, -1);
		Var$1__set_Value_2B595(s.SelectedUpdate, id);
		Var$1__set_Value_2B595(s.Replay, 2147483647);
		Var$1__set_Value_2B595(s.Playing, false);
		Var$1__set_Value_2B595(s.Tab, Tab.Updates);
	});
}
var nameVersion = Var_create(0);
var requested = /* @__PURE__ */ new Set([]);
var namesPending = false;
var resolvedSites = /* @__PURE__ */ new Map([]);
/**
* The F# `File.fs:line` of a JavaScript location, once its source map has loaded. Empty before.
*/
function sourceOf(location) {
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(resolvedSites, location, cell), cell.contents];
	if (matchValue[0]) return matchValue[1];
	else return "";
}
var resolving = 0;
var namesWaiters = [];
function bumpNames() {
	if (!namesPending) {
		namesPending = true;
		animationFrame(() => {
			namesPending = false;
			resetCache();
			Debug_mute(() => {
				Var$1__set_Value_2B595(nameVersion, Var$1__get_Value(nameVersion) + 1 | 0);
			});
		});
	}
}
function settled() {
	resolving = resolving - 1 | 0;
	if (resolving === 0 && namesWaiters.length > 0) {
		const waiting = namesWaiters.slice();
		clear(namesWaiters);
		for (let idx = 0; idx <= (waiting.length - 1 | 0); idx++) (waiting[idx] ?? item(idx, waiting))();
	}
}
function requestNameAt(id, location, canInfer) {
	if (location !== "" && addToSet(id, requested)) {
		resolving = resolving + 1 | 0;
		resolveSourceOption(location, (found) => {
			if (found == null) {} else {
				const l = found;
				resolvedSites.set(location, l.File + ":" + int32ToString(l.Line));
				if (canInfer && !(l.Name == null)) Debug_inferName(id, l.Name);
				bumpNames();
			}
			settled();
		});
	}
}
var requestedLocations = /* @__PURE__ */ new Set([]);
/**
* Resolve the trigger and write locations of `update`, for tooltips and `why()`.
*/
function resolveUpdate(update) {
	const ask = (location) => {
		if (location !== "" && !resolvedSites.has(location) && addToSet(location, requestedLocations)) resolveSourceOption(location, (found) => {
			if (found == null) {} else {
				const l = found;
				resolvedSites.set(location, l.File + ":" + int32ToString(l.Line));
			}
		});
	};
	ask(update.TriggerLocation);
	const arr = update.Steps;
	for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
		const step = arr[idx] ?? item(idx, arr);
		if (step.Kind === 0) ask(step.Location);
	}
}
function requestName(b) {
	requestNameAt(b.Id, b.Location, !b.IsNamed && b.Binding == null);
}
var nameQueue = Queue$1_$ctor();
var nameScheduled = false;
function nameOne(id) {
	if (!requested.has(id)) {
		const patternInput = Debug_siteForNaming(id);
		const location = patternInput[0];
		const canInfer = patternInput[1];
		requestNameAt(id, location, canInfer);
	}
}
function nameSlice() {
	const started = typeof performance !== "undefined" ? performance.now() : Date.now();
	while (Queue$1__get_Count(nameQueue) > 0 && (typeof performance !== "undefined" ? performance.now() : Date.now()) - started < 8) nameOne(Queue$1__Dequeue(nameQueue));
	if (Queue$1__get_Count(nameQueue) > 0) later(0, () => {
		nameSlice();
	});
	else nameScheduled = false;
}
/**
* Resolve the creation site, and so the inferred name, of every live node, a slice at a time.
*/
function nameSoon() {
	if (!nameScheduled) {
		nameScheduled = true;
		later(300, () => {
			Queue$1__Clear(nameQueue);
			const arr = Debug_nodes();
			for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
				const id = (arr[idx] ?? item(idx, arr)) | 0;
				if (!requested.has(id)) Queue$1__Enqueue_2B595(nameQueue, id);
			}
			nameSlice();
		});
	}
}
/**
* Calls back once every live node has its site resolved.
*/
function whenNamed(reply) {
	const arr = Debug_nodes();
	for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) nameOne((arr[idx] ?? item(idx, arr)) | 0);
	if (resolving === 0) reply();
	else namesWaiters.push(reply);
}
function brief(id) {
	const b = Debug_brief(id);
	const option_1 = b;
	if (option_1 != null) requestName(option_1);
	return b;
}
function hoverIds(ids, label) {
	highlight(targetsOf(ids), label);
}
function resolved(location, render) {
	if (location === "") return render(void 0);
	else {
		const found = Var_create(void 0);
		resolveSource(location, (l) => {
			Var$1__set_Value_2B595(found, l);
		});
		return Html_dynamic_70E9CA6A(() => render(Var$1__get_Value(found)));
	}
}
function sourceText(location, fallback) {
	return resolved(location, (found) => {
		if (found == null) return Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(fallback)));
		else {
			const l = found;
			return Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(l.File + ":" + int32ToString(l.Line))));
		}
	});
}
function triggerTitle(trigger, location) {
	const matchValue = sourceOf(location);
	if (matchValue === "") return trigger;
	else if (trigger.startsWith("write at ")) return "write at " + matchValue;
	else {
		const source_2 = matchValue;
		return trigger + " → write at " + source_2;
	}
}
function shortFile(file) {
	if (file.length <= 22) return file;
	else return substring(file, 0, 10) + "…" + substring(file, file.length - 10 | 0);
}
function locationLink(focusable, l) {
	return Html_span_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-link")), delay(() => append$2(singleton$1(attr_tabIndex_Z524259A4(focusable ? 0 : -1)), delay(() => append$2(focusable ? singleton$1(attr_role_Z721C83C5("button")) : empty$1(), delay(() => append$2(singleton$1(attr_title_Z721C83C5("Open " + l.Path + ":" + int32ToString(l.Line) + " in the editor")), delay(() => append$2(singleton$1(on_click_2527B487((event) => {
		stopPropagation(event);
		openInEditor(l.Path, l.Line, l.Column);
	})), delay(() => singleton$1(Html_text_Z721C83C5(shortFile(l.File) + ":" + int32ToString(l.Line))))))))))))))));
}
function writeAt(focusable, location) {
	return resolved(location, (_arg) => {
		if (_arg == null) return Html_get_none();
		else {
			const l = _arg;
			return Html_span_Z714D7FBE(ofArray([Html_text_Z721C83C5("write at "), locationLink(focusable, l)]));
		}
	});
}
function triggerText(focusable, trigger, location) {
	const isWrite = trigger === "write" ? true : trigger.startsWith("write at ");
	return resolved(location, (found) => {
		let l_1, l_2;
		return found == null ? Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(trigger))) : isWrite ? (l_1 = found, Html_span_Z714D7FBE(ofArray([Html_text_Z721C83C5("write at "), locationLink(focusable, l_1)]))) : (l_2 = found, Html_span_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-trig"),
			attr_title_Z721C83C5(trigger + " → write at " + l_2.File + ":" + int32ToString(l_2.Line)),
			Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-trig-what"), Html_text_Z721C83C5(trigger)])),
			Html_span_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-trig-where"),
				Html_text_Z721C83C5("\xA0→ write at "),
				locationLink(focusable, l_2)
			]))
		])));
	});
}
var colWidth = 250;
var rowHeight = 66;
var boxWidth = 220;
var boxHeight = 54;
var pad = 18;
function boxX(b) {
	return pad + b.Layer * colWidth;
}
function boxY(b) {
	return pad + b.Row * rowHeight;
}
function boxTitle(b) {
	Var$1__get_Value(nameVersion);
	const matchValue = b.Ids.length > 0 && b.Status !== 9 ? Debug_brief(b.Ids[0] ?? item(0, b.Ids)) : void 0;
	if (matchValue == null) return b.Title;
	else if (b.Ids.length > 1) return matchValue.Label + "  ×" + int32ToString(b.Ids.length);
	else return matchValue.Label;
}
function canvas(s, view_1, layout, replay) {
	let b_4;
	const focusedNode = focusedBox();
	if (!(focusedNode == null)) animationFrame(() => {
		focusBox(focusedNode);
	});
	const width = pad * 2 + layout.Columns * colWidth;
	const height = pad * 2 + max(1, layout.Rows) * rowHeight;
	const byKey = new Map(map((b) => [b.Key, b], layout.Boxes));
	const edgePath = (e) => {
		const a = getItemFromDict(byKey, e.From);
		const b_1 = getItemFromDict(byKey, e.To);
		const x1 = boxX(a) + boxWidth;
		const y1 = boxY(a) + boxHeight / 2;
		const x2 = boxX(b_1);
		const y2 = boxY(b_1) + boxHeight / 2;
		const bend = max(40, (x2 - x1) / 2);
		const arg_2 = x1 + bend;
		const arg_4 = x2 - bend;
		const arg_6 = x2 - 6;
		return toText(printf("M %.1f %.1f C %.1f %.1f, %.1f %.1f, %.1f %.1f"))(x1)(y1)(arg_2)(y1)(arg_4)(y2)(arg_6)(y2);
	};
	const frames = sort(Array_distinct(map((b_2) => b_2.Layer | 0, layout.Boxes, Int32Array), {
		Equals: (x, y) => x === y,
		GetHashCode: (x) => numberHash(x) | 0
	}), { Compare: (x_1, y_1) => comparePrimitives(x_1, y_1) | 0 });
	const replayItems = (layer) => {
		if (replay) return ofArray([attr_toggleClass_69695ADB("rdt-faded", () => layer > Var$1__get_Value(s.Replay)), attr_toggleClass_69695ADB("rdt-current", () => Var$1__get_Value(s.Replay) !== 2147483647 && layer === Var$1__get_Value(s.Replay))]);
		else return empty();
	};
	let focus;
	const option_1 = tryFind((b_3) => b_3.Status === 8, layout.Boxes);
	focus = option_1 != null ? (b_4 = option_1, [
		b_4.Ids.length > 0 ? b_4.Ids[0] ?? item(0, b_4.Ids) : -1,
		boxX(b_4) + boxWidth / 2,
		boxY(b_4) + boxHeight / 2
	]) : void 0;
	const surface = Surface_$ctor_Z61081DF(view_1, width, height, focus);
	Signal_onCleanup(() => {
		Surface__Dispose(surface);
	});
	const zoomButton = (title, label, action) => Html_button_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-btn"),
		attr_title_Z721C83C5(title),
		attr_aria_Z384F8060("label", title),
		on_click_2527B487((_arg) => {
			action();
		}),
		Html_text_Z721C83C5(label)
	]));
	return [Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-canvas-scroll"),
		attr_ref_7CBEC989((element) => {
			Surface__Container_4EA22CA3(surface, element);
		}),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-zoom"),
			zoomButton("Zoom out", "−", () => {
				Surface__ZoomBy_5E38073B(surface, 1 / 1.25);
			}),
			Html_button_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-btn rdt-zoom-level"),
				attr_title_Z721C83C5("Actual size"),
				on_click_2527B487((_arg_1) => {
					Surface__Reset(surface);
				}),
				Html_text_5106B011(() => {
					const arg_8 = Var$1__get_Value(view_1.Scale) * 100;
					return toText(printf("%.0f%%"))(arg_8);
				})
			])),
			zoomButton("Zoom in", "+", () => {
				Surface__ZoomBy_5E38073B(surface, 1.25);
			}),
			zoomButton("Fit the graph in the view", "Fit", () => {
				Surface__Fit(surface);
			})
		])),
		Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-canvas")), delay(() => append$2(singleton$1(attr_ref_7CBEC989((element_1) => {
			Surface__Content_4EA22CA3(surface, element_1);
		})), delay(() => append$2(singleton$1(attr_style_Z721C83C5(toText(printf("width:%.0fpx;height:%.0fpx"))(width)(height))), delay(() => append$2(singleton$1(Svg_svg_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-edges")), delay(() => append$2(singleton$1(attr_custom_Z384F8060("width", toText(printf("%.0f"))(width))), delay(() => append$2(singleton$1(attr_custom_Z384F8060("height", toText(printf("%.0f"))(height))), delay(() => append$2(singleton$1(Svg_defs_Z714D7FBE(singleton(Svg_marker_Z714D7FBE(ofArray([
			attr_id_Z721C83C5("rdt-arrow"),
			attr_custom_Z384F8060("viewBox", "0 0 10 10"),
			attr_custom_Z384F8060("refX", "4"),
			attr_custom_Z384F8060("refY", "5"),
			attr_custom_Z384F8060("markerWidth", "7"),
			attr_custom_Z384F8060("markerHeight", "7"),
			attr_custom_Z384F8060("orient", "auto-start-reverse"),
			Svg_path_Z714D7FBE(ofArray([attr_custom_Z384F8060("d", "M 0 0 L 10 5 L 0 10 z"), attr_custom_Z384F8060("fill", "#6b7280")]))
		]))))), delay(() => map$1((e_1) => {
			const target = getItemFromDict(byKey, e_1.To);
			return Svg_path_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_custom_Z384F8060("d", edgePath(e_1))), delay(() => append$2(singleton$1(attr_custom_Z384F8060("marker-end", "url(#rdt-arrow)")), delay(() => {
				let matchValue;
				return append$2(singleton$1(attr_className_Z721C83C5("rdt-edge" + (matchValue = e_1.Kind, matchValue === 1 ? " rdt-trigger-edge" : matchValue === 2 ? " rdt-write" : matchValue === 3 ? " rdt-built-edge" : "") + (target.Status === 10 ? " rdt-live" : ""))), delay(() => replayItems(target.Layer)));
			})))))));
		}, ofArray(layout.Edges)))))))))))))), delay(() => map$1((b_5) => Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5(toText(printf("rdt-box rdt-kind-%d rdt-status-%d"))(b_5.Kind)(b_5.Status))), delay(() => {
			let arg_15, arg_16;
			return append$2(singleton$1(attr_style_Z721C83C5((arg_15 = boxX(b_5), arg_16 = boxY(b_5), toText(printf("left:%.0fpx;top:%.0fpx"))(arg_15)(arg_16)))), delay(() => append$2(b_5.Ids.length > 0 ? singleton$1(attr_custom_Z384F8060("data-node", int32ToString(b_5.Ids[0] ?? item(0, b_5.Ids)))) : empty$1(), delay(() => append$2(singleton$1(attr_toggleClass_69695ADB("rdt-selected", () => b_5.Ids.length > 0 && contains(Var$1__get_Value(s.SelectedNode), b_5.Ids, {
				Equals: (x_2, y_2) => x_2 === y_2,
				GetHashCode: (x_2) => numberHash(x_2) | 0
			}))), delay(() => append$2(replayItems(b_5.Layer), delay(() => {
				let matchValue_1, source;
				return append$2(singleton$1(attr_title_Z721C83C5((b_5.Status === 0 ? triggerTitle(b_5.Title, b_5.Location) : b_5.Title) + "\n" + b_5.Detail + (matchValue_1 = sourceOf(b_5.Location), matchValue_1 === "" ? b_5.Meta === "" ? "" : "\n" + b_5.Meta : (source = matchValue_1, "\n" + source)))), delay(() => append$2(singleton$1(on_click_2527B487((_arg_2) => {
					if (b_5.Ids.length > 0) select(s, b_5.Ids[0] ?? item(0, b_5.Ids));
				})), delay(() => append$2(singleton$1(on_dblClick_2527B487((_arg_3) => {
					if (b_5.Ids.length > 0) {
						s.GraphView.CentredOn = -1;
						Signal_batch(() => {
							select(s, b_5.Ids[0] ?? item(0, b_5.Ids));
							Var$1__set_Value_2B595(s.Tab, Tab.Graph);
						});
					}
				})), delay(() => append$2(b_5.Ids.length > 0 ? append$2(singleton$1(attr_tabIndex_Z524259A4(0)), delay(() => singleton$1(attr_role_Z721C83C5("button")))) : empty$1(), delay(() => append$2(singleton$1(on_mouseEnter_2527B487((_arg_4) => {
					hoverIds(b_5.Ids, b_5.Title);
				})), delay(() => append$2(singleton$1(on_focus_41BEA0AA((_arg_5) => {
					hoverIds(b_5.Ids, b_5.Title);
				})), delay(() => append$2(singleton$1(on_mouseLeave_2527B487((_arg_6) => {
					hide();
				})), delay(() => append$2(singleton$1(on_blur_41BEA0AA((_arg_7) => {
					hide();
				})), delay(() => append$2(singleton$1(Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-box-title")), delay(() => b_5.Status === 0 ? singleton$1(triggerText(false, b_5.Title, b_5.Location)) : singleton$1(Html_text_5106B011(() => boxTitle(b_5))))))))), delay(() => append$2(singleton$1(Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-box-detail"), Html_text_Z721C83C5(b_5.Detail)]))), delay(() => b_5.Status !== 0 && (((b_5.Meta !== "" ? true : b_5.Time !== "") ? true : b_5.Location !== "") ? true : b_5.WriteLocation !== "") ? singleton$1(Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-box-meta")), delay(() => append$2(b_5.WriteLocation !== "" ? singleton$1(writeAt(false, b_5.WriteLocation)) : singleton$1(sourceText(b_5.Location, b_5.Meta)), delay(() => singleton$1(Html_text_Z721C83C5(b_5.Time === "" ? "" : "  " + b_5.Time)))))))))) : empty$1()))))))))))))))))))));
			}))))))));
		}))))), ofArray(layout.Boxes)))))))))))))
	])), frames];
}
function updateRow(s, u) {
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5(u.IsMount ? "rdt-update rdt-build" : "rdt-update"),
		attr_toggleClass_69695ADB("rdt-selected", () => currentUpdateId(s) === u.Id),
		attr_toggleClass_Z55EFCE8F("rdt-item", true),
		attr_role_Z721C83C5("option"),
		attr_tabIndex_Z524259A4(-1),
		pressedAs("aria-selected", () => currentUpdateId(s) === u.Id),
		on_click_2527B487((_arg) => {
			showUpdate(s, u.Id);
		}),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-update-title"),
			Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-update-id"), Html_text_Z721C83C5("#" + int32ToString(u.Id))])),
			Html_span_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-update-trigger"),
				attr_title_Z721C83C5(triggerTitle(u.Trigger, u.TriggerLocation)),
				triggerText(false, u.Trigger, u.TriggerLocation)
			]))
		])),
		Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-update-meta"), Html_text_Z721C83C5(summary(u))]))
	]));
}
var Entry = class extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Flushes",
			"Update",
			"Gap"
		];
	}
};
function entries(s) {
	const updates = visibleUpdates(s);
	const result = [];
	let i = 0;
	while (i < updates.length) {
		const u = updates[i] ?? item(i, updates);
		let j = i;
		while ((j + 1 | 0) < updates.length && item(j + 1 | 0, updates).Task === u.Task && !item(j + 1 | 0, updates).IsMount) j = j + 1 | 0;
		if (j > i && !u.IsMount) result.push(new Entry(0, [u.Task, j - i + 1 | 0]));
		for (let k = i, limit = j; k <= limit; k++) result.push(new Entry(1, [updates[k] ?? item(k, updates)]));
		i = j + 1 | 0;
	}
	const enumerator = getEnumerator(Var$1__get_Value(s.Gaps));
	try {
		while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
			const forLoopVar = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
			const writes = forLoopVar[1] | 0;
			const after = forLoopVar[0] | 0;
			const index = result.findIndex((entry) => {
				if (entry.tag === 1) return entry.fields[0].Id <= after;
				else return false;
			}) | 0;
			const index_1 = (index < 0 ? result.length : index > 0 && item(index - 1 | 0, result).tag === 0 ? index - 1 | 0 : index) | 0;
			result.splice(index_1, 0, new Entry(2, [after, writes]));
		}
	} finally {
		disposeSafe(enumerator);
	}
	return result.slice();
}
function entryKey(entry) {
	switch (entry.tag) {
		case 1: {
			const u = entry.fields[0];
			return "u" + int32ToString(u.Id);
		}
		case 2: {
			const writes = entry.fields[1] | 0;
			return "g" + int32ToString(entry.fields[0] | 0) + ":" + int32ToString(writes);
		}
		default: {
			const task = entry.fields[0] | 0;
			const count = entry.fields[1] | 0;
			return "t" + int32ToString(task) + ":" + int32ToString(count);
		}
	}
}
function showTask(s, task) {
	Signal_batch(() => {
		Var$1__set_Value_2B595(s.Follow, false);
		Var$1__set_Value_2B595(s.SelectedTask, task);
		Var$1__set_Value_2B595(s.Replay, 2147483647);
		Var$1__set_Value_2B595(s.Playing, false);
		Var$1__set_Value_2B595(s.Tab, Tab.Updates);
	});
}
function entryView(s, entry) {
	switch (entry.tag) {
		case 2: {
			const writes = entry.fields[1] | 0;
			return Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-gap"),
				attr_title_Z721C83C5("Recording was off because the panel was closed or Recording was paused. To record while the panel is closed, turn on While closed."),
				Html_text_Z721C83C5("⋯ " + plural(writes, "write", "writes") + " not recorded")
			]));
		}
		case 0: {
			const task = entry.fields[0] | 0;
			const count = entry.fields[1] | 0;
			const total = max(count, Debug_flushesIn(task)) | 0;
			return Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-task rdt-item"),
				attr_role_Z721C83C5("option"),
				attr_tabIndex_Z524259A4(-1),
				attr_toggleClass_69695ADB("rdt-selected", () => Var$1__get_Value(s.SelectedTask) === task),
				pressedAs("aria-selected", () => Var$1__get_Value(s.SelectedTask) === task),
				attr_title_Z721C83C5("These updates ran in the same JavaScript task, and each update flushed separately. To make them one update with one flush, wrap the writes in Signal.batch."),
				on_click_2527B487((_arg) => {
					showTask(s, task);
				}),
				Html_text_Z721C83C5("⚠ " + int32ToString(total) + " flushes in one task: not batched" + (total > count ? " (" + int32ToString(count) + " kept)" : ""))
			]));
		}
		default: {
			const u = entry.fields[0];
			return updateRow(s, u);
		}
	}
}
function updateList(s) {
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-side"),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-side-tools"),
			toggleButton(s.Follow, "Always show the latest update", "Follow"),
			toggleButton(s.ShowBuilds, "Show the updates that only built nodes (mounts, first runs)", "Builds")
		])),
		Html_show_Z593B4D6(() => !Var$1__get_Value(s.Recording), () => Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-paused"), Html_text_Z721C83C5("Recording is paused. Press Recording to resume.")]))),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-scroll rdt-list"),
			attr_role_Z721C83C5("listbox"),
			attr_aria_Z384F8060("label", "Updates, newest first"),
			attr_tabIndex_Z524259A4(0),
			Html_each_Z7426A257(() => {
				Var$1__get_Value(s.Tick);
				return entries(s);
			}, entryKey, (entry_1) => entryView(s, entry_1)),
			Html_show_Z593B4D6(() => visibleUpdates(s).length === 0 && Var$1__get_Value(s.Recording), () => Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-hint"), Html_text_Z721C83C5("Nothing recorded yet. Use the page. Each write and its results appear here.")])))
		]))
	]));
}
function legend() {
	const item = (cls, text) => Html_span_Z714D7FBE(ofArray([Html_elem("i", singleton(attr_className_Z721C83C5(cls))), Html_text_Z721C83C5(text)]));
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-legend"),
		item("rdt-status-1", "written"),
		item("rdt-status-2", "changed"),
		item("rdt-status-3", "cut off (unchanged)"),
		item("rdt-status-4", "effect ran"),
		item("rdt-leg-edge", "caused"),
		item("rdt-leg-edge rdt-leg-trigger", "cause → write"),
		item("rdt-leg-edge rdt-leg-effect-write", "written by an effect"),
		item("rdt-leg-edge rdt-leg-built", "created by")
	]));
}
function flowView(s, u) {
	const layout = flow(u);
	const patternInput = canvas(s, s.FlowView, layout, true);
	const view_1 = patternInput[0];
	const frames = patternInput[1];
	const stepTo = (index) => {
		if (index >= frames.length) Var$1__set_Value_2B595(s.Replay, 2147483647);
		else Var$1__set_Value_2B595(s.Replay, item(max(0, index), frames));
	};
	const frameIndex = () => {
		const r = Var$1__get_Value(s.Replay) | 0;
		if (r === 2147483647) return frames.length | 0;
		else return max(0, indexOf(frames, r, void 0, void 0, {
			Equals: (x, y) => x === y,
			GetHashCode: (x) => numberHash(x) | 0
		})) | 0;
	};
	let timer = -1;
	const stop = () => {
		if (timer >= 0) {
			stopEvery(timer);
			timer = -1;
		}
		Var$1__set_Value_2B595(s.Playing, false);
	};
	const play = () => {
		stop();
		Var$1__set_Value_2B595(s.Playing, true);
		stepTo(0);
		timer = every(() => {
			const next = frameIndex() + 1 | 0;
			if (next >= frames.length) {
				stepTo(frames.length);
				stop();
			} else stepTo(next);
		}, 420);
	};
	Signal_onCleanup(stop);
	return Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-main")), delay(() => append$2(singleton$1(Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-main-head")), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-main-title"),
		Html_text_Z721C83C5(Var$1__Peek(s.SelectedTask) >= 0 ? "task from #" + int32ToString(u.Id) + "  " : "#" + int32ToString(u.Id) + "  "),
		triggerText(true, u.Trigger, u.TriggerLocation)
	]))), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-main-sub"), Html_text_Z721C83C5(summary(u))]))), delay(() => append$2(u.Dropped > 0 ? singleton$1(Html_span_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-main-sub"),
		attr_title_Z721C83C5("The panel records a maximum of 20,000 steps for each update. It counts the steps after that but does not record them."),
		Html_text_Z721C83C5(int32ToString(u.Dropped) + " steps not recorded")
	]))) : empty$1(), delay(() => append$2(singleton$1(legend()), delay(() => singleton$1(Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-replay"),
		Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-btn"),
			attr_title_Z721C83C5("Replay the update, one column at a time"),
			on_click_2527B487((_arg) => {
				if (Var$1__get_Value(s.Playing)) stop();
				else play();
			}),
			Html_text_5106B011(() => Var$1__get_Value(s.Playing) ? "❚❚ Pause" : "▶ Replay")
		])),
		Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-btn"),
			attr_title_Z721C83C5("Previous column"),
			attr_aria_Z384F8060("label", "Previous column"),
			on_click_2527B487((_arg_1) => {
				stop();
				stepTo(max(0, frameIndex() - 1 | 0));
			}),
			Html_text_Z721C83C5("◀")
		])),
		Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-btn"),
			attr_title_Z721C83C5("Next column"),
			attr_aria_Z384F8060("label", "Next column"),
			on_click_2527B487((_arg_2) => {
				stop();
				stepTo(frameIndex() + 1 | 0);
			}),
			Html_text_Z721C83C5("▶")
		])),
		Html_input_Z714D7FBE(ofArray([
			attr_type$0027_Z721C83C5("range"),
			attr_aria_Z384F8060("label", "Replay column"),
			attr_custom_Z384F8060("min", "0"),
			attr_custom_Z384F8060("max", int32ToString(frames.length)),
			attr_value_5106B011(() => int32ToString(frameIndex())),
			on_input_41EFD311((v) => {
				stop();
				stepTo(fromString(v, false, 32));
			})
		])),
		Html_span_Z714D7FBE(singleton(Html_text_5106B011(() => {
			const i = frameIndex() | 0;
			return i >= frames.length ? "all " + int32ToString(frames.length) + " columns" : "column " + int32ToString(i + 1 | 0) + " / " + int32ToString(frames.length);
		})))
	]))))))))))))))))), delay(() => layout.Boxes.length === 0 ? singleton$1(Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-empty"), Html_text_Z721C83C5("This update created or disposed nodes. It did not evaluate a node.")]))) : singleton$1(view_1))))))));
}
function updatesTab(s, inspector_1) {
	const shownUpdate = Signal_computed(() => currentUpdateId(s) | 0);
	Signal_subscribe((dropped) => {
		if (dropped) Signal_batch(() => {
			Var$1__set_Value_2B595(s.SelectedTask, -1);
			Var$1__set_Value_2B595(s.SelectedUpdate, -1);
		});
	}, Signal_computed(() => {
		Var$1__get_Value(s.Tick);
		const task = Var$1__get_Value(s.SelectedTask) | 0;
		if (task >= 0) return Debug_updates().every((u) => u.Task !== task);
		else {
			const id = shownUpdate.Value | 0;
			return id >= 0 && Debug_update(id) == null;
		}
	}));
	Signal_subscribe((_arg) => {
		Signal_batch(() => {
			Var$1__set_Value_2B595(s.Replay, 2147483647);
			Var$1__set_Value_2B595(s.Playing, false);
		});
	}, shownUpdate);
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-body"),
		updateList(s),
		Html_dynamic_70E9CA6A(() => {
			const task_1 = Var$1__get_Value(s.SelectedTask) | 0;
			const id_1 = (task_1 >= 0 ? -1 : shownUpdate.Value) | 0;
			let shown;
			if (task_1 >= 0) {
				let matchValue;
				matchValue = Debug_updates().filter((u_1) => {
					if (u_1.Task === task_1) return !u_1.IsMount;
					else return false;
				});
				if (!equalsWith(equals, matchValue, defaultOf()) && matchValue.length === 0) shown = void 0;
				else shown = merge(matchValue);
			} else shown = Debug_update(id_1);
			if (shown == null) return Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-main rdt-empty"), Html_text_Z721C83C5(Debug_updates().length === 0 ? "Nothing recorded. Use the page to record an update." : "Select an update on the left to see its writes, the values that they invalidated, and the effects that ran.")]));
			else {
				const u_2 = shown;
				return Signal_untracked(() => flowView(s, u_2));
			}
		}),
		inspector_1
	]));
}
function nodeRow(s, b, value) {
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5(toText(printf("rdt-node-row rdt-item rdt-kind-%d"))(b.Kind)),
		attr_role_Z721C83C5("option"),
		attr_tabIndex_Z524259A4(-1),
		attr_toggleClass_69695ADB("rdt-selected", () => Var$1__get_Value(s.SelectedNode) === b.Id),
		pressedAs("aria-selected", () => Var$1__get_Value(s.SelectedNode) === b.Id),
		on_click_2527B487((_arg) => {
			select(s, b.Id);
		}),
		on_mouseEnter_2527B487((_arg_1) => {
			hoverIds([b.Id], b.Label);
		}),
		on_focus_41BEA0AA((_arg_2) => {
			hoverIds([b.Id], b.Label);
		}),
		on_mouseLeave_2527B487((_arg_3) => {
			hide();
		}),
		on_blur_41BEA0AA((_arg_4) => {
			hide();
		}),
		Html_span_Z714D7FBE(singleton(attr_className_Z721C83C5("rdt-dot"))),
		Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-row-label"), Html_text_Z721C83C5(b.Label)])),
		Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-row-id"), Html_text_Z721C83C5("#" + int32ToString(b.Id))])),
		Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-row-value"), Html_text_Z721C83C5(value)]))
	]));
}
var Searchable = class extends Record {
	constructor(Brief, Label, Site, File) {
		super();
		this.Brief = Brief;
		this.Label = Label;
		this.Site = Site;
		this.File = File;
	}
};
var searchable = /* @__PURE__ */ new Map([]);
var searchableVersion = -1;
function searchableOf(id) {
	let b, location, entry;
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(searchable, id, cell), cell.contents];
	if (matchValue[0]) return matchValue[1];
	else {
		const option_1 = brief(id);
		if (option_1 != null) return b = option_1, location = b.Location === "" ? Debug_siteForNaming(id)[0] : b.Location, entry = new Searchable(b, b.Label.toLowerCase(), b.Site.toLowerCase(), sourceOf(location).toLowerCase()), (entry.File !== "" || location === "") && searchable.set(id, entry), entry;
		else return;
	}
}
function searchResults(s) {
	const query = Var$1__get_Value(s.Query).trim().toLowerCase();
	const version = Var$1__get_Value(nameVersion) | 0;
	Var$1__get_Value(s.Collected);
	Var$1__get_Value(s.ListTick);
	if (version !== searchableVersion) {
		searchable.clear();
		searchableVersion = version | 0;
	}
	const rank = (entry) => {
		const b = entry.Brief;
		if (query === "") if (b.IsNamed ? true : b.Binding == null) return 2;
		else return -1;
		else if (int32ToString(b.Id) === query ? true : "#" + int32ToString(b.Id) === query) return 0;
		else if (entry.Label === query) return 1;
		else if (entry.Label.indexOf(query) >= 0) return 2;
		else if (entry.Site.indexOf(query) >= 0 ? true : entry.File.indexOf(query) >= 0) return 3;
		else return -1;
	};
	const live = Debug_nodes();
	if (searchable.size > (Math.imul(2, live.length) + 1e3 | 0)) searchable.clear();
	const briefs = map((tuple) => tuple[1], sortBy((tupledArg) => {
		const r_1 = tupledArg[0] | 0;
		const b_1 = tupledArg[1];
		return [
			r_1,
			b_1.IsNamed ? 0 : 1,
			b_1.Id
		];
	}, choose((id) => {
		const option_1 = searchableOf(id);
		if (option_1 != null) {
			const entry_1 = option_1;
			const matchValue = rank(entry_1) | 0;
			if (matchValue === -1) return;
			else return [matchValue | 0, entry_1.Brief];
		} else return;
	}, live), { Compare: (x, y) => compareArrays(x, y) | 0 }));
	const shown = truncate(300, briefs);
	return Html_div_Z714D7FBE(toList(delay(() => append$2(map$1((b_2) => {
		return nodeRow(s, b_2, b_2.Kind === 2 ? "" : Debug_valueText(b_2.Id));
	}, ofArray(shown)), delay(() => append$2(briefs.length > shown.length ? singleton$1(Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-more"), Html_text_Z721C83C5(int32ToString(briefs.length - shown.length | 0) + " more; refine the search")]))) : empty$1(), delay(() => briefs.length === 0 ? singleton$1(Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-hint"), Html_text_Z721C83C5("No node matches. Search by variable name, file, or #id.")]))) : empty$1())))))));
}
function graphTab(s, inspector_1) {
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-body"),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-side"),
			Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-side-tools"), Html_input_Z714D7FBE(ofArray([
				attr_type$0027_Z721C83C5("text"),
				attr_placeholder_Z721C83C5("Search nodes, sites, #id"),
				attr_aria_Z384F8060("label", "Search nodes"),
				attr_custom_Z384F8060("data-rdt-search", ""),
				attr_value_5106B011(() => Var$1__get_Value(s.Search)),
				on_input_41EFD311((v) => {
					Var$1__set_Value_2B595(s.Search, v);
				})
			]))])),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-scroll rdt-list"),
				attr_role_Z721C83C5("listbox"),
				attr_aria_Z384F8060("label", "Nodes"),
				attr_tabIndex_Z524259A4(0),
				Html_dynamic_70E9CA6A(() => searchResults(s))
			]))
		])),
		Html_dynamic_70E9CA6A(() => {
			Var$1__get_Value(s.Tick);
			const center = Var$1__get_Value(s.SelectedNode) | 0;
			const matchValue = Debug_node(center);
			if (matchValue != null) {
				const n = matchValue;
				let latest;
				const matchValue_1 = Debug_updates();
				if (!equalsWith(equals, matchValue_1, defaultOf()) && matchValue_1.length === 0) latest = -1;
				else {
					const all = matchValue_1;
					latest = item(all.length - 1 | 0, all).Id;
				}
				return Signal_untracked(() => {
					const layout = neighborhood(center, latest);
					const view_1 = canvas(s, s.GraphView, layout, false)[0];
					return Html_div_Z714D7FBE(ofArray([
						attr_className_Z721C83C5("rdt-main"),
						Html_div_Z714D7FBE(ofArray([
							attr_className_Z721C83C5("rdt-main-head"),
							Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-main-title"), Html_text_5106B011(() => {
								Var$1__get_Value(nameVersion);
								const matchValue_2 = Debug_node(n.Id);
								if (matchValue_2 == null) return n.Label + "  #" + int32ToString(n.Id);
								else return matchValue_2.Label + "  #" + int32ToString(n.Id);
							})])),
							Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-main-sub"), Html_text_Z721C83C5("depends on ← · → used by. Teal: ran in the latest update. Double-click a node to center it.")]))
						])),
						view_1
					]));
				});
			} else return Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-main rdt-empty"), Html_text_Z721C83C5("Select a node, or use ⌖ to pick an element on the page. The graph shows what the node depends on and what depends on it.")]));
		}),
		inspector_1
	]));
}
function scopeNodes(id) {
	const found = [];
	const walk = (id_1) => {
		if (found.length < 400) {
			const matchValue = Debug_scope(id_1);
			if (matchValue == null) {} else {
				const scope = matchValue;
				addRangeInPlace(scope.Nodes, found);
				scope.Children.forEach(walk);
			}
		}
	};
	walk(id);
	return found;
}
function ancestorsOf(scopeId) {
	const climb = (id_mut, acc_mut) => {
		climb: while (true) {
			const id = id_mut, acc = acc_mut;
			const matchValue = Debug_scope(id);
			let matchResult, scope_1;
			if (matchValue != null) if (!FSharpSet__Contains(acc, id)) {
				matchResult = 0;
				scope_1 = matchValue;
			} else matchResult = 1;
			else matchResult = 1;
			switch (matchResult) {
				case 0:
					id_mut = scope_1.ParentId;
					acc_mut = FSharpSet__Add(acc, id);
					continue climb;
				default: return acc;
			}
			break;
		}
	};
	return climb(scopeId, empty$2({ Compare: (x, y) => comparePrimitives(x, y) | 0 }));
}
var scopeStep = 60;
function scopeLimit(s, id) {
	return defaultArg(tryFind$1(id, Var$1__get_Value(s.ScopeLimits)), scopeStep) | 0;
}
function selectedChildOf(s, parentId) {
	const seen = /* @__PURE__ */ new Set([]);
	const climb = (id_mut) => {
		climb: while (true) {
			const id = id_mut;
			let scope;
			const matchValue = Debug_scope(id);
			let matchResult, scope_3;
			if (matchValue != null) if (scope = matchValue, scope.ParentId === parentId) matchResult = 0;
			else if (addToSet(id, seen)) {
				matchResult = 1;
				scope_3 = matchValue;
			} else matchResult = 2;
			else matchResult = 2;
			switch (matchResult) {
				case 0: return id | 0;
				case 1:
					id_mut = scope_3.ParentId;
					continue climb;
				default: return -1;
			}
			break;
		}
	};
	const matchValue_1 = Var$1__get_Value(s.SelectedScope) | 0;
	if (matchValue_1 === -1) return -1;
	else return climb(matchValue_1 | 0) | 0;
}
function scopeChildren(s, parentId, ids, padding, render) {
	const shape = Signal_computedWith(equalArrays, () => {
		let child;
		const limit = scopeLimit(s, parentId) | 0;
		let extra;
		if (ids.length > limit) {
			const matchValue = selectedChildOf(s, parentId) | 0;
			if (matchValue === -1) extra = -1;
			else if (child = matchValue | 0, defaultArg(tryFindIndex((y) => child === y, ids), 0) >= limit) extra = matchValue | 0;
			else extra = -1;
		} else extra = -1;
		return [limit, extra];
	});
	return Html_dynamic_70E9CA6A(() => {
		const patternInput = shape.Value;
		const limit_1 = patternInput[0] | 0;
		const extra_1 = patternInput[1] | 0;
		return Signal_untracked(() => Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_role_Z721C83C5("none")), delay(() => append$2(map$1(render, ofArray(truncate(limit_1, ids))), delay(() => {
			let skipped;
			const hidden = ids.length - limit_1 - (extra_1 >= 0 ? 1 : 0) | 0;
			return append$2(extra_1 >= 0 ? (skipped = indexOf(ids, extra_1, void 0, void 0, {
				Equals: (x, y_1) => x === y_1,
				GetHashCode: (x) => numberHash(x) | 0
			}) - limit_1 | 0, append$2(skipped > 0 ? singleton$1(Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-more"),
				attr_style_Z721C83C5(toText(printf("padding-left:%dpx"))(padding)),
				Html_text_Z721C83C5("… " + plural(skipped, "scope", "scopes"))
			]))) : empty$1(), delay(() => singleton$1(render(extra_1))))) : empty$1(), delay(() => hidden > 0 ? singleton$1(Html_button_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-more rdt-more-button"),
				attr_style_Z721C83C5(toText(printf("padding-left:%dpx"))(padding)),
				on_click_2527B487((_arg) => {
					Var$1__set_Value_2B595(s.ScopeLimits, FSharpMap__Add(Var$1__get_Value(s.ScopeLimits), parentId, limit_1 + 200 | 0));
				}),
				Html_text_Z721C83C5(int32ToString(hidden) + " more scopes: show " + int32ToString(min(200, ids.length - limit_1 | 0)) + " more")
			]))) : empty$1()));
		}))))))));
	});
}
function scopeView(s, id, depth) {
	const shape = Signal_computedWith(equalArrays, () => {
		Var$1__get_Value(s.Tick);
		return [Var$1__get_Value(nameVersion), Debug_scope(id)];
	});
	return Html_dynamic_70E9CA6A(() => {
		const matchValue = shape.Value[1];
		if (matchValue != null) {
			const scope = matchValue;
			return Signal_untracked(() => {
				const hasContent = (scope.Nodes.length > 0 ? true : scope.Sources.length > 0) ? true : scope.Children.length > 0;
				let opened;
				const counts = /* @__PURE__ */ new Map([]);
				const arr = scope.Children;
				for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
					let matchValue_2, cell, n;
					const matchValue_1 = Debug_openedBy((arr[idx] ?? item(idx, arr)) | 0) | 0;
					if (matchValue_1 === -1) {} else {
						const node = matchValue_1 | 0;
						counts.set(node, (matchValue_2 = (cell = new FSharpRef(0), [tryGetValue(counts, node, cell), cell.contents]), matchValue_2[0] ? (n = matchValue_2[1] | 0, n) : 0) + 1 | 0);
					}
				}
				opened = counts;
				const label = scope.Detail == null ? scope.Label : scope.Label + " " + scope.Detail;
				return Html_div_Z714D7FBE(ofArray([
					attr_role_Z721C83C5("none"),
					Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-scope-row rdt-item")), delay(() => append$2(singleton$1(attr_role_Z721C83C5("treeitem")), delay(() => append$2(singleton$1(attr_tabIndex_Z524259A4(-1)), delay(() => append$2(singleton$1(attr_aria_Z384F8060("level", int32ToString(depth + 1 | 0))), delay(() => append$2(singleton$1(attr_custom_Z384F8060("data-scope", int32ToString(id))), delay(() => append$2(hasContent ? singleton$1(pressedAs("aria-expanded", () => FSharpSet__Contains(Var$1__get_Value(s.Expanded), id))) : empty$1(), delay(() => append$2(singleton$1(pressedAs("aria-selected", () => Var$1__get_Value(s.SelectedScope) === id)), delay(() => append$2(singleton$1(attr_toggleClass_69695ADB("rdt-selected", () => Var$1__get_Value(s.SelectedScope) === id)), delay(() => {
						let arg;
						return append$2(singleton$1(attr_style_Z721C83C5((arg = 10 + Math.imul(depth, 14) | 0, toText(printf("padding-left:%dpx"))(arg)))), delay(() => append$2(singleton$1(on_click_2527B487((_arg) => {
							Signal_batch(() => {
								Var$1__set_Value_2B595(s.SelectedScope, id);
								const expanded = Var$1__get_Value(s.Expanded);
								Var$1__set_Value_2B595(s.Expanded, FSharpSet__Contains(expanded, id) ? FSharpSet__Remove(expanded, id) : FSharpSet__Add(expanded, id));
							});
						})), delay(() => append$2(singleton$1(on_mouseEnter_2527B487((_arg_1) => {
							highlightRange(targetsOf(scopeNodes(id)), label);
						})), delay(() => append$2(singleton$1(on_focus_41BEA0AA((_arg_2) => {
							highlightRange(targetsOf(scopeNodes(id)), label);
						})), delay(() => append$2(singleton$1(on_mouseLeave_2527B487((_arg_3) => {
							hide();
						})), delay(() => append$2(singleton$1(on_blur_41BEA0AA((_arg_4) => {
							hide();
						})), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(ofArray([
							attr_className_Z721C83C5("rdt-caret"),
							attr_aria_Z384F8060("hidden", "true"),
							Html_text_5106B011(() => !hasContent ? "·" : FSharpSet__Contains(Var$1__get_Value(s.Expanded), id) ? "▾" : "▸")
						]))), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-scope-label"), Html_text_Z721C83C5(scope.Label)]))), delay(() => append$2(!(scope.Detail == null) ? singleton$1(Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-scope-detail"), Html_text_Z721C83C5(scope.Detail)]))) : empty$1(), delay(() => singleton$1(Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-scope-count"), Html_text_Z721C83C5(plural(scope.Nodes.length, "node", "nodes") + (scope.Sources.length > 0 ? " · " + plural(scope.Sources.length, "source", "sources") : "") + (scope.Children.length > 0 ? " · " + plural(scope.Children.length, "scope", "scopes") : ""))])))))))))))))))))))));
					}))))))))))))))))))),
					Html_show_Z593B4D6(() => FSharpSet__Contains(Var$1__get_Value(s.Expanded), id), () => Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_role_Z721C83C5("group")), delay(() => {
						const listed = append(scope.Sources, scope.Nodes, Int32Array);
						return append$2(map$1((b_1) => Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5(toText(printf("rdt-node-row rdt-item rdt-kind-%d"))(b_1.Kind))), delay(() => append$2(singleton$1(attr_role_Z721C83C5("treeitem")), delay(() => append$2(singleton$1(attr_tabIndex_Z524259A4(-1)), delay(() => append$2(singleton$1(attr_aria_Z384F8060("level", int32ToString(depth + 2 | 0))), delay(() => append$2(singleton$1(attr_custom_Z384F8060("data-owner-node", int32ToString(b_1.Id))), delay(() => {
							let arg_2;
							return append$2(singleton$1(attr_style_Z721C83C5((arg_2 = 24 + Math.imul(depth, 14) | 0, toText(printf("padding-left:%dpx"))(arg_2)))), delay(() => append$2(singleton$1(attr_toggleClass_69695ADB("rdt-selected", () => Var$1__get_Value(s.SelectedNode) === b_1.Id)), delay(() => append$2(singleton$1(on_click_2527B487((_arg_5) => {
								select(s, b_1.Id);
							})), delay(() => append$2(singleton$1(on_mouseEnter_2527B487((_arg_6) => {
								hoverIds([b_1.Id], b_1.Label);
							})), delay(() => append$2(singleton$1(on_mouseLeave_2527B487((_arg_7) => {
								hide();
							})), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(singleton(attr_className_Z721C83C5("rdt-dot")))), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-row-label"), Html_text_Z721C83C5(b_1.Label)]))), delay(() => {
								let matchValue_3;
								const cell_1 = new FSharpRef(0);
								matchValue_3 = [tryGetValue(opened, b_1.Id, cell_1), cell_1.contents];
								if (matchValue_3[0]) {
									const n_1 = matchValue_3[1] | 0;
									return singleton$1(Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-scope-count"), Html_text_Z721C83C5("opens " + plural(n_1, "scope", "scopes"))])));
								} else return empty$1();
							}))))))))))))));
						}))))))))))))), choose$1(brief, ofArray(truncate(40, listed)))), delay(() => append$2(listed.length > 40 ? singleton$1(Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-more"), Html_text_Z721C83C5(int32ToString(listed.length - 40 | 0) + " more nodes")]))) : empty$1(), delay(() => singleton$1(scopeChildren(s, id, scope.Children, 24 + Math.imul(depth, 14) | 0, (child_1) => scopeView(s, child_1, depth + 1 | 0)))))));
					}))))))
				]));
			});
		} else return Html_get_none();
	});
}
function ownersTab(s, inspector_1) {
	const rootShape = Signal_computedWith((a, b) => equalsWith((x, y) => x === y, a, b), () => {
		Var$1__get_Value(s.Tick);
		return Debug_rootScopes();
	});
	Signal_subscribe((id) => {
		let n;
		const matchValue = Debug_node(id);
		let matchResult, n_1;
		if (matchValue != null) if (n = matchValue, n.ScopeId >= 0) {
			matchResult = 0;
			n_1 = matchValue;
		} else matchResult = 1;
		else matchResult = 1;
		switch (matchResult) {
			case 0:
				Signal_batch(() => {
					Var$1__set_Value_2B595(s.Expanded, FSharpSet_op_Addition(Var$1__Peek(s.Expanded), ancestorsOf(n_1.ScopeId)));
					Var$1__set_Value_2B595(s.SelectedScope, n_1.ScopeId);
				});
				break;
			case 1: break;
		}
	}, s.SelectedNode);
	Signal_subscribe((id_1) => {
		if (id_1 >= 0) revealScope(id_1);
		revealOwnerNode(Var$1__Peek(s.SelectedNode));
	}, s.SelectedScope);
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-body"),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-main"),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-main-head"),
				Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-main-title"), Html_text_Z721C83C5("Owners")])),
				Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-main-sub"), Html_text_Z721C83C5("Each mount, list row and dynamic branch owns the nodes that it created. It disposes them when it is removed.")]))
			])),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-scroll rdt-tree rdt-list"),
				attr_role_Z721C83C5("tree"),
				attr_aria_Z384F8060("label", "Scopes"),
				attr_tabIndex_Z524259A4(0),
				Html_dynamic_70E9CA6A(() => {
					const roots = rootShape.Value;
					return Signal_untracked(() => {
						if (!equalsWith((x_1, y_1) => x_1 === y_1, roots, defaultOf()) && roots.length === 0) return Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-hint"), Html_text_Z721C83C5("No scope yet. Html.mount, list rows and dynamic branches open scopes.")]));
						else return Html_div_Z714D7FBE(singleton(scopeChildren(s, -1, roots, 10, (id_2) => scopeView(s, id_2, 0))));
					});
				})
			]))
		])),
		inspector_1
	]));
}
function kindBadge(kind) {
	return Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5(toText(printf("rdt-badge rdt-kind-%d"))(kind)), Html_text_Z721C83C5(DebugNodeKindModule_name(kind))]));
}
function nodeLink(s, id) {
	const matchValue = Debug_node(id);
	if (matchValue != null) {
		const n = matchValue;
		return Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5(toText(printf("rdt-row rdt-kind-%d"))(n.Kind)),
			attr_tabIndex_Z524259A4(0),
			attr_role_Z721C83C5("button"),
			on_click_2527B487((_arg) => {
				select(s, id);
			}),
			on_mouseEnter_2527B487((_arg_1) => {
				hoverIds([id], n.Label);
			}),
			on_mouseLeave_2527B487((_arg_2) => {
				hide();
			}),
			Html_span_Z714D7FBE(singleton(attr_className_Z721C83C5("rdt-dot"))),
			Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-row-label"), Html_text_Z721C83C5(n.Label)])),
			Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-row-value"), Html_text_Z721C83C5(n.Kind === 2 ? "" : n.Value)]))
		]));
	} else return Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-row"), Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-row-label"), Html_text_Z721C83C5("#" + int32ToString(id) + (Debug_isMuted(id) ? " (muted)" : " (disposed)"))]))]));
}
function ownerPath(scopeId) {
	const seen = /* @__PURE__ */ new Set([]);
	const walk = (id_mut, acc_mut) => {
		walk: while (true) {
			const id = id_mut, acc = acc_mut;
			const matchValue = Debug_scope(id);
			let matchResult, scope_1;
			if (matchValue != null) if (addToSet(id, seen)) {
				matchResult = 0;
				scope_1 = matchValue;
			} else matchResult = 1;
			else matchResult = 1;
			switch (matchResult) {
				case 0:
					id_mut = scope_1.ParentId;
					acc_mut = cons(scope_1, acc);
					continue walk;
				default: return acc;
			}
			break;
		}
	};
	const path = walk(scopeId, empty());
	if (length(path) > 12) return append$1(map$1((Value) => Value, take(4, path)), append$1(singleton(void 0), map$1((Value_1) => Value_1, skip(length(path) - 7 | 0, path))));
	else return map$1((Value_2) => Value_2, path);
}
function section(title, items) {
	return Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-section")), delay(() => append$2(singleton$1(Html_elem("h4", singleton(Html_text_Z721C83C5(title)))), delay(() => items)))))));
}
function viewedUpdate(s) {
	const task = Var$1__get_Value(s.SelectedTask) | 0;
	if (task >= 0) {
		let matchValue;
		matchValue = Debug_updates().filter((u) => {
			if (u.Task === task) return !u.IsMount;
			else return false;
		});
		if (!equalsWith(equals, matchValue, defaultOf()) && matchValue.length === 0) return;
		else return merge(matchValue);
	} else if (!Var$1__get_Value(s.Follow) && Var$1__get_Value(s.SelectedUpdate) >= 0) return Debug_update(Var$1__get_Value(s.SelectedUpdate));
	else return;
}
function whySection(s, n, viewed) {
	let inViewed;
	const option_3 = viewed;
	if (option_3 != null) {
		const u = option_3;
		const option_1 = Debug_whyIn(u, n.Id);
		inViewed = option_1 != null ? [u, option_1] : void 0;
	} else inViewed = void 0;
	const verb = n.Kind === 0 ? "change" : "run";
	let patternInput;
	if (inViewed == null) {
		const matchValue = Debug_why(n.Id);
		if (matchValue == null) patternInput = [void 0, "Why did it " + verb];
		else {
			const u_2 = matchValue[0];
			const steps_2 = matchValue[1];
			let title;
			if (viewed == null) title = n.Missed > 0 ? "Last recorded " + verb + " (#" + int32ToString(u_2.Id) + ")" : "Why did it last " + verb + " (#" + int32ToString(u_2.Id) + ")";
			else {
				const v = viewed;
				title = "Did not " + verb + " in #" + int32ToString(v.Id) + "; last " + verb + " #" + int32ToString(u_2.Id);
			}
			patternInput = [[u_2, steps_2], title];
		}
	} else {
		const u_1 = inViewed[0];
		patternInput = [[u_1, inViewed[1]], "Why did it " + verb + " in #" + int32ToString(u_1.Id)];
	}
	const title_1 = patternInput[1];
	const chain = patternInput[0];
	const missedNote = (n.Missed === 0 ? true : inViewed != null) ? Html_get_none() : Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-hint rdt-missed"), Html_text_Z721C83C5(plural(n.Missed, n.Kind === 0 ? "write" : "run", n.Kind === 0 ? "writes" : "runs") + " not recorded since" + (n.Kind === 2 ? "" : ", value now " + n.Value) + ". Recording was off or paused.")]));
	if (chain != null) {
		const update = chain[0];
		const steps_3 = chain[1];
		return section(title_1, ofArray([missedNote, Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-chain")), delay(() => append$2(singleton$1(Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-chain-step rdt-kind--1"),
			attr_tabIndex_Z524259A4(0),
			attr_role_Z721C83C5("button"),
			on_click_2527B487((_arg) => {
				showUpdate(s, update.Id);
			}),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-chain-label"),
				triggerText(false, update.Trigger, update.TriggerLocation),
				Html_text_Z721C83C5("  (update #" + int32ToString(update.Id) + ")")
			]))
		]))), delay(() => map$1((step) => {
			let matchValue_1;
			const found = brief(step.NodeId);
			let label;
			if (found == null) label = "#" + int32ToString(step.NodeId);
			else label = found.Label;
			let kind;
			if (found == null) kind = 0;
			else kind = found.Kind;
			return Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5(toText(printf("rdt-chain-step rdt-kind-%d"))(kind)),
				attr_tabIndex_Z524259A4(0),
				attr_role_Z721C83C5("button"),
				on_click_2527B487((_arg_1) => {
					select(s, step.NodeId);
				}),
				on_mouseEnter_2527B487((_arg_2) => {
					hoverIds([step.NodeId], label);
				}),
				on_mouseLeave_2527B487((_arg_3) => {
					hide();
				}),
				Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-chain-label"), Html_text_Z721C83C5((matchValue_1 = step.Kind, matchValue_1 === 0 ? "write " : matchValue_1 === 1 ? "recompute " : "run ") + label)])),
				Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-chain-detail")), delay(() => append$2(singleton$1(Html_text_Z721C83C5(describeStep(step))), delay(() => step.Kind === 0 && step.Location !== "" ? singleton$1(Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-chain-where"), writeAt(false, step.Location)]))) : empty$1())))))))
			]));
		}, steps_3))))))))]));
	} else return section(title_1, ofArray([missedNote, Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-hint"), Html_text_Z721C83C5(n.LastUpdate >= 0 && Debug_update(n.LastUpdate) == null ? "Its last update, #" + int32ToString(n.LastUpdate) + ", was dropped: the panel keeps the last 400 tasks." : n.Kind === 0 ? "Not written since recording started." : "Not in any recorded update.")]))]));
}
function historySection(s, id) {
	const updates = Debug_updates();
	const found = [];
	let i = updates.length - 1 | 0;
	while (found.length < 10 && i >= 0) {
		const u = updates[i] ?? item(i, updates);
		let k = u.Steps.length - 1 | 0;
		while (k >= 0 && (u.Steps[k] ?? item(k, u.Steps)).NodeId !== id) k = k - 1 | 0;
		if (k >= 0) found.push([u, u.Steps[k] ?? item(k, u.Steps)]);
		i = i - 1 | 0;
	}
	const entries_1 = ofSeq(found);
	return section("History", toList(delay(() => append$2(isEmpty(entries_1) ? singleton$1(Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-hint"), Html_text_Z721C83C5("No recorded change.")]))) : empty$1(), delay(() => map$1((tupledArg) => {
		const u_1 = tupledArg[0];
		const step = tupledArg[1];
		return Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-row"),
			attr_tabIndex_Z524259A4(0),
			attr_role_Z721C83C5("button"),
			on_click_2527B487((_arg) => {
				showUpdate(s, u_1.Id);
			}),
			Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-update-id"), Html_text_Z721C83C5("#" + int32ToString(u_1.Id))])),
			Html_span_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-row-value"),
				attr_title_Z721C83C5(triggerTitle(u_1.Trigger, u_1.TriggerLocation)),
				Html_text_Z721C83C5(describeStep(step))
			]))
		]));
	}, entries_1))))));
}
function updateLink(s, id, prefix) {
	if (Debug_update(id) != null) return Html_span_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-link"),
		attr_tabIndex_Z524259A4(0),
		attr_role_Z721C83C5("button"),
		on_click_2527B487((_arg) => {
			showUpdate(s, id);
		}),
		Html_text_Z721C83C5(prefix + int32ToString(id))
	]));
	else return Html_span_Z714D7FBE(ofArray([attr_title_Z721C83C5("Dropped: the panel keeps the last 400 tasks"), Html_text_Z721C83C5(prefix + int32ToString(id) + " (dropped)")]));
}
function sourceLine(n) {
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-insp-site"),
		Html_text_Z721C83C5(n.Site === "" && n.CreatedIn < 0 ? "created before recording started: reload with the panel open to record it" : n.Site === "" ? "creation site unknown" : n.Function === "" ? "created at " : "created in " + n.Function + " at "),
		resolved(n.Location, (_arg) => {
			if (_arg == null) return Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(n.Site)));
			else {
				const location = _arg;
				return Html_span_Z714D7FBE(ofArray([
					attr_className_Z721C83C5("rdt-link"),
					attr_tabIndex_Z524259A4(0),
					attr_role_Z721C83C5("button"),
					attr_title_Z721C83C5("Open " + location.Path + " in the editor (" + n.Site + " in the JavaScript)"),
					on_click_2527B487((_arg_1) => {
						openInEditor(location.Path, location.Line, location.Column);
					}),
					Html_text_Z721C83C5(location.File + ":" + int32ToString(location.Line))
				]));
			}
		})
	]));
}
function inspectorView(s, n, viewed) {
	const path = ownerPath(n.ScopeId);
	let siblings;
	if (n.Target == null) siblings = new Int32Array([]);
	else siblings = Debug_nodesAt(n.Target).filter((id) => id !== n.Id);
	return Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-insp-head"),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-insp-title"),
			kindBadge(n.Kind),
			Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(n.Label))),
			Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-update-id"), Html_text_Z721C83C5("  #" + int32ToString(n.Id))]))
		])),
		sourceLine(n)
	]))), delay(() => append$2(singleton$1(section("State", ofArray([Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-kv")), delay(() => append$2(n.Kind !== 2 ? singleton$1(Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5("Value")))) : empty$1(), delay(() => append$2(n.Kind !== 2 ? singleton$1(Html_span_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-mono")), delay(() => append$2(singleton$1(Html_text_Z721C83C5(n.Value)), delay(() => append$2(n.Stale ? singleton$1(Html_span_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-stale"),
		attr_title_Z721C83C5("A source changed after this value was computed. The value is recomputed when the application reads it."),
		Html_text_Z721C83C5("stale")
	]))) : empty$1(), delay(() => singleton$1(Html_button_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-mini"),
		attr_title_Z721C83C5("Log the value to the console"),
		on_click_2527B487((_arg) => {
			console.log("#" + int32ToString(n.Id), Debug_value(n.Id));
		}),
		Html_text_Z721C83C5("log")
	]))))))))))))) : empty$1(), delay(() => append$2(!(n.Target == null) ? singleton$1(Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5("Writes to")))) : empty$1(), delay(() => append$2(!(n.Target == null) ? singleton$1(Html_span_Z714D7FBE(ofArray([Html_span_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-link rdt-mono"),
		attr_tabIndex_Z524259A4(0),
		attr_role_Z721C83C5("button"),
		on_mouseEnter_2527B487((_arg_1) => {
			highlight([n.Target], n.Label);
		}),
		on_mouseLeave_2527B487((_arg_2) => {
			hide();
		}),
		on_click_2527B487((_arg_3) => {
			scrollTo(n.Target);
		}),
		Html_text_Z721C83C5(Debug_describeTarget(n.Target))
	])), Html_button_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-mini"),
		on_click_2527B487((_arg_4) => {
			console.log(n.Label, n.Target);
		}),
		Html_text_Z721C83C5("log")
	]))]))) : empty$1(), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5("Runs")))), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(n.Kind === 0 ? "-" : int32ToString(n.Runs) + " · " + formatMs(n.Time) + " total")))), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5("Owner")))), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(toList(delay(() => append$2(isEmpty(path) ? singleton$1(Html_text_Z721C83C5("none")) : empty$1(), delay(() => mapIndexed((i, step) => {
		const separator = i > 0 ? " › " : "";
		if (step != null) {
			const scope = step;
			return Html_span_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-link"),
				attr_tabIndex_Z524259A4(0),
				attr_role_Z721C83C5("button"),
				on_click_2527B487((_arg_5) => {
					Signal_batch(() => {
						Var$1__set_Value_2B595(s.Tab, Tab.Owners);
						Var$1__set_Value_2B595(s.SelectedScope, scope.Id);
						Var$1__set_Value_2B595(s.Expanded, FSharpSet_op_Addition(Var$1__get_Value(s.Expanded), ancestorsOf(scope.Id)));
					});
				}),
				Html_text_Z721C83C5(separator + scope.Label + (scope.Detail == null ? "" : " " + scope.Detail))
			]));
		} else return Html_text_Z721C83C5(separator + "…");
	}, path))))))), delay(() => append$2(singleton$1(Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5("Updates")))), delay(() => singleton$1(Html_span_Z714D7FBE(toList(delay(() => append$2(n.CreatedIn >= 0 ? singleton$1(updateLink(s, n.CreatedIn, "created #")) : empty$1(), delay(() => n.LastUpdate >= 0 ? append$2(singleton$1(Html_text_Z721C83C5("  ")), delay(() => singleton$1(updateLink(s, n.LastUpdate, "last #")))) : empty$1()))))))))))))))))))))))))))))), Html_div_Z714D7FBE(ofArray([attr_style_Z721C83C5("margin-top:6px"), Html_button_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-mini"),
		attr_style_Z721C83C5("margin-left:0"),
		on_click_2527B487((_arg_6) => {
			Var$1__set_Value_2B595(s.Tab, Tab.Graph);
		}),
		Html_text_Z721C83C5("show in graph")
	]))]))]))), delay(() => append$2(singleton$1(whySection(s, n, viewed)), delay(() => append$2(n.Sources.length > 0 ? singleton$1(section("Depends on (" + int32ToString(n.Sources.length) + ")", map$1((id_1) => nodeLink(s, id_1), ofArray(truncate(40, n.Sources))))) : empty$1(), delay(() => append$2(n.Observers.length > 0 ? singleton$1(section("Used by (" + int32ToString(n.Observers.length) + ")", toList(delay(() => append$2(map$1((id_2) => nodeLink(s, id_2), ofArray(truncate(40, n.Observers))), delay(() => n.Observers.length > 40 ? singleton$1(Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-more"), Html_text_Z721C83C5(int32ToString(n.Observers.length - 40 | 0) + " more")]))) : empty$1())))))) : empty$1(), delay(() => append$2(siblings.length > 0 ? singleton$1(section("Other bindings on this element", map$1((id_3) => nodeLink(s, id_3), ofArray(truncate(20, siblings))))) : empty$1(), delay(() => singleton$1(historySection(s, n.Id)))))))))))))))));
}
function goneView(s, id) {
	const updates = Debug_updates();
	const label = defaultArg(knownLabel(id), "node");
	const disposedIn = tryFindBack((u) => contains(id, u.Disposed, {
		Equals: (x, y) => x === y,
		GetHashCode: (x) => numberHash(x) | 0
	}), updates);
	const lastStep = tryPick((u_1) => {
		const option_2 = tryFindBack((step) => step.NodeId === id, u_1.Steps);
		if (option_2 != null) return [u_1, option_2];
		else return;
	}, reverse(updates));
	return Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-insp-head"),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-insp-title"),
			Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(label))),
			Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-update-id"), Html_text_Z721C83C5("  #" + int32ToString(id))]))
		])),
		Html_div_Z714D7FBE(toList(delay(() => append$2(singleton$1(attr_className_Z721C83C5("rdt-insp-site")), delay(() => {
			if (Debug_isMuted(id)) return singleton$1(Html_text_Z721C83C5("muted: the devtools do not show it"));
			else {
				const matchValue = disposedIn;
				if (matchValue == null) return singleton$1(Html_text_Z721C83C5("disposed, or collected by the garbage collector"));
				else {
					const u_2 = matchValue;
					return append$2(singleton$1(Html_text_Z721C83C5("disposed in ")), delay(() => singleton$1(updateLink(s, u_2.Id, "#"))));
				}
			}
		})))))
	]))), delay(() => {
		const matchValue_1 = lastStep;
		if (matchValue_1 == null) return empty$1();
		else {
			const u_3 = matchValue_1[0];
			const step_2 = matchValue_1[1];
			return singleton$1(section("Last recorded", singleton(Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("rdt-row"),
				attr_tabIndex_Z524259A4(0),
				attr_role_Z721C83C5("button"),
				on_click_2527B487((_arg) => {
					showUpdate(s, u_3.Id);
				}),
				Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-update-id"), Html_text_Z721C83C5("#" + int32ToString(u_3.Id))])),
				Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-row-value"), Html_text_Z721C83C5(describeStep(step_2))]))
			])))));
		}
	})))));
}
function inspector(s) {
	const shape = Signal_computedWith(equalArrays, () => {
		Var$1__get_Value(s.Tick);
		const id = Var$1__get_Value(s.SelectedNode) | 0;
		const viewedKey = (Var$1__get_Value(s.SelectedTask) >= 0 ? -2 - Var$1__get_Value(s.SelectedTask) | 0 : !Var$1__get_Value(s.Follow) ? Var$1__get_Value(s.SelectedUpdate) : -1) | 0;
		return [
			Var$1__get_Value(nameVersion),
			id,
			viewedKey,
			Debug_updates().length > 0,
			Debug_node(id)
		];
	});
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-inspector"),
		attr_role_Z721C83C5("region"),
		attr_aria_Z384F8060("label", "Inspector"),
		Html_dynamic_70E9CA6A(() => {
			const patternInput = shape.Value;
			const node = patternInput[4];
			const id_1 = patternInput[1] | 0;
			return Signal_untracked(() => {
				const viewed = viewedUpdate(s);
				brief(id_1);
				if (node == null) return id_1 >= 0 ? goneView(s, id_1) : Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-hint"), Html_text_Z721C83C5("Click a node to inspect it: its value, where it was created, why it last ran, what it depends on and what uses it.")]));
				else return inspectorView(s, node, viewed);
			});
		})
	]));
}
function picker(s) {
	let moveHandler = (value) => {};
	let clickHandler = (value_1) => {};
	let keyHandler = (value_2) => {};
	const stop = () => {
		unlistenCapture("mousemove", moveHandler);
		unlistenCapture("click", clickHandler);
		unlistenCapture("keydown", keyHandler);
		hide();
		document.body.classList.remove("rdt-picking");
	};
	const start = () => {
		document.body.classList.add("rdt-picking");
		moveHandler = ((event) => {
			const target = eventTarget(event);
			if (insideDevtools(target)) hide();
			else {
				const patternInput = nearestBindings(target);
				const ids = patternInput[1];
				const element = patternInput[0];
				if (element == null) highlight([target], "no binding");
				else {
					let label;
					const matchValue = Debug_brief(ids[0] ?? item(0, ids));
					if (matchValue == null) label = int32ToString(ids.length) + " bindings";
					else label = matchValue.Label + " · " + int32ToString(ids.length) + (ids.length === 1 ? " binding" : " bindings");
					highlight([element], label);
				}
			}
		});
		clickHandler = ((event_1) => {
			const target_1 = eventTarget(event_1);
			if (!insideDevtools(target_1)) {
				swallow(event_1);
				const ids_1 = nearestBindings(target_1)[1];
				if (ids_1.length === 0) highlight([target_1], "No binding on this element or around it. Pick another, or press Esc");
				else {
					Signal_batch(() => {
						Var$1__set_Value_2B595(s.SelectedNode, ids_1[0] ?? item(0, ids_1));
						Var$1__set_Value_2B595(s.Tab, Tab.Graph);
						Var$1__set_Value_2B595(s.Picking, false);
					});
					focusPick();
				}
			}
		});
		keyHandler = ((event_2) => {
			if (eventKey(event_2) === "Escape") {
				swallow(event_2);
				Var$1__set_Value_2B595(s.Picking, false);
				focusPick();
			}
		});
		listenCapture("mousemove", moveHandler);
		listenCapture("click", clickHandler);
		listenCapture("keydown", keyHandler);
	};
	Signal_subscribe((picking) => {
		if (picking) start();
		else stop();
	}, s.Picking);
	Signal_subscribe((isOpen) => {
		if (!isOpen) Var$1__set_Value_2B595(s.Picking, false);
	}, s.Open);
}
function tabId(tab) {
	switch (tab.tag) {
		case 1: return "rdt-tab-graph";
		case 2: return "rdt-tab-owners";
		default: return "rdt-tab-updates";
	}
}
function tabButton(s, tab, label) {
	return Html_button_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-tab"),
		attr_role_Z721C83C5("tab"),
		attr_id_Z721C83C5(tabId(tab)),
		attr_aria_Z384F8060("controls", "rdt-tabpanel"),
		attr_custom_1B55B38A("tabindex", () => equals(Var$1__get_Value(s.Tab), tab) ? "0" : "-1"),
		attr_custom_Z384F8060("data-tab", label),
		attr_toggleClass_69695ADB("rdt-on", () => equals(Var$1__get_Value(s.Tab), tab)),
		pressedAs("aria-selected", () => equals(Var$1__get_Value(s.Tab), tab)),
		on_click_2527B487((_arg) => {
			Var$1__set_Value_2B595(s.Tab, tab);
		}),
		Html_text_Z721C83C5(label)
	]));
}
function header(s) {
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-header"),
		Html_span_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-logo"),
			Html_elem("b", singleton(Html_text_Z721C83C5("◎ "))),
			Html_text_Z721C83C5("Ripple")
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-tabs"),
			attr_role_Z721C83C5("tablist"),
			attr_aria_Z384F8060("label", "Views"),
			tabButton(s, Tab.Updates, "Updates"),
			tabButton(s, Tab.Graph, "Graph"),
			tabButton(s, Tab.Owners, "Owners")
		])),
		Html_div_Z714D7FBE(singleton(attr_className_Z721C83C5("rdt-spacer"))),
		Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("rdt-stats"), Html_text_5106B011(() => {
			Var$1__get_Value(s.Tick);
			Var$1__get_Value(s.Collected);
			return int32ToString(Debug_updates().length) + " updates · " + int32ToString(Debug_nodes().length) + " live nodes";
		})])),
		Html_span_Z714D7FBE(ofArray([
			attr_id_Z721C83C5("rdt-pick"),
			attr_style_Z721C83C5("display:contents"),
			toggleButton(s.Picking, "Pick an element on the page to inspect its bindings (Esc to cancel)", "⌖ Pick")
		])),
		toggleButton(s.Flash, "Outline the elements that each update writes to", "✦ Flash"),
		Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-btn"),
			attr_toggleClass_69695ADB("rdt-rec", () => Var$1__get_Value(s.Recording)),
			pressed(() => Var$1__get_Value(s.Recording)),
			attr_title_Z721C83C5("Pause or resume recording"),
			attr_aria_Z384F8060("label", "Recording"),
			on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(s.Recording, !Var$1__get_Value(s.Recording));
			}),
			Html_text_5106B011(() => Var$1__get_Value(s.Recording) ? "● Recording" : "○ Recording")
		])),
		toggleButton(s.Background, "Keep recording while the panel is closed", "While closed"),
		toggleButton(s.Dock, "Reserve space for the panel at the bottom of the page", "Dock"),
		Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-btn"),
			attr_title_Z721C83C5("Theme: system, light or dark"),
			on_click_2527B487((_arg_1) => {
				let matchValue;
				Var$1__set_Value_2B595(s.Theme, (matchValue = Var$1__get_Value(s.Theme), matchValue.tag === 1 ? Theme.Dark : matchValue.tag === 2 ? Theme.System : Theme.Light));
			}),
			Html_text_5106B011(() => {
				const matchValue_1 = Var$1__get_Value(s.Theme);
				return matchValue_1.tag === 1 ? "☀ Light" : matchValue_1.tag === 2 ? "☾ Dark" : "◐ System";
			})
		])),
		Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-btn"),
			attr_title_Z721C83C5("Forget the recorded updates"),
			on_click_2527B487((_arg_2) => {
				Debug_clear();
				resetCache();
				Signal_batch(() => {
					Var$1__set_Value_2B595(s.SelectedUpdate, -1);
					Var$1__set_Value_2B595(s.SelectedTask, -1);
					Var$1__set_Value_2B595(s.SelectedNode, -1);
					Var$1__set_Value_2B595(s.Gaps, empty());
					Var$1__set_Value_2B595(s.Follow, true);
					Var$1__set_Value_2B595(s.Tick, Var$1__get_Value(s.Tick) + 1 | 0);
				});
			}),
			Html_text_Z721C83C5("Clear")
		])),
		Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-btn"),
			attr_title_Z721C83C5("Close (Alt+Shift+D)"),
			attr_aria_Z384F8060("label", "Close"),
			on_click_2527B487((_arg_3) => {
				Var$1__set_Value_2B595(s.Open, false);
			}),
			Html_text_Z721C83C5("✕")
		]))
	]));
}
function resizer(s) {
	let onMove = (value) => {};
	let onUp = (value_1) => {};
	const setHeight = (h) => {
		Var$1__set_Value_2B595(s.Height, max(160, min(innerHeight() - 60, h)));
	};
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-resize"),
		attr_role_Z721C83C5("separator"),
		attr_aria_Z384F8060("orientation", "horizontal"),
		attr_aria_Z384F8060("label", "Panel height"),
		attr_custom_1B55B38A("aria-valuenow", () => {
			const arg = Var$1__get_Value(s.Height);
			return toText(printf("%.0f"))(arg);
		}),
		attr_custom_Z384F8060("aria-valuemin", "160"),
		attr_custom_1B55B38A("aria-valuemax", () => {
			Var$1__get_Value(s.Height);
			const arg_1 = innerHeight() - 60;
			return toText(printf("%.0f"))(arg_1);
		}),
		attr_tabIndex_Z524259A4(0),
		on_keyDown_Z3CE1335((event) => {
			let target;
			const matchValue = event.key;
			target = matchValue === "ArrowUp" ? Var$1__get_Value(s.Height) + 24 : matchValue === "ArrowDown" ? Var$1__get_Value(s.Height) - 24 : matchValue === "PageUp" ? Var$1__get_Value(s.Height) + 120 : matchValue === "PageDown" ? Var$1__get_Value(s.Height) - 120 : matchValue === "Home" ? 160 : matchValue === "End" ? innerHeight() : void 0;
			if (target == null) {} else {
				const h_1 = target;
				event.preventDefault();
				setHeight(h_1);
				save("rdt-height", float64ToString(Var$1__get_Value(s.Height)));
			}
		}),
		on_mouseDown_2527B487((event_1) => {
			event_1.preventDefault();
			onMove = ((e) => {
				setHeight(innerHeight() - clientY(e));
			});
			onUp = ((_arg) => {
				unlistenCapture("mousemove", onMove);
				unlistenCapture("mouseup", onUp);
				save("rdt-height", float64ToString(Var$1__get_Value(s.Height)));
			});
			listenCapture("mousemove", onMove);
			listenCapture("mouseup", onUp);
		})
	]));
}
function onKey(s, event) {
	const target = event.target;
	const key = event.key;
	let matchResult;
	switch (key) {
		case "Escape":
			if (!(dataOf(target, "data-rdt-search") == null) && Var$1__get_Value(s.Search) !== "") matchResult = 0;
			else matchResult = 1;
			break;
		case "ArrowRight":
			if (dataOf(target, "role") === "tab") matchResult = 2;
			else matchResult = 3;
			break;
		case "ArrowLeft":
			if (dataOf(target, "role") === "tab") matchResult = 2;
			else matchResult = 3;
			break;
		default: matchResult = 3;
	}
	switch (matchResult) {
		case 0:
			swallow(event);
			Var$1__set_Value_2B595(s.Search, "");
			break;
		case 1:
			swallow(event);
			Var$1__set_Value_2B595(s.Open, false);
			break;
		case 2: {
			const order = [
				Tab.Updates,
				Tab.Graph,
				Tab.Owners
			];
			const next = item(((findIndex((t) => equals(t, Var$1__get_Value(s.Tab)), order) | 0) + (key === "ArrowRight" ? 1 : order.length - 1 | 0) | 0) % order.length, order);
			swallow(event);
			Var$1__set_Value_2B595(s.Tab, next);
			animationFrame(() => {
				focusById(tabId(next));
			});
			break;
		}
		case 3: {
			let matchResult_1;
			switch (key) {
				case "o":
					if (!event.ctrlKey && !event.metaKey && !event.altKey) matchResult_1 = 0;
					else matchResult_1 = 1;
					break;
				case "O":
					if (!event.ctrlKey && !event.metaKey && !event.altKey) matchResult_1 = 0;
					else matchResult_1 = 1;
					break;
				default: matchResult_1 = 1;
			}
			switch (matchResult_1) {
				case 0: {
					const role = dataOf(target, "role");
					if (((role === "button" ? true : role === "option") ? true : role === "treeitem") && clickInside(target, ".rdt-link")) swallow(event);
					break;
				}
				case 1:
					switch (key) {
						case "Enter":
						case " ": {
							const role_1 = dataOf(target, "role");
							if (target.tagName !== "BUTTON" && ((role_1 === "button" ? true : role_1 === "option") ? true : role_1 === "treeitem")) {
								swallow(event);
								click(target);
							}
							break;
						}
						case "ArrowDown":
						case "ArrowUp":
						case "Home":
						case "End": {
							const isSearch = !(dataOf(target, "data-rdt-search") == null);
							let list;
							if (isSearch) if (key === "ArrowDown") {
								const matchValue = closest(target, ".rdt-side");
								if (equals(matchValue, defaultOf())) list = defaultOf();
								else list = toNullable(matchValue.querySelector(".rdt-list"));
							} else list = defaultOf();
							else list = closest(target, ".rdt-list");
							if (moveFocus(list, key)) swallow(event);
							break;
						}
						case "ArrowRight":
						case "ArrowLeft": {
							const matchValue_1 = dataOf(target, "data-scope");
							if (matchValue_1 === defaultOf()) {
								if (key === "ArrowLeft" && dataOf(target, "role") === "treeitem") {
									swallow(event);
									focusParentTreeItem(target);
								}
							} else {
								const id = fromString(matchValue_1, false, 32) | 0;
								swallow(event);
								if (key === "ArrowRight") {
									Var$1__set_Value_2B595(s.Expanded, FSharpSet__Add(Var$1__get_Value(s.Expanded), id));
									animationFrame(() => {
										focusScope(id);
									});
								} else if (FSharpSet__Contains(Var$1__get_Value(s.Expanded), id)) {
									Var$1__set_Value_2B595(s.Expanded, FSharpSet__Remove(Var$1__get_Value(s.Expanded), id));
									animationFrame(() => {
										focusScope(id);
									});
								} else focusParentTreeItem(target);
							}
							break;
						}
						default:
					}
					break;
			}
			break;
		}
	}
}
function view(s, unitVar) {
	onBrief((b) => {
		requestName(b);
	});
	picker(s);
	let searchTimer = -1;
	Signal_subscribe((search) => {
		cancelLater(searchTimer);
		if (search === "") Var$1__set_Value_2B595(s.Query, "");
		else searchTimer = later(100, () => {
			Var$1__set_Value_2B595(s.Query, search);
		});
	}, s.Search);
	let listTickPending = false;
	Signal_subscribe((_arg) => {
		if (!listTickPending) {
			listTickPending = true;
			later(1e3, () => {
				listTickPending = false;
				Debug_mute(() => {
					Var$1__set_Value_2B595(s.ListTick, Var$1__get_Value(s.ListTick) + 1 | 0);
				});
			});
		}
	}, s.Tick);
	let rendered = false;
	animationFrame(() => {
		rendered = true;
	});
	return Html_div_Z714D7FBE(ofArray([Html_show_Z593B4D6(() => !Var$1__get_Value(s.Open), () => Html_button_Z714D7FBE(ofArray([
		attr_id_Z721C83C5("ripple-devtools-launcher"),
		attr_title_Z721C83C5("Ripple devtools (Alt+Shift+D)"),
		attr_ref_7CBEC989((element) => {
			animationFrame(() => {
				if (rendered && focusIsLost() && !restoreFocus()) element.focus();
			});
		}),
		on_click_2527B487((_arg_1) => {
			Var$1__set_Value_2B595(s.Open, true);
		}),
		Html_text_Z721C83C5("◎ Ripple")
	]))), Html_show_Z593B4D6(() => Var$1__get_Value(s.Open), () => Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rdt-panel"),
		attr_role_Z721C83C5("region"),
		attr_aria_Z384F8060("label", "Ripple devtools"),
		attr_tabIndex_Z524259A4(-1),
		attr_ref_7CBEC989((element_1) => {
			if (rendered) {
				rememberFocus();
				focusSoon(element_1);
			}
		}),
		on_keyDown_Z3CE1335((event) => {
			onKey(s, event);
		}),
		attr_style_5106B011(() => {
			const arg = Var$1__get_Value(s.Height);
			return toText(printf("height:%.0fpx"))(arg);
		}),
		resizer(s),
		header(s),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rdt-tabpanel"),
			attr_id_Z721C83C5("rdt-tabpanel"),
			attr_role_Z721C83C5("tabpanel"),
			attr_custom_1B55B38A("aria-labelledby", () => tabId(Var$1__get_Value(s.Tab))),
			Html_dynamic_70E9CA6A(() => {
				const matchValue = Var$1__get_Value(s.Tab);
				return matchValue.tag === 1 ? graphTab(s, inspector(s)) : matchValue.tag === 2 ? ownersTab(s, inspector(s)) : updatesTab(s, inspector(s));
			})
		]))
	])))]));
}
//#endregion
export { State, Tab, Theme, ThemeModule_attribute, ThemeModule_parse, create, nameSoon, resolveUpdate, sourceOf, view, whenNamed };

//# sourceMappingURL=Panel.fs.js.map