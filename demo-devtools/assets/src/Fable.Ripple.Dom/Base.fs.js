import { Exception, createAtom, defaultOf } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { split } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { item } from "../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { head, isEmpty, tail } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { Diagnostics_captureSite, Diagnostics_duringEvent, Diagnostics_enabled, Diagnostics_originNext, Diagnostics_recording, Diagnostics_writingFrom } from "../Fable.Ripple/Internal/Diagnostics.fs.js";
import { Signal_batch, Signal_context, Signal_untracked, Signal_withContext } from "../Fable.Ripple/Api.fs.js";
import { Binding_autorunOn, DomDescription_describeTarget } from "./DomDescription.fs.js";
//#region ../src/Fable.Ripple.Dom/Base.fs.js
/**
* Runtime-distinct marker so `Html.none` stays separable under `[<Erase>]`
* (a nullary case would erase to null and collide with the function/Node dispatch).
*/
var EmptyMarker = class {
	constructor() {}
};
function EmptyMarker_$ctor() {
	return new EmptyMarker();
}
var Base_emptyMarker = EmptyMarker_$ctor();
var Base_svgNamespace = "http://www.w3.org/2000/svg";
/**
* One dynamic part of a row skeleton, captured while the row function ran
* once: the node it belongs to and what to do on the clone of that node.
*/
var Base_Recorded = class extends Record {
	constructor(Node$, Kind, Name, Fn) {
		super();
		this.Node = Node$;
		this.Kind = Kind;
		this.Name = Name;
		this.Fn = Fn;
	}
};
var Base_Recording_active = createAtom(false);
var Base_Recording_dynamic = createAtom(false);
var Base_Recording_list = defaultOf();
var Base_Recording_deps = defaultOf();
/**
* A signal the skeleton depends on: when it changes, the skeleton is
* stale and the list rebuilds. Hot reload uses it for a component's
* implementation.
*/
function Base_Recording_dependOn(signal) {
	Base_Recording_deps.push(signal);
}
/**
* A reactive text node to bind per row.
*/
function Base_Recording_text(node, read) {
	Base_Recording_list.push(new Base_Recorded(node, 0, "", read));
}
/**
* An event listener to attach per row.
*/
function Base_Recording_on(node, name, handler) {
	Base_Recording_list.push(new Base_Recorded(node, 1, name, handler));
}
/**
* An `Apply` to run per row against the cloned element.
*/
function Base_Recording_apply(node, run) {
	Base_Recording_list.push(new Base_Recorded(node, 2, "", run));
}
/**
* A list or dynamic subtree to build per row at the cloned anchor.
*/
function Base_Recording_splice(anchor, run) {
	Base_Recording_list.push(new Base_Recorded(anchor, 3, "", run));
}
/**
* `applyItem` while recording: an `Apply` that flagged itself dynamic is
* recorded with the element it ran against.
*/
function Base_applyItemRecording(element, item) {
	if (item instanceof Node) {
		const node = item;
		element.appendChild(node);
	} else if (item instanceof EmptyMarker) {} else {
		const run = item;
		Base_Recording_dynamic(false);
		run(element);
		if (Base_Recording_dynamic()) {
			Base_Recording_apply(element, run);
			Base_Recording_dynamic(false);
		}
	}
}
/**
* Apply every item to `element`. A direct cons-cell walk (not `for … in list`,
* which Fable lowers to an allocating enumerator + try/finally per element).
*/
function Base_applyItems(element, items) {
	let rest = items;
	if (Base_Recording_active()) while (!isEmpty(rest)) {
		Base_applyItemRecording(element, head(rest));
		rest = tail(rest);
	}
	else while (!isEmpty(rest)) {
		const element_1 = element;
		const item = head(rest);
		if (item instanceof Node) {
			const node = item;
			element_1.appendChild(node);
		} else if (item instanceof EmptyMarker) {} else item(element_1);
		rest = tail(rest);
	}
}
/**
* Create an HTML element, apply every item to it, return it (wrapped as a child).
*/
function Base_createElement(tag, items) {
	const element = document.createElement(tag);
	Base_applyItems(element, items);
	return element;
}
/**
* Create a namespaced element (SVG), apply every item, return it as a child.
*/
function Base_createElementNS(ns, tag, items) {
	const element = document.createElementNS(ns, tag);
	Base_applyItems(element, items);
	return element;
}
/**
* Record how to repoint whoever holds `node` when it is replaced.
*/
function Base_trackNode(node, update) {
	node.__rippleOwner = update;
}
/**
* Repoint whoever holds `oldNode` at `newNode`. Nodes are tracked only in a
* debug build, so this does nothing in a release one.
*/
function Base_replaceTrackedNode(oldNode, newNode) {
	const update = oldNode.__rippleOwner;
	if (!(update == null)) {
		update(newNode);
		newNode.__rippleOwner = update;
	}
}
/**
* Realise a root/child item to its element (used by `mount`/`each`/`dynamic`).
*/
function Base_toElement(item) {
	if (item instanceof Node) return item;
	else throw new Exception("expected an element item");
}
/**
* Static attribute via `setAttribute` - works on HTML and SVG alike.
*/
function Base_attribute(name, value) {
	return (element) => {
		element.setAttribute(name, value);
	};
}
/**
* Reactive attribute driven by an auto-tracked callback. The DOM is written
* only when the callback's result differs from the last value written.
*/
function Base_bindAttribute(name, callback) {
	const site = Diagnostics_captureSite();
	return (element) => {
		if (Base_Recording_active()) Base_Recording_dynamic(true);
		else {
			let prev = defaultOf();
			Diagnostics_originNext(site);
			Binding_autorunOn("attr", name, element, () => {
				const v = callback();
				if (!(v === prev)) {
					prev = v;
					element.setAttribute(name, v);
				}
			});
		}
	};
}
/**
* Static present/absent boolean attribute (e.g. `required`, `hidden`).
*/
function Base_booleanAttribute(name, value) {
	return (element) => {
		const element_1 = element;
		const name_1 = name;
		if (value) element_1.setAttribute(name_1, "");
		else element_1.removeAttribute(name_1);
	};
}
/**
* Live DOM *property* (`element[name] = value`), not an attribute - the only way
* `value`/`checked` reflect the current state rather than the initial default.
*/
function Base_property(name, value) {
	return (element) => {
		element[name] = value;
	};
}
/**
* Reactive property driven by an auto-tracked callback.
*/
function Base_bindProperty(name, callback) {
	const site = Diagnostics_captureSite();
	return (element) => {
		if (Base_Recording_active()) Base_Recording_dynamic(true);
		else {
			let prev = defaultOf();
			let first = true;
			Diagnostics_originNext(site);
			Binding_autorunOn("prop", name, element, () => {
				const v = callback();
				if (first ? true : !(v === prev)) {
					first = false;
					prev = v;
					element[name] = v;
				}
			});
		}
	};
}
/**
* Attach an event listener; the handler is cast to its concrete event type
* (erased) and its writes are auto-batched into one flush per event.
* Attach a listener whose handler runs untracked and batched, and under the row context
* the listener was created in, if any.
*/
function Base_listen(element, name, handler) {
	const context = Signal_context();
	const run = (event) => {
		Signal_untracked(() => {
			if (context == null) Signal_batch(() => {
				handler(event);
			});
			else Signal_withContext(context, () => {
				Signal_batch(() => {
					handler(event);
				});
			});
		});
	};
	element.addEventListener(name, (event_1) => {
		if (Diagnostics_enabled() && Diagnostics_recording()) Diagnostics_duringEvent(() => name + " on " + DomDescription_describeTarget(element), () => {
			run(event_1);
		});
		else run(event_1);
	});
}
function Base_listenWriting(site, element, name, handler) {
	Base_listen(element, name, (event) => {
		Diagnostics_writingFrom(site, () => {
			handler(event);
		});
	});
}
function Base_onEvent(name, handler) {
	return (element) => {
		if (Base_Recording_active()) Base_Recording_on(element, name, (arg) => {
			handler(arg);
		});
		else Base_listen(element, name, (arg_1) => {
			handler(arg_1);
		});
	};
}
function Base_ClassList_setToken(element, enabled, name) {
	const name_1 = name;
	if (name_1.indexOf(" ") < 0) {
		if (name_1.length > 0) {
			const token = name_1;
			if (enabled) element.classList.add(token);
			else {
				const current = element.getAttribute("class");
				if (!(current == null) && current.indexOf(token) >= 0 && element.classList.contains(token)) element.classList.remove(token);
			}
		}
	} else {
		const arr = split(name_1, [" "], void 0, 0);
		for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
			const token_1 = arr[idx] ?? item(idx, arr);
			if (token_1.length > 0) {
				const token = token_1;
				if (enabled) element.classList.add(token);
				else {
					const current = element.getAttribute("class");
					if (!(current == null) && current.indexOf(token) >= 0 && element.classList.contains(token)) element.classList.remove(token);
				}
			}
		}
	}
}
/**
* Static conditional classes: add the enabled tokens (composes with existing).
*/
function Base_ClassList_add(pairs) {
	return (element) => {
		let rest = pairs;
		while (!isEmpty(rest)) {
			const patternInput = head(rest);
			const name = patternInput[0];
			if (patternInput[1]) {
				const name_1 = name;
				if (name_1.indexOf(" ") < 0) {
					if (name_1.length > 0) element.classList.add(name_1);
				} else {
					const arr = split(name_1, [" "], void 0, 0);
					for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
						const token_1 = arr[idx] ?? item(idx, arr);
						if (token_1.length > 0) element.classList.add(token_1);
					}
				}
			}
			rest = tail(rest);
		}
	};
}
/**
* Reactive conditional classes: diff the enabled token set against the one this
* binding last applied, toggling only what changed - other tokens are untouched.
*/
function Base_ClassList_bind(callback) {
	let site;
	return site = Diagnostics_captureSite(), (element) => {
		if (Base_Recording_active()) Base_Recording_dynamic(true);
		else {
			const applied = /* @__PURE__ */ new Set();
			Diagnostics_originNext(site);
			Binding_autorunOn("classList", "", element, () => {
				const next_1 = /* @__PURE__ */ new Set();
				const next = next_1;
				let rest = callback();
				while (!isEmpty(rest)) {
					const patternInput = head(rest);
					const name = patternInput[0];
					if (patternInput[1]) {
						const name_1 = name;
						if (name_1.indexOf(" ") < 0) {
							if (name_1.length > 0) next.add(name_1);
						} else {
							const arr = split(name_1, [" "], void 0, 0);
							for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
								const token_1 = arr[idx] ?? item(idx, arr);
								if (token_1.length > 0) next.add(token_1);
							}
						}
					}
					rest = tail(rest);
				}
				applied.forEach((token_2, _arg, _arg_1) => {
					if (!next_1.has(token_2)) element.classList.remove(token_2);
				});
				next_1.forEach((token_1_1, _arg_2, _arg_3) => {
					if (!applied.has(token_1_1)) element.classList.add(token_1_1);
				});
				applied.clear();
				next_1.forEach((token_2_1, _arg_4, _arg_5) => {
					applied.add(token_2_1);
				});
			});
		}
	};
}
/**
* Toggle a single class token by a static flag.
*/
function Base_ClassList_toggle(name, enabled) {
	return (element) => {
		Base_ClassList_setToken(element, enabled, name);
	};
}
/**
* Toggle a single class token by a reactive flag.
*/
function Base_ClassList_bindToggle(name, callback) {
	const site = Diagnostics_captureSite();
	return (element) => {
		if (Base_Recording_active()) Base_Recording_dynamic(true);
		else {
			let prev = false;
			let first = true;
			Diagnostics_originNext(site);
			Binding_autorunOn("class", name, element, () => {
				const v = callback();
				if (first ? true : v !== prev) {
					first = false;
					prev = v;
					Base_ClassList_setToken(element, v, name);
				}
			});
		}
	};
}
//#endregion
export { Base_ClassList_add, Base_ClassList_bind, Base_ClassList_bindToggle, Base_ClassList_toggle, Base_Recorded, Base_Recording_active, Base_Recording_apply, Base_Recording_dependOn, Base_Recording_dynamic, Base_Recording_on, Base_Recording_splice, Base_Recording_text, Base_applyItemRecording, Base_applyItems, Base_attribute, Base_bindAttribute, Base_bindProperty, Base_booleanAttribute, Base_createElement, Base_createElementNS, Base_emptyMarker, Base_listen, Base_listenWriting, Base_onEvent, Base_property, Base_replaceTrackedNode, Base_svgNamespace, Base_toElement, Base_trackNode, EmptyMarker, EmptyMarker_$ctor };

//# sourceMappingURL=Base.fs.js.map