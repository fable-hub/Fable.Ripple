import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { concat } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_disabled_233A5940, attr_type$0027_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_p_Z714D7FBE, Html_text_5106B011 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { Button_action_Z23F5BD83, Button_primary_Z23F5BD83, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { FSharpResult$2 } from "../../fable_modules/fable-library-js.5.28.0/Result.js";
import { ErrorVisibility__Reset, Field_create, FormValues$1, Validation } from "../../../src/Fable.Ripple.Form/Types.fs.js";
import { Action, State, ViewConfig$1, errorVisibility } from "../../../src/Fable.Ripple.Form.Plain/View.fs.js";
import { TextField_create_Z721C83C5, TextField_withLabel } from "../../../src/Fable.Ripple.Form.Plain/Fields/TextField.fs.js";
import { View_asHtml, append, commit, isDirty, load, reset, succeed, textField } from "../../../src/Fable.Ripple.Form.Plain/Form.fs.js";
//#region Examples/Forms/FormState.fs.js
var Profile = class extends Record {
	constructor(Name, City) {
		super();
		this.Name = Name;
		this.City = City;
	}
};
function render() {
	const name = Var_create("Ada");
	const city = Var_create("London");
	let form;
	let currentForm_1;
	const currentForm = succeed((name_1) => ((city_1) => new Profile(name_1, city_1)));
	currentForm_1 = append(textField(Field_create(name, (ResultValue) => new FSharpResult$2(0, [ResultValue]), TextField_withLabel("Name", TextField_create_Z721C83C5("name")))), currentForm);
	form = append(textField(Field_create(city, (ResultValue_1) => new FSharpResult$2(0, [ResultValue_1]), TextField_withLabel("City", TextField_create_Z721C83C5("city")))), currentForm_1);
	const values = new FormValues$1(() => new Profile(Var$1__get_Value(name), Var$1__get_Value(city)), (profile) => {
		Var$1__set_Value_2B595(name, profile.Name);
		Var$1__set_Value_2B595(city, profile.City);
	});
	const state = Var_create(State.Idle);
	const errors = errorVisibility();
	return Stack_stack(ofArray([
		Try_observe("Edit a field: Save and Reset light up. Reset puts the text back. Save commits, so the form is clean again with the new values. Load writes a record and commits with it, for values that are already saved."),
		View_asHtml(new ViewConfig$1((profile_1) => {
			commit(form);
			Var$1__set_Value_2B595(state, new State(4, [concat("Saved ", profile_1.Name, " in ", profile_1.City)]));
		}, state, errors, new Action(1, [(_arg) => Row_row(ofArray([
			Button_primary_Z23F5BD83("Save", (value_2) => {}, ofArray([attr_type$0027_Z721C83C5("submit"), attr_disabled_233A5940(() => !isDirty(form)())])),
			Button_action_Z23F5BD83("Reset", (_arg_1) => {
				reset(form);
				ErrorVisibility__Reset(errors);
			}, ofArray([attr_type$0027_Z721C83C5("button"), attr_disabled_233A5940(() => !isDirty(form)())])),
			Button_action_Z23F5BD83("Load Grace", (_arg_2) => {
				load(values, form, new Profile("Grace", "New York"));
			}, singleton(attr_type$0027_Z721C83C5("button")))
		]))]), Validation.ValidateOnSubmit), form),
		Html_p_Z714D7FBE(singleton(Html_text_5106B011(() => isDirty(form)() ? "unsaved changes" : "clean")))
	]));
}
//#endregion
export { Profile, render };

//# sourceMappingURL=FormState.fs.js.map