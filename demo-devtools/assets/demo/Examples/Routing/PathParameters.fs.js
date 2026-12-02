import { Union } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../../fable_modules/fable-library-js.5.28.0/Option.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { append, collect, delay, singleton as singleton$1, toList } from "../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_bindValue_Z5BF31D29, attr_custom_1B55B38A, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_output_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { Prism$2, RouteCodec_tryParseHash, RouteCodec_tryToHash, Tuple_custom, Tuple_fragment, Tuple_int, Tuple_ofCase1, Tuple_ofCase2, Tuple_path, Tuple_segment, Tuple_string } from "../../../src/Fable.UrlParser/UrlCodec.fs.js";
//#region Examples/Routing/PathParameters.fs.js
var Level = class Level extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return ["Low", "High"];
	}
	static Low = new Level(0, []);
	static High = new Level(1, []);
};
function LevelModule_tryParse(_arg) {
	switch (_arg) {
		case "low": return Level.Low;
		case "high": return Level.High;
		default: return;
	}
}
function LevelModule_toString(_arg) {
	if (_arg.tag === 1) return "high";
	else return "low";
}
var Route = class extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Doc",
			"Task",
			"Article"
		];
	}
};
var Prisms_doc = new Prism$2((tupledArg) => new Route(0, [tupledArg[0], tupledArg[1]]), (_arg) => {
	if (_arg.tag === 0) {
		const p = _arg.fields[1] | 0;
		return [_arg.fields[0], p];
	} else return;
});
var Prisms_task = new Prism$2((level) => new Route(1, [level]), (_arg) => {
	if (_arg.tag === 1) return _arg.fields[0];
	else return;
});
var Prisms_article = new Prism$2((tupledArg) => new Route(2, [tupledArg[0], tupledArg[1]]), (_arg) => {
	if (_arg.tag === 2) {
		const sec = _arg.fields[1];
		return [_arg.fields[0], sec];
	} else return;
});
var codecs = ofArray([
	Tuple_ofCase2(Prisms_doc, Tuple_int(Tuple_segment("page", Tuple_string(Tuple_path("doc"))))),
	Tuple_ofCase1(Prisms_task, Tuple_custom("Level", LevelModule_tryParse, LevelModule_toString, Tuple_path("priority"))),
	Tuple_ofCase2(Prisms_article, Tuple_fragment(Tuple_string(Tuple_path("article"))))
]);
function render() {
	const url = Var_create("#/doc/guides/page/3");
	const samples = ofArray([
		["#/doc/guides/page/3", "two typed segments"],
		["#/doc/guides/page/three", "int segment, not an int"],
		["#/priority/high", "a custom conversion"],
		["#/priority/urgent", "custom conversion says no"],
		["#/article/hello%20world", "a percent-encoded slug"],
		["#/article/hello%20world#notes", "and a fragment"],
		["#/doc/guides", "too few segments"]
	]);
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press each sample, including the two that fail. The errors say which part did not match: a segment that is not a number, or a value the conversion rejected. `rebuilt from the route` runs the same codec backwards."),
		Html_div_Z714D7FBE(toList(delay(() => append(singleton$1(attr_role_Z721C83C5("group")), delay(() => collect((matchValue) => {
			const value = matchValue[0];
			const label = matchValue[1];
			return singleton$1(Html_button_Z714D7FBE(ofArray([
				attr_custom_1B55B38A("aria-current", () => Var$1__get_Value(url) === value ? "true" : "false"),
				on_click_2527B487((_arg) => {
					Var$1__set_Value_2B595(url, value);
				}),
				Html_text_Z721C83C5(label)
			])));
		}, samples)))))),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("url"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(url)))])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("parsed"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
				const matchValue_1 = RouteCodec_tryParseHash(codecs, Var$1__get_Value(url));
				if (matchValue_1.tag === 1) return "Error: " + matchValue_1.fields[0];
				else {
					const route = matchValue_1.fields[0];
					return toText(printf("%A"))(route);
				}
			})))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("rebuilt from the route"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
				const matchValue_2 = RouteCodec_tryParseHash(codecs, Var$1__get_Value(url));
				if (matchValue_2.tag === 1) return "-";
				else {
					const route_1 = matchValue_2.fields[0];
					return defaultArg(RouteCodec_tryToHash(codecs, route_1), "(no codec builds it)");
				}
			})))]))
		]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=PathParameters.fs.js.map