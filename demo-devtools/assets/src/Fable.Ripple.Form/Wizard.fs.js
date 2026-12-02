import { physicalHash } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { append, empty, singleton } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import "../Fable.Ripple/Types.fs.js";
import { Signal_computed } from "../Fable.Ripple/Api.fs.js";
import "./Types.fs.js";
import { append as append$1, map, showIf, succeed } from "./Base.fs.js";
//#region ../src/Fable.Ripple.Form/Wizard.fs.js
/**
* One page of a wizard: its title and its form with the output erased.
*/
var Step = class extends Record {
	constructor(Title, Form) {
		super();
		this.Title = Title;
		this.Form = Form;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* A form split into steps.
* 
* Composes like a form: <see cref="M:Fable.Ripple.Form.Wizard.succeed"/> takes the function that builds the
* output and <see cref="M:Fable.Ripple.Form.Wizard.step"/> feeds it one step at a time.
*/
var Wizard$1 = class extends Record {
	constructor(Form, Steps) {
		super();
		this.Form = Form;
		this.Steps = Steps;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* A wizard with no step whose output is <paramref name="output"/>.
*/
function Wizard_succeed(output) {
	return new Wizard$1(succeed(output), empty);
}
/**
* Appends the steps of a wizard to another one and feeds its output to the function the other one yields.
*/
function Wizard_append(inner, wizard) {
	return new Wizard$1(append$1(inner.Form, wizard.Form), () => append(wizard.Steps(), inner.Steps()));
}
/**
* A wizard made of one step.
*/
function Wizard_single(title, form) {
	const step = new Step(title, map((value) => {}, form));
	return new Wizard$1(form, () => singleton(step));
}
/**
* Appends one step and feeds its output to the function the wizard yields.
*/
function Wizard_step(title, form, wizard) {
	return Wizard_append(Wizard_single(title, form), wizard);
}
/**
* Appends a step present only while a condition holds.
* 
* The step's output is <c>None</c> while it is absent. Its fields keep their values.
*/
function Wizard_stepIf(condition, title, form, wizard) {
	const shown = Signal_computed(condition);
	return Wizard_append(new Wizard$1(showIf(() => shown.Value, form), () => shown.Value ? singleton(new Step(title, map((value) => {}, form))) : empty()), wizard);
}
//#endregion
export { Step, Wizard$1, Wizard_append, Wizard_single, Wizard_step, Wizard_stepIf, Wizard_succeed };

//# sourceMappingURL=Wizard.fs.js.map