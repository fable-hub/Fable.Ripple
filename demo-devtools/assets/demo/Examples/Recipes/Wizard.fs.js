import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { toStringOrEmpty } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../../fable_modules/fable-library-js.5.28.0/Option.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { collect, delay, singleton as singleton$1, toList } from "../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_computed, Signal_map, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_bindChecked_5AB39E06, attr_bindValue_Z5BF31D29, attr_checked$0027_233A5940, attr_classList_ZA225E0A, attr_className_Z721C83C5, attr_custom_Z384F8060, attr_disabled_233A5940, attr_hidden_233A5940, attr_type$0027_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_p_Z714D7FBE, Html_show_Z593B4D6, Html_span_Z714D7FBE, Html_span_Z721C83C5, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_change_41EFD311, on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Button_primary_Z23F5BD83, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/Recipes/Wizard.fs.js
function render() {
	const step = Var_create(1);
	const name = Var_create("");
	const email = Var_create("");
	const plan = Var_create("free");
	const agreed = Var_create(false);
	const submitted = Var_create(void 0);
	const emailLooksReal = Signal_map((e) => {
		if (e.indexOf("@") >= 0 && e.indexOf(".") >= 0) return e.length > 5;
		else return false;
	}, email);
	const canContinue = Signal_computed(() => {
		const matchValue = Var$1__get_Value(step) | 0;
		return matchValue === 1 ? Var$1__get_Value(name).trim().length >= 2 && emailLooksReal.Value : matchValue === 2 ? Var$1__get_Value(plan) !== "" : Var$1__get_Value(agreed);
	});
	const goto = (n) => {
		if (n >= 1 && n <= 3) Var$1__set_Value_2B595(step, n);
	};
	const submit = () => {
		let arg, arg_1, arg_2;
		Var$1__set_Value_2B595(submitted, (arg = Var$1__get_Value(name), arg_1 = Var$1__get_Value(email), arg_2 = Var$1__get_Value(plan), toText(printf("%s <%s> on the %s plan"))(arg)(arg_1)(arg_2)));
	};
	const stepDot = (n_1, label) => Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("wizard-step"),
		attr_classList_ZA225E0A(() => singleton(["is-current", Var$1__get_Value(step) === n_1])),
		attr_classList_ZA225E0A(() => singleton(["is-done", Var$1__get_Value(step) > n_1])),
		Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("probe-label"), Html_text_Z721C83C5(toText(printf("%d"))(n_1))])),
		Html_span_Z721C83C5(label)
	]));
	return Stack_stack(ofArray([
		Try_observe("Type a bad email and try to continue: the step will not let you. Fix it, go on, then come back. Your answers are still there, because they live in the wizard, not in the step."),
		Row_row(ofArray([
			stepDot(1, "Details"),
			stepDot(2, "Plan"),
			stepDot(3, "Confirm")
		])),
		Html_show_Z593B4D6(() => Var$1__get_Value(step) === 1, () => Stack_stack(ofArray([
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("name "), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(name)))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("email "), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(email)))])),
			Html_show_Z593B4D6(() => Var$1__get_Value(email) !== "" && !emailLooksReal.Value, () => Html_p_Z714D7FBE(ofArray([attr_className_Z721C83C5("error"), Html_text_Z721C83C5("that does not look like an email address")])))
		]))),
		Html_show_Z593B4D6(() => Var$1__get_Value(step) === 2, () => Row_row(toList(delay(() => collect((matchValue_1) => {
			const value = matchValue_1[0];
			const label_1 = matchValue_1[1];
			return singleton$1(Html_label_Z714D7FBE(ofArray([Html_input_Z714D7FBE(ofArray([
				attr_type$0027_Z721C83C5("radio"),
				attr_custom_Z384F8060("name", "plan"),
				attr_checked$0027_233A5940(() => Var$1__get_Value(plan) === value),
				on_change_41EFD311((_arg) => {
					Var$1__set_Value_2B595(plan, value);
				})
			])), Html_text_Z721C83C5(label_1)])));
		}, [
			["free", "Free"],
			["pro", "Pro"],
			["team", "Team"]
		]))))),
		Html_show_Z593B4D6(() => Var$1__get_Value(step) === 3, () => Stack_stack(ofArray([Html_p_Z714D7FBE(singleton(Html_text_5106B011(() => {
			const arg_4 = Var$1__get_Value(name);
			const arg_5 = Var$1__get_Value(email);
			const arg_6 = Var$1__get_Value(plan);
			return toText(printf("%s <%s> on the %s plan"))(arg_4)(arg_5)(arg_6);
		}))), Html_label_Z714D7FBE(ofArray([Html_input_Z714D7FBE(ofArray([attr_type$0027_Z721C83C5("checkbox"), attr_bindChecked_5AB39E06(agreed)])), Html_text_Z721C83C5("I agree to the terms")]))]))),
		Row_row(ofArray([
			Html_button_Z714D7FBE(ofArray([
				attr_disabled_233A5940(() => Var$1__get_Value(step) <= 1),
				on_click_2527B487((_arg_1) => {
					goto(Var$1__get_Value(step) - 1 | 0);
				}),
				Html_text_Z721C83C5("Back")
			])),
			Button_primary_Z23F5BD83("Continue", (_arg_2) => {
				goto(Var$1__get_Value(step) + 1 | 0);
			}, singleton(attr_disabled_233A5940(() => !canContinue.Value ? true : Var$1__get_Value(step) === 3))),
			Button_primary_Z23F5BD83("Submit", (_arg_3) => {
				submit();
			}, ofArray([attr_hidden_233A5940(() => Var$1__get_Value(step) !== 3), attr_disabled_233A5940(() => !canContinue.Value)])),
			readout("step", () => int32ToString(Var$1__get_Value(step))),
			readout("can continue", () => toStringOrEmpty(canContinue.Value))
		])),
		Html_show_Z593B4D6(() => Var$1__get_Value(submitted) != null, () => Html_p_Z714D7FBE(singleton(Html_text_5106B011(() => "Submitted: " + defaultArg(Var$1__get_Value(submitted), "")))))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Wizard.fs.js.map