import { comparePrimitives, createAtom, int32ToString } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../../fable_modules/fable-library-js.5.28.0/Option.js";
import { max, min } from "../../fable_modules/fable-library-js.5.28.0/Double.js";
import { filter, length, ofArray, singleton, skip, sortBy, toArray, truncate } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { attr_className_Z721C83C5, attr_disabled_233A5940, attr_role_Z721C83C5, attr_value_5106B011, attr_value_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_each_Z7426A257, Html_fragment_Z714D7FBE, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_li_Z714D7FBE, Html_option_Z714D7FBE, Html_output_Z714D7FBE, Html_select_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_change_41EFD311, on_click_2527B487, on_input_41EFD311 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Try_observe } from "../Components.fs.js";
//#region Examples/Routing/UrlState.fs.js
var ProductQuery = class extends Record {
	constructor(Search, Page, Sort) {
		super();
		this.Search = Search;
		this.Page = Page;
		this.Sort = Sort;
	}
};
var ProductQueryModule_empty = new ProductQuery(void 0, void 0, void 0);
var current = createAtom(() => ProductQueryModule_empty);
var navigate = createAtom((value) => {});
var replace = createAtom((value) => {});
var back = createAtom(() => {});
function connect(c, n, r, b) {
	current(c);
	navigate(n);
	replace(r);
	back(b);
}
var catalogue = ofArray([
	[
		"Reactive signals",
		"library",
		12
	],
	[
		"Signal combinators",
		"library",
		30
	],
	[
		"Keyed list rendering",
		"rendering",
		8
	],
	[
		"URL codecs",
		"routing",
		21
	],
	[
		"Scope disposal",
		"library",
		5
	],
	[
		"Attribute bindings",
		"rendering",
		17
	],
	[
		"Hash router",
		"routing",
		3
	],
	[
		"Equality cutoff",
		"library",
		26
	]
]);
var pageSize = 3;
function render() {
	const search = () => defaultArg(current()().Search, "");
	const page = () => defaultArg(current()().Page, 1) | 0;
	const sort = () => defaultArg(current()().Sort, "name");
	const matching = () => {
		const needle = search().toLocaleLowerCase();
		return sortBy((tupledArg_1) => {
			const name_1 = tupledArg_1[0];
			const hits = tupledArg_1[2] | 0;
			if (sort() === "hits") return int32ToString(1e3 - hits | 0);
			else return name_1;
		}, filter((tupledArg) => {
			const name = tupledArg[0];
			const tag = tupledArg[1];
			if (needle === "" ? true : name.toLocaleLowerCase().indexOf(needle) >= 0) return true;
			else return tag.indexOf(needle) >= 0;
		}, catalogue), { Compare: (x, y) => comparePrimitives(x, y) | 0 });
	};
	const pageCount = () => max(1, ~~((length(matching()) + pageSize - 1 | 0) / pageSize)) | 0;
	const visible = () => {
		let list_2;
		return truncate(pageSize, (list_2 = matching(), skip(min(length(matching()), Math.imul(page() - 1, pageSize)), list_2)));
	};
	const withSearch = (text) => {
		let bind$0040;
		replace()((bind$0040 = current()(), new ProductQuery(text === "" ? void 0 : text, void 0, bind$0040.Sort)));
	};
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Search, change page and sort, and watch the address bar follow. Reload and nothing is lost. Back steps through the pages, not through every keystroke."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("search "), Html_input_Z714D7FBE(ofArray([attr_value_5106B011(search), on_input_41EFD311((v) => {
				withSearch(v);
			})]))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("sort "), Html_select_Z714D7FBE(ofArray([
				attr_value_5106B011(sort),
				on_change_41EFD311((v_1) => {
					let bind$0040_1;
					navigate()((bind$0040_1 = current()(), new ProductQuery(bind$0040_1.Search, bind$0040_1.Page, v_1)));
				}),
				Html_option_Z714D7FBE(ofArray([attr_value_Z721C83C5("name"), Html_text_Z721C83C5("name")])),
				Html_option_Z714D7FBE(ofArray([attr_value_Z721C83C5("hits"), Html_text_Z721C83C5("hits")]))
			]))])),
			Html_button_Z714D7FBE(ofArray([
				attr_disabled_233A5940(() => page() <= 1),
				on_click_2527B487((_arg_2) => {
					let bind$0040_2;
					navigate()((bind$0040_2 = current()(), new ProductQuery(bind$0040_2.Search, page() - 1 | 0, bind$0040_2.Sort)));
				}),
				Html_text_Z721C83C5("Previous")
			])),
			Html_button_Z714D7FBE(ofArray([
				attr_disabled_233A5940(() => page() >= pageCount()),
				on_click_2527B487((_arg_3) => {
					let bind$0040_3;
					navigate()((bind$0040_3 = current()(), new ProductQuery(bind$0040_3.Search, page() + 1 | 0, bind$0040_3.Sort)));
				}),
				Html_text_Z721C83C5("Next")
			])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_4) => {
				back()();
			}), Html_text_Z721C83C5("Back")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_5) => {
				navigate()(ProductQueryModule_empty);
			}), Html_text_Z721C83C5("Clear")]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("page"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => {
				const arg = page() | 0;
				const arg_1 = pageCount() | 0;
				return toText(printf("%d of %d"))(arg)(arg_1);
			})))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("matches"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(() => int32ToString(length(matching())))))])),
			Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("sort"), Html_output_Z714D7FBE(singleton(Html_text_5106B011(sort)))]))
		])),
		Html_ul_Z714D7FBE(ofArray([attr_className_Z721C83C5("moves-list"), Html_each_Z7426A257(() => toArray(visible()), (tupledArg_2) => {
			return tupledArg_2[0];
		}, (tupledArg_3) => {
			const name_3 = tupledArg_3[0];
			const tag_1 = tupledArg_3[1];
			const hits_1 = tupledArg_3[2] | 0;
			return Html_li_Z714D7FBE(singleton(Html_text_Z721C83C5(toText(printf("%s  [%s]  %d"))(name_3)(tag_1)(hits_1))));
		})]))
	]));
}
//#endregion
export { ProductQuery, ProductQueryModule_empty, back, connect, current, navigate, render, replace };

//# sourceMappingURL=UrlState.fs.js.map