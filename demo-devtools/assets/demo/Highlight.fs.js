import { ofArray, singleton } from "./fable_modules/fable-library-js.5.28.0/List.js";
import { attr_custom_Z384F8060 } from "../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_code_Z721C83C5, Html_elem, Html_pre_Z714D7FBE } from "../src/Fable.Ripple.Dom/Html.fs.js";
//#region Highlight.fs.js
/**
* Coloured by `<nacara-highlight>`, which the docs page defines (`TreeSitter.browser` in docs/Site.fs).
* `code` is an attribute because a property set before the element is defined is lost on upgrade.
* The `<pre><code>` child shows the plain text until then; the element colours that same `<code>`.
*/
function fsharp(code) {
	return Html_elem("nacara-highlight", ofArray([
		attr_custom_Z384F8060("language", "fsharp"),
		attr_custom_Z384F8060("code", code),
		Html_pre_Z714D7FBE(singleton(Html_code_Z721C83C5(code)))
	]));
}
//#endregion
export { fsharp };

//# sourceMappingURL=Highlight.fs.js.map