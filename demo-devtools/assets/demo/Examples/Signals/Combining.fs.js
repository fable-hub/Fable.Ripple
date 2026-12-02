import { getCharAtIndex } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Signal_map, Signal_map2, Signal_map3, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Base_createElement } from "../../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_bindChecked_5AB39E06, attr_bindValue_Z5BF31D29, attr_role_Z721C83C5, attr_type$0027_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { Try_observe } from "../Components.fs.js";
import { Probe_$ctor_Z721C83C5, Probe__Hit, Probe__get_Hits, Repaint_$ctor, repaintAfter } from "../Widgets.fs.js";
import { NodeModule_beating, NodeModule_counting, NodeModule_derivedWith, NodeModule_flag, NodeModule_sourceWith, graph, legend, op_EqualsEqualsGreater } from "../Schematic.fs.js";
//#region Examples/Signals/Combining.fs.js
function render() {
	const repaint = Repaint_$ctor();
	const hits = Probe_$ctor_Z721C83C5("map3 ran");
	const shoutHits = Probe_$ctor_Z721C83C5("map ran");
	const initialsHits = Probe_$ctor_Z721C83C5("map2 ran");
	const first = Var_create("Ada");
	const last = Var_create("Lovelace");
	const isExcited = Var_create(false);
	const shout = Signal_map((s) => {
		Probe__Hit(shoutHits);
		return s.toLocaleUpperCase();
	}, last);
	const fullName = Signal_map3((first_1, last_1, isExcited_1) => {
		Probe__Hit(hits);
		const name = first_1 + " " + last_1;
		return isExcited_1 ? name + "!" : name;
	}, first, shout, isExcited);
	const initials = Signal_map2((f_1, l) => {
		Probe__Hit(initialsHits);
		return (f_1[0] ?? getCharAtIndex(f_1, 0)) + (l[0] ?? getCharAtIndex(l, 0));
	}, first, last);
	const firstNode = NodeModule_sourceWith("Var first", () => first.Peek() || "");
	const lastNode = NodeModule_sourceWith("Var last", () => last.Peek() || "");
	const excitedNode = NodeModule_flag("Is excited", isExcited);
	const shoutNode = NodeModule_beating(() => Probe__get_Hits(shoutHits) | 0, NodeModule_derivedWith("shout", () => shout.Peek() || ""));
	const fullNode = NodeModule_counting(hits, NodeModule_derivedWith("fullName", () => fullName.Peek() || ""));
	const initialsNode = NodeModule_beating(() => Probe__get_Hits(initialsHits) | 0, NodeModule_derivedWith("initials", () => initials.Peek() || ""));
	repaintAfter(repaint, () => {
		fullName.Value;
		initials.Value;
	});
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Type in `first`: `fullName` runs once per keystroke. Type in `last` and follow the lit edges: the change reaches `fullName` through `shout`, and `initials` directly."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("first"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(first)))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("last"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(last)))])),
			Html_label_Z714D7FBE(ofArray([Html_input_Z714D7FBE(ofArray([attr_type$0027_Z721C83C5("checkbox"), attr_bindChecked_5AB39E06(isExcited)])), Html_text_Z721C83C5("excited")]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("shout"), Base_createElement("output", singleton(Html_text_5106B011(() => shout.Value || "")))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("fullName"), Base_createElement("output", singleton(Html_text_5106B011(() => fullName.Value || "")))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("initials"), Base_createElement("output", singleton(Html_text_5106B011(() => initials.Value || "")))]))
		])),
		graph(repaint, ofArray([
			op_EqualsEqualsGreater(lastNode, shoutNode),
			op_EqualsEqualsGreater(firstNode, fullNode),
			op_EqualsEqualsGreater(shoutNode, fullNode),
			op_EqualsEqualsGreater(excitedNode, fullNode),
			op_EqualsEqualsGreater(firstNode, initialsNode),
			op_EqualsEqualsGreater(lastNode, initialsNode)
		])),
		legend
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Combining.fs.js.map