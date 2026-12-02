import { Union } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { interpolate } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Stack_stack, Try_observe } from "../Components.fs.js";
import { FSharpResult$2 } from "../../fable_modules/fable-library-js.5.28.0/Result.js";
import { Field_create, Validation } from "../../../src/Fable.Ripple.Form/Types.fs.js";
import { Action, State, ViewConfig$1, errorVisibility } from "../../../src/Fable.Ripple.Form.Plain/View.fs.js";
import { TextField_create_Z721C83C5, TextField_withLabel } from "../../../src/Fable.Ripple.Form.Plain/Fields/TextField.fs.js";
import { SelectField_create_Z721C83C5, SelectField_withLabel, SelectField_withOptions, SelectField_withPlaceholder } from "../../../src/Fable.Ripple.Form.Plain/Fields/SelectField.fs.js";
import { View_asHtml, andThen, append, section, selectField, succeed, textField } from "../../../src/Fable.Ripple.Form.Plain/Form.fs.js";
//#region Examples/Forms/DynamicForm.fs.js
var UserType = class UserType extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return ["Student", "Teacher"];
	}
	static Student = new UserType(0, []);
	static Teacher = new UserType(1, []);
	get Key() {
		return this.tag === 1 ? "teacher" : "student";
	}
	get Text() {
		return this.tag === 1 ? "Teacher" : "Student";
	}
};
var Result = class extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return ["NewStudent", "NewTeacher"];
	}
};
function render() {
	let currentForm_2;
	const userType = Var_create(void 0);
	const name = Var_create("");
	const subject = Var_create("");
	const nameField = textField(Field_create(name, (ResultValue) => new FSharpResult$2(0, [ResultValue]), TextField_withLabel("Name", TextField_create_Z721C83C5("name"))));
	const student = section("Student", append(nameField, succeed((name_1) => new Result(0, [name_1]))));
	const teacher = section("Teacher", (currentForm_2 = append(nameField, succeed((name_2) => ((subject_1) => new Result(1, [name_2, subject_1])))), append(textField(Field_create(subject, (ResultValue_1) => new FSharpResult$2(0, [ResultValue_1]), TextField_withLabel("Subject", TextField_create_Z721C83C5("subject")))), currentForm_2)));
	const form_2 = andThen((_arg) => {
		if (_arg.tag === 1) return teacher;
		else return student;
	}, selectField(Field_create(userType, (value_3) => {
		if (value_3 == null) return new FSharpResult$2(1, ["Choose a type"]);
		else return new FSharpResult$2(0, [value_3]);
	}, SelectField_withOptions(ofArray([UserType.Student, UserType.Teacher]), SelectField_withPlaceholder("Choose", SelectField_withLabel("Type of user", SelectField_create_Z721C83C5("user-type")))))));
	const state = Var_create(State.Idle);
	return Stack_stack(ofArray([Try_observe("Pick a type, fill the name, switch to the other type and back: the name is still there. Only the section below the select is rebuilt."), View_asHtml(new ViewConfig$1((result) => {
		Var$1__set_Value_2B595(state, new State(4, [`${interpolate("%A%P()", [result])}`]));
	}, state, errorVisibility(), new Action(0, ["Create"]), Validation.ValidateOnSubmit), form_2)]));
}
//#endregion
export { Result, UserType, render };

//# sourceMappingURL=DynamicForm.fs.js.map