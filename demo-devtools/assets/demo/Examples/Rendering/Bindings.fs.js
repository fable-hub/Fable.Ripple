import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { toStringOrEmpty } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { filter } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_bindProperty, Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_bindChecked_5AB39E06, attr_bindValue_Z5BF31D29, attr_role_Z721C83C5, attr_type$0027_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_p_Z714D7FBE, Html_small_Z721C83C5, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487, on_input_41EFD311 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
import { isDigit } from "../../fable_modules/fable-library-js.5.28.0/Char.js";
//#region Examples/Rendering/Bindings.fs.js
function render() {
	const bound = Var_create("ada");
	const manual = Var_create("ADA");
	const rejected = Var_create(0);
	const agreed = Var_create(false);
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Type in the first box and the text below follows. Press `Toggle it from code` and the checkbox follows. The right-hand box accepts only digits, so it wires the two directions by hand."),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("attr.bindValue"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("Both directions in one line: typing writes the signal, the signal writes the field."))),
			Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(bound))),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("stored"), Base_createElement("output", singleton(Html_text_5106B011(() => bound.Value || "")))]))
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("attr.value + on.input"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("The same two directions spelled out - for when the write has to do something else first."))),
			Html_input_Z714D7FBE(ofArray([Base_bindProperty("value", () => manual.Value || ""), on_input_41EFD311((raw) => {
				const kept = filter((arg) => !isDigit(arg), raw);
				if (kept.length !== raw.length) Var$1__set_Value_2B595(rejected, Var$1__get_Value(rejected) + 1 | 0);
				Var$1__set_Value_2B595(manual, kept.toLocaleUpperCase());
			})])),
			Html_div_Z714D7FBE(ofArray([
				attr_role_Z721C83C5("group"),
				readout("stored", () => Var$1__get_Value(manual)),
				readout("digits dropped", () => int32ToString(Var$1__get_Value(rejected)))
			]))
		]))])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_input_Z714D7FBE(ofArray([attr_type$0027_Z721C83C5("checkbox"), attr_bindChecked_5AB39E06(agreed)])), Html_text_Z721C83C5("bindChecked")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(agreed, !Var$1__get_Value(agreed));
			}), Html_text_Z721C83C5("Toggle it from code")])),
			readout("agreed", () => toStringOrEmpty(Var$1__get_Value(agreed)))
		]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Bindings.fs.js.map