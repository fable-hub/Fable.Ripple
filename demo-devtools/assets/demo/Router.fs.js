import { Exception, disposeSafe, equals, getEnumerator, safeHash } from "./fable_modules/fable-library-js.5.28.0/Util.js";
import { concat, interpolate, trim } from "./fable_modules/fable-library-js.5.28.0/String.js";
import { filter, iterate } from "./fable_modules/fable-library-js.5.28.0/List.js";
import { append, collect, delay, empty, singleton, toList } from "./fable_modules/fable-library-js.5.28.0/Seq.js";
import { List_countBy } from "./fable_modules/fable-library-js.5.28.0/Seq2.js";
import { ProductQuery } from "./Examples/Routing/UrlState.fs.js";
import { Prism$2, RouteCodec_tryParseHash, RouteCodec_tryToHash, Tuple_Query_Optional_int, Tuple_Query_Optional_string, Tuple_ofCase, Tuple_ofCase3, Tuple_path, Tuple_segment } from "../src/Fable.UrlParser/UrlCodec.fs.js";
import { Route, RoutingExample, all, catalogue } from "./Catalogue.fs.js";
import { HashRouter$1_$ctor_601EBCC3 } from "../src/Fable.Ripple.Dom/Routing.fs.js";
//#region Router.fs.js
var urlStateCodec = (() => {
	return Tuple_ofCase3(new Prism$2((tupledArg) => {
		const search = tupledArg[0];
		const page = tupledArg[1];
		const sort = tupledArg[2];
		return new Route(5, [new RoutingExample(4, [new ProductQuery(search, page, sort)])]);
	}, (_arg) => {
		let matchResult, q;
		if (_arg.tag === 5) if (_arg.fields[0].tag === 4) {
			matchResult = 0;
			q = _arg.fields[0].fields[0];
		} else matchResult = 1;
		else matchResult = 1;
		switch (matchResult) {
			case 0: return [
				q.Search,
				q.Page,
				q.Sort
			];
			default: return;
		}
	}), Tuple_Query_Optional_string("sort", Tuple_Query_Optional_int("page", Tuple_Query_Optional_string("q", Tuple_segment("url-state", Tuple_path("routing"))))));
})();
var codecs = toList(delay(() => append(singleton(urlStateCodec), delay(() => collect((section) => collect((e) => {
	const matchValue = e.Route;
	let matchResult;
	if (matchValue.tag === 5) if (matchValue.fields[0].tag === 4) matchResult = 0;
	else matchResult = 1;
	else matchResult = 1;
	switch (matchResult) {
		case 0: return empty();
		default: return singleton(Tuple_ofCase(e.Route, Tuple_segment(e.Slug, Tuple_path(section.Slug))));
	}
}, section.Entries), catalogue)))));
function toUrl(route) {
	switch (route.tag) {
		case 0: return "#/";
		case 1: return "#/examples";
		default: {
			const matchValue = RouteCodec_tryToHash(codecs, route);
			if (matchValue == null) throw new Exception(`No codec produced a URL for route: ${interpolate("%A%P()", [route])}`);
			else return matchValue;
		}
	}
}
function parse(hash) {
	switch (trim(hash, "#", "/")) {
		case "": return Route.Home;
		case "examples": return Route.Examples;
		default: {
			const matchValue = RouteCodec_tryParseHash(codecs, hash);
			if (matchValue.tag === 1) {
				const err = matchValue.fields[0];
				console.warn(concat("Failed to parse route '", hash, "': ", err));
				return;
			} else return matchValue.fields[0];
		}
	}
}
var router = HashRouter$1_$ctor_601EBCC3(parse, toUrl);
/**
* The catalogue is the one table the compiler cannot check, so prove at startup
* that every entry round-trips and that no route appears twice.
*/
function validate() {
	iterate((tupledArg_1) => {
		const route = tupledArg_1[0];
		const n_1 = tupledArg_1[1] | 0;
		console.error(`Route ${interpolate("%A%P()", [route])} appears ${n_1} times`);
	}, filter((tupledArg) => {
		return (tupledArg[1] | 0) > 1;
	}, List_countBy((e) => e.Route, all, {
		Equals: equals,
		GetHashCode: (x) => safeHash(x) | 0
	})));
	const enumerator = getEnumerator([Route.Home, Route.Examples]);
	try {
		while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
			let parsed;
			const route_1 = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
			const matchValue = parse(toUrl(route_1));
			let matchResult, other;
			if (matchValue != null) if (parsed = matchValue, equals(parsed, route_1)) matchResult = 0;
			else {
				matchResult = 1;
				other = matchValue;
			}
			else {
				matchResult = 1;
				other = matchValue;
			}
			switch (matchResult) {
				case 1:
					console.error(`Route ${interpolate("%A%P()", [route_1])} did not round-trip: ${interpolate("%A%P()", [other])}`);
					break;
			}
		}
	} finally {
		disposeSafe(enumerator);
	}
	const enumerator_1 = getEnumerator(all);
	try {
		while (enumerator_1["System.Collections.IEnumerator.MoveNext"]()) {
			let parsed_2;
			const e_1 = enumerator_1["System.Collections.Generic.IEnumerator`1.get_Current"]();
			const url = toUrl(e_1.Route);
			const matchValue_1 = parse(url);
			let matchResult_1, other_1;
			if (matchValue_1 != null) if (parsed_2 = matchValue_1, equals(parsed_2, e_1.Route)) matchResult_1 = 0;
			else {
				matchResult_1 = 1;
				other_1 = matchValue_1;
			}
			else {
				matchResult_1 = 1;
				other_1 = matchValue_1;
			}
			switch (matchResult_1) {
				case 1:
					console.error(`Route ${interpolate("%A%P()", [e_1.Route])} did not round-trip: ${url} -> ${interpolate("%A%P()", [other_1])}`);
					break;
			}
		}
	} finally {
		disposeSafe(enumerator_1);
	}
}
//#endregion
export { router, validate };

//# sourceMappingURL=Router.fs.js.map