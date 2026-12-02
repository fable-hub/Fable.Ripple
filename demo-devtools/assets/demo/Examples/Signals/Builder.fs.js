import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_constant, Signal_map, Signal_map2, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_code_Z721C83C5, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_p_Z714D7FBE, Html_small_Z714D7FBE, Html_small_Z721C83C5, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Code_block, Try_observe } from "../Components.fs.js";
import { Probe_$ctor_Z721C83C5, Probe__Hit, Repaint_$ctor, Repaint__Now } from "../Widgets.fs.js";
import { NodeModule_counting, NodeModule_derivedWith, NodeModule_sourceWith, graph, legend, op_EqualsEqualsGreater } from "../Schematic.fs.js";
//#region Examples/Signals/Builder.fs.js
function render() {
	const repaint = Repaint_$ctor();
	const ceHits = Probe_$ctor_Z721C83C5("signal { } ran");
	const mapHits = Probe_$ctor_Z721C83C5("map2 ran");
	const width = Var_create(3);
	const height = Var_create(4);
	const viaCe = Signal_map((_arg) => {
		const w = _arg[0] | 0;
		const h = _arg[1] | 0;
		Probe__Hit(ceHits);
		return Math.imul(w, h);
	}, Signal_map2((x, y) => [x, y], width, height));
	const viaMap2 = Signal_map2((w_1, h_1) => {
		Probe__Hit(mapHits);
		return Math.imul(w_1, h_1);
	}, width, height);
	const fixedRate = Signal_constant(20);
	const forwarded = viaCe;
	const bump = (v) => {
		Var$1__set_Value_2B595(v, Var$1__get_Value(v) + 1 | 0);
		Repaint__Now(repaint);
	};
	const widthNode = NodeModule_sourceWith("Var width", () => int32ToString(width.Peek()));
	const heightNode = NodeModule_sourceWith("Var height", () => int32ToString(height.Peek()));
	const ceSource = "let viaCe =\n    signal {\n        let! w = width\n        and! h = height\n        return w * h\n    }";
	const map2Source = "let viaMap2 =\n    Signal.map2\n        (fun w h -> w * h)\n        width\n        height";
	const fixedRateSource = "let fixedRate = signal { return 20 }";
	const forwardedSource = "let forwarded = signal { return! viaCe }";
	const ceNode = NodeModule_counting(ceHits, NodeModule_derivedWith("signal { }", () => int32ToString(viaCe.Peek())));
	const map2Node = NodeModule_counting(mapHits, NodeModule_derivedWith("Signal.map2", () => int32ToString(viaMap2.Peek())));
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press `Wider` or `Taller`. Both panels compute the same area from the same two sources, and each runs once per press. The `signal { }` block compiles to the `Signal.map2` call beside it."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				bump(width);
			}), Html_text_Z721C83C5("Wider")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_2) => {
				bump(height);
			}), Html_text_Z721C83C5("Taller")])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("w x h"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
				const arg = Var$1__get_Value(width) | 0;
				const arg_1 = Var$1__get_Value(height) | 0;
				return toText(printf("%d x %d"))(arg)(arg_1);
			})))]))
		])),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("let! + and!"),
			Code_block(ceSource),
			Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(ofArray([Html_code_Z721C83C5("and!"), Html_text_Z721C83C5(" keeps both reads at the same level, so the two inputs are parallel rather than nested.")])))),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("viaCe"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(viaCe.Value))))]))
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("Signal.map2"),
			Code_block(map2Source),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("What the block above compiles to. Same value, same run count - which is the point."))),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("viaMap2"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(viaMap2.Value))))]))
		]))])),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("return"),
			Code_block(fixedRateSource),
			Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(ofArray([
				Html_text_Z721C83C5("Press either button: this one never moves. A "),
				Html_code_Z721C83C5("return"),
				Html_text_Z721C83C5(" with no "),
				Html_code_Z721C83C5("let!"),
				Html_text_Z721C83C5(" reads nothing, so the node has no inputs and nothing can invalidate it.")
			])))),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("fixedRate"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(fixedRate.Value))))]))
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("return!"),
			Code_block(forwardedSource),
			Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(ofArray([
				Html_text_Z721C83C5("Always equal to "),
				Html_code_Z721C83C5("viaCe"),
				Html_text_Z721C83C5(" on the left, because "),
				Html_code_Z721C83C5("return!"),
				Html_text_Z721C83C5(" hands back the signal it was given - this is that same node, not a copy kept in step with it.")
			])))),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("forwarded"), Base_createElement("output", singleton(Html_text_5106B011(() => int32ToString(forwarded.Value))))]))
		]))])),
		graph(repaint, ofArray([
			op_EqualsEqualsGreater(widthNode, ceNode),
			op_EqualsEqualsGreater(heightNode, ceNode),
			op_EqualsEqualsGreater(widthNode, map2Node),
			op_EqualsEqualsGreater(heightNode, map2Node)
		])),
		legend
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Builder.fs.js.map