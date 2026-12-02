import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_effect, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_bindChecked_5AB39E06, attr_classList_ZA225E0A, attr_classes_7F866359, attr_ref_7CBEC989, attr_role_Z721C83C5, attr_toggleClass_Z7BA3283A, attr_type$0027_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { Try_observe } from "../Components.fs.js";
//#region Examples/Rendering/Classes.fs.js
function render() {
	const active = Var_create(false);
	const danger = Var_create(false);
	const live = Var_create("");
	let el = void 0;
	const refresh = () => {
		window.setTimeout(() => {
			const option_1 = el;
			if (option_1 != null) Var$1__set_Value_2B595(live, option_1.className);
		}, 0);
	};
	Signal_effect(() => {
		Var$1__get_Value(active);
		Var$1__get_Value(danger);
		refresh();
	});
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Tick either box. One class appears or disappears and the others stay. The line underneath is the element's real `class` attribute."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_input_Z714D7FBE(ofArray([attr_type$0027_Z721C83C5("checkbox"), attr_bindChecked_5AB39E06(active)])), Html_text_Z721C83C5(".is-active")])),
			Html_label_Z714D7FBE(ofArray([Html_input_Z714D7FBE(ofArray([attr_type$0027_Z721C83C5("checkbox"), attr_bindChecked_5AB39E06(danger)])), Html_text_Z721C83C5(".is-danger")]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_classes_7F866359(ofArray(["chip", "chip-demo"])),
			attr_classList_ZA225E0A(() => singleton(["is-active", Var$1__get_Value(active)])),
			attr_toggleClass_Z7BA3283A("is-danger", danger),
			attr_ref_7CBEC989((e_1) => {
				el = e_1;
			}),
			Html_text_Z721C83C5("class composition")
		])),
		Html_div_Z714D7FBE(ofArray([attr_role_Z721C83C5("group"), Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("live class attribute"), Base_createElement("output", singleton(Html_text_5106B011(() => live.Value || "")))]))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Classes.fs.js.map