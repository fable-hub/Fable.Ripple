import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, empty, singleton as singleton$1, toList } from "../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Signal, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_computed, Signal_observerCount, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_bindChecked_5AB39E06, attr_role_Z721C83C5, attr_type$0027_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { Probe_$ctor_Z721C83C5, Probe__Hit, Repaint_$ctor, Repaint__Now, Repaint__Track, repaintAfter } from "../Widgets.fs.js";
import { NodeModule_bindingWith, NodeModule_counting, NodeModule_derivedWith, NodeModule_flag, NodeModule_sourceWith, legend, op_EqualsEqualsGreater, schematic } from "../Schematic.fs.js";
//#region Examples/Signals/AutoTracking.fs.js
function render() {
	const repaint = Repaint_$ctor();
	const hits = Probe_$ctor_Z721C83C5("total ran");
	const a = Var_create(1);
	const b = Var_create(10);
	const includeB = Var_create(false);
	const total = Signal_computed(() => {
		Probe__Hit(hits);
		return (Var$1__get_Value(includeB) ? Var$1__get_Value(a) + Var$1__get_Value(b) | 0 : Var$1__get_Value(a)) | 0;
	});
	const bump = (v) => {
		Var$1__set_Value_2B595(v, Var$1__get_Value(v) + 1 | 0);
		Repaint__Now(repaint);
	};
	repaintAfter(repaint, () => {
		Var$1__get_Value(includeB);
		total.Value;
	});
	const switchNode = NodeModule_flag("include B", includeB);
	const aNode = NodeModule_sourceWith("Var a", () => int32ToString(a.Peek()));
	const bNode = NodeModule_sourceWith("Var b", () => int32ToString(b.Peek()));
	const totalNode = NodeModule_counting(hits, NodeModule_derivedWith("Signal.computed", () => int32ToString(total.Peek())));
	const readNode = NodeModule_bindingWith("binding", () => int32ToString(total.Peek()));
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press `Bump b` with `read b` unticked: nothing runs and `observers on b` reads 0. Tick `read b` and press again: `total` includes `b`, which now has 1 observer. Nothing was declared - the computation found `b` by reading it."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				bump(a);
			}), Html_text_Z721C83C5("Bump a")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				bump(b);
			}), Html_text_Z721C83C5("Bump b")]))
		])),
		Html_label_Z714D7FBE(ofArray([Html_input_Z714D7FBE(ofArray([attr_type$0027_Z721C83C5("checkbox"), attr_bindChecked_5AB39E06(includeB)])), Html_text_Z721C83C5("read b")])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("total"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(total.Value))))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("observers on a"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
				Repaint__Track(repaint);
				return int32ToString(Signal_observerCount(Var$1__get_Signal(a)));
			})))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("observers on b"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
				Repaint__Track(repaint);
				return int32ToString(Signal_observerCount(Var$1__get_Signal(b)));
			})))]))
		])),
		schematic(repaint, ofArray([
			switchNode,
			aNode,
			bNode,
			totalNode,
			readNode
		]), () => toList(delay(() => append(singleton$1(op_EqualsEqualsGreater(switchNode, totalNode)), delay(() => append(singleton$1(op_EqualsEqualsGreater(aNode, totalNode)), delay(() => append(Var$1__get_Value(includeB) ? singleton$1(op_EqualsEqualsGreater(bNode, totalNode)) : empty(), delay(() => singleton$1(op_EqualsEqualsGreater(totalNode, readNode))))))))))),
		legend
	]));
}
//#endregion
export { render };

//# sourceMappingURL=AutoTracking.fs.js.map