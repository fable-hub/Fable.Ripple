import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_onCleanup, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_role_Z721C83C5, attr_value_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_input_Z714D7FBE, Html_p_Z721C83C5, Html_show_Z1F1C6A69, Html_show_Z72407DE3, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/ControlFlow/Show.fs.js
var mounts = Var_create(0);
var unmounts = Var_create(0);
function render() {
	const visible = Var_create(false);
	const mode = Var_create(true);
	const panel = () => {
		Var$1__set_Value_2B595(mounts, Var$1__Peek(mounts) + 1 | 0);
		Signal_onCleanup(() => {
			Var$1__set_Value_2B595(unmounts, Var$1__Peek(unmounts) + 1 | 0);
		});
		return Html_article_Z714D7FBE(ofArray([Html_p_Z721C83C5("Type here, then hide me."), Html_input_Z714D7FBE(singleton(attr_value_Z721C83C5("state lives here")))]));
	};
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Show the panel, type in the box, then hide and show it again. Your text is gone and both counters went up: the panel was destroyed and built again, not hidden."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(visible, !Var$1__get_Value(visible));
			}), Html_text_5106B011(() => Var$1__get_Value(visible) ? "Hide the panel" : "Show the panel")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				Var$1__set_Value_2B595(mode, !Var$1__get_Value(mode));
			}), Html_text_Z721C83C5("Flip the if/else")])),
			readout("built", () => int32ToString(Var$1__get_Value(mounts))),
			readout("disposed", () => int32ToString(Var$1__get_Value(unmounts)))
		])),
		Html_show_Z1F1C6A69(visible, panel),
		Html_show_Z72407DE3(mode, () => Html_p_Z721C83C5("the TRUE branch is mounted"), () => Html_p_Z721C83C5("the FALSE branch is mounted"))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Show.fs.js.map