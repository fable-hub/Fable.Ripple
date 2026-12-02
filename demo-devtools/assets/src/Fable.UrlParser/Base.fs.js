import { comparePrimitives } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef, Record, Union } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { tryParse } from "../../demo/fable_modules/fable-library-js.5.28.0/Int32.js";
import { concat, join } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg, value } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { cons, empty, forAll, head, isEmpty, map, reverse, singleton, tail } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { add, contains, empty as empty$1 } from "../../demo/fable_modules/fable-library-js.5.28.0/Set.js";
import { add as add$1, empty as empty$2, map as map$1, tryFind } from "../../demo/fable_modules/fable-library-js.5.28.0/Map.js";
import { FSharpResult$2, Result_Bind } from "../../demo/fable_modules/fable-library-js.5.28.0/Result.js";
import { splitBy, takeUntil } from "./Extensions/String.fs.js";
//#region ../src/Fable.UrlParser/Base.fs.js
function Helpers_tryEncodeURIComponent(uriComponent) {
	try {
		return encodeURIComponent(uriComponent);
	} catch (matchValue) {
		return;
	}
}
/**
* Decode the URI component
* 
* In case of error, it default to the original uriComponent string
*/
function Helpers_decodeURIComponent(uriComponent) {
	try {
		return decodeURIComponent(uriComponent);
	} catch (matchValue) {
		return uriComponent;
	}
}
function Helpers_removeLeadingEmpty(segments_mut) {
	Helpers_removeLeadingEmpty: while (true) {
		const segments = segments_mut;
		let matchResult, rest, list;
		if (!isEmpty(segments)) if (head(segments) === "") {
			matchResult = 0;
			rest = tail(segments);
		} else {
			matchResult = 1;
			list = segments;
		}
		else {
			matchResult = 1;
			list = segments;
		}
		switch (matchResult) {
			case 0:
				segments_mut = rest;
				continue Helpers_removeLeadingEmpty;
			default: return list;
		}
		break;
	}
}
function Helpers_removeTrailingEmpty(segments) {
	let rest, matchResult, head$1, rest_2;
	if (!isEmpty(segments)) if (head(segments) === "") if (isEmpty(tail(segments))) matchResult = 1;
	else if (rest = tail(segments), forAll((y) => "" === y, rest)) {
		matchResult = 2;
		tail(segments);
	} else {
		matchResult = 3;
		head$1 = head(segments);
		rest_2 = tail(segments);
	}
	else {
		matchResult = 3;
		head$1 = head(segments);
		rest_2 = tail(segments);
	}
	else matchResult = 0;
	switch (matchResult) {
		case 0: return empty();
		case 1: return empty();
		case 2: return empty();
		default: return cons(head$1, Helpers_removeTrailingEmpty(rest_2));
	}
}
var UrlContext = class extends Record {
	constructor(Segments, QueryParameters, QueryFlags, Fragment) {
		super();
		this.Segments = Segments;
		this.QueryParameters = QueryParameters;
		this.QueryFlags = QueryFlags;
		this.Fragment = Fragment;
	}
};
var ParserError = class ParserError extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"MissingSegment",
			"SegmentMismatch",
			"LeftoverSegments",
			"NoParsers",
			"BadType",
			"AmbiguousQueryParameter",
			"MissingQueryParameter",
			"BadQueryValues"
		];
	}
	static MissingSegment = new ParserError(0, []);
	static NoParsers = new ParserError(3, []);
};
/**
* Format a <see cref="ParserError"/> as a human-readable string.
*/
function ParserError_format_Z19CD9E3F(error) {
	switch (error.tag) {
		case 1: return `Expected segment '${error.fields[0]}' but got '${error.fields[1]}'.`;
		case 2: {
			const segments = error.fields[0];
			return concat("URL matched but had leftover segments: '", join("/", segments), "'.");
		}
		case 3: return "No parsers were provided.";
		case 4: return `Could not convert '${error.fields[1]}' to ${error.fields[0]}.`;
		case 5: {
			const values = error.fields[1];
			return `Query parameter '${error.fields[0]}' appeared multiple times with values: ${join(", ", values)}.`;
		}
		case 6: {
			const key_1 = error.fields[0];
			return concat("Required query parameter '", key_1, "' was missing.");
		}
		case 7: {
			const values_1 = error.fields[2];
			const typeName_1 = error.fields[0];
			return `Not all values for query parameter '${error.fields[1]}' could be converted to ${typeName_1}: ${join(", ", values_1)}.`;
		}
		default: return "Expected a path segment but the URL ended.";
	}
}
var ParserState$1 = class extends Record {
	constructor(Output, Segments, Depth) {
		super();
		this.Output = Output;
		this.Segments = Segments;
		this.Depth = Depth | 0;
	}
};
var ParseFailure = class extends Record {
	constructor(Error$, Depth) {
		super();
		this.Error = Error$;
		this.Depth = Depth | 0;
	}
};
var UrlParser$1 = class extends Union {
	constructor(Item) {
		super();
		this.tag = 0;
		this.fields = [Item];
	}
	cases() {
		return ["UrlParser"];
	}
};
function pathToSegments(path) {
	return map(Helpers_decodeURIComponent, Helpers_removeTrailingEmpty(Helpers_removeLeadingEmpty(splitBy("/", path))));
}
function pathToUrlContext(path) {
	let matchValue_3, fragment_1;
	const pathOnly = takeUntil("#", takeUntil("?", path));
	const storeQueryParameter = (map_1, key, value) => {
		let newValues;
		const matchValue = tryFind(key, map_1);
		if (matchValue != null) newValues = cons(value, matchValue);
		else newValues = singleton(value);
		return add$1(key, newValues, map_1);
	};
	let patternInput_1;
	const matchValue_1 = splitBy("?", path);
	let matchResult, query;
	if (!isEmpty(matchValue_1)) if (!isEmpty(tail(matchValue_1))) {
		matchResult = 0;
		query = head(tail(matchValue_1));
	} else matchResult = 1;
	else matchResult = 1;
	switch (matchResult) {
		case 0: {
			const collect = (accFlags_mut, accQueryParameters_mut, pairs_mut) => {
				collect: while (true) {
					const accFlags = accFlags_mut, accQueryParameters = accQueryParameters_mut, pairs = pairs_mut;
					if (!isEmpty(pairs)) {
						const rest = tail(pairs);
						const matchValue_2 = splitBy("=", head(pairs));
						let matchResult_1, flag, key_1, value_1;
						if (!isEmpty(matchValue_2)) if (!isEmpty(tail(matchValue_2))) if (isEmpty(tail(tail(matchValue_2)))) {
							matchResult_1 = 1;
							key_1 = head(matchValue_2);
							value_1 = head(tail(matchValue_2));
						} else matchResult_1 = 2;
						else {
							matchResult_1 = 0;
							flag = head(matchValue_2);
						}
						else matchResult_1 = 2;
						switch (matchResult_1) {
							case 0:
								accFlags_mut = add(flag, accFlags);
								accQueryParameters_mut = accQueryParameters;
								pairs_mut = rest;
								continue collect;
							case 1: {
								const newQueryParameters = storeQueryParameter(accQueryParameters, Helpers_decodeURIComponent(key_1), Helpers_decodeURIComponent(value_1));
								accFlags_mut = accFlags;
								accQueryParameters_mut = newQueryParameters;
								pairs_mut = rest;
								continue collect;
							}
							default:
								accFlags_mut = accFlags;
								accQueryParameters_mut = accQueryParameters;
								pairs_mut = rest;
								continue collect;
						}
					} else return [accFlags, accQueryParameters];
					break;
				}
			};
			const patternInput = collect(empty$1({ Compare: (x, y) => comparePrimitives(x, y) | 0 }), empty$2({ Compare: (x_1, y_1) => comparePrimitives(x_1, y_1) | 0 }), splitBy("&", query));
			const accQueryParameters_1 = patternInput[1];
			patternInput_1 = [patternInput[0], map$1((_arg, values_1) => reverse(values_1), accQueryParameters_1)];
			break;
		}
		default: patternInput_1 = [empty$1({ Compare: (x_2, y_2) => comparePrimitives(x_2, y_2) | 0 }), empty$2({ Compare: (x_3, y_3) => comparePrimitives(x_3, y_3) | 0 })];
	}
	const queryParams = patternInput_1[1];
	const flags = patternInput_1[0];
	return new UrlContext(pathToSegments(pathOnly), queryParams, flags, (matchValue_3 = splitBy("#", path), !isEmpty(matchValue_3) ? !isEmpty(tail(matchValue_3)) ? isEmpty(tail(tail(matchValue_3))) ? (fragment_1 = head(tail(matchValue_3)), Helpers_decodeURIComponent(fragment_1)) : void 0 : void 0 : void 0));
}
function succeed(output) {
	return new UrlParser$1((context) => new FSharpResult$2(0, [new ParserState$1(output, context.Segments, 0)]));
}
function apply(_arg, context) {
	const parser = _arg.fields[0];
	return parser(context);
}
function makeError(depth, error) {
	return new FSharpResult$2(1, [new ParseFailure(error, depth)]);
}
function runParser(parser, context) {
	return Result_Bind((state) => {
		if (isEmpty(state.Segments)) return new FSharpResult$2(0, [state.Output]);
		else return makeError(state.Depth, new ParserError(2, [state.Segments]));
	}, apply(parser, context));
}
function parse(parsers, context) {
	if (!isEmpty(parsers)) {
		const rest = tail(parsers);
		const matchValue = runParser(head(parsers), context);
		if (matchValue.tag === 1) {
			const firstError = matchValue.fields[0];
			const tryParse = (lastError_mut, parsers_1_mut) => {
				tryParse: while (true) {
					const lastError = lastError_mut, parsers_1 = parsers_1_mut;
					if (!isEmpty(parsers_1)) {
						const restParser = tail(parsers_1);
						const matchValue_1 = runParser(head(parsers_1), context);
						if (matchValue_1.tag === 1) {
							const currentError = matchValue_1.fields[0];
							lastError_mut = lastError.Depth > currentError.Depth ? lastError : currentError;
							parsers_1_mut = restParser;
							continue tryParse;
						} else {
							const output_1 = matchValue_1.fields[0];
							return new FSharpResult$2(0, [output_1]);
						}
					} else return new FSharpResult$2(1, [lastError.Error]);
					break;
				}
			};
			return tryParse(firstError, rest);
		} else {
			const output = matchValue.fields[0];
			return new FSharpResult$2(0, [output]);
		}
	} else return new FSharpResult$2(1, [ParserError.NoParsers]);
}
/**
* Match a literal path segment.
*/
function segment(expected, innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => {
		const matchValue = parserState.Segments;
		if (isEmpty(matchValue)) return makeError(parserState.Depth, ParserError.MissingSegment);
		else {
			const rest = tail(matchValue);
			const first = head(matchValue);
			if (first === expected) return new FSharpResult$2(0, [new ParserState$1(parserState.Output, rest, parserState.Depth + 1 | 0)]);
			else return new FSharpResult$2(1, [new ParseFailure(new ParserError(1, [expected, first]), parserState.Depth)]);
		}
	}, apply(innerParser, context)));
}
/**
* Consume the next path segment and parse it as an integer.
*/
function int(innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => {
		const matchValue = parserState.Segments;
		if (!isEmpty(matchValue)) {
			const rest = tail(matchValue);
			const first = head(matchValue);
			let matchValue_1;
			const cell = new FSharpRef(0);
			matchValue_1 = [tryParse(first, 7, false, 32, cell), cell.contents];
			if (matchValue_1[0]) {
				const int32 = matchValue_1[1] | 0;
				return new FSharpResult$2(0, [new ParserState$1(parserState.Output(int32), rest, parserState.Depth + 1 | 0)]);
			} else return makeError(parserState.Depth, new ParserError(4, ["int", first]));
		} else return makeError(parserState.Depth, ParserError.MissingSegment);
	}, apply(innerParser, context)));
}
/**
* Consume the next path segment and parse it with a custom conversion function.
*/
function custom(typeName, tryParse, innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => {
		const matchValue = parserState.Segments;
		if (!isEmpty(matchValue)) {
			const rest = tail(matchValue);
			const first = head(matchValue);
			const matchValue_1 = tryParse(first);
			if (matchValue_1 == null) return makeError(parserState.Depth, new ParserError(4, [typeName, first]));
			else {
				const value$1 = value(matchValue_1);
				return new FSharpResult$2(0, [new ParserState$1(parserState.Output(value$1), rest, parserState.Depth + 1 | 0)]);
			}
		} else return makeError(parserState.Depth, ParserError.MissingSegment);
	}, apply(innerParser, context)));
}
/**
* Consume the next path segment as a string.
*/
function string(innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => {
		const matchValue = parserState.Segments;
		if (!isEmpty(matchValue)) {
			const rest = tail(matchValue);
			const first = head(matchValue);
			return new FSharpResult$2(0, [new ParserState$1(parserState.Output(first), rest, parserState.Depth + 1 | 0)]);
		} else return makeError(parserState.Depth, ParserError.MissingSegment);
	}, apply(innerParser, context)));
}
/**
* Parse a query flag as a bool.
*/
function Query_flag(name, innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => new FSharpResult$2(0, [new ParserState$1(parserState.Output(contains(name, context.QueryFlags)), parserState.Segments, parserState.Depth + 1 | 0)]), apply(innerParser, context)));
}
/**
* Parse all values for a query key as a string list.
*/
function Query_strings(key, innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => new FSharpResult$2(0, [new ParserState$1(parserState.Output(defaultArg(tryFind(key, context.QueryParameters), empty())), parserState.Segments, parserState.Depth + 1 | 0)]), apply(innerParser, context)));
}
/**
* Parse a single query parameter as a string option.
*/
function Query_Optional_string(key, innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => {
		const values = defaultArg(tryFind(key, context.QueryParameters), empty());
		if (!isEmpty(values)) if (isEmpty(tail(values))) {
			const single = head(values);
			return new FSharpResult$2(0, [new ParserState$1(parserState.Output(single), parserState.Segments, parserState.Depth + 1 | 0)]);
		} else {
			const many = values;
			return makeError(parserState.Depth, new ParserError(5, [key, many]));
		}
		else return new FSharpResult$2(0, [new ParserState$1(parserState.Output(void 0), parserState.Segments, parserState.Depth + 1 | 0)]);
	}, apply(innerParser, context)));
}
/**
* Parse a single query parameter as an int option.
*/
function Query_Optional_int(key, innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => {
		const values = defaultArg(tryFind(key, context.QueryParameters), empty());
		if (!isEmpty(values)) if (isEmpty(tail(values))) {
			const single = head(values);
			let matchValue;
			const cell = new FSharpRef(0);
			matchValue = [tryParse(single, 7, false, 32, cell), cell.contents];
			if (matchValue[0]) {
				const n = matchValue[1] | 0;
				return new FSharpResult$2(0, [new ParserState$1(parserState.Output(n), parserState.Segments, parserState.Depth + 1 | 0)]);
			} else return makeError(parserState.Depth, new ParserError(4, ["int", single]));
		} else {
			const many = values;
			return makeError(parserState.Depth, new ParserError(5, [key, many]));
		}
		else return new FSharpResult$2(0, [new ParserState$1(parserState.Output(void 0), parserState.Segments, parserState.Depth + 1 | 0)]);
	}, apply(innerParser, context)));
}
/**
* Parse a single query parameter as a string.
*/
function Query_Required_string(key, innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => {
		const values = defaultArg(tryFind(key, context.QueryParameters), empty());
		if (!isEmpty(values)) if (isEmpty(tail(values))) {
			const single = head(values);
			return new FSharpResult$2(0, [new ParserState$1(parserState.Output(single), parserState.Segments, parserState.Depth + 1 | 0)]);
		} else {
			const many = values;
			return makeError(parserState.Depth, new ParserError(5, [key, many]));
		}
		else return makeError(parserState.Depth, new ParserError(6, [key]));
	}, apply(innerParser, context)));
}
/**
* Read the URL fragment (the part after <c>#</c>).
*/
function fragment(innerParser) {
	return new UrlParser$1((context) => Result_Bind((parserState) => new FSharpResult$2(0, [new ParserState$1(parserState.Output(context.Fragment), parserState.Segments, parserState.Depth + 1 | 0)]), apply(innerParser, context)));
}
//#endregion
export { Helpers_decodeURIComponent, Helpers_removeLeadingEmpty, Helpers_removeTrailingEmpty, Helpers_tryEncodeURIComponent, ParseFailure, ParserError, ParserError_format_Z19CD9E3F, ParserState$1, Query_Optional_int, Query_Optional_string, Query_Required_string, Query_flag, Query_strings, UrlContext, UrlParser$1, apply, custom, fragment, int, makeError, parse, pathToSegments, pathToUrlContext, segment, string, succeed };

//# sourceMappingURL=Base.fs.js.map