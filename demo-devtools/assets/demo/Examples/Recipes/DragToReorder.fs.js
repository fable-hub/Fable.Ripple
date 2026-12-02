import { comparePrimitives, equals, int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { join } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { concat, find, findIndex, map, sortBy } from "../../fable_modules/fable-library-js.5.28.0/Array.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_classList_ZA225E0A, attr_className_Z721C83C5, attr_custom_Z384F8060 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_each_Z415C6E8C, Html_li_Z714D7FBE, Html_span_Z714D7FBE, Html_span_Z721C83C5, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_dragEnd_D9F39F6, on_dragOver_D9F39F6, on_dragStart_D9F39F6, on_drop_D9F39F6 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Button_action_Z23F5BD83, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/Recipes/DragToReorder.fs.js
var Row = class extends Record {
	constructor(Id, Label) {
		super();
		this.Id = Id | 0;
		this.Label = Label;
	}
};
function render() {
	const rows = Var_create([
		new Row(1, "Collect requirements"),
		new Row(2, "Draw the diagram"),
		new Row(3, "Write the code"),
		new Row(4, "Break the code"),
		new Row(5, "Write the tests"),
		new Row(6, "Ship it")
	]);
	const dragging = Var_create(void 0);
	const over = Var_create(void 0);
	const drops = Var_create(0);
	const move = (fromId, toId) => {
		if (fromId !== toId) {
			const current = Var$1__get_Value(rows);
			const item = find((r) => r.Id === fromId, current);
			const without = current.filter((r_1) => r_1.Id !== fromId);
			const index = findIndex((r_2) => r_2.Id === toId, without) | 0;
			Var$1__set_Value_2B595(rows, concat([
				without.slice(0, Math.max((index - 1 | 0) + 1, 0)),
				[item],
				without.slice(Math.max(index, 0), without.length)
			]));
			Var$1__set_Value_2B595(drops, Var$1__get_Value(drops) + 1 | 0);
		}
	};
	const row = (r_3) => {
		const touched = Var_create(0);
		return Html_li_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("drag-row"),
			attr_classList_ZA225E0A(() => singleton(["is-dragging", equals(Var$1__get_Value(dragging), r_3.Id)])),
			attr_classList_ZA225E0A(() => singleton(["is-over", equals(Var$1__get_Value(over), r_3.Id)])),
			attr_custom_Z384F8060("draggable", "true"),
			on_dragStart_D9F39F6((_arg) => {
				Var$1__set_Value_2B595(dragging, r_3.Id);
			}),
			on_dragEnd_D9F39F6((_arg_1) => {
				Var$1__set_Value_2B595(dragging, void 0);
				Var$1__set_Value_2B595(over, void 0);
			}),
			on_dragOver_D9F39F6((e) => {
				e.preventDefault();
				Var$1__set_Value_2B595(over, r_3.Id);
			}),
			on_drop_D9F39F6((e_1) => {
				e_1.preventDefault();
				const option_1 = Var$1__get_Value(dragging);
				if (option_1 != null) move(option_1, r_3.Id);
				Var$1__set_Value_2B595(dragging, void 0);
				Var$1__set_Value_2B595(over, void 0);
			}),
			Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("drag-handle"), Html_text_Z721C83C5("::")])),
			Html_span_Z721C83C5(r_3.Label),
			Button_action_Z23F5BD83("touch", (_arg_2) => {
				Var$1__set_Value_2B595(touched, Var$1__get_Value(touched) + 1 | 0);
			}),
			readout("touched", () => int32ToString(Var$1__get_Value(touched)))
		]));
	};
	return Stack_stack(ofArray([
		Try_observe("Press `touch` on a row a few times, then drag it by its handle. The count moves with it, because the row is moved, not rebuilt."),
		Row_row(ofArray([
			readout("drops", () => int32ToString(Var$1__get_Value(drops))),
			readout("order", () => join(" ", map((r_4) => int32ToString(r_4.Id), Var$1__get_Value(rows)))),
			Button_action_Z23F5BD83("Sort back by id", (_arg_3) => {
				Var$1__set_Value_2B595(rows, sortBy((r_5) => r_5.Id | 0, Var$1__get_Value(rows), { Compare: (x, y) => comparePrimitives(x, y) | 0 }));
			})
		])),
		Html_ul_Z714D7FBE(ofArray([attr_className_Z721C83C5("drag-list"), Html_each_Z415C6E8C(rows, (r_6) => r_6.Id | 0, row)]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=DragToReorder.fs.js.map