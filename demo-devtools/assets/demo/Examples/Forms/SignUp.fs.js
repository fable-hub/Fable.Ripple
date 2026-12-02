import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { concat } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Stack_stack, Try_observe } from "../Components.fs.js";
import { FSharpResult$2 } from "../../fable_modules/fable-library-js.5.28.0/Result.js";
import { Field_create, Validation } from "../../../src/Fable.Ripple.Form/Types.fs.js";
import { Action, State, ViewConfig$1, errorVisibility } from "../../../src/Fable.Ripple.Form.Plain/View.fs.js";
import { TextField_create_Z721C83C5, TextField_withLabel } from "../../../src/Fable.Ripple.Form.Plain/Fields/TextField.fs.js";
import { EmailField_create_Z721C83C5, EmailField_withLabel } from "../../../src/Fable.Ripple.Form.Plain/Fields/EmailField.fs.js";
import { PasswordField_create_Z721C83C5, PasswordField_withLabel } from "../../../src/Fable.Ripple.Form.Plain/Fields/PasswordField.fs.js";
import { CheckboxField_create_Z721C83C5, CheckboxField_withText } from "../../../src/Fable.Ripple.Form.Plain/Fields/CheckboxField.fs.js";
import { View_asHtml, append, checkboxField, emailField, passwordField, succeed, textField, validateAsync } from "../../../src/Fable.Ripple.Form.Plain/Form.fs.js";
import { PromiseBuilder__Delay_62FBFDE1, PromiseBuilder__Run_212F1D4B } from "../../fable_modules/Fable.Promise.3.2.1/Promise.fs.js";
import { promise } from "../../fable_modules/Fable.Promise.3.2.1/PromiseImpl.fs.js";
//#region Examples/Forms/SignUp.fs.js
var User = class extends Record {
	constructor(Email, Name, Password, Newsletter) {
		super();
		this.Email = Email;
		this.Name = Name;
		this.Password = Password;
		this.Newsletter = Newsletter;
	}
};
function render() {
	const email = Var_create("");
	const name = Var_create("");
	const password = Var_create("");
	const repeat = Var_create("");
	const newsletter = Var_create(false);
	let form_1;
	let currentForm_4;
	let currentForm_3;
	let currentForm_2;
	let currentForm_1;
	const currentForm = succeed((email_1) => ((name_1) => ((password_1) => (() => ((newsletter_1) => new User(email_1, name_1, password_1, newsletter_1))))));
	currentForm_1 = append(validateAsync(300, (value_2) => PromiseBuilder__Run_212F1D4B(promise, PromiseBuilder__Delay_62FBFDE1(promise, () => new Promise((resolve) => setTimeout(resolve, 600)).then(() => Promise.resolve(value_2 === "taken@example.com" ? new FSharpResult$2(1, ["This address is taken"]) : new FSharpResult$2(0, [void 0]))))), emailField(Field_create(email, (value_1) => {
		if (value_1.indexOf("@") >= 0) return new FSharpResult$2(0, [value_1]);
		else return new FSharpResult$2(1, ["An email needs an @"]);
	}, EmailField_withLabel("Email", EmailField_create_Z721C83C5("email"))))), currentForm);
	currentForm_2 = append(textField(Field_create(name, (value_4) => {
		if (value_4.length < 2) return new FSharpResult$2(1, ["At least 2 characters"]);
		else return new FSharpResult$2(0, [value_4]);
	}, TextField_withLabel("Name", TextField_create_Z721C83C5("name")))), currentForm_1);
	currentForm_3 = append(passwordField(Field_create(password, (value_6) => {
		if (value_6.length < 4) return new FSharpResult$2(1, ["At least 4 characters"]);
		else return new FSharpResult$2(0, [value_6]);
	}, PasswordField_withLabel("Password", PasswordField_create_Z721C83C5("password")))), currentForm_2);
	currentForm_4 = append(passwordField(Field_create(repeat, (value_8) => {
		if (value_8 === Var$1__get_Value(password)) return new FSharpResult$2(0, [void 0]);
		else return new FSharpResult$2(1, ["The passwords do not match"]);
	}, PasswordField_withLabel("Repeat password", PasswordField_create_Z721C83C5("repeat")))), currentForm_3);
	form_1 = append(checkboxField(Field_create(newsletter, (ResultValue) => new FSharpResult$2(0, [ResultValue]), CheckboxField_withText("Send me the newsletter", CheckboxField_create_Z721C83C5("newsletter")))), currentForm_4);
	const state = Var_create(State.Idle);
	return Stack_stack(ofArray([Try_observe("Submit with empty fields: every error shows and the first field gets focus. Type an email: the check runs after you stop typing. Try `taken@example.com`."), View_asHtml(new ViewConfig$1((user) => {
		Var$1__set_Value_2B595(state, new State(4, [concat("Welcome, ", user.Name, ".")]));
	}, state, errorVisibility(), new Action(0, ["Sign up"]), Validation.ValidateOnBlur), form_1)]));
}
//#endregion
export { User, render };

//# sourceMappingURL=SignUp.fs.js.map