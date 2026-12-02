import { Record, Union } from "../../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { ofArray } from "../../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { autoFocus, placeholder, textLike } from "../PlainView.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/Fields/TextField.fs.js
var TextFieldModule_SpellCheck = class TextFieldModule_SpellCheck extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Default",
			"True",
			"False"
		];
	}
	static Default = new TextFieldModule_SpellCheck(0, []);
	static True = new TextFieldModule_SpellCheck(1, []);
	static False = new TextFieldModule_SpellCheck(2, []);
};
var TextFieldModule_Attributes = class extends Record {
	constructor(FieldId, Label, Placeholder, AutoComplete, SpellCheck, AutoFocus) {
		super();
		this.FieldId = FieldId;
		this.Label = Label;
		this.Placeholder = Placeholder;
		this.AutoComplete = AutoComplete;
		this.SpellCheck = SpellCheck;
		this.AutoFocus = AutoFocus;
	}
	GetFieldId() {
		return this.FieldId;
	}
};
function TextFieldModule_render(config) {
	return textLike("text", config.Attributes.Label, ofArray([autoFocus(config.Attributes.AutoFocus), placeholder(config.Attributes.Placeholder)]), config);
}
function TextField_create_Z721C83C5(fieldId) {
	return new TextFieldModule_Attributes(fieldId, "", void 0, void 0, TextFieldModule_SpellCheck.Default, false);
}
function TextField_withLabel(label, attributes) {
	return new TextFieldModule_Attributes(attributes.FieldId, label, attributes.Placeholder, attributes.AutoComplete, attributes.SpellCheck, attributes.AutoFocus);
}
//#endregion
export { TextFieldModule_Attributes, TextFieldModule_SpellCheck, TextFieldModule_render, TextField_create_Z721C83C5, TextField_withLabel };

//# sourceMappingURL=TextField.fs.js.map