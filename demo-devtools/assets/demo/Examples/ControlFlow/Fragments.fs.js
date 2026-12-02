import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_className_Z721C83C5, attr_ref_7CBEC989, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_node_Z784CC560, Html_p_Z714D7FBE, Html_small_Z721C83C5, Html_span_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/ControlFlow/Fragments.fs.js
function cells() {
	return ofArray([
		Html_span_Z721C83C5("one"),
		Html_span_Z721C83C5("two"),
		Html_span_Z721C83C5("three")
	]);
}
function count(into, el) {
	window.setTimeout(() => {
		Var$1__set_Value_2B595(into, ~~el.children.length);
	}, 0);
}
function render() {
	const wrappedCount = Var_create(0);
	const splicedCount = Var_create(0);
	let handMade;
	const el = document.createElement("code");
	el.textContent = "built with document.createElement";
	handMade = el;
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Both panels hold the same three labels. On the left they sit inside a `div`, so the grid gets one child and squeezes them into one cell. On the right, `Html.fragment` hands the grid all three. The line below the panels is a node built with `document.createElement` and added with `Html.node`."),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("wrapped in a div"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("One child in the parent, and a box the parent's layout treats as a single cell."))),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("cells"),
				attr_ref_7CBEC989((el_1) => {
					count(wrappedCount, el_1);
				}),
				Html_div_Z714D7FBE(cells())
			]))
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("Html.fragment"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("Three children in the parent. They join the parent's layout directly."))),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("cells"),
				attr_ref_7CBEC989((el_2) => {
					count(splicedCount, el_2);
				}),
				Html_fragment_Z714D7FBE(cells())
			]))
		]))])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			readout("children, wrapped", () => int32ToString(Var$1__get_Value(wrappedCount))),
			readout("children, spliced", () => int32ToString(Var$1__get_Value(splicedCount)))
		])),
		Html_p_Z714D7FBE(singleton(Html_node_Z784CC560(handMade)))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Fragments.fs.js.map