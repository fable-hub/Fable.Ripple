import { Exception } from "./Util.js";
import { categories, rangeDeltas } from "./Unicode.13.0.0.js";
//#region fable_modules/fable-library-js.5.28.0/Char.js
function getCategoryFunc() {
	const offset = 35;
	const a1 = [...rangeDeltas].map((ch) => (ch.codePointAt(0) ?? 0) - offset);
	const a2 = [...categories].map((ch) => (ch.codePointAt(0) ?? 0) - offset);
	const codepoints = new Uint32Array(a1);
	const categories$1 = new Uint8Array(a2);
	for (let i = 1; i < codepoints.length; ++i) codepoints[i] += codepoints[i - 1];
	return (cp) => {
		let hi = codepoints.length;
		let lo = 0;
		while (hi - lo > 1) {
			const mid = Math.floor((hi + lo) / 2);
			const test = codepoints[mid];
			if (cp < test) hi = mid;
			else if (cp === test) {
				hi = lo = mid;
				break;
			} else if (test < cp) lo = mid;
		}
		return categories$1[lo];
	};
}
var UnicodeCategory = {
	UppercaseLetter: 0,
	LowercaseLetter: 1,
	TitlecaseLetter: 2,
	ModifierLetter: 3,
	OtherLetter: 4,
	NonSpacingMark: 5,
	SpacingCombiningMark: 6,
	EnclosingMark: 7,
	DecimalDigitNumber: 8,
	LetterNumber: 9,
	OtherNumber: 10,
	SpaceSeparator: 11,
	LineSeparator: 12,
	ParagraphSeparator: 13,
	Control: 14,
	Format: 15,
	Surrogate: 16,
	PrivateUse: 17,
	ConnectorPunctuation: 18,
	DashPunctuation: 19,
	OpenPunctuation: 20,
	ClosePunctuation: 21,
	InitialQuotePunctuation: 22,
	FinalQuotePunctuation: 23,
	OtherPunctuation: 24,
	MathSymbol: 25,
	CurrencySymbol: 26,
	ModifierSymbol: 27,
	OtherSymbol: 28,
	OtherNotAssigned: 29
};
1 << UnicodeCategory.Control;
var isDigitMask = 1 << UnicodeCategory.DecimalDigitNumber;
var isLetterMask = 0 | 1 << UnicodeCategory.UppercaseLetter | 1 << UnicodeCategory.LowercaseLetter | 1 << UnicodeCategory.TitlecaseLetter | 1 << UnicodeCategory.ModifierLetter | 1 << UnicodeCategory.OtherLetter;
isLetterMask | isDigitMask;
1 << UnicodeCategory.UppercaseLetter;
1 << UnicodeCategory.LowercaseLetter;
0 | 1 << UnicodeCategory.DecimalDigitNumber | 1 << UnicodeCategory.LetterNumber | 1 << UnicodeCategory.OtherNumber;
0 | 1 << UnicodeCategory.ConnectorPunctuation | 1 << UnicodeCategory.DashPunctuation | 1 << UnicodeCategory.OpenPunctuation | 1 << UnicodeCategory.ClosePunctuation | 1 << UnicodeCategory.InitialQuotePunctuation | 1 << UnicodeCategory.FinalQuotePunctuation | 1 << UnicodeCategory.OtherPunctuation;
0 | 1 << UnicodeCategory.SpaceSeparator | 1 << UnicodeCategory.LineSeparator | 1 << UnicodeCategory.ParagraphSeparator;
0 | 1 << UnicodeCategory.MathSymbol | 1 << UnicodeCategory.CurrencySymbol | 1 << UnicodeCategory.ModifierSymbol | 1 << UnicodeCategory.OtherSymbol;
0 | 1 << UnicodeCategory.SpaceSeparator | 1 << UnicodeCategory.LineSeparator | 1 << UnicodeCategory.ParagraphSeparator;
var unicodeCategoryFunc = getCategoryFunc();
function charCodeAt(s, index) {
	if (index >= 0 && index < s.length) return s.charCodeAt(index);
	else throw new Exception("Index out of range.");
}
var isDigit = (s) => isDigit2(s, 0);
var isLetter = (s) => isLetter2(s, 0);
function getUnicodeCategory2(s, index) {
	return unicodeCategoryFunc(charCodeAt(s, index));
}
function isDigit2(s, index) {
	return (1 << getUnicodeCategory2(s, index) & isDigitMask) !== 0;
}
function isLetter2(s, index) {
	return (1 << getUnicodeCategory2(s, index) & isLetterMask) !== 0;
}
//#endregion
export { UnicodeCategory, getUnicodeCategory2, isDigit, isDigit2, isLetter, isLetter2 };

//# sourceMappingURL=Char.js.map