import { printf, toText } from "../fable_modules/fable-library-js.5.28.0/String.js";
import { min, parseIgnoringUnderscores } from "../fable_modules/fable-library-js.5.28.0/Double.js";
import { ofArray, singleton } from "../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../src/Fable.Ripple/Types.fs.js";
import { Signal_onCleanup, Var_create } from "../../src/Fable.Ripple/Api.fs.js";
import { attr_className_Z721C83C5, attr_max_Z721C83C5, attr_min_Z721C83C5, attr_prop_7CDAB96A, attr_step_Z721C83C5, attr_type$0027_Z721C83C5, attr_value_Z524259A4 } from "../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_progress_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487, on_input_41EFD311 } from "../../src/Fable.Ripple.Dom/Events.fs.js";
//#region 7GUIs/Timer.fs.js
function render() {
	const elapsed = Var_create(0);
	const duration = Var_create(1e4);
	const handle = setInterval(() => {
		if (Var$1__get_Value(elapsed) < Var$1__get_Value(duration)) Var$1__set_Value_2B595(elapsed, min(Var$1__get_Value(duration), Var$1__get_Value(elapsed) + 100));
	}, 100) | 0;
	Signal_onCleanup(() => {
		clearInterval(handle);
	});
	const pct = () => {
		const d = Var$1__get_Value(duration);
		return min(100, d <= 0 ? 100 : 100 * Var$1__get_Value(elapsed) / d);
	};
	return Html_div_Z714D7FBE(singleton(Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("stack is-narrow"),
		Html_label_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("label-row"),
			Html_text_Z721C83C5("Elapsed"),
			Html_progress_Z714D7FBE(ofArray([attr_max_Z721C83C5("100"), attr_prop_7CDAB96A("value", pct)]))
		])),
		Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
			const arg = Var$1__get_Value(elapsed) / 1e3;
			return toText(printf("%.1f s"))(arg);
		}))),
		Html_label_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("label-row"),
			Html_text_Z721C83C5("Duration"),
			Html_input_Z714D7FBE(ofArray([
				attr_type$0027_Z721C83C5("range"),
				attr_min_Z721C83C5("0"),
				attr_max_Z721C83C5("30000"),
				attr_step_Z721C83C5("500"),
				attr_value_Z524259A4(1e4),
				on_input_41EFD311((v) => {
					Var$1__set_Value_2B595(duration, parseIgnoringUnderscores(v));
				})
			]))
		])),
		Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
			Var$1__set_Value_2B595(elapsed, 0);
		}), Html_text_Z721C83C5("Reset")]))
	]))));
}
//#endregion
export { render };

//# sourceMappingURL=Timer.fs.js.map