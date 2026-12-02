import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { empty, filter, isEmpty, ofArray, singleton, toArray } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_onCleanup, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_bindProperty } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_className_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_each_Z7426A257, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_li_Z721C83C5, Html_p_Z714D7FBE, Html_show_Z593B4D6, Html_small_Z721C83C5, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_input_41EFD311 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Button_action_Z23F5BD83, Compare_compare, Compare_side, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/Recipes/ActiveSearch.fs.js
var catalogue = ofArray([
	"Reactive signals",
	"Signal combinators",
	"Signals under the hood",
	"Keyed list rendering",
	"URL codecs",
	"Scope disposal",
	"Attribute bindings",
	"Hash routing",
	"Equality cutoff"
]);
function render() {
	const typed = Var_create("");
	const debounced = Var_create("");
	const keystrokes = Var_create(0);
	const searches = Var_create(0);
	const undebouncedSearches = Var_create(0);
	let pending = 0;
	const schedule = (text) => {
		clearTimeout(pending);
		pending = setTimeout(() => {
			Var$1__set_Value_2B595(debounced, text);
			Var$1__set_Value_2B595(searches, Var$1__get_Value(searches) + 1 | 0);
		}, 300) | 0;
	};
	Signal_onCleanup(() => {
		clearTimeout(pending);
	});
	const onType = (text_1) => {
		Var$1__set_Value_2B595(typed, text_1);
		Var$1__set_Value_2B595(keystrokes, Var$1__get_Value(keystrokes) + 1 | 0);
		Var$1__set_Value_2B595(undebouncedSearches, Var$1__get_Value(undebouncedSearches) + 1 | 0);
		schedule(text_1);
	};
	const results = () => {
		const needle = Var$1__get_Value(debounced).toLocaleLowerCase();
		if (needle === "") return empty();
		else return filter((s) => s.toLocaleLowerCase().indexOf(needle) >= 0, catalogue);
	};
	return Stack_stack(ofArray([
		Try_observe("Type a word at normal speed. The debounced column searches once you pause; the other one searches on every keystroke."),
		Row_row(ofArray([Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("search "), Html_input_Z714D7FBE(ofArray([Base_bindProperty("value", () => typed.Value || ""), on_input_41EFD311((v) => {
			onType(v);
		})]))])), Button_action_Z23F5BD83("Reset counters", (_arg) => {
			Var$1__set_Value_2B595(keystrokes, 0);
			Var$1__set_Value_2B595(searches, 0);
			Var$1__set_Value_2B595(undebouncedSearches, 0);
		})])),
		Compare_compare(ofArray([Compare_side("debounced", "One request per pause in typing.", Stack_stack(ofArray([readout("searches", () => int32ToString(Var$1__get_Value(searches))), readout("term", () => Var$1__get_Value(debounced))]))), Compare_side("undebounced", "One request per keystroke - the same search, several times over.", Stack_stack(ofArray([readout("searches", () => int32ToString(Var$1__get_Value(undebouncedSearches))), readout("term", () => Var$1__get_Value(typed))])))])),
		readout("keystrokes", () => int32ToString(Var$1__get_Value(keystrokes))),
		Html_ul_Z714D7FBE(ofArray([attr_className_Z721C83C5("moves-list"), Html_each_Z7426A257(() => toArray(results()), (x) => x, Html_li_Z721C83C5)])),
		Html_show_Z593B4D6(() => Var$1__get_Value(debounced) !== "" && isEmpty(results()), () => Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("no matches"))))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=ActiveSearch.fs.js.map