import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { interpolate } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Stack_stack, Try_observe } from "../Components.fs.js";
import { FSharpResult$2 } from "../../fable_modules/fable-library-js.5.28.0/Result.js";
import { Field_create, Validation } from "../../../src/Fable.Ripple.Form/Types.fs.js";
import { State } from "../../../src/Fable.Ripple.Form.Plain/View.fs.js";
import { TextField_create_Z721C83C5, TextField_withLabel } from "../../../src/Fable.Ripple.Form.Plain/Fields/TextField.fs.js";
import { CheckboxField_create_Z721C83C5, CheckboxField_withText } from "../../../src/Fable.Ripple.Form.Plain/Fields/CheckboxField.fs.js";
import { append, checkboxField, succeed, textField } from "../../../src/Fable.Ripple.Form.Plain/Form.fs.js";
import { Wizard_step, Wizard_stepIf, Wizard_succeed } from "../../../src/Fable.Ripple.Form/Wizard.fs.js";
import { Config$1, asHtml } from "../../../src/Fable.Ripple.Form.Plain/WizardView.fs.js";
//#region Examples/Forms/Wizard.fs.js
var Registration = class extends Record {
	constructor(Email, Company, Newsletter) {
		super();
		this.Email = Email;
		this.Company = Company;
		this.Newsletter = Newsletter;
	}
};
function render() {
	const email = Var_create("");
	const isCompany = Var_create(false);
	const company = Var_create("");
	const newsletter = Var_create(false);
	let account;
	let currentForm_1;
	const currentForm = succeed((email_1) => ((_arg) => email_1));
	currentForm_1 = append(textField(Field_create(email, (value_1) => {
		if (value_1.indexOf("@") >= 0) return new FSharpResult$2(0, [value_1]);
		else return new FSharpResult$2(1, ["An email needs an @"]);
	}, TextField_withLabel("Email", TextField_create_Z721C83C5("email")))), currentForm);
	account = append(checkboxField(Field_create(isCompany, (ResultValue) => new FSharpResult$2(0, [ResultValue]), CheckboxField_withText("This is a company account", CheckboxField_create_Z721C83C5("is-company")))), currentForm_1);
	const companyStep = textField(Field_create(company, (ResultValue_1) => new FSharpResult$2(0, [ResultValue_1]), TextField_withLabel("Company name", TextField_create_Z721C83C5("company"))));
	const wizard_3 = Wizard_step("Preferences", checkboxField(Field_create(newsletter, (ResultValue_2) => new FSharpResult$2(0, [ResultValue_2]), CheckboxField_withText("Send me the newsletter", CheckboxField_create_Z721C83C5("newsletter")))), Wizard_stepIf(() => Var$1__get_Value(isCompany), "Company", companyStep, Wizard_step("Account", account, Wizard_succeed((email_2) => ((company_1) => ((newsletter_1) => new Registration(email_2, company_1, newsletter_1)))))));
	const state = Var_create(State.Idle);
	return Stack_stack(ofArray([Try_observe("Tick the company box: a step appears between the two others. Next refuses to leave a step with errors; Enter in a field is Next."), asHtml(new Config$1((registration) => {
		Var$1__set_Value_2B595(state, new State(4, [`${interpolate("%A%P()", [registration])}`]));
	}, state, Validation.ValidateOnSubmit, "Back", "Next", "Register"), wizard_3)]));
}
//#endregion
export { Registration, render };

//# sourceMappingURL=Wizard.fs.js.map