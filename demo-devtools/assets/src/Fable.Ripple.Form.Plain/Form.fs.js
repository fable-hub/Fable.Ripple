import { isNullOrEmpty } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { andThen as andThen$1, append as append$1, commit as commit$1, disableIf as disableIf$1, field, isDirty as isDirty$1, load as load$1, map as map$1, optional as optional$1, reset as reset$1, showIf as showIf$1, succeed as succeed$1, validateAsync as validateAsync$1, withLabel as withLabel$1, wrap } from "../Fable.Ripple.Form/Base.fs.js";
import { asHtml, section as section$1 } from "./PlainView.fs.js";
import { TextFieldModule_render } from "./Fields/TextField.fs.js";
import { EmailFieldModule_render } from "./Fields/EmailField.fs.js";
import { PasswordFieldModule_render } from "./Fields/PasswordField.fs.js";
import "./Fields/NumberField.fs.js";
import { TextareaFieldModule_render } from "./Fields/TextareaField.fs.js";
import { CheckboxFieldModule_render } from "./Fields/CheckboxField.fs.js";
import { SelectFieldModule_render } from "./Fields/SelectField.fs.js";
import "./Fields/RadioField.fs.js";
import { FormListModule_form, FormListModule_render } from "./Fields/FormList.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/Form.fs.js
function View_asHtml(config, form) {
	return asHtml(config, form);
}
function succeed(output) {
	return succeed$1(output);
}
function append(newForm, currentForm) {
	return append$1(newForm, currentForm);
}
function map(fn, form) {
	return map$1(fn, form);
}
function andThen(child, parent) {
	return andThen$1(child, parent);
}
function optional(form) {
	return optional$1(form);
}
function disableIf(condition, form) {
	return disableIf$1(condition, form);
}
function withLabel(label, form) {
	return withLabel$1(label, form);
}
function reset(form) {
	reset$1(form);
}
function commit(form) {
	commit$1(form);
}
function load(values, form, data) {
	load$1(values, form, data);
}
function isDirty(form) {
	return () => isDirty$1(form, void 0);
}
/**
* Wraps the fields in a `fieldset` with `title` as its legend.
*/
function section(title, form) {
	return wrap((context, items) => section$1(title, context, items), form);
}
function validateAsync(debounceMs, check, form) {
	return validateAsync$1(debounceMs, check, form);
}
function textField(config) {
	return field(isNullOrEmpty, TextFieldModule_render, config);
}
function emailField(config) {
	return field(isNullOrEmpty, EmailFieldModule_render, config);
}
function passwordField(config) {
	return field(isNullOrEmpty, PasswordFieldModule_render, config);
}
function textareaField(config) {
	return field(isNullOrEmpty, TextareaFieldModule_render, config);
}
function checkboxField(config) {
	return field((_arg) => false, CheckboxFieldModule_render, config);
}
function selectField(config) {
	return field((value) => value == null, SelectFieldModule_render, config);
}
/**
* Shows the form while `condition` holds; `Ok None` and no errors otherwise.
*/
function showIf(condition, form) {
	return showIf$1(condition, form);
}
/**
* One form per item, with the list's label and buttons from `attributes`.
*/
function list(config, elementFor, attributes) {
	return FormListModule_form(attributes.FieldId, (context, config_1) => FormListModule_render(attributes, context, config_1), config, elementFor);
}
//#endregion
export { View_asHtml, andThen, append, checkboxField, commit, disableIf, emailField, isDirty, list, load, map, optional, passwordField, reset, section, selectField, showIf, succeed, textField, textareaField, validateAsync, withLabel };

//# sourceMappingURL=Form.fs.js.map