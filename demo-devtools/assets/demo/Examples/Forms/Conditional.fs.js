import { concat } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../../fable_modules/fable-library-js.5.28.0/Option.js";
import { ofArray } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Stack_stack, Try_observe } from "../Components.fs.js";
import { FSharpResult$2 } from "../../fable_modules/fable-library-js.5.28.0/Result.js";
import { Field_create, Validation } from "../../../src/Fable.Ripple.Form/Types.fs.js";
import { Action, State, ViewConfig$1, errorVisibility } from "../../../src/Fable.Ripple.Form.Plain/View.fs.js";
import { TextField_create_Z721C83C5, TextField_withLabel } from "../../../src/Fable.Ripple.Form.Plain/Fields/TextField.fs.js";
import { TextareaField_create_Z721C83C5, TextareaField_withLabel } from "../../../src/Fable.Ripple.Form.Plain/Fields/TextareaField.fs.js";
import { CheckboxField_create_Z721C83C5, CheckboxField_withText } from "../../../src/Fable.Ripple.Form.Plain/Fields/CheckboxField.fs.js";
import { View_asHtml, append, checkboxField, disableIf, map, optional, showIf, succeed, textField, textareaField } from "../../../src/Fable.Ripple.Form.Plain/Form.fs.js";
//#region Examples/Forms/Conditional.fs.js
function render() {
	const hasPet = Var_create(false);
	const petName = Var_create("");
	const locked = Var_create(false);
	const notes = Var_create("");
	let form_4;
	let currentForm_3;
	let currentForm_2;
	let currentForm_1;
	const currentForm = succeed((_arg) => ((petName_1) => ((_arg_1) => ((notes_1) => {
		if (petName_1 == null) return concat("no pet, ", notes_1);
		else return concat(petName_1, ", ", notes_1);
	}))));
	currentForm_1 = append(checkboxField(Field_create(hasPet, (ResultValue) => new FSharpResult$2(0, [ResultValue]), CheckboxField_withText("I have a pet", CheckboxField_create_Z721C83C5("has-pet")))), currentForm);
	currentForm_2 = append(showIf(() => Var$1__get_Value(hasPet), textField(Field_create(petName, (ResultValue_1) => new FSharpResult$2(0, [ResultValue_1]), TextField_withLabel("Its name", TextField_create_Z721C83C5("pet-name"))))), currentForm_1);
	currentForm_3 = append(checkboxField(Field_create(locked, (ResultValue_2) => new FSharpResult$2(0, [ResultValue_2]), CheckboxField_withText("Lock the notes", CheckboxField_create_Z721C83C5("locked")))), currentForm_2);
	form_4 = append(disableIf(() => Var$1__get_Value(locked), map((option) => defaultArg(option, "no notes"), optional(textareaField(Field_create(notes, (ResultValue_3) => new FSharpResult$2(0, [ResultValue_3]), TextareaField_withLabel("Notes", TextareaField_create_Z721C83C5("notes"))))))), currentForm_3);
	const state = Var_create(State.Idle);
	return Stack_stack(ofArray([Try_observe("Tick the pet box: a required field appears. Untick it: the field goes and the form is valid again. Tick it once more: the name is back."), View_asHtml(new ViewConfig$1((summary) => {
		Var$1__set_Value_2B595(state, new State(4, [summary]));
	}, state, errorVisibility(), new Action(0, ["Submit"]), Validation.ValidateOnSubmit), form_4)]));
}
//#endregion
export { render };

//# sourceMappingURL=Conditional.fs.js.map