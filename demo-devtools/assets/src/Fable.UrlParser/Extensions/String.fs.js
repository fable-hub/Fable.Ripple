import { getCharAtIndex, split, substring } from "../../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray } from "../../../demo/fable_modules/fable-library-js.5.28.0/List.js";
//#region ../src/Fable.UrlParser/Extensions/String.fs.js
function splitBy(sep, text) {
	return ofArray(split(text, [sep], void 0, 0));
}
function takeUntil(sep, str) {
	let i = 0;
	const length = str.length | 0;
	while (i < length && (str[i] ?? getCharAtIndex(str, i)) !== sep) i = i + 1 | 0;
	return substring(str, 0, i);
}
function skipPast(sep, str) {
	let i = 0;
	const length = str.length | 0;
	while (i < length && (str[i] ?? getCharAtIndex(str, i)) !== sep) i = i + 1 | 0;
	if (i === length) return "";
	else return substring(str, i + 1 | 0);
}
//#endregion
export { skipPast, splitBy, takeUntil };

//# sourceMappingURL=String.fs.js.map