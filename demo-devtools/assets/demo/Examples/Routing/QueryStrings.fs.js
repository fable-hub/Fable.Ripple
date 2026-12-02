import { FSharpRef, Union } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { tryParse } from "../../fable_modules/fable-library-js.5.28.0/Int32.js";
import { printf, split, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../../fable_modules/fable-library-js.5.28.0/Option.js";
import { map } from "../../fable_modules/fable-library-js.5.28.0/Array.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { append, delay, map as map$1, singleton as singleton$1, toList } from "../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_bindChecked_5AB39E06, attr_bindValue_Z5BF31D29, attr_custom_1B55B38A, attr_role_Z721C83C5, attr_type$0027_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { Prism$2, RouteCodec_tryParseHash, RouteCodec_tryToHash, Tuple_Query_Optional_int, Tuple_Query_Required_string, Tuple_Query_flag, Tuple_Query_strings, Tuple_map, Tuple_ofCase1, Tuple_path } from "../../../src/Fable.UrlParser/UrlCodec.fs.js";
//#region Examples/Routing/QueryStrings.fs.js
var Route = class extends Union {
	constructor(query, tags, page, draft) {
		super();
		this.tag = 0;
		this.fields = [
			query,
			tags,
			page,
			draft
		];
	}
	cases() {
		return ["Search"];
	}
};
var codecs = singleton(Tuple_ofCase1(new Prism$2((tupledArg) => new Route(tupledArg[0], tupledArg[1], tupledArg[2], tupledArg[3]), (_arg) => {
	const t = _arg.fields[1];
	return [
		_arg.fields[0],
		t,
		_arg.fields[2],
		_arg.fields[3]
	];
}), Tuple_map((tupledArg) => {
	const _arg = tupledArg[0];
	const d = tupledArg[1];
	const t = _arg[0][1];
	return [void 0, [
		_arg[0][0][1],
		t,
		_arg[1],
		d
	]];
}, (tupledArg_1) => {
	const _arg_2 = tupledArg_1[1];
	const t_1 = _arg_2[1];
	const q_1 = _arg_2[0];
	const p_1 = _arg_2[2];
	const d_1 = _arg_2[3];
	return [[[[void 0, q_1], t_1], p_1], d_1];
}, Tuple_Query_flag("draft", Tuple_Query_Optional_int("page", Tuple_Query_strings("tag", Tuple_Query_Required_string("q", Tuple_path("search"))))))));
function render() {
	const query = Var_create("signals");
	const tags = Var_create("reactive,fsharp");
	const page = Var_create("");
	const draft = Var_create(false);
	const parsedInput = Var_create("#/search?q=signals&tag=reactive&tag=fsharp");
	const route = () => {
		let array_1;
		const tagList = ofArray((array_1 = map((s) => s.trim(), split(Var$1__get_Value(tags), [","], void 0, 0)), array_1.filter((s_1) => s_1 !== "")));
		let pageValue;
		let matchValue;
		const cell = new FSharpRef(0);
		matchValue = [tryParse(Var$1__get_Value(page), 7, false, 32, cell), cell.contents];
		if (matchValue[0]) pageValue = matchValue[1] | 0;
		else pageValue = void 0;
		return new Route(Var$1__get_Value(query), tagList, pageValue, Var$1__get_Value(draft));
	};
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press the samples, then edit the fields. `tag` can repeat and arrives as a list, `draft` is a flag with no value, and an empty optional field drops out of the URL."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("q (required)"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(query)))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("tags (repeated)"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(tags)))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("page (optional)"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(page)))])),
			Html_label_Z714D7FBE(ofArray([Html_input_Z714D7FBE(ofArray([attr_type$0027_Z721C83C5("checkbox"), attr_bindChecked_5AB39E06(draft)])), Html_text_Z721C83C5("draft (flag)")]))
		])),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("built URL"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => defaultArg(RouteCodec_tryToHash(codecs, route()), "(no codec builds it)"))))])),
		Html_div_Z714D7FBE(toList(delay(() => append(singleton$1(attr_role_Z721C83C5("group")), delay(() => map$1((sample) => Html_button_Z714D7FBE(ofArray([
			attr_custom_1B55B38A("aria-current", () => Var$1__get_Value(parsedInput) === sample ? "true" : "false"),
			on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(parsedInput, sample);
			}),
			Html_text_Z721C83C5(sample)
		])), [
			"#/search?q=signals&tag=reactive&tag=fsharp",
			"#/search?q=signals&page=2&draft",
			"#/search?tag=reactive",
			"#/search?q=a&q=b"
		])))))),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("url"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(parsedInput)))])),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("parsed back"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
			const matchValue_1 = RouteCodec_tryParseHash(codecs, Var$1__get_Value(parsedInput));
			if (matchValue_1.tag === 1) return "Error: " + matchValue_1.fields[0];
			else {
				const route_1 = matchValue_1.fields[0];
				return toText(printf("%A"))(route_1);
			}
		})))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=QueryStrings.fs.js.map