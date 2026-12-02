import { curry2 } from "../fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef } from "../fable_modules/fable-library-js.5.28.0/Types.js";
import { float64ToString } from "../fable_modules/fable-library-js.5.28.0/String.js";
import { tryParse } from "../fable_modules/fable-library-js.5.28.0/Double.js";
import { ofArray, singleton } from "../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../src/Fable.Ripple/Api.fs.js";
import { Base_bindProperty } from "../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_className_Z721C83C5, attr_custom_1B55B38A, attr_type$0027_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_div_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_span_Z714D7FBE, Html_text_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_input_41EFD311 } from "../../src/Fable.Ripple.Dom/Events.fs.js";
//#region 7GUIs/TemperatureConverter.fs.js
function render() {
	const celsius = Var_create("");
	const fahrenheit = Var_create("");
	const cValid = Var_create(true);
	const fValid = Var_create(true);
	const setC = (v) => {
		Var$1__set_Value_2B595(celsius, v);
		let matchValue;
		const cell = new FSharpRef(0);
		matchValue = [tryParse(v, 231, cell), cell.contents];
		if (matchValue[0]) {
			const c = matchValue[1];
			Var$1__set_Value_2B595(fahrenheit, float64ToString(c * 9 / 5 + 32));
			Var$1__set_Value_2B595(cValid, true);
		} else Var$1__set_Value_2B595(cValid, v === "");
	};
	const setF = (v_1) => {
		Var$1__set_Value_2B595(fahrenheit, v_1);
		let matchValue_1;
		const cell_1 = new FSharpRef(0);
		matchValue_1 = [tryParse(v_1, 231, cell_1), cell_1.contents];
		if (matchValue_1[0]) {
			const f = matchValue_1[1];
			Var$1__set_Value_2B595(celsius, float64ToString((f - 32) * 5 / 9));
			Var$1__set_Value_2B595(fValid, true);
		} else Var$1__set_Value_2B595(fValid, v_1 === "");
	};
	const invalid = (valid, unitVar_1) => {
		if (Var$1__get_Value(valid)) return "false";
		else return "true";
	};
	return Html_div_Z714D7FBE(singleton(Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("row"),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("Celsius"), Html_input_Z714D7FBE(ofArray([
			attr_type$0027_Z721C83C5("number"),
			Base_bindProperty("value", () => celsius.Value || ""),
			attr_custom_1B55B38A("aria-invalid", curry2(invalid)(cValid)),
			on_input_41EFD311(setC)
		]))])),
		Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("eq"), Html_text_Z721C83C5("=")])),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("Fahrenheit"), Html_input_Z714D7FBE(ofArray([
			attr_type$0027_Z721C83C5("number"),
			Base_bindProperty("value", () => fahrenheit.Value || ""),
			attr_custom_1B55B38A("aria-invalid", curry2(invalid)(fValid)),
			on_input_41EFD311(setF)
		]))]))
	]))));
}
//#endregion
export { render };

//# sourceMappingURL=TemperatureConverter.fs.js.map