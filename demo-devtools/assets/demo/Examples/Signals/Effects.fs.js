import { disposeSafe, int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, empty, singleton as singleton$1, toList } from "../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_effect, Signal_onCleanup, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_disabled_233A5940, attr_disabled_Z31F02BA3, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { Log_$ctor, Log__Add_Z721C83C5, Log__Clear, Probe_$ctor_Z721C83C5, Probe__Hit, Repaint_$ctor, Repaint__Now, logPane } from "../Widgets.fs.js";
import { NodeModule_bindingWith, NodeModule_counting, NodeModule_sourceWith, legend, op_EqualsEqualsGreater, schematic } from "../Schematic.fs.js";
//#region Examples/Signals/Effects.fs.js
function render() {
	const repaint = Repaint_$ctor();
	const log = Log_$ctor();
	const a = Var_create(0);
	const b = Var_create(0);
	const live = Var_create(false);
	const handle = new FSharpRef(void 0);
	const runs = Probe_$ctor_Z721C83C5("effect ran");
	const start = () => {
		const effect = Signal_effect(() => {
			let arg, arg_1;
			Probe__Hit(runs);
			Log__Add_Z721C83C5(log, (arg = Var$1__get_Value(a) | 0, arg_1 = Var$1__get_Value(b) | 0, toText(printf("effect saw a=%d b=%d"))(arg)(arg_1)));
		});
		handle.contents = effect;
		Var$1__set_Value_2B595(live, true);
		Repaint__Now(repaint);
	};
	const stop = () => {
		const option_1 = handle.contents;
		if (option_1 != null) disposeSafe(option_1);
		handle.contents = void 0;
		Var$1__set_Value_2B595(live, false);
		Repaint__Now(repaint);
	};
	start();
	Signal_onCleanup(stop);
	const bump = (v) => {
		Var$1__set_Value_2B595(v, Var$1__get_Value(v) + 1 | 0);
		Repaint__Now(repaint);
	};
	const aNode = NodeModule_sourceWith("Var a", () => int32ToString(a.Peek()));
	const bNode = NodeModule_sourceWith("Var b", () => int32ToString(b.Peek()));
	const effectNode = NodeModule_counting(runs, NodeModule_bindingWith("Signal.effect", () => Var$1__get_Value(live) ? "running" : "disposed"));
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("The log already has a line: an effect runs as soon as it is created. Dispose it and `Write a` reaches nothing. Start it again and it runs straight away with the current values."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				bump(a);
			}), Html_text_Z721C83C5("Write a")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_2) => {
				bump(b);
			}), Html_text_Z721C83C5("Write b")])),
			Html_button_Z714D7FBE(ofArray([
				attr_disabled_233A5940(() => !Var$1__get_Value(live)),
				on_click_2527B487((_arg_3) => {
					stop();
				}),
				Html_text_Z721C83C5("Dispose the effect")
			])),
			Html_button_Z714D7FBE(ofArray([
				attr_disabled_Z31F02BA3(live),
				on_click_2527B487((_arg_4) => {
					start();
				}),
				Html_text_Z721C83C5("Start it again")
			])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_5) => {
				Log__Clear(log);
			}), Html_text_Z721C83C5("Clear console")]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("a"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(a.Value))))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("b"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(b.Value))))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("effect"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => Var$1__get_Value(live) ? "running" : "disposed")))]))
		])),
		schematic(repaint, ofArray([
			aNode,
			bNode,
			effectNode
		]), () => toList(delay(() => Var$1__get_Value(live) ? append(singleton$1(op_EqualsEqualsGreater(aNode, effectNode)), delay(() => singleton$1(op_EqualsEqualsGreater(bNode, effectNode)))) : empty()))),
		legend,
		logPane(log)
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Effects.fs.js.map