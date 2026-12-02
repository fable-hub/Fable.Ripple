import { equals, physicalHash } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Record, Union } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { ofArray } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import { attr_custom_1B55B38A, attr_custom_Z384F8060, attr_id_Z721C83C5 } from "../Fable.Ripple.Dom/Attributes.fs.js";
import { Html_fragment_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../Fable.Ripple.Dom/Html.fs.js";
import { on_submit_6763566 } from "../Fable.Ripple.Dom/Events.fs.js";
import { ErrorVisibility_create } from "../Fable.Ripple.Form/Types.fs.js";
import { renderContext as renderContext$1, whenSettled as whenSettled$1 } from "../Fable.Ripple.Form/Base.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/View.fs.js
var State = class State extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Idle",
			"Loading",
			"ReadOnly",
			"Error",
			"Success"
		];
	}
	static Idle = new State(0, []);
	static Loading = new State(1, []);
	static ReadOnly = new State(2, []);
};
var Action = class extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return ["SubmitOnly", "Custom"];
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
function errorVisibility() {
	return ErrorVisibility_create();
}
var ViewConfig$1 = class extends Record {
	constructor(OnSubmit, State, ErrorVisibility, Action, Validation) {
		super();
		this.OnSubmit = OnSubmit;
		this.State = State;
		this.ErrorVisibility = ErrorVisibility;
		this.Action = Action;
		this.Validation = Validation;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
function errorToString(error) {
	switch (error.tag) {
		case 1: return error.fields[0];
		case 2: return error.fields[0];
		default: return "This field is required";
	}
}
/**
* External errors are shown as soon as they exist, the others once the view asks for them.
*/
function shownError(config, unitVar) {
	const matchValue = config.Error.Value;
	let matchResult, error_1, error_2;
	if (matchValue != null) if (matchValue.tag === 2) {
		matchResult = 0;
		error_1 = matchValue.fields[0];
	} else if (config.ShowError()) {
		matchResult = 1;
		error_2 = matchValue;
	} else matchResult = 2;
	else matchResult = 2;
	switch (matchResult) {
		case 0: return error_1;
		case 1: return errorToString(error_2);
		default: return;
	}
}
function labelText(label, config) {
	const matchValue = config.Label;
	if (matchValue == null) return Html_text_Z721C83C5(label);
	else return Html_text_5106B011(matchValue);
}
function helpId(config) {
	return config.Id + "-help";
}
/**
* `id`, `aria-invalid` and `aria-describedby` for the element the field's label points to.
*/
function controlAttributes(config) {
	return Html_fragment_Z714D7FBE(ofArray([
		attr_id_Z721C83C5(config.Id),
		attr_custom_Z384F8060("aria-describedby", helpId(config)),
		attr_custom_1B55B38A("aria-invalid", () => shownError(config, void 0) != null ? "true" : "false")
	]));
}
function renderContext(renderItems, config) {
	return renderContext$1(renderItems, config.ErrorVisibility, config.Validation, () => equals(Var$1__get_Value(config.State), State.Loading), () => equals(Var$1__get_Value(config.State), State.ReadOnly));
}
function whenSettled(validating, action) {
	whenSettled$1(validating, action);
}
function focusFirstInvalid(formElement) {
	setTimeout(() => {
		let option_3;
		const option_1 = formElement;
		if (option_1 != null) option_3 = option_1.querySelector("[aria-invalid=true]");
		else option_3 = void 0;
		if (option_3 != null) option_3.focus();
	}, 0);
}
/**
* The `submit` handler of a renderer's `<form>`: submits, or shows every error and focuses the first.
*/
function onSubmit(config, form, formElement) {
	return on_submit_6763566((ev) => {
		ev.stopPropagation();
		ev.preventDefault();
		if (!equals(Var$1__Peek(config.State), State.Loading)) whenSettled$1(form.Validating, () => {
			const matchValue = form.Result.Peek();
			if (matchValue.tag === 1) {
				Var$1__set_Value_2B595(config.ErrorVisibility.ShowAllErrors, true);
				focusFirstInvalid(formElement());
			} else {
				const output = matchValue.fields[0];
				config.OnSubmit(output);
			}
		});
	});
}
//#endregion
export { Action, State, ViewConfig$1, controlAttributes, errorToString, errorVisibility, focusFirstInvalid, helpId, labelText, onSubmit, renderContext, shownError, whenSettled };

//# sourceMappingURL=View.fs.js.map