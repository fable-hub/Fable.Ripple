import { equals, int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Union } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_onCleanup, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_custom_1B55B38A, attr_placeholder_Z721C83C5, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_dynamic_70E9CA6A, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_input_Z714D7FBE, Html_p_Z714D7FBE, Html_switchWith_33B7F5DC, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/ControlFlow/Switch.fs.js
var Tab = class Tab extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return ["Profile", "Settings"];
	}
	static Profile = new Tab(0, []);
	static Settings = new Tab(1, []);
};
function title(_arg) {
	if (_arg.tag === 1) return "Settings";
	else return "Profile";
}
function render() {
	const tab = Var_create(Tab.Profile);
	const seconds = Var_create(0);
	const timer = setInterval(() => {
		Var$1__set_Value_2B595(seconds, Var$1__get_Value(seconds) + 1 | 0);
	}, 1e3) | 0;
	Signal_onCleanup(() => {
		clearInterval(timer);
	});
	const dynamicBuilds = Var_create(0);
	const switchBuilds = Var_create(0);
	const tabButton = (target) => Html_button_Z714D7FBE(ofArray([
		attr_custom_1B55B38A("aria-current", () => equals(Var$1__get_Value(tab), target) ? "true" : "false"),
		on_click_2527B487((_arg) => {
			Var$1__set_Value_2B595(tab, target);
		}),
		Html_text_Z721C83C5(title(target))
	]));
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Type in both boxes and wait a second. The left box empties on every tick, because its `Html.dynamic` body reads `seconds`. The right box keeps your text: `Html.switch` rebuilds only when `tab` changes, and the clock updates in place."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			tabButton(Tab.Profile),
			tabButton(Tab.Settings)
		])),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("Html.dynamic"),
			Html_dynamic_70E9CA6A(() => {
				let arg;
				Var$1__set_Value_2B595(dynamicBuilds, Var$1__Peek(dynamicBuilds) + 1 | 0);
				const current = Var$1__get_Value(tab);
				const s = Var$1__get_Value(seconds) | 0;
				return Html_div_Z714D7FBE(ofArray([Html_p_Z714D7FBE(singleton(Html_text_Z721C83C5((arg = title(current), toText(printf("%s tab, %d s since the page opened"))(arg)(s))))), Html_input_Z714D7FBE(singleton(attr_placeholder_Z721C83C5("Type here")))]));
			}),
			readout("rebuilds", () => int32ToString(Var$1__get_Value(dynamicBuilds)))
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("Html.switch"),
			Html_switchWith_33B7F5DC(() => tab.Value, (current_1) => {
				Var$1__set_Value_2B595(switchBuilds, Var$1__get_Value(switchBuilds) + 1 | 0);
				return Html_div_Z714D7FBE(ofArray([Html_p_Z714D7FBE(singleton(Html_text_5106B011(() => {
					const arg_2 = title(current_1);
					const arg_3 = Var$1__get_Value(seconds) | 0;
					return toText(printf("%s tab, %d s since the page opened"))(arg_2)(arg_3);
				}))), Html_input_Z714D7FBE(singleton(attr_placeholder_Z721C83C5("Type here")))]));
			}),
			readout("rebuilds", () => int32ToString(Var$1__get_Value(switchBuilds)))
		]))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Switch.fs.js.map