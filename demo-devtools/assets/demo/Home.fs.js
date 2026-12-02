import { printf, toText } from "./fable_modules/fable-library-js.5.28.0/String.js";
import { length, map, ofArray, singleton } from "./fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, map as map$1, singleton as singleton$1, toList } from "./fable_modules/fable-library-js.5.28.0/Seq.js";
import { attr_className_Z721C83C5, attr_href_Z721C83C5 } from "../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_a_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_h2_Z714D7FBE, Html_li_Z714D7FBE, Html_p_Z714D7FBE, Html_small_Z714D7FBE, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../src/Fable.Ripple.Dom/Html.fs.js";
import { all, catalogue } from "./Catalogue.fs.js";
import { HashRouter$1__Href_2B595 } from "../src/Fable.Ripple.Dom/Routing.fs.js";
import { router } from "./Router.fs.js";
//#region Home.fs.js
function sectionCard(section) {
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("home-section"),
		Html_h2_Z714D7FBE(singleton(Html_text_Z721C83C5(section.Title))),
		Html_ul_Z714D7FBE(toList(delay(() => append(singleton$1(attr_className_Z721C83C5("home-list")), delay(() => map$1((e) => Html_li_Z714D7FBE(ofArray([Html_a_Z714D7FBE(ofArray([attr_href_Z721C83C5(HashRouter$1__Href_2B595(router, e.Route)), Html_text_Z721C83C5(e.Title)])), Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_Z721C83C5(e.Description)))))])), section.Entries))))))
	]));
}
function render() {
	let arg, arg_1;
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("home"),
		Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_Z721C83C5((arg = length(all) | 0, arg_1 = length(catalogue) | 0, toText(printf("%d examples in %d sections. Each is a working page, with the source that produced it underneath."))(arg)(arg_1))))))),
		Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("home-grid"), Html_fragment_Z714D7FBE(map(sectionCard, catalogue))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Home.fs.js.map