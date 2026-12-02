import { equals, int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { map, ofArray } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_bindValue_Z5BF31D29, attr_className_Z721C83C5, attr_ref_7CBEC989 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_input_Z714D7FBE, Html_li_Z714D7FBE, Html_show_371C7A00, Html_span_Z714D7FBE, Html_text_Z108492D4, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487, on_keyDown_Z3CE1335 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Button_action_Z23F5BD83, Button_primary_Z23F5BD83, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/Recipes/ClickToEdit.fs.js
var Field = class extends Record {
	constructor(Label, Value) {
		super();
		this.Label = Label;
		this.Value = Value;
	}
};
function field(label, value) {
	return new Field(label, Var_create(value));
}
function render() {
	const fields = ofArray([
		field("name", "Ada Lovelace"),
		field("role", "Analyst"),
		field("email", "ada@example.com")
	]);
	const editing = Var_create(void 0);
	const draft = Var_create("");
	const saves = Var_create(0);
	const start = (f) => {
		Var$1__set_Value_2B595(draft, Var$1__get_Value(f.Value));
		Var$1__set_Value_2B595(editing, f.Label);
	};
	const cancel = () => {
		Var$1__set_Value_2B595(editing, void 0);
	};
	const save = (f_1) => {
		Var$1__set_Value_2B595(f_1.Value, Var$1__get_Value(draft));
		Var$1__set_Value_2B595(saves, Var$1__get_Value(saves) + 1 | 0);
		Var$1__set_Value_2B595(editing, void 0);
	};
	const row = (f_2) => Html_li_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("todo-item"),
		Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("probe-label"), Html_text_Z721C83C5(f_2.Label)])),
		Html_show_371C7A00(() => equals(Var$1__get_Value(editing), f_2.Label), () => Row_row(ofArray([
			Html_input_Z714D7FBE(ofArray([
				attr_bindValue_Z5BF31D29(draft),
				attr_ref_7CBEC989((el) => {
					window.setTimeout(() => {
						el.focus();
						el.select();
					}, 0);
				}),
				on_keyDown_Z3CE1335((e) => {
					switch (e.key) {
						case "Enter":
							save(f_2);
							break;
						case "Escape":
							cancel();
							break;
						default:
					}
				})
			])),
			Button_primary_Z23F5BD83("Save", (_arg) => {
				save(f_2);
			}),
			Button_action_Z23F5BD83("Cancel", (_arg_1) => {
				cancel();
			})
		])), () => Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("click-to-edit"),
			on_click_2527B487((_arg_2) => {
				start(f_2);
			}),
			Html_text_Z108492D4(f_2.Value)
		])))
	]));
	return Stack_stack(ofArray([
		Try_observe("Click a value to edit it. Enter saves and Escape cancels. Cancelling needs no undo: the input holding your draft is simply thrown away."),
		Html_ul_Z714D7FBE(map(row, fields)),
		Row_row(ofArray([readout("editing", () => {
			const matchValue_1 = Var$1__get_Value(editing);
			if (matchValue_1 == null) return "nothing";
			else return matchValue_1;
		}), readout("saves", () => int32ToString(Var$1__get_Value(saves)))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=ClickToEdit.fs.js.map