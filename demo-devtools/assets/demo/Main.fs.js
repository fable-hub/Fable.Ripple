import { equals } from "./fable_modules/fable-library-js.5.28.0/Util.js";
import { Union } from "./fable_modules/fable-library-js.5.28.0/Types.js";
import { defaultArg } from "./fable_modules/fable-library-js.5.28.0/Option.js";
import { ofArray, singleton } from "./fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../src/Fable.Ripple/Types.fs.js";
import { Signal_effect, Signal_map, Var_create } from "../src/Fable.Ripple/Api.fs.js";
import { attr_classList_ZA225E0A, attr_className_Z721C83C5 } from "../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_get_none, Html_mount, Html_text_5106B011 } from "../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../src/Fable.Ripple.Dom/Events.fs.js";
import { install } from "../src/Fable.Ripple.Devtools/Devtools.fs.js";
import { ProductQueryModule_empty, connect } from "./Examples/Routing/UrlState.fs.js";
import { Route, RoutingExample, canonical, entryOf, firstRoute, sectionOf } from "./Catalogue.fs.js";
import { HashRouter$1__Href_2B595, HashRouter$1__Jump_Z524259A4, HashRouter$1__ModifyUrl_2B595, HashRouter$1__NewUrl_2B595, HashRouter$1__get_CurrentRoute } from "../src/Fable.Ripple.Dom/Routing.fs.js";
import { router, validate } from "./Router.fs.js";
import { render as render$1 } from "./Home.fs.js";
import { copyToClipboard, listingForRoute, sourceForRoute } from "./Sources.fs.js";
import { render as render$2 } from "./Shell.fs.js";
//#region Main.fs.js
install();
var defaultRoute = Route.Home;
var shellRoute = Signal_map((arg) => canonical(defaultArg(arg, defaultRoute)), HashRouter$1__get_CurrentRoute(router));
function currentRoute() {
	return shellRoute.Value;
}
function rawRoute() {
	return defaultArg(HashRouter$1__get_CurrentRoute(router).Value, defaultRoute);
}
function currentEntry() {
	return entryOf(currentRoute());
}
function title() {
	const matchValue = currentEntry();
	const matchValue_1 = sectionOf(currentRoute());
	let matchResult, e, s;
	if (matchValue != null) if (matchValue_1 != null) {
		matchResult = 0;
		e = matchValue;
		s = matchValue_1;
	} else matchResult = 1;
	else matchResult = 1;
	switch (matchResult) {
		case 0: return s.Title + " / " + e.Title;
		default: if (currentRoute().tag === 1) return "All examples";
		else return "Fable.Ripple";
	}
}
function description() {
	const matchValue = currentEntry();
	if (matchValue == null) return "Examples for Fable.Ripple, Fable.Ripple.Dom and Fable.UrlParser.";
	else return matchValue.Description;
}
function view() {
	const matchValue = currentEntry();
	if (matchValue == null) return render$1();
	else return matchValue.View();
}
function source() {
	return sourceForRoute(currentRoute());
}
var Copy = class Copy extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Ready",
			"Done",
			"Failed"
		];
	}
	static Ready = new Copy(0, []);
	static Done = new Copy(1, []);
	static Failed = new Copy(2, []);
};
var copyState = Var_create(Copy.Ready);
function settle() {
	window.setTimeout(() => {
		Var$1__set_Value_2B595(copyState, Copy.Ready);
	}, 1500);
}
function codeAction() {
	const matchValue = listingForRoute(currentRoute());
	if (matchValue != null) {
		const listing = matchValue;
		return Html_button_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("code-copy"),
			attr_classList_ZA225E0A(() => singleton(["is-failed", equals(Var$1__get_Value(copyState), Copy.Failed)])),
			on_click_2527B487((_arg) => {
				let pr_1, pr;
				pr_1 = (pr = copyToClipboard(listing.Text), pr.then(() => {
					Var$1__set_Value_2B595(copyState, Copy.Done);
					settle();
				})), pr_1.catch((_arg_1) => {
					Var$1__set_Value_2B595(copyState, Copy.Failed);
					settle();
				});
			}),
			Html_text_5106B011(() => {
				const matchValue_1 = Var$1__get_Value(copyState);
				return matchValue_1.tag === 1 ? "copied" : matchValue_1.tag === 2 ? "copy failed" : "copy";
			})
		]));
	} else return Html_get_none();
}
function syncActiveNavLink() {
	const hash = HashRouter$1__Href_2B595(router, currentRoute());
	const links = document.querySelectorAll(".nacara-sidebar__link");
	for (let i = 0, limit = ~~links.length - 1 | 0; i <= limit; i++) {
		let href;
		const el = links.item(i);
		const matchValue = el.getAttribute("href");
		let matchResult;
		if (matchValue != null) if (href = matchValue, href.endsWith(hash)) matchResult = 0;
		else matchResult = 1;
		else matchResult = 1;
		switch (matchResult) {
			case 0: {
				el.setAttribute("aria-current", "page");
				const matchValue_1 = el.closest("details.nacara-sidebar__group");
				if (matchValue_1 == null) {} else matchValue_1.setAttribute("open", "");
				break;
			}
			case 1:
				el.removeAttribute("aria-current");
				break;
		}
	}
}
function render() {
	Signal_effect(() => {
		if (equals(shellRoute.Value, Route.Home)) HashRouter$1__ModifyUrl_2B595(router, firstRoute);
	});
	Signal_effect(() => {
		syncActiveNavLink();
	});
	return render$2(title, description, view, source, codeAction);
}
connect(() => {
	const matchValue = rawRoute();
	let matchResult, q;
	if (matchValue.tag === 5) if (matchValue.fields[0].tag === 4) {
		matchResult = 0;
		q = matchValue.fields[0].fields[0];
	} else matchResult = 1;
	else matchResult = 1;
	switch (matchResult) {
		case 0: return q;
		default: return ProductQueryModule_empty;
	}
}, (q_1) => {
	HashRouter$1__NewUrl_2B595(router, new Route(5, [new RoutingExample(4, [q_1])]));
}, (q_2) => {
	HashRouter$1__ModifyUrl_2B595(router, new Route(5, [new RoutingExample(4, [q_2])]));
}, () => {
	HashRouter$1__Jump_Z524259A4(router, -1);
});
validate();
Html_mount("root", render);
//#endregion
export { render };

//# sourceMappingURL=Main.fs.js.map