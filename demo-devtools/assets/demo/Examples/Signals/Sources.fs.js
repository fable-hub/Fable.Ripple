import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_label_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { Probe_$ctor_Z721C83C5, Repaint_$ctor, Repaint__Now, reader } from "../Widgets.fs.js";
import { NodeModule_bindingWith, NodeModule_counting, NodeModule_sourceWith, graph, legend, op_EqualsEqualsGreater } from "../Schematic.fs.js";
//#region Examples/Signals/Sources.fs.js
function render() {
	const a = Var_create(0);
	const b = Var_create(0);
	const repaint = Repaint_$ctor();
	const aHits = Probe_$ctor_Z721C83C5("A binding ran");
	const bHits = Probe_$ctor_Z721C83C5("B binding ran");
	const aVar = NodeModule_sourceWith("Var A", () => int32ToString(a.Peek()));
	const bVar = NodeModule_sourceWith("Var B", () => int32ToString(b.Peek()));
	const aBinding = NodeModule_counting(aHits, NodeModule_bindingWith("binding", () => int32ToString(a.Peek())));
	const bBinding = NodeModule_counting(bHits, NodeModule_bindingWith("binding", () => int32ToString(b.Peek())));
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Bump either source. Only the binding that reads it runs again; the other one does not run at all."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(a, Var$1__get_Value(a) + 1 | 0);
				Repaint__Now(repaint);
			}), Html_text_Z721C83C5("Bump A")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				Var$1__set_Value_2B595(b, Var$1__get_Value(b) + 1 | 0);
				Repaint__Now(repaint);
			}), Html_text_Z721C83C5("Bump B")]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("a"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(a.Value))))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("b"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(b.Value))))]))
		])),
		reader(aHits, a),
		reader(bHits, b),
		graph(repaint, ofArray([op_EqualsEqualsGreater(aVar, aBinding), op_EqualsEqualsGreater(bVar, bBinding)])),
		legend
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Sources.fs.js.map