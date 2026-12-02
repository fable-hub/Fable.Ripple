import { Record } from "../../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { empty, ofArray, tryFind } from "../../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, map, singleton, toList } from "../../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../Fable.Ripple/Types.fs.js";
import { attr_className_Z721C83C5, attr_disabled_233A5940, attr_disabled_Z1FBCCD16, attr_value_5106B011, attr_value_Z721C83C5 } from "../../Fable.Ripple.Dom/Attributes.fs.js";
import { Html_get_none, Html_option_Z714D7FBE, Html_select_Z714D7FBE, Html_text_Z721C83C5 } from "../../Fable.Ripple.Dom/Html.fs.js";
import { on_blur_41BEA0AA, on_change_41EFD311 } from "../../Fable.Ripple.Dom/Events.fs.js";
import { controlAttributes } from "../View.fs.js";
import { autoFocus, isInvalid, withLabelAndError } from "../PlainView.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/Fields/SelectField.fs.js
var SelectFieldModule_Attributes = class extends Record {
	constructor(FieldId, Label, Placeholder, Options, AutoFocus) {
		super();
		this.FieldId = FieldId;
		this.Label = Label;
		this.Placeholder = Placeholder;
		this.Options = Options;
		this.AutoFocus = AutoFocus;
	}
	GetFieldId() {
		return this.FieldId;
	}
};
function SelectFieldModule_render(config) {
	return withLabelAndError(config.Attributes.Label, config, Html_select_Z714D7FBE(toList(delay(() => append(singleton(controlAttributes(config)), delay(() => append(singleton(attr_className_Z721C83C5("rf-input rf-select")), delay(() => append(singleton(attr_disabled_233A5940(config.Disabled)), delay(() => append(singleton(isInvalid(config)), delay(() => append(singleton(autoFocus(config.Attributes.AutoFocus)), delay(() => append(singleton(on_change_41EFD311((key) => {
		Var$1__set_Value_2B595(config.Value, tryFind((optionItem) => optionItem.Key === key, config.Attributes.Options));
	})), delay(() => append(singleton(on_blur_41BEA0AA((_arg) => {
		config.OnBlur();
	})), delay(() => {
		let matchValue, placeholder;
		return append((matchValue = config.Attributes.Placeholder, matchValue == null ? singleton(Html_get_none()) : (placeholder = matchValue, singleton(Html_option_Z714D7FBE(ofArray([
			attr_disabled_Z1FBCCD16(true),
			attr_value_Z721C83C5(""),
			Html_text_Z721C83C5(placeholder)
		]))))), delay(() => append(map((optionItem_1) => Html_option_Z714D7FBE(ofArray([attr_value_Z721C83C5(optionItem_1.Key), Html_text_Z721C83C5(optionItem_1.Text)])), config.Attributes.Options), delay(() => singleton(attr_value_5106B011(() => {
			const matchValue_1 = Var$1__get_Value(config.Value);
			if (matchValue_1 == null) return "";
			else return matchValue_1.Key;
		}))))));
	}))))))))))))))))));
}
function SelectField_create_Z721C83C5(fieldId) {
	return new SelectFieldModule_Attributes(fieldId, "", void 0, empty(), false);
}
function SelectField_withLabel(label, attributes) {
	return new SelectFieldModule_Attributes(attributes.FieldId, label, attributes.Placeholder, attributes.Options, attributes.AutoFocus);
}
function SelectField_withPlaceholder(placeholder, attributes) {
	return new SelectFieldModule_Attributes(attributes.FieldId, attributes.Label, placeholder, attributes.Options, attributes.AutoFocus);
}
function SelectField_withOptions(options, attributes) {
	return new SelectFieldModule_Attributes(attributes.FieldId, attributes.Label, attributes.Placeholder, options, attributes.AutoFocus);
}
//#endregion
export { SelectFieldModule_Attributes, SelectFieldModule_render, SelectField_create_Z721C83C5, SelectField_withLabel, SelectField_withOptions, SelectField_withPlaceholder };

//# sourceMappingURL=SelectField.fs.js.map