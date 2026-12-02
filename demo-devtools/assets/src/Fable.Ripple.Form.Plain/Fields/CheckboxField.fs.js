import { Record } from "../../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { ofArray } from "../../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__set_Value_2B595 } from "../../Fable.Ripple/Types.fs.js";
import { attr_checked$0027_Z31F02BA3, attr_className_Z721C83C5, attr_disabled_233A5940, attr_id_Z721C83C5, attr_type$0027_Z721C83C5 } from "../../Fable.Ripple.Dom/Attributes.fs.js";
import { Html_div_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_text_Z721C83C5 } from "../../Fable.Ripple.Dom/Html.fs.js";
import { on_blur_41BEA0AA, on_checkedChange_50F94480 } from "../../Fable.Ripple.Dom/Events.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/Fields/CheckboxField.fs.js
var CheckboxFieldModule_Attributes = class extends Record {
	constructor(FieldId, Text$) {
		super();
		this.FieldId = FieldId;
		this.Text = Text$;
	}
	GetFieldId() {
		return this.FieldId;
	}
};
function CheckboxFieldModule_render(config) {
	return Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rf-field"), Html_label_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rf-checkbox"),
		Html_input_Z714D7FBE(ofArray([
			attr_id_Z721C83C5(config.Id),
			attr_type$0027_Z721C83C5("checkbox"),
			attr_checked$0027_Z31F02BA3(config.Value),
			on_checkedChange_50F94480((isChecked) => {
				if (!config.ReadOnly()) Var$1__set_Value_2B595(config.Value, isChecked);
			}),
			on_blur_41BEA0AA((_arg) => {
				config.OnBlur();
			}),
			attr_disabled_233A5940(config.Disabled)
		])),
		Html_text_Z721C83C5(config.Attributes.Text)
	]))]));
}
function CheckboxField_create_Z721C83C5(fieldId) {
	return new CheckboxFieldModule_Attributes(fieldId, "");
}
function CheckboxField_withText(text, attributes) {
	return new CheckboxFieldModule_Attributes(attributes.FieldId, text);
}
//#endregion
export { CheckboxFieldModule_Attributes, CheckboxFieldModule_render, CheckboxField_create_Z721C83C5, CheckboxField_withText };

//# sourceMappingURL=CheckboxField.fs.js.map