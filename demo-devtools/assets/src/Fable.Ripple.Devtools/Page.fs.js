import { comparePrimitives, defaultOf, disposeSafe, equals, getEnumerator, int32ToString, structuralHash } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Record, toStringOrEmpty } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { some, toNullable } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { max } from "../../demo/fable_modules/fable-library-js.5.28.0/Double.js";
import { append, item, map, tryFindIndex } from "../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { choose, collect, filter, map as map$1, max as max$1, min, toArray, truncate, tryFind } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { distinct } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq2.js";
import { Debug_brief, Debug_nodesAt } from "../Fable.Ripple/Debug.fs.js";
import { Signal_subscribe } from "../Fable.Ripple/Api.fs.js";
import { resolveSource as resolveSource$1 } from "./sourceMap.js";
//#region ../src/Fable.Ripple.Devtools/Page.fs.js
function asNode(value) {
	return value;
}
function elementOf(node) {
	if (node == null) return defaultOf();
	else if (node.nodeType === Node.ELEMENT_NODE) return node;
	else {
		const matchValue = node.parentElement;
		if (matchValue == null) return defaultOf();
		else return matchValue;
	}
}
function createElement(tag) {
	return document.createElement(tag);
}
function setStyle(element, css_1) {
	element.style.cssText = css_1;
}
function insideDevtools(target) {
	const element = elementOf(asNode(target));
	if (!(element == null)) return element.closest("#ripple-devtools, #rdt-overlay") != null;
	else return false;
}
function rectOf(node) {
	if (node.nodeType === Node.ELEMENT_NODE) return node.getBoundingClientRect();
	else {
		const range = document.createRange();
		range.selectNodeContents(node);
		const rect = range.getBoundingClientRect();
		if (rect.width > 0 ? true : rect.height > 0) return rect;
		else {
			const matchValue = node.parentElement;
			if (matchValue == null) return defaultOf();
			else return matchValue.getBoundingClientRect();
		}
	}
}
function listenCapture(name, handler) {
	window.addEventListener(name, handler, true);
}
function unlistenCapture(name, handler) {
	window.removeEventListener(name, handler, true);
}
function eventTarget(event) {
	return event.target;
}
function eventKey(event) {
	return event.key;
}
function eventCode(event) {
	return event.code;
}
function altShift(event) {
	const key = event;
	if (key.altKey) return key.shiftKey;
	else return false;
}
function swallow(event) {
	event.preventDefault();
	event.stopPropagation();
}
function clientY(event) {
	return event.clientY;
}
function stopPropagation(event) {
	return event.stopPropagation();
}
function later(ms, fn) {
	return setTimeout(fn, ms);
}
function cancelLater(handle) {
	if (handle >= 0) clearTimeout(handle);
}
function innerHeight() {
	return window.innerHeight;
}
function animationFrame(fn) {
	requestAnimationFrame((_arg) => {
		fn();
	});
}
function every(fn, ms) {
	return setInterval(fn, ms);
}
function stopEvery(handle) {
	clearInterval(handle);
}
function scrollTo(target) {
	const element = elementOf(asNode(target));
	if (!(element == null)) element.scrollIntoView({
		block: "center",
		behavior: "smooth"
	});
}
function load(key) {
	try {
		return toNullable(localStorage.getItem(key));
	} catch (matchValue) {
		return defaultOf();
	}
}
function save(key, value) {
	try {
		localStorage.setItem(key, value);
	} catch (matchValue) {}
}
function loadFlag(key) {
	return load(key) === "1";
}
function persistFlag(key, flag) {
	Signal_subscribe((on) => {
		save(key, on ? "1" : "0");
	}, flag);
}
function onReady(fn) {
	document.addEventListener("DOMContentLoaded", (_arg) => {
		fn();
	});
}
var SourceLocation = class extends Record {
	constructor(File, Line, Column, Path, Name) {
		super();
		this.File = File;
		this.Line = Line | 0;
		this.Column = Column | 0;
		this.Path = Path;
		this.Name = Name;
	}
};
function resolveSource(location, onResolved) {
	if (location !== "") resolveSource$1(location).then((result) => {
		if (!(result == null)) onResolved(new SourceLocation(result.file, result.line, result.column, result.path, result.name));
	});
}
/**
* `resolveSource`, also calling back with None when `location` has no source map.
*/
function resolveSourceOption(location, onDone) {
	resolveSource$1(location).then((result) => {
		onDone(result == null ? void 0 : new SourceLocation(result.file, result.line, result.column, result.path, result.name));
	});
}
function resolveAll(locations, reply) {
	Promise.all(map((location) => resolveSource$1(location).then((result) => result == null ? location : toStringOrEmpty(result.file) + ":" + toStringOrEmpty(result.line)), locations)).then(reply);
}
/**
* `File.fs:line` of `location`, or `fallback` when it has no source map.
*/
function sourceText(location, fallback) {
	return resolveSource$1(location).then((result) => result == null ? fallback : toStringOrEmpty(result.file) + ":" + toStringOrEmpty(result.line));
}
var overlay = defaultOf();
function layer() {
	if (overlay == null) {
		overlay = createElement("div");
		overlay.id = "rdt-overlay";
		document.body.appendChild(overlay);
	}
	return overlay;
}
function hide() {
	if (!(overlay == null)) overlay.replaceChildren();
}
function rectsOf(limit, keep, targets) {
	const rects = [];
	const enumerator = getEnumerator(truncate(limit, targets));
	try {
		while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
			const target = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
			const node = asNode(target);
			if (!(node == null) && node.isConnected && keep(target)) {
				const rect = rectOf(node);
				if (!(rect == null) && (rect.width > 0 ? true : rect.height > 0)) rects.push(rect);
			}
		}
	} finally {
		disposeSafe(enumerator);
	}
	return rects;
}
function boxAt(className, rect) {
	let arg, arg_1, arg_2, arg_3;
	const box = createElement("div");
	box.className = className;
	setStyle(box, (arg = rect.left, arg_1 = rect.top, arg_2 = rect.width, arg_3 = rect.height, toText(printf("left:%.1fpx;top:%.1fpx;width:%.1fpx;height:%.1fpx"))(arg)(arg_1)(arg_2)(arg_3)));
	return box;
}
function highlight(targets, label) {
	let arg, arg_1;
	const root = layer();
	const rects = rectsOf(400, (_arg) => true, targets);
	const fragment = document.createDocumentFragment();
	let enumerator = getEnumerator(rects);
	try {
		while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
			const rect = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
			fragment.appendChild(boxAt("rdt-hl", rect));
		}
	} finally {
		disposeSafe(enumerator);
	}
	if (rects.length > 0 && label !== "") {
		const rect_1 = rects[0] ?? item(0, rects);
		const tag = createElement("div");
		tag.className = "rdt-hl-label";
		tag.textContent = label;
		setStyle(tag, (arg = rect_1.left, arg_1 = max(0, rect_1.top - 20), toText(printf("left:%.1fpx;top:%.1fpx"))(arg)(arg_1)));
		fragment.appendChild(tag);
	}
	root.replaceChildren();
	root.appendChild(fragment);
}
var flashLayer = defaultOf();
function flash(targets) {
	if (flashLayer == null) {
		flashLayer = createElement("div");
		flashLayer.id = "rdt-flash";
		document.body.appendChild(flashLayer);
	}
	const rects = rectsOf(300, (target) => !insideDevtools(target), targets);
	if (rects.length > 0) {
		const batch = createElement("div");
		let enumerator = getEnumerator(rects);
		try {
			while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
				const rect = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
				batch.appendChild(boxAt("rdt-flash-box", rect));
			}
		} finally {
			disposeSafe(enumerator);
		}
		flashLayer.appendChild(batch);
		setTimeout(() => {
			batch.remove();
		}, 700);
	}
}
/**
* One outline around all of `targets`: the part of the page a scope renders.
*/
function highlightRange(targets, label) {
	let arg_2, arg_3, arg_5;
	const rects = rectsOf(400, (_arg) => true, targets);
	const root = layer();
	root.replaceChildren();
	if (rects.length > 0) {
		const left = min(map$1((r) => r.left, rects), { Compare: (x, y) => comparePrimitives(x, y) | 0 });
		const top = min(map$1((r_1) => r_1.top, rects), { Compare: (x_1, y_1) => comparePrimitives(x_1, y_1) | 0 });
		const right = max$1(map$1((r_2) => r_2.right, rects), { Compare: (x_2, y_2) => comparePrimitives(x_2, y_2) | 0 });
		const bottom = max$1(map$1((r_3) => r_3.bottom, rects), { Compare: (x_3, y_3) => comparePrimitives(x_3, y_3) | 0 });
		const box = createElement("div");
		box.className = "rdt-hl";
		setStyle(box, (arg_2 = right - left, arg_3 = bottom - top, toText(printf("left:%.1fpx;top:%.1fpx;width:%.1fpx;height:%.1fpx"))(left)(top)(arg_2)(arg_3)));
		root.appendChild(box);
		if (label !== "") {
			const tag = createElement("div");
			tag.className = "rdt-hl-label";
			tag.textContent = label;
			setStyle(tag, (arg_5 = max(0, top - 20), toText(printf("left:%.1fpx;top:%.1fpx"))(left)(arg_5)));
			root.appendChild(tag);
		}
	}
}
/**
* Scroll the row of scope `id` into view once it is rendered.
*/
function revealScope(id) {
	animationFrame(() => {
		const matchValue = document.querySelector(toText(printf("#ripple-devtools [data-scope=\"%d\"]"))(id));
		if (matchValue == null) {} else matchValue.scrollIntoView({ block: "nearest" });
	});
}
function revealOwnerNode(id) {
	if (id >= 0) animationFrame(() => {
		animationFrame(() => {
			const matchValue = document.querySelector(toText(printf("#ripple-devtools [data-owner-node=\"%d\"]"))(id));
			if (matchValue == null) {} else matchValue.scrollIntoView({ block: "nearest" });
		});
	});
}
var scrollCarry = 0;
function keepSelectedRow(fn) {
	const matchValue = document.querySelector("#ripple-devtools .rdt-list .rdt-selected");
	if (matchValue == null) fn();
	else {
		const row = matchValue;
		const before = row.getBoundingClientRect().top;
		fn();
		if (row.isConnected) {
			const delta = row.getBoundingClientRect().top - before;
			if (delta !== 0) {
				const matchValue_1 = row.closest(".rdt-scroll");
				if (matchValue_1 == null) {} else {
					const list = matchValue_1;
					const wanted = list.scrollTop + delta + scrollCarry;
					list.scrollTop = wanted;
					scrollCarry = wanted - list.scrollTop;
				}
			}
		}
	}
}
function focusSoon(element) {
	animationFrame(() => {
		if (element.isConnected) element.focus();
	});
}
/**
* The focused element is the page itself: nothing in the panel kept the focus.
*/
function focusIsLost() {
	const active = document.activeElement;
	if (active == null) return true;
	else return active === document.body;
}
function closest(target, selector) {
	const element = elementOf(asNode(target));
	if (element == null) return defaultOf();
	else {
		const matchValue = element.closest(selector);
		if (matchValue == null) return defaultOf();
		else return matchValue;
	}
}
function dataOf(element, name) {
	if (element == null) return defaultOf();
	else return toNullable(element.getAttribute(name));
}
function click(element) {
	element.click();
}
/**
* Move the focus within the `.rdt-item`s of `list`. Returns false when it did not move.
*/
function moveFocus(list, key) {
	if (list == null) return false;
	else {
		const items = Array.from(list.querySelectorAll(".rdt-item"));
		const active = document.activeElement;
		const current = tryFindIndex((item) => item === active, items);
		let next;
		switch (key) {
			case "ArrowDown":
				if (current == null) next = 0;
				else next = (current | 0) + 1 | 0;
				break;
			case "ArrowUp":
				if (current == null) next = items.length - 1 | 0;
				else next = (current | 0) - 1 | 0;
				break;
			case "Home":
				next = 0;
				break;
			case "End":
				next = items.length - 1 | 0;
				break;
			default: next = -1;
		}
		if (next >= 0 && next < items.length) {
			(items[next] ?? item(next, items)).focus();
			(items[next] ?? item(next, items)).scrollIntoView({ block: "nearest" });
			return true;
		} else return false;
	}
}
function focusById(id) {
	const element = document.getElementById(id);
	if (!(element == null)) element.focus();
}
var returnTo = defaultOf();
/**
* Remember the page element that has the focus, to give it back when the panel closes.
*/
function rememberFocus() {
	const active = document.activeElement;
	returnTo = ((active == null ? true : active === document.body) ? true : insideDevtools(active)) ? defaultOf() : active;
}
/**
* Focus the element remembered when the panel opened. False when there is none.
*/
function restoreFocus() {
	const target = returnTo;
	returnTo = defaultOf();
	if (!(target == null) && target.isConnected) {
		target.focus();
		return true;
	} else return false;
}
function focusPick() {
	animationFrame(() => {
		const matchValue = document.querySelector("#rdt-pick button");
		if (matchValue == null) {} else matchValue.focus();
	});
}
/**
* Focus the tree item that owns the group `item` is in.
*/
function focusParentTreeItem(item) {
	const group = item.parentElement.closest("[role=\"group\"]");
	if (!(group == null)) {
		const parent = group.previousElementSibling;
		if (!(parent == null)) parent.focus();
	}
}
/**
* The node id of the focused devtools graph box, or null.
*/
function focusedBox() {
	const active = document.activeElement;
	if ((active == null ? true : active.classList == null) ? true : !active.classList.contains("rdt-box")) return defaultOf();
	else return active.getAttribute("data-node");
}
function focusScope(scopeId) {
	const found = document.querySelector("#ripple-devtools [data-scope=\"" + int32ToString(scopeId) + "\"]");
	if (!(found == null)) found.focus();
}
/**
* Clicks the first element matching `selector` inside `element`. Returns false when none.
*/
function clickInside(element, selector) {
	const found = element.querySelector(selector);
	if (found == null) return false;
	else {
		found.click();
		return true;
	}
}
function focusBox(nodeId) {
	const found = document.querySelector(".rdt-box[data-node=\"" + nodeId + "\"]");
	if (!(found == null)) found.focus();
}
var pagePadding = defaultOf();
/**
* Reserve `height` pixels at the bottom of the page, or give them back with 0.
*/
function dock(height) {
	let arg_1;
	const style = document.documentElement.style;
	if (height > 0) {
		if (pagePadding == null) pagePadding = toStringOrEmpty(style.paddingBottom);
		style.paddingBottom = pagePadding === "" ? toText(printf("%.0fpx"))(height) : (arg_1 = pagePadding, toText(printf("calc(%s + %.0fpx)"))(arg_1)(height));
	} else if (!(pagePadding == null)) {
		style.paddingBottom = pagePadding;
		pagePadding = defaultOf();
	}
}
function targetsOf(ids) {
	return toArray(distinct(choose((id) => {
		let b;
		const matchValue = Debug_brief(id);
		let matchResult, b_1;
		if (matchValue != null) if (b = matchValue, !(b.Target == null)) {
			matchResult = 0;
			b_1 = matchValue;
		} else matchResult = 1;
		else matchResult = 1;
		switch (matchResult) {
			case 0: return some(b_1.Target);
			default: return;
		}
	}, truncate(400, ids)), {
		Equals: equals,
		GetHashCode: (x) => structuralHash(x) | 0
	}));
}
function bindingsAt(element) {
	const texts = toArray(collect(Debug_nodesAt, filter((n) => n.nodeType === Node.TEXT_NODE, Array.from(element.childNodes))));
	return append(Debug_nodesAt(element), texts, Int32Array);
}
function nearestAbove(element_mut) {
	nearestAbove: while (true) {
		const element = element_mut;
		let option_1;
		if (element != null) {
			const element_1 = element;
			const ids = bindingsAt(element_1);
			if (ids.length > 0) return [element_1, ids];
			else {
				element_mut = (option_1 = element_1.parentElement, option_1 != null ? option_1 : void 0);
				continue nearestAbove;
			}
		} else return [defaultOf(), new Int32Array([])];
		break;
	}
}
function nearestBindings(target) {
	let option_1;
	const node = asNode(target);
	if (node == null ? true : node.nodeType !== Node.ELEMENT_NODE) return [defaultOf(), new Int32Array([])];
	else {
		const element = node;
		const own = bindingsAt(element);
		if (own.length > 0) return [target, own];
		else {
			const descendants = element.querySelectorAll("*");
			const matchValue = tryFind((d) => bindingsAt(d).length > 0, truncate(60, Array.from(descendants)));
			if (matchValue == null) return nearestAbove((option_1 = element.parentElement, option_1 != null ? option_1 : void 0));
			else {
				const inner = matchValue;
				return [inner, bindingsAt(inner)];
			}
		}
	}
}
var css = "\n#ripple-devtools {\n  --bg: #16181d;\n  --bg-head: #1b1e24;\n  --bg-input: #0f1115;\n  --bg-hover: #1d2129;\n  --bg-btn: #242832;\n  --bg-selected: #23324a;\n  --bg-tab: #2a3140;\n  --line-tab: #3b4558;\n  --line-strong: #343a46;\n  --line: #2a2e37;\n  --line-soft: #20242c;\n  --fg: #d7dae0;\n  --fg-strong: #fff;\n  --fg-title: #e6e9ef;\n  --fg-2: #aab1bd;\n  --fg-3: #9aa1ad;\n  --fg-4: #a3aab6;\n  --grid: #252a33;\n  --bg-zoom: #1a1d23;\n  --box: #1f232b;\n  --box-hover: #6b7a90;\n  --edge: #4b5363;\n  --chain: #2f3542;\n  --accent: #4ea1ff;\n  --link: #79b8ff;\n  --warn: #f0b37e;\n  --write: #f0883e;\n  --trigger-bg: #2b2118;\n  --trigger-hover: #33271b;\n  --trigger-on: #4a3520;\n  --trigger-line: #3b2b1a;\n  --trigger-border: #6b4524;\n  --written-bg: #172338;\n  --written-border: #2f5b94;\n  --changed-bg: #15291b;\n  --changed-border: #2f7a43;\n  --cutoff-bg: #2a2414;\n  --cutoff-border: #b5892a;\n  --cutoff-fg: #d6b25e;\n  --effect-bg: #241d33;\n  --effect-border: #5f478f;\n  --error-bg: #331a1a;\n  --error-border: #a33;\n  --live: #8fd18f;\n  --recent-bg: #10282b;\n  --recent-border: #2a8a95;\n  --recent: #4fc1cc;\n  --rec: #ff6b6b;\n  --on-accent: #16181d;\n  --shadow: rgba(0,0,0,.35);\n}\n#ripple-devtools[data-theme=light] {\n  --bg: #ffffff;\n  --bg-head: #f6f7f9;\n  --bg-input: #ffffff;\n  --bg-hover: #f2f4f7;\n  --bg-btn: #eceef2;\n  --bg-selected: #dce9fc;\n  --bg-tab: #e4e8ef;\n  --line-tab: #c8d0dc;\n  --line-strong: #d0d5dd;\n  --line: #e2e5ea;\n  --line-soft: #eef0f3;\n  --fg: #24292f;\n  --fg-strong: #0b0d12;\n  --fg-title: #1f2328;\n  --fg-2: #4b5563;\n  --fg-3: #57606a;\n  --fg-4: #57606a;\n  --grid: #dde1e7;\n  --bg-zoom: #ffffff;\n  --box: #ffffff;\n  --box-hover: #8a96a8;\n  --edge: #9aa3b0;\n  --chain: #d0d5dd;\n  --accent: #0969da;\n  --link: #0969da;\n  --warn: #9a4c00;\n  --write: #d9661a;\n  --trigger-bg: #fff4e5;\n  --trigger-hover: #ffecd1;\n  --trigger-on: #ffdfb3;\n  --trigger-line: #f1d3a6;\n  --trigger-border: #e0a25e;\n  --written-bg: #eaf2fd;\n  --written-border: #6f9fe0;\n  --changed-bg: #e8f6ec;\n  --changed-border: #5aa96f;\n  --cutoff-bg: #fbf4dc;\n  --cutoff-border: #c49524;\n  --cutoff-fg: #8a6400;\n  --effect-bg: #f2ecfb;\n  --effect-border: #a888dd;\n  --error-bg: #fde8e8;\n  --error-border: #d33;\n  --live: #2da44e;\n  --recent-bg: #e6f6f8;\n  --recent-border: #3aa4b0;\n  --recent: #1b8a96;\n  --rec: #d1242f;\n  --on-accent: #ffffff;\n  --shadow: rgba(15,23,42,.15);\n}\n@media (prefers-color-scheme: light) {\n#ripple-devtools[data-theme=system] {\n  --bg: #ffffff;\n  --bg-head: #f6f7f9;\n  --bg-input: #ffffff;\n  --bg-hover: #f2f4f7;\n  --bg-btn: #eceef2;\n  --bg-selected: #dce9fc;\n  --bg-tab: #e4e8ef;\n  --line-tab: #c8d0dc;\n  --line-strong: #d0d5dd;\n  --line: #e2e5ea;\n  --line-soft: #eef0f3;\n  --fg: #24292f;\n  --fg-strong: #0b0d12;\n  --fg-title: #1f2328;\n  --fg-2: #4b5563;\n  --fg-3: #57606a;\n  --fg-4: #57606a;\n  --grid: #dde1e7;\n  --bg-zoom: #ffffff;\n  --box: #ffffff;\n  --box-hover: #8a96a8;\n  --edge: #9aa3b0;\n  --chain: #d0d5dd;\n  --accent: #0969da;\n  --link: #0969da;\n  --warn: #9a4c00;\n  --write: #d9661a;\n  --trigger-bg: #fff4e5;\n  --trigger-hover: #ffecd1;\n  --trigger-on: #ffdfb3;\n  --trigger-line: #f1d3a6;\n  --trigger-border: #e0a25e;\n  --written-bg: #eaf2fd;\n  --written-border: #6f9fe0;\n  --changed-bg: #e8f6ec;\n  --changed-border: #5aa96f;\n  --cutoff-bg: #fbf4dc;\n  --cutoff-border: #c49524;\n  --cutoff-fg: #8a6400;\n  --effect-bg: #f2ecfb;\n  --effect-border: #a888dd;\n  --error-bg: #fde8e8;\n  --error-border: #d33;\n  --live: #2da44e;\n  --recent-bg: #e6f6f8;\n  --recent-border: #3aa4b0;\n  --recent: #1b8a96;\n  --rec: #d1242f;\n  --on-accent: #ffffff;\n  --shadow: rgba(15,23,42,.15);\n}\n}\n#ripple-devtools-launcher { position: fixed; left: 50%; bottom: 10px; transform: translateX(-50%); z-index: 2147483000; font: 600 12px/1 system-ui, sans-serif;\n  background: var(--bg); color: var(--fg); border: 1px solid var(--line-strong); border-radius: 999px; padding: 6px 14px; cursor: pointer;\n  box-shadow: 0 4px 16px var(--shadow); }\n#ripple-devtools-launcher:focus-visible, .rdt-panel :focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }\n.rdt-panel:focus { outline: none; }\n#ripple-devtools-launcher:hover { border-color: var(--accent); }\n#ripple-devtools { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147483000; }\n.rdt-panel { position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column; background: var(--bg); color: var(--fg);\n  font: 12px/1.4 system-ui, -apple-system, Segoe UI, sans-serif; border-top: 1px solid var(--line-strong); box-shadow: 0 -8px 24px var(--shadow); }\n.rdt-panel * { box-sizing: border-box; }\n.rdt-resize { position: absolute; top: -4px; left: 0; right: 0; height: 8px; cursor: ns-resize; }\n.rdt-resize:focus-visible { background: var(--accent); outline: none; }\n.rdt-tabs { display: flex; gap: 4px; }\n.rdt-paused { padding: 5px 10px; color: var(--rec); border-bottom: 1px solid var(--line); font-size: 11px; font-weight: 600; }\n.rdt-header { display: flex; align-items: center; gap: 4px; padding: 6px 10px; border-bottom: 1px solid var(--line); background: var(--bg-head); flex: none; }\n.rdt-logo { font-weight: 700; margin-right: 10px; color: var(--fg-strong); letter-spacing: .2px; }\n.rdt-logo b { color: var(--accent); }\n.rdt-tab, .rdt-btn { background: transparent; color: var(--fg-2); border: 1px solid transparent; border-radius: 6px; padding: 4px 10px; font: inherit; cursor: pointer; }\n.rdt-tab:hover, .rdt-btn:hover { color: var(--fg-strong); background: var(--bg-btn); }\n.rdt-tab.rdt-on { color: var(--fg-strong); background: var(--bg-tab); border-color: var(--line-tab); }\n.rdt-btn.rdt-on { color: var(--on-accent); background: var(--accent); }\n.rdt-btn.rdt-rec { color: var(--rec); }\n.rdt-spacer { flex: 1; }\n.rdt-stats { color: var(--fg-3); margin-right: 8px; font-variant-numeric: tabular-nums; }\n.rdt-body { flex: 1; display: flex; min-height: 0; }\n.rdt-tabpanel { flex: 1; display: flex; flex-direction: column; min-height: 0; }\n.rdt-side { width: 280px; flex: none; border-right: 1px solid var(--line); display: flex; flex-direction: column; min-height: 0; }\n.rdt-side-tools { display: flex; gap: 6px; align-items: center; padding: 6px 8px; border-bottom: 1px solid var(--line); color: var(--fg-3); }\n.rdt-side-tools input[type=text] { flex: 1; background: var(--bg-input); border: 1px solid var(--line); color: var(--fg); border-radius: 5px; padding: 4px 6px; font: inherit; }\n.rdt-scroll { overflow: auto; flex: 1; min-height: 0; }\n.rdt-update { padding: 6px 10px; border-bottom: 1px solid var(--line-soft); cursor: pointer; }\n.rdt-update:hover { background: var(--bg-hover); }\n.rdt-update.rdt-selected { background: var(--bg-selected); }\n.rdt-update-title { display: flex; gap: 6px; white-space: nowrap; overflow: hidden; }\n.rdt-task { padding: 5px 10px; background: var(--trigger-bg); color: var(--warn); border-bottom: 1px solid var(--trigger-line); cursor: pointer; font-size: 11px; font-weight: 600; }\n.rdt-task:hover { background: var(--trigger-hover); }\n.rdt-task.rdt-selected { background: var(--trigger-on); }\n.rdt-update-id { color: var(--fg-4); font-variant-numeric: tabular-nums; }\n.rdt-update-trigger { color: var(--warn); overflow: hidden; text-overflow: ellipsis; }\n.rdt-trig { display: inline-flex; max-width: 100%; min-width: 0; vertical-align: bottom; }\n.rdt-trig-what { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 10ch; flex: 0 1 auto; }\n.rdt-trig-where { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; flex: 0 1000 auto; }\n.rdt-status-0 .rdt-trig { flex-direction: column; }\n.rdt-status-0 .rdt-trig-what, .rdt-status-0 .rdt-trig-where { flex: none; }\n.rdt-update.rdt-build .rdt-update-trigger { color: var(--fg-3); }\n.rdt-update-meta { color: var(--fg-3); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.rdt-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }\n.rdt-main-head { display: flex; align-items: center; gap: 10px; padding: 6px 10px; border-bottom: 1px solid var(--line); flex: none; flex-wrap: wrap; }\n.rdt-main-title { font-weight: 600; color: var(--fg-strong); }\n.rdt-main-sub { color: var(--fg-3); }\n.rdt-replay { display: flex; align-items: center; gap: 6px; margin-left: auto; color: var(--fg-3); }\n.rdt-replay input { width: 160px; }\n.rdt-legend { display: flex; gap: 10px; color: var(--fg-3); font-size: 11px; flex-wrap: wrap; }\n.rdt-legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 4px; vertical-align: -2px; border: 1px solid; }\n.rdt-legend i.rdt-leg-edge { width: 18px; height: 0; border: 0; border-top: 2px solid var(--edge); border-radius: 0; vertical-align: 3px; }\n.rdt-legend i.rdt-leg-trigger { border-top: 2px dotted var(--write); }\n.rdt-legend i.rdt-leg-effect-write { border-top: 2px dashed var(--write); }\n.rdt-legend i.rdt-leg-built { border-top: 2px dotted var(--edge); }\n.rdt-legend i.rdt-leg-recent { background: var(--recent-bg); border-color: var(--recent-border); }\n.rdt-empty { padding: 24px; color: var(--fg-3); }\n.rdt-canvas-scroll { flex: 1; position: relative; overflow: hidden; min-height: 0; cursor: grab; touch-action: none; user-select: none; background-image: radial-gradient(var(--grid) 1px, transparent 1px); background-size: 18px 18px; }\n.rdt-canvas-scroll.rdt-grabbing { cursor: grabbing; }\n.rdt-canvas { position: relative; transform-origin: 0 0; }\n.rdt-zoom { position: absolute; right: 10px; bottom: 10px; z-index: 1; display: flex; gap: 2px; padding: 2px; background: var(--bg-zoom); border: 1px solid var(--line); border-radius: 6px; }\n.rdt-zoom-level { min-width: 52px; }\n.rdt-edges { position: absolute; left: 0; top: 0; overflow: visible; }\n.rdt-edge { fill: none; stroke: var(--edge); stroke-width: 1.5; transition: opacity .2s, stroke .2s; }\n.rdt-edge.rdt-write { stroke: var(--write); stroke-dasharray: 5 4; }\n.rdt-edge.rdt-trigger-edge { stroke: var(--write); stroke-dasharray: 2 3; }\n.rdt-edge.rdt-built-edge { stroke-dasharray: 1 4; stroke-linecap: round; }\n.rdt-edge.rdt-live { stroke: var(--recent); }\n.rdt-box { position: absolute; width: 220px; height: 54px; padding: 5px 8px 5px 11px; border-radius: 8px; background: var(--box); border: 1px solid var(--line-strong);\n  cursor: pointer; overflow: hidden; transition: opacity .2s, box-shadow .2s, transform .2s; }\n.rdt-box::before { content: \"\"; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--k, var(--fg-4)); }\n.rdt-box:hover { border-color: var(--box-hover); }\n.rdt-box.rdt-selected { box-shadow: 0 0 0 2px var(--fg-strong); }\n.rdt-box-title { color: var(--fg-title); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.rdt-box-detail { color: var(--fg-2); font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.rdt-box-meta { color: var(--fg-3); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.rdt-kind-0 { --k: #4ea1ff; } .rdt-kind-1 { --k: #3fb950; } .rdt-kind-2 { --k: #b083f0; } .rdt-kind--1 { --k: #f0883e; }\n.rdt-status-0 { background: var(--trigger-bg); border-color: var(--trigger-border); }\n.rdt-status-1 { background: var(--written-bg); border-color: var(--written-border); }\n.rdt-status-2 { background: var(--changed-bg); border-color: var(--changed-border); }\n.rdt-status-3 { background: var(--cutoff-bg); border: 1px dashed var(--cutoff-border); }\n.rdt-status-3 .rdt-box-detail { color: var(--cutoff-fg); }\n.rdt-status-4 { background: var(--effect-bg); border-color: var(--effect-border); }\n.rdt-status-6 { opacity: .75; }\n.rdt-status-7 { background: var(--error-bg); border-color: var(--error-border); }\n.rdt-status-8 { box-shadow: 0 0 0 2px var(--accent), 0 0 18px rgba(78,161,255,.45); }\n.rdt-status-9 { background: transparent; border-style: dashed; color: var(--fg-3); }\n.rdt-status-10 { background: var(--recent-bg); border-color: var(--recent-border); }\n.rdt-faded { opacity: .12 !important; }\n.rdt-current { box-shadow: 0 0 0 2px var(--warn), 0 0 20px rgba(240,179,126,.4) !important; }\n.rdt-inspector { width: 360px; flex: none; border-left: 1px solid var(--line); overflow: auto; min-height: 0; }\n.rdt-insp-head { padding: 10px 12px 8px; border-bottom: 1px solid var(--line); }\n.rdt-insp-title { font-size: 14px; font-weight: 700; color: var(--fg-strong); word-break: break-all; }\n.rdt-insp-site { color: var(--fg-3); font-size: 11px; margin-top: 2px; }\n.rdt-badge { display: inline-block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; padding: 1px 6px; border-radius: 4px;\n  margin-right: 6px; color: #16181d; background: var(--k); vertical-align: 2px; }\n.rdt-section { padding: 8px 12px; border-bottom: 1px solid var(--line-soft); }\n.rdt-section h4 { margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: .6px; color: var(--fg-4); font-weight: 700; }\n.rdt-kv { display: grid; grid-template-columns: 76px 1fr; gap: 3px 8px; align-items: baseline; }\n.rdt-kv > span:nth-child(odd) { color: var(--fg-3); }\n.rdt-mono { font: 11px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; word-break: break-all; }\n.rdt-link { color: var(--link); cursor: pointer; }\n.rdt-link:hover { text-decoration: underline; }\n.rdt-stale { margin-left: 6px; padding: 1px 6px; border-radius: 4px; font: 11px system-ui; color: var(--fg-strong); border: 1px dashed var(--fg-2); }\n.rdt-mini { background: var(--bg-btn); color: var(--fg-2); border: 0; border-radius: 4px; padding: 1px 6px; margin-left: 6px; font: 11px system-ui; cursor: pointer; }\n.rdt-mini:hover { color: var(--fg-strong); }\n.rdt-chain { position: relative; padding-left: 14px; }\n.rdt-chain::before { content: \"\"; position: absolute; left: 4px; top: 6px; bottom: 6px; width: 2px; background: var(--chain); }\n.rdt-chain-step { position: relative; padding: 3px 0; cursor: pointer; }\n.rdt-chain-step::before { content: \"\"; position: absolute; left: -13px; top: 8px; width: 8px; height: 8px; border-radius: 50%; background: var(--k, var(--fg-4)); }\n.rdt-chain-step:hover .rdt-chain-label { text-decoration: underline; }\n.rdt-chain-label { color: var(--fg-title); }\n.rdt-chain-detail { color: var(--fg-2); font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace; word-break: break-all; }\n.rdt-row { display: flex; gap: 8px; padding: 2px 0; cursor: pointer; align-items: baseline; min-width: 0; }\n.rdt-row:hover .rdt-row-label { text-decoration: underline; }\n.rdt-row-label { color: var(--fg-title); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 0 0 auto; max-width: 65%; }\n.rdt-row-value { color: var(--fg-3); font: 11px ui-monospace, SFMono-Regular, Menlo, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1 1 0; min-width: 0; }\n.rdt-row-id { color: var(--fg-4); font-size: 11px; flex: none; font-variant-numeric: tabular-nums; }\n.rdt-chain-where { margin-left: 6px; font-family: system-ui, sans-serif; }\n.rdt-gap { padding: 4px 10px; color: var(--fg-3); font-size: 11px; font-style: italic; border-bottom: 1px solid var(--line-soft); background: var(--bg-hover); }\n.rdt-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--k); flex: none; align-self: center; }\n.rdt-tree { padding: 6px 0; }\n.rdt-scope-row { display: flex; gap: 6px; align-items: baseline; padding: 2px 10px; cursor: pointer; white-space: nowrap; }\n.rdt-scope-row:hover { background: var(--bg-hover); }\n.rdt-scope-row.rdt-selected { background: var(--bg-selected); }\n.rdt-caret { width: 16px; color: var(--fg-2); flex: none; font-size: 14px; line-height: 1; text-align: center; }\n.rdt-scope-label { color: var(--fg-title); font-weight: 600; }\n.rdt-scope-detail { color: var(--warn); font: 11px ui-monospace, SFMono-Regular, Menlo, monospace; }\n.rdt-scope-count { color: var(--fg-4); font-size: 11px; }\n.rdt-node-row { display: flex; gap: 6px; align-items: baseline; padding: 1px 10px; cursor: pointer; white-space: nowrap; min-width: 0; }\n.rdt-node-row:hover { background: var(--bg-hover); }\n.rdt-node-row.rdt-selected { background: var(--bg-selected); }\n.rdt-more { color: var(--fg-4); padding: 2px 10px; font-style: italic; }\n.rdt-more-button { display: block; width: 100%; text-align: left; background: none; border: 0; font: inherit; font-style: italic; color: var(--link); cursor: pointer; }\n.rdt-more-button:hover { text-decoration: underline; }\n.rdt-hint { color: var(--fg-4); font-size: 11px; padding: 8px 12px; }\n#rdt-overlay { position: fixed; inset: 0; pointer-events: none; z-index: 2147482999; }\n.rdt-hl { position: fixed; background: rgba(78,161,255,.18); outline: 2px solid #4ea1ff; border-radius: 2px; }\n.rdt-hl-label { position: fixed; background: #4ea1ff; color: #0b1220; font: 600 11px/18px system-ui, sans-serif; padding: 0 6px; border-radius: 3px; white-space: nowrap; }\nbody.rdt-picking, body.rdt-picking * { cursor: crosshair !important; }\n#rdt-flash { position: fixed; inset: 0; pointer-events: none; z-index: 2147482999; }\n.rdt-flash-box { position: fixed; outline: 2px solid #b083f0; background: rgba(176,131,240,.18); border-radius: 2px; animation: rdt-fade .7s ease-out forwards; }\n@keyframes rdt-fade { from { opacity: 1; } to { opacity: 0; } }\n";
function installStyle() {
	const style = createElement("style");
	style.id = "ripple-devtools-style";
	style.textContent = css;
	document.head.appendChild(style);
}
//#endregion
export { SourceLocation, altShift, animationFrame, cancelLater, click, clickInside, clientY, closest, createElement, css, dataOf, dock, eventCode, eventKey, eventTarget, every, flash, focusBox, focusById, focusIsLost, focusParentTreeItem, focusPick, focusScope, focusSoon, focusedBox, hide, highlight, highlightRange, innerHeight, insideDevtools, installStyle, keepSelectedRow, later, listenCapture, load, loadFlag, moveFocus, nearestBindings, onReady, persistFlag, rememberFocus, resolveAll, resolveSource, resolveSourceOption, restoreFocus, revealOwnerNode, revealScope, save, scrollTo, sourceText, stopEvery, stopPropagation, swallow, targetsOf, unlistenCapture };

//# sourceMappingURL=Page.fs.js.map