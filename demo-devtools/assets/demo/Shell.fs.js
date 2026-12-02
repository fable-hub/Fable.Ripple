import { int32ToString } from "./fable_modules/fable-library-js.5.28.0/Util.js";
import { join, split } from "./fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "./fable_modules/fable-library-js.5.28.0/List.js";
import { initialize } from "./fable_modules/fable-library-js.5.28.0/Seq.js";
import { attr_aria_Z384F8060, attr_className_Z721C83C5 } from "../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_div_Z714D7FBE, Html_dynamic_70E9CA6A, Html_get_none, Html_h2_Z714D7FBE, Html_p_Z714D7FBE, Html_span_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../src/Fable.Ripple.Dom/Html.fs.js";
import { fsharp } from "./Highlight.fs.js";
//#region Shell.fs.js
/**
* Assemble the shell. The demo views arrive as parameters rather than being
* referenced directly, so this file compiles ahead of them and `Main.fs`
* stays the only place that knows the route -> view table.
* 
* Demo and source are stacked rather than tabbed: reading the code while
* using the demo was the whole point, and tabs made that a switching exercise.
* 
* No sidebar or appbar here: the demo mounts inside the docs site's own
* page, and the site's navbar and sidebar are what carry that chrome now.
*/
function render(title, description, demo, source, codeAction) {
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("content"),
		Html_h2_Z714D7FBE(singleton(Html_text_5106B011(title))),
		Html_p_Z714D7FBE(ofArray([attr_className_Z721C83C5("lede"), Html_text_5106B011(description)])),
		Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("panel"), Html_dynamic_70E9CA6A(() => Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("example"), demo()])))])),
		Html_dynamic_70E9CA6A(() => {
			const matchValue = source();
			if (matchValue != null) {
				const name = matchValue[0];
				const code = matchValue[1];
				return Html_div_Z714D7FBE(ofArray([
					attr_className_Z721C83C5("code-panel"),
					Html_div_Z714D7FBE(ofArray([
						attr_className_Z721C83C5("code-name"),
						Html_span_Z714D7FBE(singleton(Html_text_Z721C83C5(name))),
						Html_span_Z714D7FBE(ofArray([Html_span_Z714D7FBE(ofArray([attr_className_Z721C83C5("code-status"), Html_text_Z721C83C5("highlighting…")])), codeAction()]))
					])),
					Html_div_Z714D7FBE(ofArray([
						attr_className_Z721C83C5("code-body"),
						Html_div_Z714D7FBE(ofArray([
							attr_className_Z721C83C5("code-lines"),
							attr_aria_Z384F8060("hidden", "true"),
							Html_text_Z721C83C5(join("\n", initialize(split(code, ["\n"], void 0, 0).length, (i) => int32ToString(i + 1 | 0))))
						])),
						fsharp(code)
					]))
				]));
			} else return Html_get_none();
		})
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Shell.fs.js.map