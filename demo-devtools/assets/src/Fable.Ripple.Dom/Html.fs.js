import { Exception, defaultOf, disposeSafe } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { concat } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { ofNullable, value } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { singleton } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { Diagnostics_describeDom, Diagnostics_describeScope, Diagnostics_enabled } from "../Fable.Ripple/Internal/Diagnostics.fs.js";
import { Signal_computed, Signal_onCleanup, Signal_root, Signal_untracked } from "../Fable.Ripple/Api.fs.js";
import { Binding_autorunOn } from "./DomDescription.fs.js";
import { Base_Recording_active, Base_Recording_splice, Base_Recording_text, Base_applyItems, Base_createElement, Base_emptyMarker, Base_toElement, Base_trackNode, EmptyMarker } from "./Base.fs.js";
import { keyedEach } from "./Dom.fs.js";
import "./Template.fs.js";
//#region ../src/Fable.Ripple.Dom/Html.fs.js
/**
* Generic element by tag name.
*/
function Html_elem(tag, items) {
	return Base_createElement(tag, items);
}
function Html_text_Z721C83C5(s) {
	return document.createTextNode(s);
}
function Html_text_5106B011(f) {
	const t = document.createTextNode("");
	if (Base_Recording_active()) Base_Recording_text(t, f);
	else {
		let prev = defaultOf();
		Binding_autorunOn("text", "", t, () => {
			const v = f();
			if (!(v === prev)) {
				prev = v;
				t.nodeValue = v;
			}
		});
	}
	return t;
}
function Html_text_Z724FA04A(f) {
	return Html_text_5106B011(f);
}
/**
* Reactive text from a string signal.
*/
function Html_text_Z108492D4(s) {
	return Html_text_5106B011(() => s.Value);
}
function Html_text_4C2DD76B(s) {
	return Html_text_Z724FA04A(() => s.Value | 0);
}
function Html_header_Z721C83C5(s) {
	return Base_createElement("header", singleton(Html_text_Z721C83C5(s)));
}
function Html_article_Z714D7FBE(items) {
	return Base_createElement("article", items);
}
function Html_h2_Z714D7FBE(items) {
	return Base_createElement("h2", items);
}
function Html_h3_Z721C83C5(s) {
	return Base_createElement("h3", singleton(Html_text_Z721C83C5(s)));
}
function Html_div_Z714D7FBE(items) {
	return Base_createElement("div", items);
}
function Html_p_Z714D7FBE(items) {
	return Base_createElement("p", items);
}
function Html_p_Z721C83C5(s) {
	return Base_createElement("p", singleton(Html_text_Z721C83C5(s)));
}
function Html_pre_Z714D7FBE(items) {
	return Base_createElement("pre", items);
}
function Html_ul_Z714D7FBE(items) {
	return Base_createElement("ul", items);
}
function Html_li_Z714D7FBE(items) {
	return Base_createElement("li", items);
}
function Html_li_Z721C83C5(s) {
	return Base_createElement("li", singleton(Html_text_Z721C83C5(s)));
}
function Html_figure_Z714D7FBE(items) {
	return Base_createElement("figure", items);
}
function Html_a_Z714D7FBE(items) {
	return Base_createElement("a", items);
}
function Html_small_Z714D7FBE(items) {
	return Base_createElement("small", items);
}
function Html_small_Z721C83C5(s) {
	return Base_createElement("small", singleton(Html_text_Z721C83C5(s)));
}
function Html_code_Z721C83C5(s) {
	return Base_createElement("code", singleton(Html_text_Z721C83C5(s)));
}
function Html_span_Z714D7FBE(items) {
	return Base_createElement("span", items);
}
function Html_span_Z721C83C5(s) {
	return Base_createElement("span", singleton(Html_text_Z721C83C5(s)));
}
function Html_table_Z714D7FBE(items) {
	return Base_createElement("table", items);
}
function Html_thead_Z714D7FBE(items) {
	return Base_createElement("thead", items);
}
function Html_tbody_Z714D7FBE(items) {
	return Base_createElement("tbody", items);
}
function Html_tr_Z714D7FBE(items) {
	return Base_createElement("tr", items);
}
function Html_td_Z714D7FBE(items) {
	return Base_createElement("td", items);
}
function Html_th_Z714D7FBE(items) {
	return Base_createElement("th", items);
}
function Html_th_Z721C83C5(s) {
	return Base_createElement("th", singleton(Html_text_Z721C83C5(s)));
}
function Html_form_Z714D7FBE(items) {
	return Base_createElement("form", items);
}
function Html_label_Z714D7FBE(items) {
	return Base_createElement("label", items);
}
function Html_input_Z714D7FBE(items) {
	return Base_createElement("input", items);
}
function Html_button_Z714D7FBE(items) {
	return Base_createElement("button", items);
}
function Html_select_Z714D7FBE(items) {
	return Base_createElement("select", items);
}
function Html_option_Z714D7FBE(items) {
	return Base_createElement("option", items);
}
function Html_option_Z721C83C5(s) {
	return Base_createElement("option", singleton(Html_text_Z721C83C5(s)));
}
function Html_textarea_Z714D7FBE(items) {
	return Base_createElement("textarea", items);
}
function Html_output_Z714D7FBE(items) {
	return Base_createElement("output", items);
}
function Html_progress_Z714D7FBE(items) {
	return Base_createElement("progress", items);
}
function Html_fieldset_Z714D7FBE(items) {
	return Base_createElement("fieldset", items);
}
function Html_legend_Z714D7FBE(items) {
	return Base_createElement("legend", items);
}
function Html_dialog_Z714D7FBE(items) {
	return Base_createElement("dialog", items);
}
/**
* Empty item, renders nothing.
*/
function Html_get_none() {
	return Base_emptyMarker;
}
/**
* Splice a `Node` built elsewhere - SVG, a server-rendered fragment, or the
* output of a non-Fable library - as a child. Standard DOM rules apply: a node
* already mounted is *moved*, not copied.
*/
function Html_node_Z784CC560(n) {
	return n;
}
/**
* Group children with no wrapper element - splices `items` into the parent.
*/
function Html_fragment_Z714D7FBE(items) {
	return (e) => {
		Base_applyItems(e, items);
	};
}
/**
* Reactive keyed list: one element per item, reconciled by key.
*/
function Html_each_Z7426A257(getItems, keyOf, render) {
	return (parent) => {
		const anchor = document.createComment("each");
		parent.appendChild(anchor);
		const build = (anchor_1) => {
			keyedEach(value(anchor_1.parentNode), anchor_1, getItems, keyOf, (x) => Base_toElement(render(x)));
		};
		if (Base_Recording_active()) Base_Recording_splice(anchor, build);
		else build(anchor);
	};
}
/**
* Reactive keyed list driven by a signal of items.
*/
function Html_each_Z415C6E8C(items, keyOf, render) {
	return Html_each_Z7426A257(() => items.Value, keyOf, render);
}
/**
* Reactive subtree: rebuilds `f ()` in place whenever the signals it reads
* change; each rebuild runs in its own `Signal.root`, disposed on rebuild/
* teardown. Use it with a native `match`/`if` to switch views on a signal.
*/
function Html_dynamic_70E9CA6A(f) {
	return (parent) => {
		const anchor = document.createComment("dynamic");
		parent.appendChild(anchor);
		if (Base_Recording_active()) Base_Recording_splice(anchor, (anchor_1) => {
			Html_dynamicAt(value(anchor_1.parentNode), anchor_1, f);
		});
		else Html_dynamicAt(parent, anchor, f);
	};
}
function Html_dynamicAt(parent, anchor, f) {
	let current = void 0;
	const clear = () => {
		const option_3 = current;
		if (option_3 != null) {
			const tupledArg = option_3;
			const node = tupledArg[0];
			const dispose = tupledArg[1];
			disposeSafe(dispose);
			const option_1 = node;
			if (option_1 != null) {
				const n = option_1;
				parent.removeChild(n);
			}
		}
		current = void 0;
	};
	Binding_autorunOn("dynamic", "", anchor, () => {
		clear();
		if (Diagnostics_enabled()) Diagnostics_describeScope("dynamic", "in " + Diagnostics_describeDom()(parent));
		const patternInput = Signal_root(() => {
			const matchValue = f();
			if (matchValue instanceof Node) return matchValue;
			else if (matchValue instanceof EmptyMarker) return;
			else throw new Exception("Html.dynamic expects an element or Html.none");
		});
		const node_2 = patternInput[0];
		const dispose_1 = patternInput[1];
		const option_5 = node_2;
		if (option_5 != null) {
			const n_1 = option_5;
			parent.insertBefore(n_1, ofNullable(anchor));
		}
		current = [node_2, dispose_1];
		const option_9 = node_2;
		if (option_9 != null) Base_trackNode(option_9, (fresh) => {
			let option_7, d;
			current = (option_7 = current, option_7 != null ? (d = option_7[1], [fresh, d]) : void 0);
		});
	});
	Signal_onCleanup(clear);
}
/**
* `switch` over a value computed by `read`, for a shape that depends on more
* than one signal without naming a derived signal for it.
*/
function Html_switchWith_33B7F5DC(read, f) {
	const value = Signal_computed(read);
	return Html_dynamic_70E9CA6A(() => {
		const current = value.Value;
		return Signal_untracked(() => f(current));
	});
}
/**
* Reactive conditional: renders `whenTrue ()` while `cond` holds, otherwise
* nothing. The active branch is built fresh when it appears and disposed when
* it leaves; `cond` is auto-tracked, so it re-evaluates on signal changes.
*/
function Html_show_Z593B4D6(cond, whenTrue) {
	return Html_dynamic_70E9CA6A(() => cond() ? whenTrue() : Html_get_none());
}
/**
* Reactive conditional with a fallback: `whenTrue ()` while `cond` holds,
* else `whenFalse ()`.
*/
function Html_show_371C7A00(cond, whenTrue, whenFalse) {
	return Html_dynamic_70E9CA6A(() => cond() ? whenTrue() : whenFalse());
}
/**
* `show` driven directly by a signal source (a `Var`/`Signal` of `bool`).
*/
function Html_show_Z1F1C6A69(cond, whenTrue) {
	return Html_show_Z593B4D6(() => cond.Value, whenTrue);
}
function Html_show_Z72407DE3(cond, whenTrue, whenFalse) {
	return Html_show_371C7A00(() => cond.Value, whenTrue, whenFalse);
}
/**
* Mount `view` into the element with the given id, inside its own
* `Signal.root`. Disposing the result tears that scope down and removes the
* mounted element; disposing twice is a no-op.
* 
* `view` is a function, not a `DomItem`: a `DomItem` argument would be built -
* effects and all - before `mount` opened the scope that is meant to own it.
*/
function Html_mount(id, view) {
	let container_1;
	const matchValue = document.getElementById(id);
	if (matchValue == null) throw new Exception(concat("Html.mount: no element with id '", id, "'"));
	else container_1 = matchValue;
	if (Diagnostics_enabled()) Diagnostics_describeScope("mount", "#" + id);
	const patternInput = Signal_root(() => Base_toElement(view()));
	const scope = patternInput[1];
	let node = patternInput[0];
	container_1.appendChild(node);
	Base_trackNode(node, (fresh) => {
		node = fresh;
	});
	let live = true;
	return { Dispose() {
		if (live) {
			live = false;
			disposeSafe(scope);
			container_1.removeChild(node);
		}
	} };
}
//#endregion
export { Html_a_Z714D7FBE, Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_code_Z721C83C5, Html_dialog_Z714D7FBE, Html_div_Z714D7FBE, Html_dynamic_70E9CA6A, Html_each_Z415C6E8C, Html_each_Z7426A257, Html_elem, Html_fieldset_Z714D7FBE, Html_figure_Z714D7FBE, Html_form_Z714D7FBE, Html_fragment_Z714D7FBE, Html_get_none, Html_h2_Z714D7FBE, Html_h3_Z721C83C5, Html_header_Z721C83C5, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_legend_Z714D7FBE, Html_li_Z714D7FBE, Html_li_Z721C83C5, Html_mount, Html_node_Z784CC560, Html_option_Z714D7FBE, Html_option_Z721C83C5, Html_output_Z714D7FBE, Html_p_Z714D7FBE, Html_p_Z721C83C5, Html_pre_Z714D7FBE, Html_progress_Z714D7FBE, Html_select_Z714D7FBE, Html_show_371C7A00, Html_show_Z1F1C6A69, Html_show_Z593B4D6, Html_show_Z72407DE3, Html_small_Z714D7FBE, Html_small_Z721C83C5, Html_span_Z714D7FBE, Html_span_Z721C83C5, Html_switchWith_33B7F5DC, Html_table_Z714D7FBE, Html_tbody_Z714D7FBE, Html_td_Z714D7FBE, Html_text_4C2DD76B, Html_text_5106B011, Html_text_Z108492D4, Html_text_Z721C83C5, Html_text_Z724FA04A, Html_textarea_Z714D7FBE, Html_th_Z714D7FBE, Html_th_Z721C83C5, Html_thead_Z714D7FBE, Html_tr_Z714D7FBE, Html_ul_Z714D7FBE };

//# sourceMappingURL=Html.fs.js.map