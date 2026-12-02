import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { map, ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, map as map$1, singleton as singleton$1, toList } from "../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_map, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_p_Z714D7FBE, Html_small_Z721C83C5, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { Probe_$ctor_Z721C83C5, Probe__Hit, Repaint_$ctor, Repaint__Now } from "../Widgets.fs.js";
import { NodeModule_bindingWith, NodeModule_counting, NodeModule_derivedWith, NodeModule_ghost, NodeModule_sourceWith, graph, legend, op_EqualsEqualsGreater } from "../Schematic.fs.js";
//#region Examples/Signals/Derived.fs.js
function render() {
	const repaint = Repaint_$ctor();
	const derivedHits = Probe_$ctor_Z721C83C5("Signal.map ran");
	const plainHits = Probe_$ctor_Z721C83C5("plain function ran");
	const source = Var_create(3);
	const doubled = Signal_map((v) => {
		Probe__Hit(derivedHits);
		return Math.imul(v, 2);
	}, source);
	const plainDoubled = () => {
		Probe__Hit(plainHits);
		return Math.imul(Var$1__get_Value(source), 2);
	};
	const threeReaders = (read) => Html_div_Z714D7FBE(toList(delay(() => append(singleton$1(attr_role_Z721C83C5("group")), delay(() => map$1((label) => Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5(label), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => int32ToString(read()))))])), [
		"reader a",
		"reader b",
		"reader c"
	]))))));
	const labels = ofArray([
		"reader a",
		"reader b",
		"reader c"
	]);
	const srcNode = NodeModule_sourceWith("Source", () => int32ToString(source.Peek()));
	const mapNode = NodeModule_counting(derivedHits, NodeModule_derivedWith("Signal.map", () => int32ToString(doubled.Peek())));
	const readerNodes = map((label_3) => NodeModule_bindingWith(label_3, () => int32ToString(doubled.Peek())), labels);
	const plainSrcNode = NodeModule_sourceWith("Source", () => int32ToString(source.Peek()));
	const callNode = NodeModule_counting(plainHits, NodeModule_ghost("v * 2", () => int32ToString(Math.imul(Var$1__get_Value(source), 2))));
	const plainReaderNodes = map((label_6) => NodeModule_bindingWith(label_6, () => int32ToString(Math.imul(Var$1__get_Value(source), 2))), labels);
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Bump the source. All six readers show the same answer, but `Signal.map` ran once while the plain function ran three times, once per reader."),
		Html_div_Z714D7FBE(ofArray([attr_role_Z721C83C5("group"), Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
			Var$1__set_Value_2B595(source, Var$1__get_Value(source) + 1 | 0);
			Repaint__Now(repaint);
		}), Html_text_Z721C83C5("Bump the source")]))])),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("Signal.map"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("One cached node feeding three readers. One run per change."))),
			threeReaders(() => doubled.Value | 0),
			graph(repaint, toList(delay(() => append(singleton$1(op_EqualsEqualsGreater(srcNode, mapNode)), delay(() => map$1((reader) => op_EqualsEqualsGreater(mapNode, reader), readerNodes))))))
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("plain function"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("Nowhere to cache, so every reader recomputes - three runs, then six, then nine."))),
			threeReaders(plainDoubled),
			graph(repaint, toList(delay(() => append(singleton$1(op_EqualsEqualsGreater(plainSrcNode, callNode)), delay(() => map$1((reader_1) => op_EqualsEqualsGreater(callNode, reader_1), plainReaderNodes))))))
		]))])),
		legend
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Derived.fs.js.map