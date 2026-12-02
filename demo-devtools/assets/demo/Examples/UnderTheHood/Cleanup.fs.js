import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { append, tail } from "../../fable_modules/fable-library-js.5.28.0/Array.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_onCleanup, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_className_Z721C83C5, attr_disabled_233A5940, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_each_Z415C6E8C, Html_fragment_Z714D7FBE, Html_label_Z714D7FBE, Html_li_Z714D7FBE, Html_output_Z714D7FBE, Html_span_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
//#region Examples/UnderTheHood/Cleanup.fs.js
var running = Var_create(0);
function stopwatch(id) {
	const seconds = Var_create(0);
	const timer = setInterval(() => {
		Var$1__set_Value_2B595(seconds, Var$1__get_Value(seconds) + 1 | 0);
	}, 1e3) | 0;
	Var$1__set_Value_2B595(running, Var$1__Peek(running) + 1 | 0);
	Signal_onCleanup(() => {
		clearInterval(timer);
		Var$1__set_Value_2B595(running, Var$1__Peek(running) - 1 | 0);
	});
	return Html_li_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("todo-item"),
		Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(toText(printf("Stopwatch %d"))(id)))),
		Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
			const arg_1 = Var$1__get_Value(seconds) | 0;
			return toText(printf("%d s"))(arg_1);
		})))
	]));
}
function render() {
	const stopwatches = Var_create(new Int32Array([1, 2]));
	let nextId = 3;
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Every stopwatch starts a timer and stops it in `Signal.onCleanup`. Add and remove a few: `timers running` always matches the stopwatches on screen. Leave this page and come back, and it still does."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(stopwatches, append(Var$1__get_Value(stopwatches), new Int32Array([nextId]), Int32Array));
				nextId = nextId + 1 | 0;
			}), Html_text_Z721C83C5("Add a stopwatch")])),
			Html_button_Z714D7FBE(ofArray([
				attr_disabled_233A5940(() => Var$1__get_Value(stopwatches).length === 0),
				on_click_2527B487((_arg_1) => {
					Var$1__set_Value_2B595(stopwatches, tail(Var$1__get_Value(stopwatches)));
				}),
				Html_text_Z721C83C5("Remove the first")
			])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("timers running"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(running.Value))))]))
		])),
		Html_ul_Z714D7FBE(singleton(Html_each_Z415C6E8C(stopwatches, (x) => x | 0, stopwatch)))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Cleanup.fs.js.map