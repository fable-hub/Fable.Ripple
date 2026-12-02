import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_ref_7CBEC989, attr_value_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_input_Z714D7FBE, Html_p_Z714D7FBE, Html_small_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { Try_observe, Try_outcome } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/Rendering/Refs.fs.js
function isConnected(el) {
	return el.isConnected;
}
function render() {
	const naive = Var_create("not run yet");
	const deferred = Var_create("not run yet");
	const report = (el) => {
		el.focus();
		const box = el.getBoundingClientRect();
		const arg = isConnected(el);
		const arg_1 = box.width;
		const arg_2 = document.activeElement === el;
		return toText(printf("isConnected=%b  width=%.0f  focused=%b"))(arg)(arg_1)(arg_2);
	};
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("No clicking needed. The left column measured the element straight from `attr.ref`, before it was on the page, so it reads zero. The right column waited one tick and gets real numbers."),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("straight from attr.ref"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("The element exists but is not laid out yet, so every measurement reads zero."))),
			Html_input_Z714D7FBE(ofArray([attr_value_Z721C83C5("naive"), attr_ref_7CBEC989((el_1) => {
				Var$1__set_Value_2B595(naive, report(el_1));
			})])),
			readout("saw", () => Var$1__get_Value(naive))
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("deferred one macrotask"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("Measured after the browser has laid the page out. The numbers are real."))),
			Html_input_Z714D7FBE(ofArray([attr_value_Z721C83C5("deferred"), attr_ref_7CBEC989((el_2) => {
				window.setTimeout(() => {
					Var$1__set_Value_2B595(deferred, report(el_2));
				}, 0);
			})])),
			readout("saw", () => Var$1__get_Value(deferred))
		]))])),
		Try_outcome("Focusing, measuring and `showModal` all need that tick. Todos and Circle Drawer use the same one-line fix.")
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Refs.fs.js.map