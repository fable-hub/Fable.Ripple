import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_batch, Signal_map3, Signal_subscribe, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_label_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
//#region Examples/UnderTheHood/Batching.fs.js
function render() {
	const a = Var_create(0);
	const b = Var_create(0);
	const c = Var_create(0);
	const total = Signal_map3((x, y, z) => x + y + z | 0, a, b, c);
	const runs = Var_create(0);
	Signal_subscribe((_arg) => {
		Var$1__set_Value_2B595(runs, Var$1__Peek(runs) + 1 | 0);
	}, total);
	const addOneToEach = () => {
		Var$1__set_Value_2B595(a, Var$1__get_Value(a) + 1 | 0);
		Var$1__set_Value_2B595(b, Var$1__get_Value(b) + 1 | 0);
		Var$1__set_Value_2B595(c, Var$1__get_Value(c) + 1 | 0);
	};
	const later = (f) => {
		window.setTimeout(f, 0);
	};
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Each button adds 1 to `a`, `b` and `c`, then counts how often the subscriber on their total runs. From a click: once. From a timeout: three times, once per write. From a timeout inside `Signal.batch`: once again."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				Var$1__set_Value_2B595(runs, 0);
				addOneToEach();
			}), Html_text_Z721C83C5("In a click")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_2) => {
				Var$1__set_Value_2B595(runs, 0);
				later(addOneToEach);
			}), Html_text_Z721C83C5("In a timeout")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_3) => {
				Var$1__set_Value_2B595(runs, 0);
				later(() => {
					Signal_batch(addOneToEach);
				});
			}), Html_text_Z721C83C5("In a timeout, batched")]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("total"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(total.Value))))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("subscriber runs"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(runs.Value))))]))
		]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Batching.fs.js.map