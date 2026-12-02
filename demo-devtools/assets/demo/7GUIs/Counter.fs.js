import { int32ToString } from "../fable_modules/fable-library-js.5.28.0/Util.js";
import { ofArray, singleton } from "../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_className_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../src/Fable.Ripple.Dom/Events.fs.js";
import { adopt, define } from "../../src/Fable.Ripple.Dom/Hmr.fs.js";
//#region 7GUIs/Counter.fs.js
var render = (() => {
	return define(import.meta.url, "render", (() => {
		const count = adopt("count", (() => Var_create(0)));
		return Html_div_Z714D7FBE(singleton(Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("row"),
			Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(count.Value)))),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(count, Var$1__get_Value(count) + 1 | 0);
			}), Html_text_Z721C83C5("Count")]))
		]))));
	}));
})();
//#endregion
export { render };

//# sourceMappingURL=Counter.fs.js.map