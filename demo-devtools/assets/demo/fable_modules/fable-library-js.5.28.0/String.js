import { Exception } from "./Util.js";
import { toString } from "./Types.js";
import { compare, divide, isIntegral, isNumeric, multiply, toExponential, toExponentialHalfEven, toFixed, toFixedHalfEven, toHex, toPrecision, toPrecisionHalfEven, toRadix } from "./Numeric.js";
import { toString as toString$1 } from "./Date.js";
import { escape } from "./RegExp.js";
import { ArgumentException_$ctor_Z384F8060, ArgumentNullException_$ctor_Z721C83C5 } from "./System.js";
//#region fable_modules/fable-library-js.5.28.0/String.js
var dateTimeFormattableSymbol = Symbol.for("Fable.DateTimeFormattable");
function isNetDateFormattable(rep) {
	return rep != null && typeof rep[dateTimeFormattableSymbol] === "function";
}
function formatDateLike(rep, format) {
	return rep instanceof Date ? toString$1(rep, format) : rep[dateTimeFormattableSymbol](format);
}
var fsFormatRegExp = /(^|[^%])%([0+\- ]*)(\*|\d+)?(?:\.(\d+))?(\w)/g;
var interpolateRegExp = /(?:(^|[^%])%([0+\- ]*)(\d+)?(?:\.(\d+))?(\w))?%P\(\)/g;
var formatRegExp = /\{\{|\}\}|\{(\d+)(,-?\d+)?(?:\:([a-zA-Z])(\d{0,2})|\:(.+?))?\}/g;
function isLessThan(x, y) {
	return compare(x, y) < 0;
}
var StringComparison = {
	CurrentCulture: 0,
	CurrentCultureIgnoreCase: 1,
	InvariantCulture: 2,
	InvariantCultureIgnoreCase: 3,
	Ordinal: 4,
	OrdinalIgnoreCase: 5
};
function cmp(x, y, ic) {
	function isIgnoreCase(i) {
		return i === true || i === StringComparison.CurrentCultureIgnoreCase || i === StringComparison.InvariantCultureIgnoreCase || i === StringComparison.OrdinalIgnoreCase;
	}
	function isOrdinal(i) {
		return i === StringComparison.Ordinal || i === StringComparison.OrdinalIgnoreCase;
	}
	if (x == null) return y == null ? 0 : -1;
	if (y == null) return 1;
	if (isOrdinal(ic)) {
		if (isIgnoreCase(ic)) {
			x = ordinalUpper(x);
			y = ordinalUpper(y);
		}
		return x === y ? 0 : x < y ? -1 : 1;
	} else if (isIgnoreCase(ic)) return x.localeCompare(y, void 0, { sensitivity: "accent" });
	else return x.localeCompare(y);
}
function ordinalUpper(str) {
	if (/^[\x00-\x7F]*$/.test(str)) return str.toUpperCase();
	let res = "";
	for (const ch of str) {
		if (ch === "ı" || ch === "ſ") {
			res += ch;
			continue;
		}
		const upper = ch.toUpperCase();
		if ([...upper].length === 1) {
			res += upper;
			continue;
		}
		const lower = ch.toLowerCase();
		res += [...lower].length === 1 ? lower : ch;
	}
	return res;
}
function indexOf(str, searchValue, comparison, startIndex = 0) {
	if (comparison === StringComparison.Ordinal) return str.indexOf(searchValue, startIndex);
	const len = searchValue.length;
	for (let i = Math.max(startIndex, 0); i <= str.length - len; i++) if (cmp(str.slice(i, i + len), searchValue, comparison) === 0) return i;
	return -1;
}
function printf(input) {
	return {
		input,
		cont: fsFormat(input)
	};
}
function interpolate(str, values) {
	let valIdx = 0;
	let strIdx = 0;
	let result = "";
	interpolateRegExp.lastIndex = 0;
	let match = interpolateRegExp.exec(str);
	while (match) {
		const matchIndex = match.index + (match[1] || "").length;
		result += str.substring(strIdx, matchIndex).replace(/%%/g, "%");
		const [, , flags, padLength, precision, format] = match;
		strIdx = interpolateRegExp.lastIndex;
		result += formatReplacement(values[valIdx++], flags, padLength, precision, format);
		interpolateRegExp.lastIndex = strIdx - 1;
		match = interpolateRegExp.exec(str);
	}
	result += str.substring(strIdx).replace(/%%/g, "%");
	return result;
}
function continuePrint(cont, arg) {
	return typeof arg === "string" ? cont(arg) : arg.cont(cont);
}
function toText(arg) {
	return continuePrint((x) => x, arg);
}
function formatReplacement(rep, flags, padLength, precision, format) {
	let sign = "";
	flags = flags || "";
	format = format || "";
	if (isNumeric(rep)) {
		const radix = format === "x" || format === "X" ? 16 : format === "o" ? 8 : 10;
		if (radix === 10 && isLessThan(rep, 0)) {
			rep = multiply(rep, -1);
			sign = "-";
		} else if (flags.indexOf(" ") >= 0) sign = " ";
		else if (flags.indexOf("+") >= 0) sign = "+";
		precision = precision == null ? null : parseInt(precision, 10);
		switch (format) {
			case "f":
			case "F":
				precision = precision != null ? precision : 6;
				rep = toFixedHalfEven(rep, precision);
				break;
			case "g":
			case "G":
				rep = precision != null ? toPrecisionHalfEven(rep, precision) : toPrecision(rep);
				break;
			case "e":
			case "E":
				rep = precision != null ? toExponentialHalfEven(rep, precision) : toExponential(rep);
				break;
			case "x":
			case "o":
				rep = toRadix(rep, radix);
				break;
			case "X":
				rep = toRadix(rep, radix).toUpperCase();
				break;
			case "":
			case "O":
				rep = typeof rep === "number" ? formatGeneral(rep, "R", null) : String(rep);
				break;
			default:
				rep = String(rep);
				break;
		}
	} else if (rep instanceof Date || isNetDateFormattable(rep)) rep = formatDateLike(rep, void 0);
	else if (format === "A" && typeof rep === "string") rep = "\"" + rep + "\"";
	else if (format === "s" && rep == null) rep = "";
	else rep = toString(rep);
	padLength = typeof padLength === "number" ? padLength : parseInt(padLength, 10);
	if (!isNaN(padLength)) {
		const zeroFlag = flags.indexOf("0") >= 0;
		const minusFlag = flags.indexOf("-") >= 0;
		const ch = minusFlag || !zeroFlag ? " " : "0";
		if (ch === "0") {
			rep = pad(rep, padLength - sign.length, ch, minusFlag);
			rep = sign + rep;
		} else rep = pad(sign + rep, padLength, ch, minusFlag);
	} else rep = sign + rep;
	return rep;
}
function createPrinter(cont, _strParts, _matches, _result = "", padArg = -1) {
	return (...args) => {
		let result = _result;
		const strParts = _strParts.slice();
		const matches = _matches.slice();
		for (const arg of args) {
			const [, , flags, _padLength, precision, format] = matches[0];
			let padLength = _padLength;
			if (padArg >= 0) {
				padLength = padArg;
				padArg = -1;
			} else if (padLength === "*") {
				if (arg < 0) throw new Exception("Non-negative number required");
				padArg = arg;
				continue;
			}
			result += strParts[0];
			result += formatReplacement(arg, flags, padLength, precision, format);
			strParts.splice(0, 1);
			matches.splice(0, 1);
		}
		if (matches.length === 0) {
			result += strParts[0];
			return cont(result);
		} else return createPrinter(cont, strParts, matches, result, padArg);
	};
}
function fsFormat(str) {
	return (cont) => {
		fsFormatRegExp.lastIndex = 0;
		const strParts = [];
		const matches = [];
		let strIdx = 0;
		let match = fsFormatRegExp.exec(str);
		while (match) {
			const matchIndex = match.index + (match[1] || "").length;
			strParts.push(str.substring(strIdx, matchIndex).replace(/%%/g, "%"));
			matches.push(match);
			strIdx = fsFormatRegExp.lastIndex;
			fsFormatRegExp.lastIndex -= 1;
			match = fsFormatRegExp.exec(str);
		}
		if (strParts.length === 0) return cont(str.replace(/%%/g, "%"));
		else {
			strParts.push(str.substring(strIdx).replace(/%%/g, "%"));
			return createPrinter(cont, strParts, matches);
		}
	};
}
function splitIntAndDecimalPart(value) {
	let [repInt, repDecimal] = value.split(".");
	repDecimal === void 0 && (repDecimal = "");
	return {
		integral: repInt,
		decimal: repDecimal
	};
}
function shiftPercent(value) {
	const sign = value.startsWith("-") ? "-" : "";
	const [integral, decimal = ""] = value.slice(sign.length).split(".");
	return sign + (integral + decimal.slice(0, 2)).replace(/^0+(?=\d)/, "") + (decimal.length > 2 ? "." + decimal.slice(2) : "");
}
function thousandSeparate(value) {
	return value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function splitExponential(s) {
	const eIdx = s.indexOf("e");
	return [s.slice(0, eIdx).replace(".", ""), Number(s.slice(eIdx + 1))];
}
function shortestSingle(x) {
	const [digits, exponent] = splitExponential(x.toExponential(99));
	for (let p = 1;; p++) {
		const down = Number(digits.slice(0, p));
		const rest = digits.slice(p);
		const half = "5".padEnd(rest.length, "0");
		const roundUp = rest > half || rest === half && down % 2 === 1;
		for (const n of roundUp ? [down + 1, down] : [down, down + 1]) if (Math.fround(Number(n + "e" + (exponent - p + 1))) === x) return [String(n), exponent + String(n).length - p];
	}
}
function formatGeneral(x, format, precision, isSingle = false) {
	if (!Number.isFinite(x)) return String(x);
	const sign = x < 0 || Object.is(x, -0) ? "-" : "";
	x = Math.abs(x);
	const p = format === "r" || format === "R" ? 0 : precision ?? 0;
	const [significand, exponent] = p > 0 ? splitExponential(toExponentialHalfEven(x, p - 1)) : isSingle ? shortestSingle(x) : splitExponential(x.toExponential());
	const digits = trimEnd(significand, "0") || "0";
	if (exponent < -4 || exponent >= (p > 0 ? p : isSingle ? 9 : 17)) {
		const mantissa = digits.length > 1 ? digits[0] + "." + digits.slice(1) : digits;
		const eChar = format === "G" || format === "R" ? "E" : "e";
		return sign + mantissa + eChar + (exponent < 0 ? "-" : "+") + padLeft(String(Math.abs(exponent)), 2, "0");
	} else if (exponent < 0) return sign + "0." + "0".repeat(-exponent - 1) + digits;
	else {
		const decimals = digits.slice(exponent + 1);
		return sign + digits.slice(0, exponent + 1).padEnd(exponent + 1, "0") + (decimals ? "." + decimals : "");
	}
}
function float64ToString(x) {
	return formatGeneral(x, "R", null);
}
function format(str, ...args) {
	let str2;
	if (typeof str === "object") {
		str2 = String(args[0]);
		args.shift();
	} else str2 = str;
	return str2.replace(formatRegExp, (match, idx, padLength, format, precision, pattern) => {
		if (match === "{{" || match === "}}") return match[0];
		if (idx < 0 || idx >= args.length) throw new Exception("Index must be greater or equal to zero and less than the arguments' length.");
		let rep = args[idx];
		let parts;
		if (isNumeric(rep)) {
			precision = precision == "" ? null : parseInt(precision, 10);
			switch (format) {
				case "b":
				case "B":
					if (!isIntegral(rep)) throw new Exception("Format specifier was invalid.");
					rep = (rep >>> 0).toString(2).replace(/^0+/, "").padStart(precision || 1, "0");
					break;
				case "c":
				case "C":
					const isNegative = isLessThan(rep, 0);
					if (isLessThan(rep, 0)) rep = multiply(rep, -1);
					precision = precision == null ? 2 : precision;
					rep = toFixedHalfEven(rep, precision);
					parts = splitIntAndDecimalPart(rep);
					if (precision > 0) rep = "¤" + thousandSeparate(parts.integral) + "." + padRight(parts.decimal, precision, "0");
					else rep = "¤" + thousandSeparate(parts.integral);
					if (isNegative) rep = "(" + rep + ")";
					break;
				case "d":
				case "D":
					if (!isIntegral(rep)) throw new Exception("Format specifier was invalid.");
					rep = String(rep);
					if (precision != null) if (rep.startsWith("-")) rep = "-" + padLeft(rep.substring(1), precision, "0");
					else rep = padLeft(rep, precision, "0");
					break;
				case "e":
				case "E": {
					precision = precision != null ? precision : 6;
					rep = toExponentialHalfEven(rep, precision);
					const eIdx = rep.indexOf("e");
					rep = rep.slice(0, eIdx) + format + rep[eIdx + 1] + padLeft(rep.slice(eIdx + 2), 3, "0");
					break;
				}
				case "f":
				case "F":
					precision = precision != null ? precision : 2;
					rep = toFixedHalfEven(rep, precision);
					if (precision > 0) {
						parts = splitIntAndDecimalPart(rep);
						rep = parts.integral + "." + padRight(parts.decimal, precision, "0");
					}
					break;
				case "g":
				case "G":
				case "r":
				case "R": {
					if (typeof rep === "number") {
						rep = formatGeneral(rep, format, precision);
						break;
					}
					if (precision == null) {
						rep = String(rep);
						break;
					}
					rep = toPrecision(rep, precision);
					const eIdx = rep.indexOf("e");
					if (eIdx >= 0) {
						const mantissa = trimEnd(trimEnd(rep.slice(0, eIdx), "0"), ".");
						const expSign = rep[eIdx + 1];
						const expDigits = rep.slice(eIdx + 2);
						const paddedExpDigits = expDigits.length < 2 ? "0" + expDigits : expDigits;
						rep = mantissa + (format === "G" || format === "R" ? "E" : "e") + expSign + paddedExpDigits;
					} else if (rep.indexOf(".") >= 0) rep = trimEnd(trimEnd(rep, "0"), ".");
					break;
				}
				case "n":
				case "N":
					precision = precision != null ? precision : 2;
					rep = toFixedHalfEven(rep, precision);
					parts = splitIntAndDecimalPart(rep);
					if (precision > 0) rep = thousandSeparate(parts.integral) + "." + padRight(parts.decimal, precision, "0");
					else rep = thousandSeparate(parts.integral);
					break;
				case "p":
				case "P":
					precision = precision != null ? precision : 2;
					rep = typeof rep === "number" ? shiftPercent(toFixedHalfEven(rep, precision + 2)) : toFixed(multiply(rep, 100), precision);
					parts = splitIntAndDecimalPart(rep);
					if (precision > 0) rep = thousandSeparate(parts.integral) + "." + padRight(parts.decimal, precision, "0") + " %";
					else rep = thousandSeparate(parts.integral) + " %";
					break;
				case "x":
				case "X":
					if (!isIntegral(rep)) throw new Exception("Format specifier was invalid.");
					precision = precision != null ? precision : 1;
					rep = padLeft(toHex(rep), precision, "0");
					if (format === "X") rep = rep.toUpperCase();
					break;
				default:
					if (format) throw new Exception("Format specifier was invalid.");
					if (pattern) {
						let sign = "";
						const patternStr = pattern;
						const percents = (patternStr.match(/%/g) ?? []).length;
						if (percents > 0) rep = multiply(rep, Math.pow(100, percents));
						rep = patternStr.replace(/([0#,]+)(\.[0#]+)?(,*)/, (_, intPart, decimalPart) => {
							const scaleCommas = /,*$/.exec(intPart)[0].length;
							if (scaleCommas > 0) {
								intPart = intPart.substring(0, intPart.length - scaleCommas);
								rep = divide(rep, Math.pow(1e3, scaleCommas));
							}
							if (isLessThan(rep, 0)) {
								rep = multiply(rep, -1);
								sign = "-";
							}
							decimalPart = decimalPart == null ? "" : decimalPart.substring(1);
							rep = toFixed(rep, Math.max(decimalPart.length, 0));
							let [repInt, repDecimal] = rep.split(".");
							repDecimal || (repDecimal = "");
							const leftZeroes = intPart.replace(/,/g, "").replace(/^#+/, "").length;
							repInt = padLeft(repInt, leftZeroes, "0");
							const rightZeros = decimalPart.replace(/#+$/, "").length;
							if (rightZeros > repDecimal.length) repDecimal = padRight(repDecimal, rightZeros, "0");
							else if (rightZeros < repDecimal.length) repDecimal = repDecimal.substring(0, rightZeros) + repDecimal.substring(rightZeros).replace(/0+$/, "");
							if (intPart.indexOf(",") > 0) {
								const i = repInt.length % 3;
								const thousandGroups = Math.floor(repInt.length / 3);
								let thousands = i > 0 ? repInt.substr(0, i) + (thousandGroups > 0 ? "," : "") : "";
								for (let j = 0; j < thousandGroups; j++) thousands += repInt.substr(i + j * 3, 3) + (j < thousandGroups - 1 ? "," : "");
								repInt = thousands;
							}
							return repDecimal.length > 0 ? repInt + "." + repDecimal : repInt;
						});
						rep = sign + rep;
					} else if (typeof rep === "number") rep = formatGeneral(rep, "R", null);
			}
		} else if (rep instanceof Date || isNetDateFormattable(rep)) rep = formatDateLike(rep, pattern || format);
		else rep = rep == null ? "" : toString(rep);
		padLength = parseInt((padLength || " ").substring(1), 10);
		if (!isNaN(padLength)) rep = pad(String(rep), Math.abs(padLength), " ", padLength < 0);
		return rep;
	});
}
function isNullOrEmpty(str) {
	return typeof str !== "string" || str.length === 0;
}
function concat(...xs) {
	return xs.map((x) => x == null ? "" : String(x)).join("");
}
function join(delimiter, xs) {
	if (Array.isArray(xs)) return xs.join(delimiter ?? "");
	else return Array.from(xs).join(delimiter ?? "");
}
function pad(str, len, ch, isRight) {
	ch = ch || " ";
	len = len - str.length;
	for (let i = 0; i < len; i++) str = isRight ? str + ch : ch + str;
	return str;
}
function padLeft(str, len, ch) {
	return pad(str, len, ch);
}
function padRight(str, len, ch) {
	return pad(str, len, ch, true);
}
function replace(str, search, replacement, comparison = StringComparison.Ordinal, _culture) {
	if (search == null) throw ArgumentNullException_$ctor_Z721C83C5("oldValue");
	if (search.length === 0) throw ArgumentException_$ctor_Z384F8060("The value cannot be an empty string.", "oldValue");
	const comp = comparison;
	let result = "";
	let start = 0;
	let match = indexOf(str, search, comp);
	while (match >= 0) {
		result += str.slice(start, match) + (replacement ?? "");
		start = match + search.length;
		match = indexOf(str, search, comp, start);
	}
	return result + str.slice(start);
}
function getCharAtIndex(input, index) {
	if (index < 0 || index >= input.length) throw new Exception("Index was outside the bounds of the array.");
	return input[index];
}
function split(str, splitters, count, options) {
	count = typeof count === "number" ? count : void 0;
	options = typeof options === "number" ? options : 0;
	if (count && count < 0) throw new Exception("Count cannot be less than zero");
	if (count === 0) return [];
	const removeEmpty = (options & 1) === 1;
	const trim = (options & 2) === 2;
	splitters = splitters || [];
	splitters = splitters.filter((x) => x).map(escape);
	splitters = splitters.length > 0 ? splitters : ["\\s"];
	const splits = [];
	const reg = new RegExp(splitters.join("|"), "g");
	let findSplits = true;
	let i = 0;
	do {
		const match = reg.exec(str);
		if (match === null) {
			const candidate = trim ? str.substring(i).trim() : str.substring(i);
			if (!removeEmpty || candidate.length > 0) splits.push(candidate);
			findSplits = false;
		} else {
			const candidate = trim ? str.substring(i, match.index).trim() : str.substring(i, match.index);
			if (!removeEmpty || candidate.length > 0) if (count != null && splits.length + 1 === count) {
				splits.push(trim ? str.substring(i).trim() : str.substring(i));
				findSplits = false;
			} else splits.push(candidate);
			i = reg.lastIndex;
		}
	} while (findSplits);
	return splits;
}
function trim(str, ...chars) {
	if (chars.length === 0) return str.trim();
	const pattern = "[" + escape(chars.join("")) + "]+";
	return str.replace(new RegExp("^" + pattern), "").replace(new RegExp(pattern + "$"), "");
}
function trimEnd(str, ...chars) {
	return chars.length === 0 ? str.trimEnd() : str.replace(new RegExp("[" + escape(chars.join("")) + "]+$"), "");
}
function filter(pred, x) {
	return x.split("").filter((c) => pred(c)).join("");
}
function substring(str, startIndex, length) {
	if (startIndex + (length || 0) > str.length) throw new Exception("Invalid startIndex and/or length");
	return length != null ? str.substr(startIndex, length) : str.substr(startIndex);
}
//#endregion
export { StringComparison, concat, filter, float64ToString, format, fsFormat, getCharAtIndex, indexOf, interpolate, isNullOrEmpty, join, padLeft, padRight, printf, replace, split, substring, toText, trim, trimEnd };

//# sourceMappingURL=String.js.map