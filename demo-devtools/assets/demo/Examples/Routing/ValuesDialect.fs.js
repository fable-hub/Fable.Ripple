import { Record, Union } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../../fable_modules/fable-library-js.5.28.0/Option.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, map, singleton as singleton$1, toList } from "../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_bindValue_Z5BF31D29, attr_custom_1B55B38A, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_article_Z714D7FBE, Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_header_Z721C83C5, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_p_Z714D7FBE, Html_small_Z721C83C5, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Code_block, Try_observe } from "../Components.fs.js";
import { Prism$2, RouteCodec_tryParseHash, RouteCodec_tryToHash, Tuple_ofCase1, Tuple_path, Tuple_string, Values_Query_Optional_int, Values_Query_Required_string, Values_asCase, Values_create, Values_segment } from "../../../src/Fable.UrlParser/UrlCodec.fs.js";
//#region Examples/Routing/ValuesDialect.fs.js
var Filters = class extends Record {
	constructor(Query, Page, Sort) {
		super();
		this.Query = Query;
		this.Page = Page;
		this.Sort = Sort;
	}
};
var Route = class extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return ["Browse", "Tag"];
	}
};
var Prisms_browse = new Prism$2((Item) => new Route(0, [Item]), (_arg) => {
	if (_arg.tag === 0) return _arg.fields[0];
	else return;
});
var Prisms_tag = new Prism$2((name) => new Route(1, [name]), (_arg) => {
	if (_arg.tag === 1) return _arg.fields[0];
	else return;
});
var codecs = ofArray([Values_asCase(Prisms_browse, Values_Query_Required_string("sort", (_arg_2) => _arg_2.Sort, Values_Query_Optional_int("page", (_arg_1) => _arg_1.Page, Values_Query_Required_string("q", (_arg) => _arg.Query, Values_segment("browse", Values_create((query) => ((page) => ((sort) => new Filters(query, page, sort))))))))), Tuple_ofCase1(Prisms_tag, Tuple_string(Tuple_path("tag")))]);
function render() {
	const url = Var_create("#/browse?q=signals&sort=recent");
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press each sample. `Tuple` and `Values` codecs sit in the same list and parse the same URLs. The last sample is missing the required `sort`, and the error names it."),
		Html_div_Z714D7FBE(toList(delay(() => append(singleton$1(attr_role_Z721C83C5("group")), delay(() => map((sample) => Html_button_Z714D7FBE(ofArray([
			attr_custom_1B55B38A("aria-current", () => Var$1__get_Value(url) === sample ? "true" : "false"),
			on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(url, sample);
			}),
			Html_text_Z721C83C5(sample)
		])), [
			"#/browse?q=signals&sort=recent",
			"#/browse?q=signals&page=3&sort=name",
			"#/tag/reactive",
			"#/browse?q=signals"
		])))))),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("url"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(url)))])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("parsed (either dialect)"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
				const matchValue = RouteCodec_tryParseHash(codecs, Var$1__get_Value(url));
				if (matchValue.tag === 1) return "Error: " + matchValue.fields[0];
				else {
					const route = matchValue.fields[0];
					return toText(printf("%A"))(route);
				}
			})))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("rebuilt"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
				const matchValue_1 = RouteCodec_tryParseHash(codecs, Var$1__get_Value(url));
				if (matchValue_1.tag === 1) return "-";
				else {
					const route_1 = matchValue_1.fields[0];
					return defaultArg(RouteCodec_tryToHash(codecs, route_1), "(no codec builds it)");
				}
			})))]))
		])),
		Html_div_Z714D7FBE(ofArray([Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("Values - named"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("Each value carries a getter, so swapping two is a compile error."))),
			Code_block("Values.create (fun query page sort -> { ... })\n|> Values.segment \"browse\"\n|> Values.Query.Required.string \"q\" _.Query\n|> Values.Query.Optional.int \"page\" _.Page\n|> Values.Query.Required.string \"sort\" _.Sort\n|> Values.asCase Prisms.browse")
		])), Html_article_Z714D7FBE(ofArray([
			Html_header_Z721C83C5("Tuple - positional"),
			Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("Terser, and fine for one or two values. Past three, position is easy to get wrong."))),
			Code_block("Tuple.path \"tag\"\n|> Tuple.string\n|> Tuple.ofCase1 Prisms.tag")
		]))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=ValuesDialect.fs.js.map