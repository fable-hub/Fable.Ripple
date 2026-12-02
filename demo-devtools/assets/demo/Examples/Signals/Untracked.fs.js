import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Signal, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_computed, Signal_observerCount, Signal_untracked, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_p_Z714D7FBE, Html_small_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { Probe_$ctor_Z721C83C5, Probe__Hit, Repaint_$ctor, Repaint__Now, Repaint__Track } from "../Widgets.fs.js";
import { NodeModule_counting, NodeModule_derivedWith, NodeModule_sourceWith, graph, legend, op_EqualsEqualsGreater } from "../Schematic.fs.js";
//#region Examples/Signals/Untracked.fs.js
function render() {
	const repaint = Repaint_$ctor();
	const trackedHits = Probe_$ctor_Z721C83C5("tracked ran");
	const peekedHits = Probe_$ctor_Z721C83C5("peeked ran");
	const data = Var_create(1);
	const config = Var_create(10);
	const trackedTotal = Signal_computed(() => {
		Probe__Hit(trackedHits);
		return Math.imul(Var$1__get_Value(data), Var$1__get_Value(config));
	});
	const peekedTotal = Signal_computed(() => {
		Probe__Hit(peekedHits);
		return Math.imul(Var$1__get_Value(data), config.Peek());
	});
	const snapshot = () => Signal_untracked(() => {
		const arg = Var$1__get_Value(data) | 0;
		const arg_1 = Var$1__get_Value(config) | 0;
		return toText(printf("data=%d config=%d"))(arg)(arg_1);
	});
	const bump = (v) => {
		Var$1__set_Value_2B595(v, Var$1__get_Value(v) + 1 | 0);
		Repaint__Now(repaint);
	};
	const dataNode = NodeModule_sourceWith("Var data", () => int32ToString(data.Peek()));
	const configNode = NodeModule_sourceWith("Var config", () => int32ToString(config.Peek()));
	const trackedNode = NodeModule_counting(trackedHits, NodeModule_derivedWith("reads .Value", () => int32ToString(trackedTotal.Peek())));
	const peekedNode = NodeModule_counting(peekedHits, NodeModule_derivedWith("peeks config", () => int32ToString(peekedTotal.Peek())));
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press `Bump data`: both columns recompute. Press `Bump config`: only the left one does, because the right reads it with `Signal.peek` and does not subscribe. `observers on config` shows the difference."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				bump(config);
			}), Html_text_Z721C83C5("Bump config")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				bump(data);
			}), Html_text_Z721C83C5("Bump data")])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("observers on config"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
				Repaint__Track(repaint);
				return int32ToString(Signal_observerCount(Var$1__get_Signal(config)));
			})))]))
		])),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("reads both with .Value"),
			Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_Z721C83C5("Depends on both, so changing the config recomputes it."))))),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("result"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(trackedTotal.Value))))]))
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("peeks at config"),
			Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_Z721C83C5("Uses the config without subscribing - only the data recomputes it."))))),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("result"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(peekedTotal.Value))))]))
		]))])),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("Signal.untracked snapshot"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(snapshot)))])),
		graph(repaint, ofArray([
			op_EqualsEqualsGreater(dataNode, trackedNode),
			op_EqualsEqualsGreater(configNode, trackedNode),
			op_EqualsEqualsGreater(dataNode, peekedNode)
		])),
		legend
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Untracked.fs.js.map