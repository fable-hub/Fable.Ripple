import { defaultOf, disposeSafe, getEnumerator } from "./Util.js";
import { FSharpRef } from "./Types.js";
import { addToDict, addToSet, tryGetValue } from "./MapUtil.js";
import { item, setItem } from "./Array.js";
import { delay, filter, map, mapIndexed, toArray, toList } from "./Seq.js";
import { HashSet } from "./MutableSet.js";
import { Dictionary } from "./MutableMap.js";
//#region fable_modules/fable-library-js.5.28.0/Seq2.js
function distinct(xs, comparer) {
	return delay(() => {
		const hashSet = new HashSet([], comparer);
		return filter((x) => addToSet(x, hashSet), xs);
	});
}
function countBy(projection, xs, comparer) {
	return delay(() => {
		const dict = new Dictionary([], comparer);
		const keys = [];
		const counts = [];
		const enumerator = getEnumerator(xs);
		try {
			while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
				const key = projection(enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]());
				let matchValue;
				const cell = new FSharpRef(0);
				matchValue = [tryGetValue(dict, key, cell), cell.contents];
				if (matchValue[0]) {
					const index = matchValue[1] | 0;
					setItem(counts, index, (counts[index] ?? item(index, counts)) + 1 | 0);
				} else {
					dict.set(key, keys.length);
					keys.push(key);
					counts.push(1);
				}
			}
		} finally {
			disposeSafe(enumerator);
		}
		return mapIndexed((index_1, key_1) => [key_1, counts[index_1] ?? item(index_1, counts)], keys);
	});
}
function groupBy(projection, xs, comparer) {
	return delay(() => {
		const dict = new Dictionary([], comparer);
		const groups = [];
		const enumerator = getEnumerator(xs);
		try {
			while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
				const x = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
				const key = projection(x);
				let matchValue;
				const cell = new FSharpRef(defaultOf());
				matchValue = [tryGetValue(dict, key, cell), cell.contents];
				if (matchValue[0]) matchValue[1].push(x);
				else {
					const group = [x];
					addToDict(dict, key, group);
					groups.push([key, group]);
				}
			}
		} finally {
			disposeSafe(enumerator);
		}
		return map((tupledArg) => [tupledArg[0], tupledArg[1]], groups);
	});
}
function Array_distinct(xs, comparer) {
	return toArray(distinct(xs, comparer));
}
function List_distinct(xs, comparer) {
	return toList(distinct(xs, comparer));
}
function List_countBy(projection, xs, comparer) {
	return toList(countBy(projection, xs, comparer));
}
function List_groupBy(projection, xs, comparer) {
	return toList(map((tupledArg) => [tupledArg[0], toList(tupledArg[1])], groupBy(projection, xs, comparer)));
}
//#endregion
export { Array_distinct, List_countBy, List_distinct, List_groupBy, countBy, distinct, groupBy };

//# sourceMappingURL=Seq2.js.map