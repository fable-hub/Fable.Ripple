import { split } from "../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../fable_modules/fable-library-js.5.28.0/Option.js";
import { append, empty, mapIndexed, ofArray, singleton } from "../fable_modules/fable-library-js.5.28.0/List.js";
import { attr_classList_Z30A5DE4, attr_className_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_code_Z721C83C5, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_p_Z714D7FBE, Html_text_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../src/Fable.Ripple.Dom/Events.fs.js";
import { fsharp } from "../Highlight.fs.js";
//#region Examples/Components.fs.js
function styled(name, element, items) {
	return element(append(items, singleton(attr_classList_Z30A5DE4(singleton([name, true])))));
}
function Stack_stack(items) {
	return styled("stack", Html_div_Z714D7FBE, items);
}
attr_classList_Z30A5DE4(singleton(["is-narrow", true]));
function Row_row(items) {
	return styled("row", Html_div_Z714D7FBE, items);
}
attr_classList_Z30A5DE4(singleton(["is-top", true]));
/**
* A literal label.
*/
function Button_action_Z23F5BD83(label, onClick, extra) {
	return Html_button_Z714D7FBE(append(ofArray([on_click_2527B487(onClick), Html_text_Z721C83C5(label)]), defaultArg(extra, empty())));
}
/**
* The main action. At most one per row - emphasis that is everywhere is not
* emphasis.
* 
* The class lands AFTER `extra`, for the reason `styled` gives: a caller's
* `attr.className` owns the whole attribute and would drop it, whereas
* `classList` appends a token and survives.
*/
function Button_primary_Z23F5BD83(label, onClick, extra) {
	return Html_button_Z714D7FBE(append(ofArray([on_click_2527B487(onClick), Html_text_Z721C83C5(label)]), append(defaultArg(extra, empty()), singleton(attr_classList_Z30A5DE4(singleton(["primary", true]))))));
}
function prose(text) {
	return mapIndexed((i, piece) => {
		if (i % 2 === 1) return Html_code_Z721C83C5(piece);
		else return Html_text_Z721C83C5(piece);
	}, ofArray(split(text, ["`"], void 0, 0)));
}
/**
* What to do and what to watch for, in one or two sentences, above the demo.
* 
* Stating the point up front means the reader knows what they are looking
* at before they look at it, rather than being told afterwards what they
* should have noticed. Every example turned out to fit in one or two
* sentences; the numbered list this replaced only ever made "press this,
* watch that" look like a procedure.
*/
function Try_observe(text) {
	return Html_p_Z714D7FBE(singleton(Html_fragment_Z714D7FBE(prose(text))));
}
/**
* What the reader should now be seeing, and why it matters.
*/
function Try_outcome(text) {
	return Html_p_Z714D7FBE(ofArray([attr_classList_Z30A5DE4(singleton(["outcome", true])), Html_fragment_Z714D7FBE(prose(text))]));
}
function Code_block(source) {
	return Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("specimen"), fsharp(source)]));
}
/**
* One column: what it is, what it claims, and the live proof.
*/
function Compare_side(label, claim, body) {
	return Html_article_Z714D7FBE(ofArray([
		Html_header_Z721C83C5(label),
		Html_p_Z714D7FBE(singleton(Html_fragment_Z714D7FBE(prose(claim)))),
		body
	]));
}
function Compare_compare(sides) {
	return Html_div_Z714D7FBE(sides);
}
//#endregion
export { Button_action_Z23F5BD83, Button_primary_Z23F5BD83, Code_block, Compare_compare, Compare_side, Row_row, Stack_stack, Try_observe, Try_outcome };

//# sourceMappingURL=Components.fs.js.map