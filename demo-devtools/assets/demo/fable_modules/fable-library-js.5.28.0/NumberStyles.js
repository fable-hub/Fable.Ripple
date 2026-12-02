import { Exception } from "./Util.js";
//#region fable_modules/fable-library-js.5.28.0/NumberStyles.js
var NumberStyles = {
	None: 0,
	AllowLeadingWhite: 1,
	AllowTrailingWhite: 2,
	AllowLeadingSign: 4,
	AllowTrailingSign: 8,
	AllowParentheses: 16,
	AllowDecimalPoint: 32,
	AllowThousands: 64,
	AllowExponent: 128,
	AllowCurrencySymbol: 256,
	AllowHexSpecifier: 512,
	AllowBinarySpecifier: 1024,
	Integer: 7,
	HexNumber: 515,
	Number: 111,
	Float: 167
};
var radixStyles = NumberStyles.AllowHexSpecifier | NumberStyles.AllowBinarySpecifier;
function invalidStyleMessage(style, fixedSize) {
	if (style & -2048) return "An undefined NumberStyles value is being used.";
	const radix = style & radixStyles;
	if (fixedSize && radix && (radix === radixStyles || style & ~NumberStyles.HexNumber & ~radixStyles)) return "With the AllowHexSpecifier or AllowBinarySpecifier bit set in the enum bit field, the only other valid bits that can be combined into the enum value must be AllowLeadingWhite and AllowTrailingWhite.";
	if (!fixedSize && style & NumberStyles.AllowHexSpecifier && style & ~NumberStyles.HexNumber) return "With the AllowHexSpecifier bit set in the enum bit field, the only other valid bits that can be combined into the enum value must be a subset of those in HexNumber.";
}
function digitsPattern(style) {
	const integral = style & NumberStyles.AllowThousands ? "\\d+(?:,\\d*)*" : "\\d+";
	const point = style & NumberStyles.AllowDecimalPoint ? "(?:\\.\\d*)?" : "";
	const leadingPoint = style & NumberStyles.AllowDecimalPoint ? "|\\.\\d+" : "";
	const exponent = style & NumberStyles.AllowExponent ? "(?:[eE][+-]?\\d+)?" : "";
	return new RegExp(`^(?:${integral}${point}${leadingPoint})${exponent}$`);
}
function trimEndChars(s, chars) {
	let end = s.length;
	while (end > 0 && chars.includes(s[end - 1])) end--;
	return s.slice(0, end);
}
var currencySymbol = "¤";
function isWhite(ch) {
	return ch === " " || ch >= "	" && ch <= "\r";
}
function isSign(ch) {
	return ch === "+" || ch === "-";
}
function splitNumber(str, style) {
	if (style & NumberStyles.AllowHexSpecifier) throw new Exception("The number style AllowHexSpecifier is not supported on floating point data types.");
	let negative = false;
	let hasSign = false;
	let openParenthesis = false;
	let hasCurrency = false;
	let currencyAllowed = (style & NumberStyles.AllowCurrencySymbol) !== 0;
	let i = 0;
	for (; i < str.length; i++) {
		const ch = str[i];
		if (isWhite(ch) && style & NumberStyles.AllowLeadingWhite && (!hasSign || hasCurrency)) continue;
		if (style & NumberStyles.AllowLeadingSign && !hasSign && isSign(ch)) {
			hasSign = true;
			negative = ch === "-";
		} else if (ch === "(" && style & NumberStyles.AllowParentheses && !hasSign) {
			hasSign = true;
			openParenthesis = true;
			negative = true;
		} else if (currencyAllowed && ch === currencySymbol) {
			hasCurrency = true;
			currencyAllowed = false;
		} else break;
	}
	const digits = /^[\d.,]*(?:[eE][+-]?\d+)?/.exec(str.slice(i))[0];
	if (!digitsPattern(style).test(digits)) return;
	for (i += digits.length; i < str.length; i++) {
		const ch = str[i];
		if (isWhite(ch) && style & NumberStyles.AllowTrailingWhite) continue;
		if (style & NumberStyles.AllowTrailingSign && !hasSign && isSign(ch)) {
			hasSign = true;
			negative = ch === "-";
		} else if (ch === ")" && openParenthesis) openParenthesis = false;
		else if (currencyAllowed && ch === currencySymbol) currencyAllowed = false;
		else break;
	}
	if (openParenthesis || trimEndChars(str.slice(i), "\0") !== "") return;
	return {
		digits: digits.replace(/,/g, ""),
		negative
	};
}
var maxIntegerDigits = 20;
function integerDigits(parts, unsigned) {
	const [, integral, fraction, exponent] = /^(\d*)\.?(\d*)(?:[eE]([+-]?\d+))?$/.exec(parts.digits);
	if (unsigned && parts.negative && parts.digits.includes(".")) return;
	const trimmed = trimEndChars(integral + fraction, "0");
	const significant = trimmed.replace(/^0+/, "");
	if (significant === "") return "0";
	const scale = Number(exponent ?? 0) + integral.length - trimmed.length;
	if (scale < 0 || significant.length + scale > maxIntegerDigits) return;
	return significant + "0".repeat(scale);
}
//#endregion
export { NumberStyles, integerDigits, invalidStyleMessage, radixStyles, splitNumber, trimEndChars };

//# sourceMappingURL=NumberStyles.js.map