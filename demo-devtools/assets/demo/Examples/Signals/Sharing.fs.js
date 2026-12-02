import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Signal, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_label_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
//#region Examples/Signals/Sharing.fs.js
var theme = Var_create("light");
var uses = Var_create(0);
var currentTheme = Var$1__get_Signal(theme);
function render() {
	return Html_fragment_Z714D7FBE(ofArray([Try_observe("Toggle the theme, open another example and come back. The theme and `writes` are where you left them, because the Var lives in a module, not in the page."), Html_div_Z714D7FBE(ofArray([
		attr_role_Z721C83C5("group"),
		Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
			Var$1__set_Value_2B595(theme, Var$1__get_Value(theme) === "light" ? "dark" : "light");
			Var$1__set_Value_2B595(uses, Var$1__get_Value(uses) + 1 | 0);
		}), Html_text_Z721C83C5("Toggle the shared theme")])),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("theme"), Base_createElement("output", singleton(Html_text_5106B011(() => currentTheme.Value || "")))])),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("writes"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(uses.Value))))]))
	]))]));
}
//#endregion
export { render };

//# sourceMappingURL=Sharing.fs.js.map