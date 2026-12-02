import { Exception } from "./Util.js";
import { NumberStyles, integerDigits, invalidStyleMessage, radixStyles, splitNumber } from "./NumberStyles.js";
import { ArgumentException_$ctor_Z721C83C5, ArgumentNullException_$ctor_Z721C83C5, FormatException_$ctor_Z721C83C5, OverflowException_$ctor_Z721C83C5 } from "./System.js";
//#region fable_modules/fable-library-js.5.28.0/Int32.js
function validResponse(regexMatch, radix) {
	const [, sign, prefix, digits] = regexMatch;
	return {
		sign: sign || "",
		prefix: prefix || "",
		digits,
		radix
	};
}
function getRange(unsigned, bitsize) {
	switch (bitsize) {
		case 8: return unsigned ? [0, 255] : [-128, 127];
		case 16: return unsigned ? [0, 65535] : [-32768, 32767];
		case 32: return unsigned ? [0, 4294967295] : [-2147483648, 2147483647];
		default: throw new Exception("Invalid bit size.");
	}
}
function getInvalidDigits(radix) {
	switch (radix) {
		case 2: return /[^0-1]/;
		case 8: return /[^0-7]/;
		case 10: return /[^0-9]/;
		case 16: return /[^0-9a-fA-F]/;
		default: throw new Exception("Invalid Base.");
	}
}
function getRadix(prefix) {
	switch (prefix) {
		case "0b":
		case "0B": return 2;
		case "0o":
		case "0O": return 8;
		case "0x":
		case "0X": return 16;
		default: return 10;
	}
}
function splitFSharpInteger(str, radix) {
	const res = /^\s*([\+\-])?(0[xXoObB])?([0-9a-fA-F]+)\s*$/.exec(str.replace(/_/g, ""));
	if (res != null) {
		const [, sign, prefix, digits] = res;
		if (radix == null && sign === "+" && prefix != null) return null;
		radix = radix || getRadix(prefix);
		if (!getInvalidDigits(radix).test(digits)) return validResponse(res, radix);
	}
	return null;
}
function splitRadixDigits(str, style) {
	const radix = style & NumberStyles.AllowHexSpecifier ? 16 : 2;
	const digit = radix === 16 ? "[0-9a-fA-F]" : "[01]";
	const leading = style & NumberStyles.AllowLeadingWhite ? "[\\t-\\r ]*" : "";
	const trailing = style & NumberStyles.AllowTrailingWhite ? "[\\t-\\r ]*" : "";
	const res = new RegExp(`^${leading}(${digit}+)${trailing}\\0*$`).exec(str);
	return res != null ? {
		digits: res[1],
		radix
	} : null;
}
function checkIntegerStyle(style) {
	const message = invalidStyleMessage(style, true);
	if (message !== void 0) throw ArgumentException_$ctor_Z721C83C5(message);
}
function parseOverflow(unsigned, bitsize) {
	return OverflowException_$ctor_Z721C83C5(`Value was either too large or too small for ${bitsize === 8 ? unsigned ? "an unsigned byte" : "a signed byte" : (unsigned ? "a UInt" : "an Int") + bitsize}.`);
}
function formatError(str) {
	return FormatException_$ctor_Z721C83C5(`The input string '${str}' was not in a correct format.`);
}
function checkRange(v, radix, unsigned, bitsize) {
	const [umin, umax] = getRange(true, bitsize);
	if (!unsigned && radix !== 10 && v >= umin && v <= umax) v = v << 32 - bitsize >> 32 - bitsize;
	const [min, max] = getRange(unsigned, bitsize);
	if (v >= min && v <= max) return v;
	throw parseOverflow(unsigned, bitsize);
}
function fromString(str, unsigned, bitsize, radix) {
	if (str == null) throw ArgumentNullException_$ctor_Z721C83C5("s");
	const res = splitFSharpInteger(str, radix);
	if (res != null) {
		const v = Number.parseInt(res.sign + res.digits, res.radix);
		if (!Number.isNaN(v)) return checkRange(v, res.radix, unsigned, bitsize);
	}
	throw formatError(str);
}
function parse(str, style, unsigned, bitsize) {
	if (str == null) throw ArgumentNullException_$ctor_Z721C83C5("s");
	checkIntegerStyle(style);
	if (style & radixStyles) {
		const res = splitRadixDigits(str, style);
		if (res != null) return checkRange(Number.parseInt(res.digits, res.radix), res.radix, unsigned, bitsize);
		throw formatError(str);
	}
	const parts = splitNumber(str, style);
	if (parts == null) throw formatError(str);
	const digits = integerDigits(parts, unsigned);
	if (digits == null) throw parseOverflow(unsigned, bitsize);
	return checkRange(parts.negative ? 0 - Number(digits) : Number(digits), 10, unsigned, bitsize);
}
function tryParse(str, style, unsigned, bitsize, defValue) {
	checkIntegerStyle(style);
	try {
		defValue.contents = parse(str, style, unsigned, bitsize);
		return true;
	} catch {
		defValue.contents = 0;
		return false;
	}
}
function op_UnaryNegation_Int32(x) {
	return x === -2147483648 ? x : -x;
}
//#endregion
export { checkIntegerStyle, fromString, op_UnaryNegation_Int32, parse, parseOverflow, splitFSharpInteger, splitRadixDigits, tryParse };

//# sourceMappingURL=Int32.js.map