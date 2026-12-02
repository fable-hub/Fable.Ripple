import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../../fable_modules/fable-library-js.5.28.0/Option.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_bindProperty } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_custom_1B55B38A, attr_ref_7CBEC989, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_input_Z714D7FBE, Html_p_Z714D7FBE, Html_small_Z721C83C5, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487, on_input_41EFD311 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/Rendering/AttributeVsProperty.fs.js
function render() {
	const text = Var_create("start");
	const attrMarkup = Var_create("");
	const propMarkup = Var_create("");
	let attrEl = void 0;
	let propEl = void 0;
	const describe = (el) => {
		const arg = defaultArg(el.getAttribute("value"), "");
		const arg_1 = el.value;
		return toText(printf("attribute=%s  property=%s"))(arg)(arg_1);
	};
	const refresh = () => {
		window.setTimeout(() => {
			const option_1 = attrEl;
			if (option_1 != null) Var$1__set_Value_2B595(attrMarkup, describe(option_1));
			const option_3 = propEl;
			if (option_3 != null) Var$1__set_Value_2B595(propMarkup, describe(option_3));
		}, 0);
	};
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Type in both boxes, then press `Reset both`. Only the property-bound box resets: once the user edits a field, the browser stops copying its `value` attribute into what it shows."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(text, "reset");
				refresh();
			}), Html_text_Z721C83C5("Reset both to \"reset\"")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				refresh();
			}), Html_text_Z721C83C5("Re-read both elements")])),
			readout("the Var", () => Var$1__get_Value(text))
		])),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("attr.custom (\"value\", ...)"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("Sets the ATTRIBUTE. It seeds the field once, then stops tracking what the user typed."))),
			Html_input_Z714D7FBE(ofArray([
				attr_custom_1B55B38A("value", () => Var$1__get_Value(text)),
				on_input_41EFD311((_arg_2) => {
					refresh();
				}),
				attr_ref_7CBEC989((e_2) => {
					attrEl = e_2;
				})
			])),
			readout("reads back as", () => Var$1__get_Value(attrMarkup))
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("attr.value"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("Sets the PROPERTY - the value the field actually holds."))),
			Html_input_Z714D7FBE(ofArray([
				Base_bindProperty("value", () => text.Value || ""),
				on_input_41EFD311((_arg_3) => {
					refresh();
				}),
				attr_ref_7CBEC989((e_3) => {
					propEl = e_3;
				})
			])),
			readout("reads back as", () => Var$1__get_Value(propMarkup))
		]))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=AttributeVsProperty.fs.js.map