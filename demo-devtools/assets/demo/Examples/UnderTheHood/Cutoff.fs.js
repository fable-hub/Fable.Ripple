import { int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { ofArray } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_map, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Button_action_Z23F5BD83, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { Probe_$ctor_Z721C83C5, Probe__Hit, Probe__Reset, Repaint_$ctor, Repaint__Now, Trace_$ctor, Trace__Begin, Trace__Note_Z721C83C5, probes, traceStrip } from "../Widgets.fs.js";
import { NodeModule_counting, NodeModule_derivedWith, NodeModule_sourceWith, graph, legend, op_EqualsEqualsGreater } from "../Schematic.fs.js";
//#region Examples/UnderTheHood/Cutoff.fs.js
function render() {
	const repaint = Repaint_$ctor();
	const trace = Trace_$ctor();
	const parityHits = Probe_$ctor_Z721C83C5("parity ran");
	const expensiveHits = Probe_$ctor_Z721C83C5("expensive ran");
	const n = Var_create(4);
	const parity = Signal_map((v) => {
		Probe__Hit(parityHits);
		Trace__Note_Z721C83C5(trace, "parity");
		if (v % 2 === 0) return "even";
		else return "odd";
	}, n);
	const expensive = Signal_map((p) => {
		Probe__Hit(expensiveHits);
		Trace__Note_Z721C83C5(trace, "expensive");
		return p.toLocaleUpperCase() + "!";
	}, parity);
	const step = (by) => {
		Trace__Begin(trace);
		Var$1__set_Value_2B595(n, Var$1__get_Value(n) + by | 0);
		Repaint__Now(repaint);
	};
	const nNode = NodeModule_sourceWith("n", () => int32ToString(n.Peek()));
	const parityNode = NodeModule_counting(parityHits, NodeModule_derivedWith("parity", () => parity.Peek() || ""));
	const expensiveNode = NodeModule_counting(expensiveHits, NodeModule_derivedWith("expensive", () => expensive.Peek() || ""));
	return Stack_stack(ofArray([
		Try_observe("Press `+2`: `parity` runs, gets `even` again, and stops there - `expensive` does not run. Press `+1`: the parity flips and `expensive` runs."),
		Row_row(ofArray([
			Button_action_Z23F5BD83("+2 (parity unchanged)", (_arg) => {
				step(2);
			}),
			Button_action_Z23F5BD83("+1 (parity flips)", (_arg_1) => {
				step(1);
			}),
			Button_action_Z23F5BD83("Reset counters", (_arg_2) => {
				Probe__Reset(parityHits);
				Probe__Reset(expensiveHits);
				Repaint__Now(repaint);
			})
		])),
		graph(repaint, ofArray([op_EqualsEqualsGreater(nNode, parityNode), op_EqualsEqualsGreater(parityNode, expensiveNode)])),
		legend,
		probes(repaint, ofArray([parityHits, expensiveHits])),
		traceStrip(repaint, trace, ofArray(["parity", "expensive"]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Cutoff.fs.js.map