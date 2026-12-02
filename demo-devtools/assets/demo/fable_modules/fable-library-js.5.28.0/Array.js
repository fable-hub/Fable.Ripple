import { defaultOf, disposeSafe, getEnumerator, int32ToString } from "./Util.js";
import { SR_inputMustBeNonNegative, SR_keyNotFoundAlt } from "./Global.js";
import { ArgumentOutOfRangeException_$ctor_Z384F8060, IndexOutOfRangeException_$ctor } from "./System.js";
import { defaultArg, some, value } from "./Option.js";
import { Operators_InvalidArg } from "./FSharp.Core.js";
import { Helpers_allocateArrayFromCons } from "./Native.js";
import { max as max$1 } from "./Double.js";
import { KeyNotFoundException_$ctor_Z721C83C5 } from "./System.Collections.Generic.js";
//#region fable_modules/fable-library-js.5.28.0/Array.js
function indexNotFound() {
	throw KeyNotFoundException_$ctor_Z721C83C5(SR_keyNotFoundAlt);
}
function append(array1, array2, cons) {
	const len1 = array1.length | 0;
	const len2 = array2.length | 0;
	const newArray = Helpers_allocateArrayFromCons(cons, len1 + len2 | 0);
	for (let i = 0; i <= (len1 - 1 | 0); i++) setItem(newArray, i, array1[i] ?? item(i, array1));
	for (let i_1 = 0; i_1 <= (len2 - 1 | 0); i_1++) setItem(newArray, i_1 + len1 | 0, array2[i_1] ?? item(i_1, array2));
	return newArray;
}
function fill(target, targetIndex, count, value) {
	if (targetIndex < 0) throw Operators_InvalidArg("targetIndex", SR_inputMustBeNonNegative);
	if (count < 0) throw Operators_InvalidArg("count", SR_inputMustBeNonNegative);
	if (count > 0 && (targetIndex + count | 0) > target.length) throw IndexOutOfRangeException_$ctor();
	const start = targetIndex | 0;
	return target.fill(value, start, start + count | 0);
}
function mapIndexed(f, source, cons) {
	const len = source.length | 0;
	const target = Helpers_allocateArrayFromCons(cons, len);
	for (let i = 0; i <= (len - 1 | 0); i++) setItem(target, i, f(i, source[i] ?? item(i, source)));
	return target;
}
function map(f, source, cons) {
	const len = source.length | 0;
	const target = Helpers_allocateArrayFromCons(cons, len);
	for (let i = 0; i <= (len - 1 | 0); i++) setItem(target, i, f(source[i] ?? item(i, source)));
	return target;
}
function truncate(count, array) {
	const count_1 = max$1(0, count) | 0;
	return array.slice(0, 0 + count_1 | 0);
}
function concat(arrays, cons) {
	const arrays_1 = Array.isArray(arrays) ? arrays : Array.from(arrays);
	switch (arrays_1.length | 0) {
		case 0: return Helpers_allocateArrayFromCons(cons, 0);
		case 1: return arrays_1[0] ?? item(0, arrays_1);
		default: {
			let totalIdx = 0;
			let totalLength = 0;
			for (let idx = 0; idx <= (arrays_1.length - 1 | 0); idx++) {
				const arr_1 = arrays_1[idx] ?? item(idx, arrays_1);
				totalLength = totalLength + arr_1.length | 0;
			}
			const result = Helpers_allocateArrayFromCons(cons, totalLength);
			for (let idx_1 = 0; idx_1 <= (arrays_1.length - 1 | 0); idx_1++) {
				const arr_2 = arrays_1[idx_1] ?? item(idx_1, arrays_1);
				for (let j = 0; j <= (arr_2.length - 1 | 0); j++) {
					setItem(result, totalIdx, arr_2[j] ?? item(j, arr_2));
					totalIdx = totalIdx + 1 | 0;
				}
			}
			return result;
		}
	}
}
function collect(mapping, array, cons) {
	return concat(map(mapping, array, defaultOf()), cons);
}
function indexOf(array, item_1, start, count, eq) {
	let option_1 = void 0;
	const start_1 = defaultArg(start, 0) | 0;
	const end$0027 = defaultArg((option_1 = count, option_1 != null ? start_1 + option_1 | 0 : void 0), array.length) | 0;
	const loop = (i_mut) => {
		loop: while (true) {
			const i = i_mut;
			if (i >= end$0027) return -1;
			else if (eq.Equals(item_1, array[i] ?? item(i, array))) return i | 0;
			else {
				i_mut = i + 1 | 0;
				continue loop;
			}
			break;
		}
	};
	return loop(start_1) | 0;
}
function contains(value, array, eq) {
	return indexOf(array, value, void 0, void 0, eq) >= 0;
}
function singleton(value, cons) {
	const ar = Helpers_allocateArrayFromCons(cons, 1);
	setItem(ar, 0, value);
	return ar;
}
function initialize(count, initializer, cons) {
	if (count < 0) throw Operators_InvalidArg("count", "The input must be non-negative");
	const result = Helpers_allocateArrayFromCons(cons, count);
	for (let i = 0; i <= (count - 1 | 0); i++) setItem(result, i, initializer(i));
	return result;
}
function copy(array) {
	return array.slice();
}
function copyTypedArray(source, sourceIndex, target, targetIndex, count) {
	target.set(source.subarray(sourceIndex, sourceIndex + count | 0), targetIndex);
}
function argumentOutOfRange(paramName, value, requirement) {
	throw ArgumentOutOfRangeException_$ctor_Z384F8060(paramName, paramName + " ('" + int32ToString(value) + "') must be " + requirement);
}
function copyTo(source, sourceIndex, target, targetIndex, count) {
	if (count < 0) argumentOutOfRange("length", count, "a non-negative value.");
	if (sourceIndex < 0) argumentOutOfRange("sourceIndex", sourceIndex, "greater than or equal to '0'.");
	if ((sourceIndex + count | 0) > source.length) throw Operators_InvalidArg("sourceArray", "Source array was not long enough. Check the source index, length, and the array's lower bounds.");
	if (targetIndex < 0) argumentOutOfRange("destinationIndex", targetIndex, "greater than or equal to '0'.");
	if ((targetIndex + count | 0) > target.length) throw Operators_InvalidArg("destinationArray", "Destination array was not long enough. Check the destination index, length, and the array's lower bounds.");
	if (ArrayBuffer.isView(source) && ArrayBuffer.isView(target)) copyTypedArray(source, sourceIndex, target, targetIndex, count);
	else if (sourceIndex < targetIndex) for (let i = count - 1 | 0; i >= 0; i--) {
		const index_1 = targetIndex + i | 0;
		let item_1;
		item_1 = source[sourceIndex + i | 0];
		target[index_1] = item_1;
	}
	else for (let i_1 = 0; i_1 <= (count - 1 | 0); i_1++) {
		const index_3 = targetIndex + i_1 | 0;
		let item_2;
		item_2 = source[sourceIndex + i_1 | 0];
		target[index_3] = item_2;
	}
}
function reverse(array) {
	return array.slice().reverse();
}
function findAll(predicate, array) {
	return array.filter(predicate);
}
function addInPlace(x, array) {
	array.push(x);
}
function addRangeInPlace(range, array) {
	const enumerator = getEnumerator(range);
	try {
		while (enumerator["System.Collections.IEnumerator.MoveNext"]()) addInPlace(enumerator["System.Collections.Generic.IEnumerator`1.get_Current"](), array);
	} finally {
		disposeSafe(enumerator);
	}
}
function removeInPlace(item_1, array, eq) {
	const i = indexOf(array, item_1, void 0, void 0, eq) | 0;
	if (i > -1) {
		array.splice(i, 1);
		return true;
	} else return false;
}
function removeAllInPlace(predicate, array) {
	const countRemoveAll = (count) => {
		let i;
		i = array.findIndex(predicate);
		if (i > -1) {
			array.splice(i, 1);
			return countRemoveAll(count) + 1 | 0;
		} else return count | 0;
	};
	return countRemoveAll(0) | 0;
}
function find(predicate, array) {
	const matchValue = array.find(predicate);
	if (matchValue == null) return indexNotFound();
	else return value(matchValue);
}
function tryFind(predicate, array) {
	return array.find(predicate);
}
function findIndex(predicate, array) {
	const matchValue = array.findIndex(predicate) | 0;
	if (matchValue > -1) return matchValue | 0;
	else {
		indexNotFound();
		return -1;
	}
}
function tryFindIndex(predicate, array) {
	const matchValue = array.findIndex(predicate) | 0;
	if (matchValue > -1) return matchValue;
	else return;
}
function tryPick(chooser, array) {
	const loop = (i_mut) => {
		loop: while (true) {
			const i = i_mut;
			if (i >= array.length) return;
			else {
				const matchValue = chooser(array[i] ?? item(i, array));
				if (matchValue == null) {
					i_mut = i + 1 | 0;
					continue loop;
				} else return matchValue;
			}
			break;
		}
	};
	return loop(0);
}
function tryFindBack(predicate, array) {
	const loop = (i_mut) => {
		loop: while (true) {
			const i = i_mut;
			if (i < 0) return;
			else if (predicate(array[i] ?? item(i, array))) return some(array[i] ?? item(i, array));
			else {
				i_mut = i - 1 | 0;
				continue loop;
			}
			break;
		}
	};
	return loop(array.length - 1 | 0);
}
function choose(chooser, array, cons) {
	const res = [];
	for (let i = 0; i <= (array.length - 1 | 0); i++) {
		const matchValue = chooser(array[i] ?? item(i, array));
		if (matchValue != null) {
			const y = value(matchValue);
			res.push(y);
		}
	}
	if (cons == null) return res;
	else return map((x) => x, res, cons);
}
function fold(folder, state, array) {
	const folder_1 = folder;
	return array.reduce(folder_1, state);
}
function iterateIndexed(action, array) {
	for (let i = 0; i <= (array.length - 1 | 0); i++) action(i, array[i] ?? item(i, array));
}
function sort(xs, comparer) {
	const xs_1 = xs.slice();
	xs_1.sort((x, y) => comparer.Compare(x, y) | 0);
	return xs_1;
}
function sortBy(projection, xs, comparer) {
	const xs_1 = xs.slice();
	xs_1.sort((x, y) => comparer.Compare(projection(x), projection(y)) | 0);
	return xs_1;
}
function equalsWith(equals, source1, source2) {
	if (source1 == null) if (source2 == null) return true;
	else return false;
	else if (source2 == null) return false;
	else {
		let i = 0;
		let result = true;
		const length1 = source1.length | 0;
		const length2 = source2.length | 0;
		if (length1 > length2) return false;
		else if (length1 < length2) return false;
		else {
			while (i < length1 && result) {
				result = equals(source1[i] ?? item(i, source1), source2[i] ?? item(i, source2));
				i = i + 1 | 0;
			}
			return result;
		}
	}
}
function tryHead(array) {
	if (array.length === 0) return;
	else return some(array[0] ?? item(0, array));
}
function tail(array) {
	if (array.length === 0) throw Operators_InvalidArg("array", "Not enough elements");
	return array.slice(1);
}
function item(index, array) {
	const value = array[index];
	if (value === void 0 && (index < 0 ? true : index >= array.length)) throw Operators_InvalidArg("index", "Index was outside the bounds of the array.");
	else return value;
}
function setItem(array, index, value) {
	if (index < 0 ? true : index >= array.length) throw Operators_InvalidArg("index", "Index was outside the bounds of the array.");
	else array[index] = value;
}
function foldBack(folder, array, state) {
	return array.reduceRight(((delegateArg, delegateArg_1) => folder(delegateArg_1, delegateArg)), state);
}
function reduce(reduction, array) {
	if (array.length === 0) throw Operators_InvalidArg("array", "The input array was empty");
	const reduction_1 = reduction;
	return array.reduce(reduction_1);
}
function sumBy(projection, array, adder) {
	let acc = adder.GetZero();
	for (let i = 0; i <= (array.length - 1 | 0); i++) acc = adder.Add(acc, projection(array[i] ?? item(i, array)));
	return acc;
}
function max(xs, comparer) {
	return reduce((x, y) => comparer.Compare(y, x) > 0 ? y : x, xs);
}
function min(xs, comparer) {
	return reduce((x, y) => comparer.Compare(y, x) > 0 ? x : y, xs);
}
function average(array, averager) {
	if (array.length === 0) throw Operators_InvalidArg("array", "The input array was empty");
	let total = averager.GetZero();
	for (let i = 0; i <= (array.length - 1 | 0); i++) total = averager.Add(total, array[i] ?? item(i, array));
	return averager.DivideByInt(total, array.length);
}
//#endregion
export { addInPlace, addRangeInPlace, append, average, choose, collect, concat, contains, copy, copyTo, equalsWith, fill, find, findAll, findIndex, fold, foldBack, indexOf, initialize, item, iterateIndexed, map, mapIndexed, max, min, reduce, removeAllInPlace, removeInPlace, reverse, setItem, singleton, sort, sortBy, sumBy, tail, truncate, tryFind, tryFindBack, tryFindIndex, tryHead, tryPick };

//# sourceMappingURL=Array.js.map