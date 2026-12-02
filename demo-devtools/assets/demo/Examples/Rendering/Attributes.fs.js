import { toStringOrEmpty } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_className_Z721C83C5, attr_custom_1B55B38A, attr_data_Z384F8060, attr_disabled_Z31F02BA3, attr_role_Z721C83C5, attr_style_5106B011, attr_style_Z108492D4, attr_style_Z51B1D053, attr_style_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
//#region Examples/Rendering/Attributes.fs.js
function render() {
	const hue = Var_create(20);
	const busy = Var_create(false);
	const swatch = Var_create("background: oklch(0.75 0.14 20)");
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press `Rotate the hue`. The `thunk` and `signal` swatches change colour. `literal` and `pairs` hold fixed values, so they are set once."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				let arg;
				Var$1__set_Value_2B595(hue, (Var$1__get_Value(hue) + 40 | 0) % 360);
				Var$1__set_Value_2B595(swatch, (arg = Var$1__get_Value(hue) | 0, toText(printf("background: oklch(0.75 0.14 %d)"))(arg)));
			}), Html_text_Z721C83C5("Rotate the hue")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				Var$1__set_Value_2B595(busy, !Var$1__get_Value(busy));
			}), Html_text_5106B011(() => Var$1__get_Value(busy) ? "Finish" : "Start working")]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("swatch"),
				attr_style_Z721C83C5("background: var(--sg-border)"),
				Html_text_Z721C83C5("literal")
			])),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("swatch"),
				attr_style_5106B011(() => {
					const arg_1 = Var$1__get_Value(hue) | 0;
					return toText(printf("background: oklch(0.75 0.14 %d)"))(arg_1);
				}),
				Html_text_Z721C83C5("thunk")
			])),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("swatch"),
				attr_style_Z108492D4(swatch),
				Html_text_Z721C83C5("signal")
			])),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("swatch"),
				attr_style_Z51B1D053(ofArray([["background", "var(--sg-bg-subtle)"], ["border", "1px solid var(--sg-ink)"]])),
				Html_text_Z721C83C5("pairs")
			]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([attr_disabled_Z31F02BA3(busy), Html_text_Z721C83C5("disabled while busy")])),
			Html_label_Z714D7FBE(ofArray([
				attr_custom_1B55B38A("aria-busy", () => toStringOrEmpty(Var$1__get_Value(busy)).toLocaleLowerCase()),
				attr_data_Z384F8060("role", "status"),
				Html_text_Z721C83C5("aria-busy"),
				Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => toStringOrEmpty(Var$1__get_Value(busy)).toLocaleLowerCase())))
			]))
		]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Attributes.fs.js.map