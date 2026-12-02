import { Record } from "../../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { append, delay, empty, singleton, toList } from "../../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { attr_autoComplete_Z721C83C5 } from "../../Fable.Ripple.Dom/Attributes.fs.js";
import { autoFocus, placeholder, textLike } from "../PlainView.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/Fields/EmailField.fs.js
var EmailFieldModule_Attributes = class extends Record {
	constructor(FieldId, Label, Placeholder, AutoComplete, AutoFocus) {
		super();
		this.FieldId = FieldId;
		this.Label = Label;
		this.Placeholder = Placeholder;
		this.AutoComplete = AutoComplete;
		this.AutoFocus = AutoFocus;
	}
	GetFieldId() {
		return this.FieldId;
	}
};
function EmailFieldModule_render(config) {
	return textLike("email", config.Attributes.Label, toList(delay(() => append(singleton(autoFocus(config.Attributes.AutoFocus)), delay(() => append(singleton(placeholder(config.Attributes.Placeholder)), delay(() => {
		const matchValue = config.Attributes.AutoComplete;
		if (matchValue == null) return empty();
		else return singleton(attr_autoComplete_Z721C83C5(matchValue));
	})))))), config);
}
function EmailField_create_Z721C83C5(fieldId) {
	return new EmailFieldModule_Attributes(fieldId, "", void 0, void 0, false);
}
function EmailField_withLabel(label, attributes) {
	return new EmailFieldModule_Attributes(attributes.FieldId, label, attributes.Placeholder, attributes.AutoComplete, attributes.AutoFocus);
}
//#endregion
export { EmailFieldModule_Attributes, EmailFieldModule_render, EmailField_create_Z721C83C5, EmailField_withLabel };

//# sourceMappingURL=EmailField.fs.js.map