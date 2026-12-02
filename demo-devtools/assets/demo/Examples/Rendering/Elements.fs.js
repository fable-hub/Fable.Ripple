import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { map, ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, map as map$1, toList } from "../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { rangeDouble } from "../../fable_modules/fable-library-js.5.28.0/Range.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_disabled_233A5940, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_li_Z714D7FBE, Html_li_Z721C83C5, Html_p_Z714D7FBE, Html_text_4C2DD76B, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/Rendering/Elements.fs.js
function render() {
	const count = Var_create(2);
	const items = Var_create(ofArray(["alpha", "beta"]));
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press `Add one`. The count follows, but the list above it does not: a plain `for` builds the list once. A list that updates is `Html.each`, in Control Flow."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(count, Var$1__get_Value(count) + 1 | 0);
			}), Html_text_Z721C83C5("Add one")])),
			Html_button_Z714D7FBE(ofArray([
				attr_disabled_233A5940(() => Var$1__get_Value(count) <= 0),
				on_click_2527B487((_arg_1) => {
					Var$1__set_Value_2B595(count, Var$1__get_Value(count) - 1 | 0);
				}),
				Html_text_Z721C83C5("Remove one")
			]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			readout("literal", () => "static"),
			readout("thunk", () => {
				const arg = Var$1__get_Value(count) | 0;
				return toText(printf("%d item(s)"))(arg);
			})
		])),
		Html_p_Z714D7FBE(ofArray([Html_text_Z721C83C5("count = "), Html_text_4C2DD76B(count)])),
		Html_ul_Z714D7FBE(toList(delay(() => append(map$1((i) => Html_li_Z714D7FBE(singleton(Html_text_Z721C83C5(toText(printf("row %d"))(i)))), rangeDouble(1, 1, Var$1__Peek(count))), delay(() => map(Html_li_Z721C83C5, Var$1__Peek(items)))))))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Elements.fs.js.map