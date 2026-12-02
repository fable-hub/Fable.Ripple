import { Record } from "../../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { append, delay, empty, singleton, toList } from "../../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { attr_bindValue_Z5BF31D29, attr_className_Z721C83C5, attr_disabled_233A5940, attr_readOnly_233A5940, attr_rows_Z524259A4 } from "../../Fable.Ripple.Dom/Attributes.fs.js";
import { Html_textarea_Z714D7FBE } from "../../Fable.Ripple.Dom/Html.fs.js";
import { on_blur_41BEA0AA } from "../../Fable.Ripple.Dom/Events.fs.js";
import { controlAttributes } from "../View.fs.js";
import { autoFocus, isInvalid, placeholder, withLabelAndError } from "../PlainView.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/Fields/TextareaField.fs.js
var TextareaFieldModule_Attributes = class extends Record {
	constructor(FieldId, Label, Placeholder, AutoFocus, Rows, Cols) {
		super();
		this.FieldId = FieldId;
		this.Label = Label;
		this.Placeholder = Placeholder;
		this.AutoFocus = AutoFocus;
		this.Rows = Rows;
		this.Cols = Cols;
	}
	GetFieldId() {
		return this.FieldId;
	}
};
function TextareaFieldModule_render(config) {
	return withLabelAndError(config.Attributes.Label, config, Html_textarea_Z714D7FBE(toList(delay(() => append(singleton(controlAttributes(config)), delay(() => append(singleton(attr_className_Z721C83C5("rf-input rf-textarea")), delay(() => append(singleton(attr_bindValue_Z5BF31D29(config.Value)), delay(() => append(singleton(on_blur_41BEA0AA((_arg) => {
		config.OnBlur();
	})), delay(() => append(singleton(attr_disabled_233A5940(config.Disabled)), delay(() => append(singleton(attr_readOnly_233A5940(config.ReadOnly)), delay(() => append(singleton(isInvalid(config)), delay(() => append(singleton(autoFocus(config.Attributes.AutoFocus)), delay(() => append(singleton(placeholder(config.Attributes.Placeholder)), delay(() => {
		const matchValue = config.Attributes.Rows;
		if (matchValue == null) return empty();
		else return singleton(attr_rows_Z524259A4(matchValue | 0));
	}))))))))))))))))))))));
}
function TextareaField_create_Z721C83C5(fieldId) {
	return new TextareaFieldModule_Attributes(fieldId, "", void 0, false, void 0, void 0);
}
function TextareaField_withLabel(label, attributes) {
	return new TextareaFieldModule_Attributes(attributes.FieldId, label, attributes.Placeholder, attributes.AutoFocus, attributes.Rows, attributes.Cols);
}
//#endregion
export { TextareaFieldModule_Attributes, TextareaFieldModule_render, TextareaField_create_Z721C83C5, TextareaField_withLabel };

//# sourceMappingURL=TextareaField.fs.js.map