import { Record } from "../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../fable_modules/fable-library-js.5.28.0/String.js";
import { append, empty, filter, length, ofArray, singleton, toArray } from "../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../src/Fable.Ripple/Types.fs.js";
import { Signal_batch, Var_create } from "../../src/Fable.Ripple/Api.fs.js";
import { Base_bindProperty } from "../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_aria_Z384F8060, attr_bindChecked_5AB39E06, attr_bindValue_Z5BF31D29, attr_classList_ZA225E0A, attr_className_Z721C83C5, attr_disabled_233A5940, attr_placeholder_Z721C83C5, attr_ref_7CBEC989, attr_title_Z721C83C5, attr_type$0027_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_each_Z7426A257, Html_input_Z714D7FBE, Html_li_Z714D7FBE, Html_p_Z714D7FBE, Html_show_Z72407DE3, Html_small_Z714D7FBE, Html_span_Z714D7FBE, Html_text_5106B011, Html_text_Z108492D4, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_blur_41BEA0AA, on_click_2527B487, on_dblClick_2527B487, on_keyDown_Z3CE1335 } from "../../src/Fable.Ripple.Dom/Events.fs.js";
//#region 7GUIs/Todos.fs.js
var TodoEntry = class extends Record {
	constructor(Id, Label) {
		super();
		this.Id = Id | 0;
		this.Label = Label;
	}
};
function todoItem(todo, onRemove) {
	const isDone = Var_create(false);
	const isEditing = Var_create(false);
	const commit = (input) => {
		const text = input.value.trim();
		Signal_batch(() => {
			if (text !== "") Var$1__set_Value_2B595(todo.Label, text);
			Var$1__set_Value_2B595(isEditing, false);
		});
	};
	return Html_li_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("todo-item"),
		Html_input_Z714D7FBE(ofArray([
			attr_type$0027_Z721C83C5("checkbox"),
			attr_bindChecked_5AB39E06(isDone),
			attr_aria_Z384F8060("label", "Done")
		])),
		Html_show_Z72407DE3(isEditing, () => Html_input_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("todo-edit"),
			attr_type$0027_Z721C83C5("text"),
			Base_bindProperty("value", () => todo.Label.Value || ""),
			attr_ref_7CBEC989((el) => {
				window.setTimeout(() => {
					el.focus();
				}, 0);
			}),
			on_keyDown_Z3CE1335((e) => {
				const input_1 = e.target;
				switch (e.key) {
					case "Enter":
						commit(input_1);
						break;
					case "Escape":
						Var$1__set_Value_2B595(isEditing, false);
						break;
					default:
				}
			}),
			on_blur_41BEA0AA((e_1) => {
				commit(e_1.target);
			})
		])), () => Html_span_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("todo-text"),
			attr_classList_ZA225E0A(() => singleton(["is-done", Var$1__get_Value(isDone)])),
			attr_title_Z721C83C5("Double-click to edit"),
			on_dblClick_2527B487((_arg) => {
				Var$1__set_Value_2B595(isEditing, true);
			}),
			Html_text_Z108492D4(todo.Label)
		]))),
		Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("icon-button"),
			attr_aria_Z384F8060("label", "Remove"),
			on_click_2527B487((_arg_1) => {
				onRemove();
			}),
			Html_text_Z721C83C5("✕")
		]))
	]));
}
function render() {
	const entries = Var_create(empty());
	const nextId = Var_create(0);
	const draft = Var_create("");
	const addTodo = () => {
		const label = Var$1__get_Value(draft).trim();
		if (label !== "") Signal_batch(() => {
			const id = Var$1__get_Value(nextId) | 0;
			Var$1__set_Value_2B595(entries, append(Var$1__get_Value(entries), singleton(new TodoEntry(id, Var_create(label)))));
			Var$1__set_Value_2B595(nextId, id + 1 | 0);
			Var$1__set_Value_2B595(draft, "");
		});
	};
	const removeTodo = (id_1) => {
		Var$1__set_Value_2B595(entries, filter((e) => e.Id !== id_1, Var$1__get_Value(entries)));
	};
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("stack todo-app"),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("row todo-new"),
			Html_input_Z714D7FBE(ofArray([
				attr_type$0027_Z721C83C5("text"),
				attr_placeholder_Z721C83C5("What needs to be done?"),
				attr_aria_Z384F8060("label", "New todo"),
				attr_bindValue_Z5BF31D29(draft),
				on_keyDown_Z3CE1335((e_1) => {
					if (e_1.key === "Enter") addTodo();
				})
			])),
			Html_button_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("primary"),
				on_click_2527B487((_arg) => {
					addTodo();
				}),
				attr_disabled_233A5940(() => Var$1__get_Value(draft).trim() === ""),
				Html_text_Z721C83C5("Add")
			]))
		])),
		Html_ul_Z714D7FBE(singleton(Html_each_Z7426A257(() => toArray(Var$1__get_Value(entries)), (e_2) => e_2.Id | 0, (e_3) => todoItem(e_3, () => {
			removeTodo(e_3.Id);
		})))),
		Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_5106B011(() => {
			const matchValue = length(Var$1__get_Value(entries)) | 0;
			switch (matchValue) {
				case 0: return "No items yet";
				case 1: return "1 item";
				default: {
					const n = matchValue | 0;
					return toText(printf("%d items"))(n);
				}
			}
		})))))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Todos.fs.js.map