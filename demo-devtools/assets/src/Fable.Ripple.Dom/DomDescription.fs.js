import { defaultOf, equals } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { toStringOrEmpty } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { isNullOrEmpty, join, split, substring } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { choose, map, truncate } from "../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { Diagnostics_bindNext, Diagnostics_describeBindingTarget, Diagnostics_describeDom, Diagnostics_describeWrite, Diagnostics_enabled, Diagnostics_isDomNode, Diagnostics_quoted, Diagnostics_tagOf } from "../Fable.Ripple/Internal/Diagnostics.fs.js";
import { Signal_autorunKept } from "../Fable.Ripple/Api.fs.js";
//#region ../src/Fable.Ripple.Dom/DomDescription.fs.js
function DomDescription_isNode(value) {
	return value instanceof Node;
}
function DomDescription_classNameOf(element) {
	if (typeof element.className === "string") return element.className;
	else return defaultArg(element.getAttribute("class"), "");
}
function DomDescription_tagName(element) {
	return element.tagName.toLowerCase();
}
function DomDescription_describe(node) {
	let array;
	if (node == null) return "(detached)";
	else if (node.nodeType === Node.ELEMENT_NODE) {
		const element = node;
		const classes = join("", map((c_1) => "." + c_1, truncate(3, (array = split(DomDescription_classNameOf(element), [" "], void 0, 0), array.filter((c) => c.length > 0)))));
		const id = isNullOrEmpty(element.id) ? "" : "#" + element.id;
		return "<" + DomDescription_tagName(element) + id + classes + ">";
	} else {
		const inParent = (text) => {
			const matchValue = node.parentElement;
			if (matchValue == null) return text;
			else {
				const parent = matchValue;
				return text + " in " + DomDescription_describe(parent);
			}
		};
		if (node.nodeType === Node.TEXT_NODE) return inParent("text");
		else if (node.nodeType === Node.COMMENT_NODE) return inParent("<!-- -->");
		else return "node";
	}
}
function DomDescription_textOf(value) {
	if (equals(value, defaultOf())) return "";
	else return toStringOrEmpty(value);
}
function DomDescription_labelText(element) {
	const matchValue = element.getAttribute("aria-labelledby");
	if (matchValue == null) {
		const labels = element.labels;
		if (!(labels == null) && labels.length > 0) return DomDescription_textOf(labels.item(0).textContent);
		else {
			const matchValue_1 = element.closest("label");
			if (matchValue_1 == null) return "";
			else return DomDescription_textOf(matchValue_1.textContent);
		}
	} else return join(" ", map((label) => DomDescription_textOf(label.textContent), choose((id) => document.getElementById(id), split(matchValue, [" "], void 0, 1))));
}
function DomDescription_accessibleName(element) {
	let named;
	const matchValue = element.getAttribute("aria-label");
	if (matchValue == null) switch (DomDescription_tagName(element)) {
		case "button":
		case "a":
		case "summary":
		case "label":
		case "option":
			named = DomDescription_textOf(element.textContent);
			break;
		default: named = DomDescription_labelText(element);
	}
	else named = matchValue;
	const text = join(" ", split(named, [
		" ",
		"\n",
		"	"
	], void 0, 1));
	if (text.length > 24) return substring(text, 0, 23) + "…";
	else return text;
}
/**
* `describe`, with the accessible name of a button, a link or a labelled element.
*/
function DomDescription_describeTarget(target) {
	if (target === document) return "document";
	else if (target === window) return "window";
	else if (!DomDescription_isNode(target)) return "target";
	else {
		const node = target;
		const described = DomDescription_describe(node);
		if (node.nodeType !== Node.ELEMENT_NODE) return described;
		else {
			const matchValue = DomDescription_accessibleName(node);
			if (matchValue === "") return described;
			else {
				const name = matchValue;
				return substring(described, 0, described.length - 1 | 0) + " \"" + name + "\">";
			}
		}
	}
}
function DomDescription_tagOf(node) {
	if (node == null) return "";
	else if (node.nodeType === Node.ELEMENT_NODE) return DomDescription_tagName(node);
	else {
		const matchValue = node.parentElement;
		if (matchValue == null) return "";
		else return DomDescription_tagName(matchValue);
	}
}
function DomDescription_describeWrite(binding, target) {
	if (binding === "text") return Diagnostics_quoted(defaultArg(target.nodeValue, ""));
	else {
		const element = target;
		if (binding.startsWith("attr:")) {
			const matchValue = element.getAttribute(substring(binding, 5));
			if (matchValue == null) return "(removed)";
			else return Diagnostics_quoted(matchValue);
		} else if (binding.startsWith("class:")) if (element.classList.contains(substring(binding, 6))) return "on";
		else return "off";
		else if (binding.startsWith("style:")) return Diagnostics_quoted(element.style.getPropertyValue(substring(binding, 6)));
		else if (binding === "classList") return Diagnostics_quoted(DomDescription_classNameOf(element));
		else return "";
	}
}
function DomDescription_describeBinding(target) {
	if (DomDescription_isNode(target) && target.nodeType === Node.ELEMENT_NODE) switch (DomDescription_tagName(target)) {
		case "input":
		case "select":
		case "textarea":
		case "button": return DomDescription_describeTarget(target);
		default: return DomDescription_describe(target);
	}
	else return DomDescription_describe(target);
}
Diagnostics_describeBindingTarget(DomDescription_describeBinding);
Diagnostics_isDomNode(DomDescription_isNode);
Diagnostics_describeDom(DomDescription_describe);
Diagnostics_tagOf(DomDescription_tagOf);
Diagnostics_describeWrite(DomDescription_describeWrite);
function Binding_autorunOn(kind, name, target, fn) {
	if (Diagnostics_enabled()) Diagnostics_bindNext(isNullOrEmpty(name) ? kind : kind + ":" + name, target);
	Signal_autorunKept(fn);
}
//#endregion
export { Binding_autorunOn, DomDescription_describe, DomDescription_describeTarget };

//# sourceMappingURL=DomDescription.fs.js.map