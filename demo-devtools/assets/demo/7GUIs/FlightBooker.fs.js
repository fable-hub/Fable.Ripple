import { curry2, defaultOf } from "../fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef } from "../fable_modules/fable-library-js.5.28.0/Types.js";
import { tryParse } from "../fable_modules/fable-library-js.5.28.0/Int32.js";
import { compare, create } from "../fable_modules/fable-library-js.5.28.0/Date.js";
import { printf, split, toText } from "../fable_modules/fable-library-js.5.28.0/String.js";
import { equalsWith, item } from "../fable_modules/fable-library-js.5.28.0/Array.js";
import { ofArray, singleton } from "../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../src/Fable.Ripple/Api.fs.js";
import { attr_bindValue_Z5BF31D29, attr_className_Z721C83C5, attr_custom_1B55B38A, attr_disabled_233A5940 } from "../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_option_Z721C83C5, Html_output_Z714D7FBE, Html_select_Z714D7FBE, Html_text_Z108492D4, Html_text_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_change_41EFD311, on_click_2527B487 } from "../../src/Fable.Ripple.Dom/Events.fs.js";
//#region 7GUIs/FlightBooker.fs.js
function parseDate(s) {
	let mm, dd;
	const matchValue = split(s, ["."], void 0, 0);
	if (!equalsWith((x, y) => x === y, matchValue, defaultOf()) && matchValue.length === 3) {
		const y_1 = matchValue[2] ?? item(2, matchValue);
		const m = matchValue[1] ?? item(1, matchValue);
		const d = matchValue[0] ?? item(0, matchValue);
		let matchValue_1;
		const cell = new FSharpRef(0);
		matchValue_1 = [tryParse(d, 7, false, 32, cell), cell.contents];
		let matchValue_2;
		const cell_1 = new FSharpRef(0);
		matchValue_2 = [tryParse(m, 7, false, 32, cell_1), cell_1.contents];
		let matchValue_3;
		const cell_2 = new FSharpRef(0);
		matchValue_3 = [tryParse(y_1, 7, false, 32, cell_2), cell_2.contents];
		let matchResult;
		if (matchValue_1[0]) if (matchValue_2[0]) if (matchValue_3[0]) if (matchValue_3[1] | 0, mm = matchValue_2[1] | 0, dd = matchValue_1[1] | 0, dd >= 1 && dd <= 31 && mm >= 1 && mm <= 12) matchResult = 0;
		else matchResult = 1;
		else matchResult = 1;
		else matchResult = 1;
		else matchResult = 1;
		switch (matchResult) {
			case 0: {
				const yy_1 = matchValue_3[1] | 0;
				const mm_1 = matchValue_2[1] | 0;
				const dd_1 = matchValue_1[1] | 0;
				try {
					return create(yy_1, mm_1, dd_1);
				} catch (matchValue_5) {
					return;
				}
			}
			default: return;
		}
	} else return;
}
function render() {
	const mode = Var_create("one-way");
	const start = Var_create("27.03.2014");
	const ret = Var_create("27.03.2014");
	const booked = Var_create("");
	const isReturn = () => Var$1__get_Value(mode) === "return";
	const startOk = () => parseDate(Var$1__get_Value(start)) != null;
	const retOk = () => parseDate(Var$1__get_Value(ret)) != null;
	const canBook = () => {
		const matchValue = parseDate(Var$1__get_Value(start));
		if (matchValue != null) {
			const s = matchValue;
			if (isReturn()) {
				const matchValue_1 = parseDate(Var$1__get_Value(ret));
				if (matchValue_1 == null) return false;
				else return compare(matchValue_1, s) >= 0;
			} else return true;
		} else return false;
	};
	const book = () => {
		let arg, arg_1, arg_2;
		Var$1__set_Value_2B595(booked, isReturn() ? (arg = Var$1__get_Value(start), arg_1 = Var$1__get_Value(ret), toText(printf("You have booked a return flight %s -> %s."))(arg)(arg_1)) : (arg_2 = Var$1__get_Value(start), toText(printf("You have booked a one-way flight on %s."))(arg_2)));
	};
	const invalid = (valid, unitVar_6) => {
		if (valid()) return "false";
		else return "true";
	};
	return Html_div_Z714D7FBE(singleton(Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("stack is-narrow"),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("Trip"), Html_select_Z714D7FBE(ofArray([
			on_change_41EFD311((v) => {
				Var$1__set_Value_2B595(mode, v);
			}),
			Html_option_Z721C83C5("one-way"),
			Html_option_Z721C83C5("return")
		]))])),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("Start date"), Html_input_Z714D7FBE(ofArray([attr_bindValue_Z5BF31D29(start), attr_custom_1B55B38A("aria-invalid", curry2(invalid)(startOk))]))])),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("Return date"), Html_input_Z714D7FBE(ofArray([
			attr_bindValue_Z5BF31D29(ret),
			attr_disabled_233A5940(() => !isReturn()),
			attr_custom_1B55B38A("aria-invalid", curry2(invalid)(() => !isReturn() ? true : retOk()))
		]))])),
		Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("primary"),
			on_click_2527B487((_arg) => {
				book();
			}),
			attr_disabled_233A5940(() => !canBook()),
			Html_text_Z721C83C5("Book")
		])),
		Html_output_Z714D7FBE(ofArray([attr_className_Z721C83C5("affirm"), Html_text_Z108492D4(booked)]))
	]))));
}
//#endregion
export { render };

//# sourceMappingURL=FlightBooker.fs.js.map