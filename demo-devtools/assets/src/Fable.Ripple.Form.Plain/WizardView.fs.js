import { defaultOf, equals, physicalHash } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef, Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { max, min } from "../../demo/fable_modules/fable-library-js.5.28.0/Double.js";
import { tryGetValue } from "../../demo/fable_modules/fable-library-js.5.28.0/MapUtil.js";
import { indexed, item, length, ofArray, tryFindIndex } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { append, collect, delay, singleton, toList } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import { Signal_untracked, Var_create } from "../Fable.Ripple/Api.fs.js";
import { attr_className_Z721C83C5, attr_disabled_233A5940, attr_ref_7CBEC989, attr_toggleClass_69695ADB, attr_type$0027_Z721C83C5 } from "../Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_dynamic_70E9CA6A, Html_form_Z714D7FBE, Html_get_none, Html_h2_Z714D7FBE, Html_li_Z714D7FBE, Html_p_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487, on_submit_6763566 } from "../Fable.Ripple.Dom/Events.fs.js";
import { Result_IsError } from "../../demo/fable_modules/fable-library-js.5.28.0/Result.js";
import { ErrorVisibility_create } from "../Fable.Ripple.Form/Types.fs.js";
import { Action, State, ViewConfig$1, focusFirstInvalid, renderContext, whenSettled } from "./View.fs.js";
import { errorMessage, renderItems } from "./PlainView.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/WizardView.fs.js
var Config$1 = class extends Record {
	constructor(OnSubmit, State, Validation, Back, Next, Submit) {
		super();
		this.OnSubmit = OnSubmit;
		this.State = State;
		this.Validation = Validation;
		this.Back = Back;
		this.Next = Next;
		this.Submit = Submit;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
function stepList(steps, current) {
	return Html_ul_Z714D7FBE(toList(delay(() => append(singleton(attr_className_Z721C83C5("rf-steps")), delay(() => collect((matchValue) => {
		const step = matchValue[1];
		const index = matchValue[0] | 0;
		return singleton(Html_li_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rf-steps__segment"),
			attr_toggleClass_69695ADB("rf-steps__segment--active", () => Var$1__get_Value(current) === index),
			attr_toggleClass_69695ADB("rf-steps__segment--done", () => Var$1__get_Value(current) > index),
			Html_text_Z721C83C5(step.Title)
		])));
	}, indexed(steps)))))));
}
function asHtml(config, wizard) {
	const current = Var_create(0);
	const errorsByStep = /* @__PURE__ */ new Map([]);
	let formElement = void 0;
	const errorsOf = (index) => {
		let matchValue;
		const cell = new FSharpRef(defaultOf());
		matchValue = [tryGetValue(errorsByStep, index, cell), cell.contents];
		if (matchValue[0]) return matchValue[1];
		else {
			const errors_1 = ErrorVisibility_create();
			errorsByStep.set(index, errors_1);
			return errors_1;
		}
	};
	const steps = () => Signal_untracked(wizard.Steps);
	const isLast = () => Var$1__Peek(current) >= (length(steps()) - 1 | 0);
	const showErrorsOf = (index_1) => {
		Var$1__set_Value_2B595(errorsOf(index_1).ShowAllErrors, true);
		focusFirstInvalid(formElement);
	};
	const advance = () => {
		const index_2 = Var$1__Peek(current) | 0;
		const step = item(index_2, steps());
		whenSettled(step.Form.Validating, () => {
			if (step.Form.Result.Peek().tag === 0) if (isLast()) whenSettled(wizard.Form.Validating, () => {
				const matchValue_2 = wizard.Form.Result.Peek();
				if (matchValue_2.tag === 1) {
					const option_1 = tryFindIndex((step_1) => Result_IsError(step_1.Form.Result.Peek()), steps());
					if (option_1 != null) {
						const index_3 = option_1 | 0;
						Var$1__set_Value_2B595(current, index_3);
						showErrorsOf(index_3);
					}
				} else {
					const output = matchValue_2.fields[0];
					config.OnSubmit(output);
				}
			});
			else Var$1__set_Value_2B595(current, index_2 + 1 | 0);
			else showErrorsOf(index_2);
		});
	};
	return Html_form_Z714D7FBE(ofArray([
		attr_ref_7CBEC989((element) => {
			formElement = element;
		}),
		on_submit_6763566((ev) => {
			ev.stopPropagation();
			ev.preventDefault();
			if (!equals(Var$1__Peek(config.State), State.Loading)) advance();
		}),
		Html_dynamic_70E9CA6A(() => stepList(wizard.Steps(), current)),
		Html_dynamic_70E9CA6A(() => {
			const steps_1 = wizard.Steps();
			const index_4 = min(Var$1__get_Value(current), length(steps_1) - 1 | 0) | 0;
			const step_2 = item(index_4, steps_1);
			const context_1 = renderContext(renderItems, new ViewConfig$1((value) => {}, config.State, errorsOf(index_4), new Action(0, [""]), config.Validation));
			return Html_div_Z714D7FBE(toList(delay(() => append(singleton(attr_className_Z721C83C5("rf-wizard-step")), delay(() => append(singleton(Html_h2_Z714D7FBE(ofArray([attr_className_Z721C83C5("rf-wizard-step__title"), Html_text_Z721C83C5(step_2.Title)]))), delay(() => renderItems(context_1, step_2.Form.Items))))))));
		}),
		Html_dynamic_70E9CA6A(() => {
			const matchValue_3 = Var$1__get_Value(config.State);
			switch (matchValue_3.tag) {
				case 4: {
					const success = matchValue_3.fields[0];
					return Html_p_Z714D7FBE(ofArray([attr_className_Z721C83C5("rf-status rf-status--success"), Html_text_Z721C83C5(success)]));
				}
				case 1:
				case 2:
				case 0: return Html_get_none();
				default: {
					const error = matchValue_3.fields[0];
					return errorMessage(error);
				}
			}
		}),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("rf-actions"),
			Html_button_Z714D7FBE(ofArray([
				attr_type$0027_Z721C83C5("button"),
				attr_className_Z721C83C5("rf-button"),
				attr_disabled_233A5940(() => Var$1__get_Value(current) === 0 ? true : equals(Var$1__get_Value(config.State), State.Loading)),
				on_click_2527B487((_arg) => {
					Var$1__set_Value_2B595(current, max(0, Var$1__Peek(current) - 1 | 0));
				}),
				Html_text_Z721C83C5(config.Back)
			])),
			Html_button_Z714D7FBE(ofArray([
				attr_type$0027_Z721C83C5("submit"),
				attr_className_Z721C83C5("rf-button rf-button--primary"),
				attr_toggleClass_69695ADB("rf-button--loading", () => equals(Var$1__get_Value(config.State), State.Loading)),
				Html_text_5106B011(() => Var$1__get_Value(current) >= (length(wizard.Steps()) - 1 | 0) ? config.Submit : config.Next)
			]))
		]))
	]));
}
//#endregion
export { Config$1, asHtml };

//# sourceMappingURL=WizardView.fs.js.map