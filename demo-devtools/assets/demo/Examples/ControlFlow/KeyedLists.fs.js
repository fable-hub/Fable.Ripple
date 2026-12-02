import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { append, copy, item, reverse, setItem, tail } from "../../fable_modules/fable-library-js.5.28.0/Array.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_onCleanup, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_className_Z721C83C5, attr_disabled_233A5940, attr_ref_7CBEC989, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_each_Z415C6E8C, Html_fragment_Z714D7FBE, Html_li_Z714D7FBE, Html_span_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/ControlFlow/KeyedLists.fs.js
function watchMoves(moved, list) {
	const observer = new MutationObserver((records) => {
		let inserted = 0;
		for (let idx = 0; idx <= (records.length - 1 | 0); idx++) {
			const r = records[idx] ?? item(idx, records);
			inserted = inserted + r.addedNodes.length | 0;
		}
		Var$1__set_Value_2B595(moved, Var$1__Peek(moved) + inserted | 0);
	});
	observer.observe(list, { childList: true });
	Signal_onCleanup(() => {
		observer.disconnect();
	});
}
var Fruit = class extends Record {
	constructor(Id, Name) {
		super();
		this.Id = Id | 0;
		this.Name = Name;
	}
};
function render() {
	const fruits = Var_create([
		new Fruit(1, "apple"),
		new Fruit(2, "banana"),
		new Fruit(3, "cherry"),
		new Fruit(4, "grape"),
		new Fruit(5, "lemon"),
		new Fruit(6, "mango")
	]);
	let nextId = 7;
	const built = Var_create(0);
	const moved = Var_create(0);
	const row = (fruit) => {
		Var$1__set_Value_2B595(built, Var$1__Peek(built) + 1 | 0);
		const clicks = Var_create(0);
		return Html_li_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("todo-item"),
			Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(fruit.Name))),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(clicks, Var$1__get_Value(clicks) + 1 | 0);
			}), Html_text_5106B011(() => {
				const arg = Var$1__get_Value(clicks) | 0;
				return toText(printf("clicked %d"))(arg);
			})]))
		]));
	};
	const change = (f) => {
		Var$1__set_Value_2B595(built, 0);
		Var$1__set_Value_2B595(moved, 0);
		Var$1__set_Value_2B595(fruits, f(Var$1__get_Value(fruits)));
	};
	const swapEnds = (items) => {
		const copy$1 = copy(items);
		const last = copy$1.length - 1 | 0;
		setItem(copy$1, 0, items[last] ?? item(last, items));
		setItem(copy$1, last, items[0] ?? item(0, items));
		return copy$1;
	};
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Click a few of the counters, then reorder. `Reverse` builds 0 rows and every counter keeps its number: the rows are moved, not rebuilt. `Swap first and last` moves only 2. `Add a fruit` builds 1."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				change(reverse);
			}), Html_text_Z721C83C5("Reverse")])),
			Html_button_Z714D7FBE(ofArray([
				attr_disabled_233A5940(() => Var$1__get_Value(fruits).length < 2),
				on_click_2527B487((_arg_2) => {
					change(swapEnds);
				}),
				Html_text_Z721C83C5("Swap first and last")
			])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_3) => {
				change((items_1) => {
					let arg_1;
					return append(items_1, [new Fruit(nextId, (arg_1 = nextId | 0, toText(printf("fruit %d"))(arg_1)))]);
				});
				nextId = nextId + 1 | 0;
			}), Html_text_Z721C83C5("Add a fruit")])),
			Html_button_Z714D7FBE(ofArray([
				attr_disabled_233A5940(() => Var$1__get_Value(fruits).length === 0),
				on_click_2527B487((_arg_4) => {
					change(tail);
				}),
				Html_text_Z721C83C5("Remove the first")
			]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			readout("rows built", () => int32ToString(Var$1__get_Value(built))),
			readout("rows inserted or moved", () => int32ToString(Var$1__get_Value(moved)))
		])),
		Html_ul_Z714D7FBE(ofArray([attr_ref_7CBEC989((list) => {
			watchMoves(moved, list);
		}), Html_each_Z415C6E8C(fruits, (fruit_1) => fruit_1.Id | 0, row)]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=KeyedLists.fs.js.map