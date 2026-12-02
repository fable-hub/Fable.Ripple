import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_computed, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_disabled_233A5940 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_p_Z714D7FBE, Html_show_Z1F1C6A69, Html_small_Z714D7FBE, Html_text_5106B011 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { Button_action_Z23F5BD83, Button_primary_Z23F5BD83, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { Probe_$ctor_Z721C83C5, Probe__Hit, Repaint_$ctor, Repaint__Now, probes } from "../Widgets.fs.js";
//#region Examples/UnderTheHood/WhenItRuns.fs.js
function render() {
	const repaint = Repaint_$ctor();
	const hits = Probe_$ctor_Z721C83C5("computed ran");
	const revealed = Var_create(false);
	const source = Var_create(2);
	const derived = Signal_computed(() => {
		Probe__Hit(hits);
		return Math.imul(Var$1__get_Value(source), 100);
	});
	const observation = Var_create("");
	const writeThenRead = () => {
		let arg, arg_2;
		const before = Var$1__get_Value(source) | 0;
		Var$1__set_Value_2B595(source, before + 1 | 0);
		const after = derived.Value | 0;
		Var$1__set_Value_2B595(observation, (arg = before + 1 | 0, arg_2 = Math.imul(before, 100), toText(printf("wrote %d -> read derived = %d (a deferred engine would say %d)"))(arg)(after)(arg_2)));
		Repaint__Now(repaint);
	};
	return Stack_stack(ofArray([
		Try_observe("The counter starts at 0: creating a computed does not run it, reading it does. Below, a write updates everything before the next line runs."),
		Row_row(ofArray([Button_primary_Z23F5BD83("Reveal the derived value", (_arg) => {
			Var$1__set_Value_2B595(revealed, true);
			Repaint__Now(repaint);
		}, singleton(attr_disabled_233A5940(() => Var$1__get_Value(revealed)))), probes(repaint, singleton(hits))])),
		Html_show_Z1F1C6A69(revealed, () => Html_p_Z714D7FBE(singleton(Html_text_5106B011(() => {
			const arg_3 = derived.Value | 0;
			return toText(printf("derived = %d"))(arg_3);
		})))),
		Row_row(singleton(Button_action_Z23F5BD83("Write, then read on the next line", (_arg_1) => {
			writeThenRead();
		}))),
		Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_5106B011(() => Var$1__get_Value(observation))))))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=WhenItRuns.fs.js.map