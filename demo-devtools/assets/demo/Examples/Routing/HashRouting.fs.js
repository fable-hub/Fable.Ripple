import { equals } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Union } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../../fable_modules/fable-library-js.5.28.0/Option.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_map, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_bindValue_Z5BF31D29, attr_className_Z721C83C5, attr_custom_1B55B38A, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_dynamic_70E9CA6A, Html_fragment_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_p_Z714D7FBE, Html_p_Z721C83C5, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
import { FSharpResult$2 } from "../../fable_modules/fable-library-js.5.28.0/Result.js";
import { Prism$2, RouteCodec_tryParseHash, RouteCodec_tryToHash, Tuple_int, Tuple_ofCase, Tuple_ofCase1, Tuple_path, Tuple_string } from "../../../src/Fable.UrlParser/UrlCodec.fs.js";
//#region Examples/Routing/HashRouting.fs.js
var Route = class Route extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Overview",
			"User",
			"Post"
		];
	}
	static Overview = new Route(0, []);
};
var Prisms_user = new Prism$2((id) => new Route(1, [id]), (_arg) => {
	if (_arg.tag === 1) return _arg.fields[0] | 0;
	else return;
});
var Prisms_post = new Prism$2((slug) => new Route(2, [slug]), (_arg) => {
	if (_arg.tag === 2) return _arg.fields[0];
	else return;
});
var codecs = ofArray([
	Tuple_ofCase(Route.Overview, Tuple_path("overview")),
	Tuple_ofCase1(Prisms_user, Tuple_int(Tuple_path("user"))),
	Tuple_ofCase1(Prisms_post, Tuple_string(Tuple_path("post")))
]);
function render() {
	const url = Var_create("#/overview");
	const parsed = Signal_map((path) => RouteCodec_tryParseHash(codecs, path), url);
	const link = (route, label) => {
		const href = defaultArg(RouteCodec_tryToHash(codecs, route), "#");
		return Html_button_Z714D7FBE(ofArray([
			attr_custom_1B55B38A("aria-current", () => equals(parsed.Value, new FSharpResult$2(0, [route])) ? "true" : "false"),
			on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(url, href);
			}),
			Html_text_Z721C83C5(label + "  " + href)
		]));
	};
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press a link, or edit the address bar by hand. The page follows either way, because both go through the same codecs. Type a URL that matches nothing and the error says which codec got furthest."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			link(Route.Overview, "Overview"),
			link(new Route(1, [42]), "User"),
			link(new Route(2, ["hello-world"]), "Post")
		])),
		Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("address bar"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(url)))])),
		Html_dynamic_70E9CA6A(() => {
			const matchValue = parsed.Value;
			if (matchValue.tag === 1) {
				const message = matchValue.fields[0];
				return Html_p_Z714D7FBE(ofArray([attr_className_Z721C83C5("error"), Html_text_Z721C83C5("No codec matched: " + message)]));
			} else switch (matchValue.fields[0].tag) {
				case 1: {
					const id = matchValue.fields[0].fields[0] | 0;
					return Html_p_Z714D7FBE(singleton(Html_text_Z721C83C5(toText(printf("User page for id %d."))(id))));
				}
				case 2: {
					const slug = matchValue.fields[0].fields[0];
					return Html_p_Z714D7FBE(singleton(Html_text_Z721C83C5(toText(printf("Post page for %A."))(slug))));
				}
				default: return Html_p_Z721C83C5("The overview page.");
			}
		})
	]));
}
//#endregion
export { render };

//# sourceMappingURL=HashRouting.fs.js.map