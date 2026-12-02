import { equals } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { defaultArg } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { map, ofArray } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, empty, singleton, toList } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Signal, Var$1__get_Value } from "../Fable.Ripple/Types.fs.js";
import { attr_autoFocus_Z1FBCCD16, attr_bindValue_Z5BF31D29, attr_className_Z721C83C5, attr_disabled_233A5940, attr_htmlFor_Z721C83C5, attr_id_Z721C83C5, attr_placeholder_Z721C83C5, attr_readOnly_233A5940, attr_ref_7CBEC989, attr_toggleClass_69695ADB, attr_type$0027_Z721C83C5 } from "../Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_dynamic_70E9CA6A, Html_fieldset_Z714D7FBE, Html_form_Z714D7FBE, Html_fragment_Z714D7FBE, Html_get_none, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_legend_Z714D7FBE, Html_p_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../Fable.Ripple.Dom/Html.fs.js";
import { on_blur_41BEA0AA } from "../Fable.Ripple.Dom/Events.fs.js";
import { State, controlAttributes, helpId, labelText, onSubmit, renderContext, shownError } from "./View.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/PlainView.fs.js
function errorMessage(message) {
	return Html_p_Z714D7FBE(ofArray([attr_className_Z721C83C5("rf-help rf-help--error"), Html_text_Z721C83C5(message)]));
}
function errorHelp(config) {
	const shown = () => shownError(config, void 0);
	return Html_p_Z714D7FBE(ofArray([
		attr_id_Z721C83C5(helpId(config)),
		attr_className_Z721C83C5("rf-help"),
		attr_toggleClass_69695ADB("rf-help--error", () => shown() != null),
		Html_text_5106B011(() => defaultArg(shown(), ""))
	]));
}
function withLabelAndError(label, config, control) {
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("rf-field"),
		attr_toggleClass_69695ADB("rf-field--validating", config.Validating),
		Html_label_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rf-label"),
			attr_htmlFor_Z721C83C5(config.Id),
			labelText(label, config)
		])),
		control,
		errorHelp(config)
	]));
}
/**
* The `autofocus` attribute, and a focus call once the control is in the document, for controls
* created after the page loaded.
*/
function autoFocus(enabled) {
	return Html_fragment_Z714D7FBE(toList(delay(() => append(singleton(attr_autoFocus_Z1FBCCD16(enabled)), delay(() => enabled ? singleton(attr_ref_7CBEC989((element) => {
		globalThis.queueMicrotask(() => element.focus());
	})) : empty())))));
}
/**
* `rf-input--invalid` while the field shows an error.
*/
function isInvalid(config) {
	return attr_toggleClass_69695ADB("rf-input--invalid", () => shownError(config, void 0) != null);
}
/**
* The `placeholder` attribute, or nothing.
*/
function placeholder(value) {
	if (value == null) return Html_get_none();
	else return attr_placeholder_Z721C83C5(value);
}
/**
* An `input.rf-input` of `inputType` bound to the value, wrapped with its label and help text.
*/
function textLike(inputType, label, extra, config) {
	return withLabelAndError(label, config, Html_input_Z714D7FBE(toList(delay(() => append(singleton(controlAttributes(config)), delay(() => append(singleton(attr_className_Z721C83C5("rf-input")), delay(() => append(singleton(attr_type$0027_Z721C83C5(inputType)), delay(() => append(singleton(attr_bindValue_Z5BF31D29(config.Value)), delay(() => append(singleton(on_blur_41BEA0AA((_arg) => {
		config.OnBlur();
	})), delay(() => append(singleton(attr_disabled_233A5940(config.Disabled)), delay(() => append(singleton(attr_readOnly_233A5940(config.ReadOnly)), delay(() => append(singleton(isInvalid(config)), delay(() => extra))))))))))))))))))));
}
function renderItems(context, items) {
	return map((item) => {
		if (item.tag === 1) {
			const render_1 = item.fields[0];
			return render_1(context);
		} else {
			const render = item.fields[1];
			return render(context);
		}
	}, items);
}
/**
* `fieldset.rf-section` with a `legend`, for `Form.section`.
*/
function section(title, context, items) {
	return Html_fieldset_Z714D7FBE(toList(delay(() => append(singleton(attr_className_Z721C83C5("rf-section")), delay(() => append(singleton(Html_legend_Z714D7FBE(ofArray([attr_className_Z721C83C5("rf-section__title"), Html_text_Z721C83C5(title)]))), delay(() => context.RenderItems(context, items))))))));
}
function asHtmlWith(renderItems_1, config, form) {
	let formElement = void 0;
	const context = renderContext(renderItems_1, config);
	return Html_form_Z714D7FBE(toList(delay(() => append(singleton(attr_className_Z721C83C5("rf-form")), delay(() => append(singleton(attr_ref_7CBEC989((element) => {
		formElement = element;
	})), delay(() => append(singleton(onSubmit(config, form, () => formElement)), delay(() => append(renderItems_1(context, form.Items), delay(() => append(singleton(Html_dynamic_70E9CA6A(() => {
		const matchValue = Var$1__get_Value(config.State);
		switch (matchValue.tag) {
			case 4: {
				const success = matchValue.fields[0];
				return Html_p_Z714D7FBE(ofArray([attr_className_Z721C83C5("rf-status rf-status--success"), Html_text_Z721C83C5(success)]));
			}
			case 1:
			case 2:
			case 0: return Html_get_none();
			default: {
				const error = matchValue.fields[0];
				return errorMessage(error);
			}
		}
	})), delay(() => {
		const matchValue_1 = config.Action;
		if (matchValue_1.tag === 1) {
			const render = matchValue_1.fields[0];
			return singleton(render(Var$1__get_Signal(config.State)));
		} else {
			const submitLabel = matchValue_1.fields[0];
			return singleton(Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rf-actions"), Html_button_Z714D7FBE(ofArray([
				attr_type$0027_Z721C83C5("submit"),
				attr_className_Z721C83C5("rf-button rf-button--primary"),
				attr_toggleClass_69695ADB("rf-button--loading", () => equals(Var$1__get_Value(config.State), State.Loading)),
				Html_text_Z721C83C5(submitLabel)
			]))])));
		}
	})))))))))))));
}
function asHtml(config, form) {
	return asHtmlWith(renderItems, config, form);
}
//#endregion
export { asHtml, asHtmlWith, autoFocus, errorHelp, errorMessage, isInvalid, placeholder, renderItems, section, textLike, withLabelAndError };

//# sourceMappingURL=PlainView.fs.js.map