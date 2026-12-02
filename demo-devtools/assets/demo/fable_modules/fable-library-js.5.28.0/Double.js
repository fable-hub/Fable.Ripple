import { FSharpRef } from "./Types.js";
import { NumberStyles, splitNumber } from "./NumberStyles.js";
import { ArgumentNullException_$ctor_Z721C83C5, FormatException_$ctor_Z721C83C5 } from "./System.js";
//#region fable_modules/fable-library-js.5.28.0/Double.js
var symbolRegex = /^[\t-\r \u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]*(?:[+-]?nan|([+-]?)infinity)[\t-\r \u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]*$/i;
var defaultStyle = NumberStyles.Float | NumberStyles.AllowThousands;
function tryParse(str, style, defValue) {
	if (str != null) {
		const parts = splitNumber(str, style);
		if (parts !== void 0) {
			const value = Number.parseFloat(parts.digits);
			defValue.contents = parts.negative ? -value : value;
			return true;
		}
		const symbol = symbolRegex.exec(str);
		if (symbol != null) {
			defValue.contents = symbol[1] == null ? NaN : symbol[1] === "-" ? -Infinity : Infinity;
			return true;
		}
	}
	defValue.contents = 0;
	return false;
}
function parse(str, style = defaultStyle) {
	const defValue = new FSharpRef(0);
	if (tryParse(str, style, defValue)) return defValue.contents;
	else if (str == null) throw ArgumentNullException_$ctor_Z721C83C5("s");
	else throw FormatException_$ctor_Z721C83C5(`The input string '${str}' was not in a correct format.`);
}
function parseIgnoringUnderscores(str) {
	return parse(str == null ? str : str.replace(/_/g, ""), NumberStyles.Float);
}
function max(x, y) {
	return Math.max(x, y);
}
function min(x, y) {
	return Math.min(x, y);
}
//#endregion
export { max, min, parse, parseIgnoringUnderscores, tryParse };

//# sourceMappingURL=Double.js.map