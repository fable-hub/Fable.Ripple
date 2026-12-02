import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { nonSeeded } from "../../fable_modules/fable-library-js.5.28.0/Random.js";
import { append, copy, initialize, item, setItem } from "../../fable_modules/fable-library-js.5.28.0/Array.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_classList_ZA225E0A, attr_className_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_a_Z714D7FBE, Html_div_Z714D7FBE, Html_each_Z415C6E8C, Html_table_Z714D7FBE, Html_tbody_Z714D7FBE, Html_td_Z714D7FBE, Html_text_Z108492D4, Html_text_Z721C83C5, Html_tr_Z714D7FBE } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Button_action_Z23F5BD83, Button_primary_Z23F5BD83, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { Log_$ctor, Log__Add_Z721C83C5, logPane, readout } from "../Widgets.fs.js";
//#region Examples/Recipes/ManyRows.fs.js
var Row = class extends Record {
	constructor(Id, Label) {
		super();
		this.Id = Id | 0;
		this.Label = Label;
	}
};
var adjectives = [
	"pretty",
	"large",
	"big",
	"small",
	"tall",
	"short",
	"long",
	"handsome",
	"plain",
	"quaint"
];
var colours = [
	"red",
	"yellow",
	"blue",
	"green",
	"pink",
	"brown",
	"purple",
	"white",
	"black",
	"orange"
];
var nouns = [
	"table",
	"chair",
	"house",
	"bbq",
	"desk",
	"car",
	"pony",
	"cookie",
	"sandwich",
	"burger"
];
function now() {
	return performance.now();
}
var rnd = nonSeeded();
function pick(a) {
	return item(rnd.Next1(a.length), a);
}
function label() {
	return pick(adjectives) + " " + pick(colours) + " " + pick(nouns);
}
function render() {
	const rows = Var_create([]);
	const selected = Var_create(0);
	let nextId = 1;
	const timings = Log_$ctor();
	const timed = (name, f) => {
		window.setTimeout(() => {
			const before = now();
			f();
			const elapsed = now() - before;
			Log__Add_Z721C83C5(timings, toText(printf("%s: %.1f ms"))(name)(elapsed));
		}, 0);
	};
	const build = (n) => initialize(n, (_arg) => {
		const id = nextId | 0;
		nextId = nextId + 1 | 0;
		return new Row(id, Var_create(label()));
	});
	const run = (n_1) => {
		timed(toText(printf("create %d"))(n_1), () => {
			Var$1__set_Value_2B595(rows, build(n_1));
		});
	};
	const append$1 = (n_2) => {
		timed(toText(printf("append %d"))(n_2), () => {
			Var$1__set_Value_2B595(rows, append(Var$1__get_Value(rows), build(n_2)));
		});
	};
	const updateEveryTenth = () => {
		timed("update every 10th", () => {
			const current = Var$1__get_Value(rows);
			let i = 0;
			while (i < current.length) {
				Var$1__set_Value_2B595((current[i] ?? item(i, current)).Label, Var$1__get_Value((current[i] ?? item(i, current)).Label) + " !!!");
				i = i + 10 | 0;
			}
		});
	};
	const swapRows = () => {
		timed("swap rows 1 and 998", () => {
			const current_1 = copy(Var$1__get_Value(rows));
			if (current_1.length > 998) {
				const a = current_1[1] ?? item(1, current_1);
				setItem(current_1, 1, current_1[998] ?? item(998, current_1));
				setItem(current_1, 998, a);
				Var$1__set_Value_2B595(rows, current_1);
			}
		});
	};
	const clear = () => {
		timed("clear", () => {
			Var$1__set_Value_2B595(rows, []);
		});
	};
	const remove = (id_1) => {
		timed("remove one", () => {
			let array;
			Var$1__set_Value_2B595(rows, (array = Var$1__get_Value(rows), array.filter((r) => r.Id !== id_1)));
		});
	};
	const row = (r_1) => Html_tr_Z714D7FBE(ofArray([
		attr_classList_ZA225E0A(() => singleton(["is-selected", Var$1__get_Value(selected) === r_1.Id])),
		Html_td_Z714D7FBE(ofArray([attr_className_Z721C83C5("row-id"), Html_text_Z721C83C5(int32ToString(r_1.Id))])),
		Html_td_Z714D7FBE(singleton(Html_a_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
			Var$1__set_Value_2B595(selected, r_1.Id);
		}), Html_text_Z108492D4(r_1.Label)])))),
		Html_td_Z714D7FBE(singleton(Button_action_Z23F5BD83("x", (_arg_2) => {
			remove(r_1.Id);
		})))
	]));
	return Stack_stack(ofArray([
		Try_observe("Create 10,000 rows, then update and swap. Both take a fraction of the create time, because neither one rebuilds the list."),
		Row_row(ofArray([
			Button_primary_Z23F5BD83("Create 1,000", (_arg_3) => {
				run(1e3);
			}),
			Button_action_Z23F5BD83("Create 10,000", (_arg_4) => {
				run(1e4);
			}),
			Button_action_Z23F5BD83("Append 1,000", (_arg_5) => {
				append$1(1e3);
			}),
			Button_action_Z23F5BD83("Update every 10th", (_arg_6) => {
				updateEveryTenth();
			}),
			Button_action_Z23F5BD83("Swap rows", (_arg_7) => {
				swapRows();
			}),
			Button_action_Z23F5BD83("Clear", (_arg_8) => {
				clear();
			})
		])),
		Row_row(ofArray([readout("rows", () => int32ToString(Var$1__get_Value(rows).length)), readout("selected", () => int32ToString(Var$1__get_Value(selected)))])),
		logPane(timings),
		Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("scroll-window"), Html_table_Z714D7FBE(ofArray([attr_className_Z721C83C5("bench-table"), Html_tbody_Z714D7FBE(singleton(Html_each_Z415C6E8C(rows, (r_2) => r_2.Id | 0, row)))]))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=ManyRows.fs.js.map