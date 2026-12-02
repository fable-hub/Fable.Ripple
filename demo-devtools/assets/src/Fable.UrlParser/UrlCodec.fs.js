import { equals, int32ToString } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { join } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg, some, value } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { append, choose, collect, cons, empty, fold, head, isEmpty, map, reverse, singleton, tail } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { Result_Map, Result_MapError } from "../../demo/fable_modules/fable-library-js.5.28.0/Result.js";
import { skipPast } from "./Extensions/String.fs.js";
import { Helpers_tryEncodeURIComponent, ParserError_format_Z19CD9E3F, ParserState$1, Query_Optional_int, Query_Optional_string, Query_Required_string, Query_flag, Query_strings, UrlParser$1, apply, custom, fragment, int, parse, pathToUrlContext, segment, string, succeed } from "./Base.fs.js";
//#region ../src/Fable.UrlParser/UrlCodec.fs.js
/**
* An unfinished codec.
* 
* <c>'Parsed</c> is what the parse side produces so far; <c>'Env</c> is what
* the print side reads from. The two dialects use the parameters differently:
* <c>Tuple</c> keeps them equal (a growing tuple), <c>Values</c> fixes
* <c>'Env</c> to the values type and burns <c>'Parsed</c> down from a curried
* constructor.
*/
var UrlCodec$2 = class extends Record {
	constructor(Parser, ToSegments, ToQueryParameters, ToQueryFlags, ToFragment) {
		super();
		this.Parser = Parser;
		this.ToSegments = ToSegments;
		this.ToQueryParameters = ToQueryParameters;
		this.ToQueryFlags = ToQueryFlags;
		this.ToFragment = ToFragment;
	}
};
/**
* A finished codec for one route, able to both parse and build URLs.
* 
* Produced by <see cref="M:Fable.UrlParser.UrlCodec.Values.asCase"/> or the
* <c>Tuple.ofCase*</c> finishers; both dialects converge here, so codecs
* built with different dialects can live in the same list.
*/
var RouteCodec$1 = class extends Record {
	constructor(Parser, TryBuild) {
		super();
		this.Parser = Parser;
		this.TryBuild = TryBuild;
	}
};
/**
* The partial inverse of a union case constructor: builds a route from its
* values (<c>Embed</c>), and recovers the values back out of a route when it
* belongs to that case (<c>Project</c>).
*/
var Prism$2 = class extends Record {
	constructor(Embed, Project) {
		super();
		this.Embed = Embed;
		this.Project = Project;
	}
};
function mapParser(f, parser) {
	return new UrlParser$1((context) => Result_Map((state) => {
		return new ParserState$1(f(state.Output), state.Segments, state.Depth);
	}, apply(parser, context)));
}
function stringFromInt(value) {
	return int32ToString(value);
}
function percentEncode(value) {
	return defaultArg(Helpers_tryEncodeURIComponent(value), value);
}
function contramapPrint(f, codec) {
	let option_1, getter_3;
	return new UrlCodec$2(codec.Parser, map((getter) => ((arg) => getter(f(arg))), codec.ToSegments), map((getter_1) => ((arg_1) => getter_1(f(arg_1))), codec.ToQueryParameters), map((getter_2) => ((arg_2) => getter_2(f(arg_2))), codec.ToQueryFlags), (option_1 = codec.ToFragment, option_1 != null ? (getter_3 = option_1, (arg_3) => getter_3(f(arg_3))) : void 0));
}
function imap(to$0027, from$0027, codec) {
	const retargeted = contramapPrint(from$0027, codec);
	return new UrlCodec$2(mapParser(to$0027, codec.Parser), retargeted.ToSegments, retargeted.ToQueryParameters, retargeted.ToQueryFlags, retargeted.ToFragment);
}
function tryBuild(codec, env) {
	let path, parameters, flags, query, matchValue_2, all, fragmentPart, option_5, option_3;
	let trySegments;
	const option_1 = fold((acc, getter) => {
		const matchValue = getter(env);
		let matchResult, segment, segments;
		if (acc != null) if (matchValue != null) {
			matchResult = 0;
			segment = matchValue;
			segments = acc;
		} else matchResult = 1;
		else matchResult = 1;
		switch (matchResult) {
			case 0: return cons(segment, segments);
			default: return;
		}
	}, empty(), codec.ToSegments);
	trySegments = option_1 != null ? reverse(option_1) : void 0;
	const option_8 = trySegments;
	if (option_8 != null) return path = join("/", map(percentEncode, option_8)), parameters = collect((tupledArg) => {
		const key = tupledArg[0];
		const values = tupledArg[1];
		const encodedKey = percentEncode(key);
		return map((value_1) => encodedKey + "=" + percentEncode(value_1), values);
	}, choose((getter_1) => getter_1(env), codec.ToQueryParameters)), flags = map(percentEncode, collect((getter_2) => getter_2(env), codec.ToQueryFlags)), query = (matchValue_2 = append(parameters, flags), isEmpty(matchValue_2) ? "" : (all = matchValue_2, "?" + join("&", all))), fragmentPart = defaultArg((option_5 = (option_3 = codec.ToFragment, option_3 != null ? option_3(env) : void 0), option_5 != null ? "#" + percentEncode(option_5) : void 0), ""), path + query + fragmentPart;
	else return;
}
function start(output) {
	return new UrlCodec$2(succeed(output), empty(), empty(), empty(), void 0);
}
function finish(prism, codec) {
	return new RouteCodec$1(mapParser(prism.Embed, codec.Parser), (route) => {
		const option_1 = prism.Project(route);
		return option_1 != null ? tryBuild(codec, value(option_1)) : void 0;
	});
}
/**
* Parse the URL path string, trying out multiple codecs if necessary.
* 
* Stops at the first success.
* 
* Prefers to report the error from the codec that had the most success parsing.
*/
function RouteCodec_tryParsePath(codecs, path) {
	let context;
	return Result_MapError(ParserError_format_Z19CD9E3F, (context = pathToUrlContext(path), parse(map((_arg) => _arg.Parser, codecs), context)));
}
/**
* Parse an hash based URL, trying out multiple codecs if necessary.
*/
function RouteCodec_tryParseHash(codecs, path) {
	return RouteCodec_tryParsePath(codecs, skipPast("#", path));
}
/**
* Convert the given value into an URL path string (without a leading
* slash), trying out multiple codecs if necessary.
*/
function RouteCodec_tryToPath(codecs_mut, route_mut) {
	RouteCodec_tryToPath: while (true) {
		const codecs = codecs_mut, route = route_mut;
		if (!isEmpty(codecs)) {
			const rest = tail(codecs);
			const matchValue = head(codecs).TryBuild(route);
			if (matchValue == null) {
				codecs_mut = rest;
				route_mut = route;
				continue RouteCodec_tryToPath;
			} else return matchValue;
		} else return;
		break;
	}
}
/**
* Convert the given value into an hash based URL string
* (e.g. <c>"#/counter/42?page=1"</c>), trying out multiple codecs if necessary.
*/
function RouteCodec_tryToHash(codecs, route) {
	const option_1 = RouteCodec_tryToPath(codecs, route);
	if (option_1 != null) return "#/" + option_1;
	else return;
}
/**
* Start a codec definition from a curried constructor of the values type.
*/
function Values_create(constructor) {
	return start(constructor);
}
/**
* Match (when parsing) and emit (when building) a literal path segment.
*/
function Values_segment(expected, inner) {
	return new UrlCodec$2(segment(expected, inner.Parser), append(inner.ToSegments, singleton((_arg) => expected)), inner.ToQueryParameters, inner.ToQueryFlags, inner.ToFragment);
}
/**
* Consume (when parsing) and emit (when building) a string path segment.
* 
* An empty string can't round-trip: trailing/leading empty segments are
* dropped when a path is parsed, so it comes back as a missing segment.
*/
function Values_string(getter, inner) {
	return new UrlCodec$2(string(inner.Parser), append(inner.ToSegments, singleton(getter)), inner.ToQueryParameters, inner.ToQueryFlags, inner.ToFragment);
}
/**
* Consume (when parsing) and emit (when building) an integer path segment.
*/
function Values_int(getter, inner) {
	return new UrlCodec$2(int(inner.Parser), append(inner.ToSegments, singleton((arg_1) => stringFromInt(getter(arg_1)))), inner.ToQueryParameters, inner.ToQueryFlags, inner.ToFragment);
}
/**
* Consume (when parsing) and emit (when building) a path segment using a custom
* conversion. <paramref name="typeName"/> is used in the parse error message when
* <paramref name="tryParse"/> fails.
*/
function Values_custom(typeName, tryParse, toString, getter, inner) {
	return new UrlCodec$2(custom(typeName, tryParse, inner.Parser), append(inner.ToSegments, singleton((arg_1) => toString(getter(arg_1)))), inner.ToQueryParameters, inner.ToQueryFlags, inner.ToFragment);
}
/**
* Read (when parsing) and emit (when building) the URL fragment.
*/
function Values_fragment(getter, inner) {
	return new UrlCodec$2(fragment(inner.Parser), inner.ToSegments, inner.ToQueryParameters, inner.ToQueryFlags, getter);
}
/**
* Read (when parsing) and emit (when building) a query flag.
* `false` omits the flag from the built URL.
*/
function Values_Query_flag(name, getter, inner) {
	return new UrlCodec$2(Query_flag(name, inner.Parser), inner.ToSegments, inner.ToQueryParameters, append(inner.ToQueryFlags, singleton((values) => getter(values) ? singleton(name) : empty())), inner.ToFragment);
}
/**
* Read (when parsing) and emit (when building) a repeated string query
* parameter. `[]` omits the parameter from the built URL.
*/
function Values_Query_strings(key, getter, inner) {
	return new UrlCodec$2(Query_strings(key, inner.Parser), inner.ToSegments, append(inner.ToQueryParameters, singleton((values) => [key, getter(values)])), inner.ToQueryFlags, inner.ToFragment);
}
/**
* Read (when parsing) and emit (when building) a single optional
* string query parameter. `None` omits it from the built URL.
*/
function Values_Query_Optional_string(key, getter, inner) {
	return new UrlCodec$2(Query_Optional_string(key, inner.Parser), inner.ToSegments, append(inner.ToQueryParameters, singleton((values) => {
		const option_1 = getter(values);
		return option_1 != null ? [key, singleton(option_1)] : void 0;
	})), inner.ToQueryFlags, inner.ToFragment);
}
/**
* Read (when parsing) and emit (when building) a single optional
* integer query parameter. `None` omits it from the built URL.
*/
function Values_Query_Optional_int(key, getter, inner) {
	return new UrlCodec$2(Query_Optional_int(key, inner.Parser), inner.ToSegments, append(inner.ToQueryParameters, singleton((values) => {
		const option_1 = getter(values);
		return option_1 != null ? [key, singleton(stringFromInt(option_1))] : void 0;
	})), inner.ToQueryFlags, inner.ToFragment);
}
/**
* Read (when parsing) and emit (when building) a single required
* string query parameter.
*/
function Values_Query_Required_string(key, getter, inner) {
	return new UrlCodec$2(Query_Required_string(key, inner.Parser), inner.ToSegments, append(inner.ToQueryParameters, singleton((values) => [key, singleton(getter(values))])), inner.ToQueryFlags, inner.ToFragment);
}
/**
* Finish the codec by embedding the values type into the route union.
*/
function Values_asCase(prism, codec) {
	return finish(prism, codec);
}
var Tuple_root = start(void 0);
/**
* Match (when parsing) and emit (when building) a literal path segment.
*/
function Tuple_segment(expected, inner) {
	return Values_segment(expected, inner);
}
/**
* Start a tuple with a literal path segment. Shorthand for
* <c>Tuple.root |> Tuple.segment expected</c>.
*/
function Tuple_path(expected) {
	return Tuple_segment(expected, Tuple_root);
}
function Tuple_stageNext(inner) {
	const widened = contramapPrint((tuple) => tuple[0], inner);
	return new UrlCodec$2(mapParser((fields) => ((value) => [fields, value]), inner.Parser), widened.ToSegments, widened.ToQueryParameters, widened.ToQueryFlags, widened.ToFragment);
}
/**
* Consume (when parsing) and emit (when building) a string path segment.
* 
* An empty string can't round-trip: trailing/leading empty segments are
* dropped when a path is parsed, so it comes back as a missing segment.
*/
function Tuple_string(inner) {
	return Values_string((tuple) => tuple[1], Tuple_stageNext(inner));
}
/**
* Consume (when parsing) and emit (when building) an integer path segment.
*/
function Tuple_int(inner) {
	return Values_int((tuple) => tuple[1] | 0, Tuple_stageNext(inner));
}
/**
* Consume (when parsing) and emit (when building) a path segment using a custom
* conversion. <paramref name="typeName"/> is used in the parse error message when
* <paramref name="tryParse"/> fails.
*/
function Tuple_custom(typeName, tryParse, toString, inner) {
	return Values_custom(typeName, tryParse, toString, (tuple) => tuple[1], Tuple_stageNext(inner));
}
/**
* Read (when parsing) and emit (when building) the URL fragment.
*/
function Tuple_fragment(inner) {
	return Values_fragment((tuple) => tuple[1], Tuple_stageNext(inner));
}
/**
* Read (when parsing) and emit (when building) a query flag.
* `false` omits the flag from the built URL.
*/
function Tuple_Query_flag(name, inner) {
	return Values_Query_flag(name, (tuple) => tuple[1], Tuple_stageNext(inner));
}
/**
* Read (when parsing) and emit (when building) a repeated string query
* parameter. `[]` omits the parameter from the built URL.
*/
function Tuple_Query_strings(key, inner) {
	return Values_Query_strings(key, (tuple) => tuple[1], Tuple_stageNext(inner));
}
/**
* Read (when parsing) and emit (when building) a single optional
* string query parameter. `None` omits it from the built URL.
*/
function Tuple_Query_Optional_string(key, inner) {
	return Values_Query_Optional_string(key, (tuple) => tuple[1], Tuple_stageNext(inner));
}
/**
* Read (when parsing) and emit (when building) a single optional
* integer query parameter. `None` omits it from the built URL.
*/
function Tuple_Query_Optional_int(key, inner) {
	return Values_Query_Optional_int(key, (tuple) => tuple[1], Tuple_stageNext(inner));
}
/**
* Read (when parsing) and emit (when building) a single required
* string query parameter.
*/
function Tuple_Query_Required_string(key, inner) {
	return Values_Query_Required_string(key, (tuple) => tuple[1], Tuple_stageNext(inner));
}
/**
* Reshape a tuple codec via a total, two-way conversion.
*/
function Tuple_map(to_, from_, tuple) {
	return imap(to_, from_, tuple);
}
/**
* Finish a tuple carrying no value, for a case with no fields.
*/
function Tuple_ofCase(route, tuple) {
	return finish(new Prism$2(() => route, (value) => equals(value, route) ? some(void 0) : void 0), tuple);
}
/**
* Finish a tuple carrying one value.
*/
function Tuple_ofCase1(prism, tuple) {
	return finish(new Prism$2((tupledArg) => {
		const a = tupledArg[1];
		return prism.Embed(a);
	}, (route) => {
		const option_1 = prism.Project(route);
		return option_1 != null ? [void 0, value(option_1)] : void 0;
	}), tuple);
}
/**
* Finish a tuple carrying two values.
*/
function Tuple_ofCase2(prism, tuple) {
	return finish(new Prism$2((tupledArg) => {
		const b = tupledArg[1];
		const a = tupledArg[0][1];
		return prism.Embed([a, b]);
	}, (route) => {
		let tupledArg_1, a_1, b_1;
		const option_1 = prism.Project(route);
		return option_1 != null ? (tupledArg_1 = option_1, a_1 = tupledArg_1[0], b_1 = tupledArg_1[1], [[void 0, a_1], b_1]) : void 0;
	}), tuple);
}
/**
* Finish a tuple carrying three values.
*/
function Tuple_ofCase3(prism, tuple) {
	return finish(new Prism$2((tupledArg) => {
		const _arg = tupledArg[0];
		const c = tupledArg[1];
		const b = _arg[1];
		const a = _arg[0][1];
		return prism.Embed([
			a,
			b,
			c
		]);
	}, (route) => {
		let tupledArg_1, a_1, b_1, c_1;
		const option_1 = prism.Project(route);
		return option_1 != null ? (tupledArg_1 = option_1, a_1 = tupledArg_1[0], b_1 = tupledArg_1[1], c_1 = tupledArg_1[2], [[[void 0, a_1], b_1], c_1]) : void 0;
	}), tuple);
}
//#endregion
export { Prism$2, RouteCodec$1, RouteCodec_tryParseHash, RouteCodec_tryParsePath, RouteCodec_tryToHash, RouteCodec_tryToPath, Tuple_Query_Optional_int, Tuple_Query_Optional_string, Tuple_Query_Required_string, Tuple_Query_flag, Tuple_Query_strings, Tuple_custom, Tuple_fragment, Tuple_int, Tuple_map, Tuple_ofCase, Tuple_ofCase1, Tuple_ofCase2, Tuple_ofCase3, Tuple_path, Tuple_root, Tuple_segment, Tuple_string, UrlCodec$2, Values_Query_Optional_int, Values_Query_Optional_string, Values_Query_Required_string, Values_Query_flag, Values_Query_strings, Values_asCase, Values_create, Values_custom, Values_fragment, Values_int, Values_segment, Values_string };

//# sourceMappingURL=UrlCodec.fs.js.map