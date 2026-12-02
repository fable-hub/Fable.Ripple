import { defaultOf, disposeSafe, getEnumerator, toIterator } from "./Util.js";
import { FSharpRef } from "./Types.js";
import { getItemFromDict } from "./MapUtil.js";
import { item, setItem } from "./Array.js";
import { concat, iterate, iterateIndexed, map } from "./Seq.js";
//#region fable_modules/fable-library-js.5.28.0/MutableSet.js
var HashSet = class {
	constructor(items, comparer) {
		const this$ = new FSharpRef(defaultOf());
		this.comparer = comparer;
		this$.contents = this;
		this.hashMap = /* @__PURE__ */ new Map([]);
		this.count = 0;
		this["init@9"] = 1;
		const enumerator = getEnumerator(items);
		try {
			while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
				const item = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
				HashSet__Add_2B595(this$.contents, item);
			}
		} finally {
			disposeSafe(enumerator);
		}
	}
	get [Symbol.toStringTag]() {
		return "HashSet";
	}
	toJSON() {
		const this$ = this;
		return Array.from(this$);
	}
	"System.Collections.IEnumerable.GetEnumerator"() {
		return getEnumerator(this);
	}
	GetEnumerator() {
		return getEnumerator(concat(this.hashMap.values()));
	}
	[Symbol.iterator]() {
		return toIterator(getEnumerator(this));
	}
	"System.Collections.Generic.ICollection`1.Add2B595"(item) {
		HashSet__Add_2B595(this, item);
	}
	"System.Collections.Generic.ICollection`1.Clear"() {
		HashSet__Clear(this);
	}
	"System.Collections.Generic.ICollection`1.Contains2B595"(item) {
		return HashSet__Contains_2B595(this, item);
	}
	"System.Collections.Generic.ICollection`1.CopyToZ3B4C077E"(array, arrayIndex) {
		iterateIndexed((i, e) => {
			setItem(array, arrayIndex + i | 0, e);
		}, this);
	}
	"System.Collections.Generic.ICollection`1.get_Count"() {
		return HashSet__get_Count(this) | 0;
	}
	"System.Collections.Generic.ICollection`1.get_IsReadOnly"() {
		return false;
	}
	"System.Collections.Generic.ICollection`1.Remove2B595"(item) {
		return HashSet__Remove_2B595(this, item);
	}
	get size() {
		return HashSet__get_Count(this) | 0;
	}
	add(k) {
		const this$ = this;
		HashSet__Add_2B595(this$, k);
		return this$;
	}
	clear() {
		HashSet__Clear(this);
	}
	delete(k) {
		return HashSet__Remove_2B595(this, k);
	}
	has(k) {
		return HashSet__Contains_2B595(this, k);
	}
	keys() {
		return map((x) => x, this);
	}
	values() {
		return map((x) => x, this);
	}
	entries() {
		return map((v) => [v, v], this);
	}
	forEach(f, thisArg) {
		const this$ = this;
		iterate((x) => {
			f(x, x, this$);
		}, this$);
	}
};
function HashSet__TryFindBucket_Z524259A4(this$, h) {
	if (this$.hashMap.has(h)) return getItemFromDict(this$.hashMap, h);
	else return;
}
function HashSet__FindIndex_Z142BBCA7(this$, k, bucket) {
	let i = 0;
	let found = -1;
	while (found < 0 && i < bucket.length) {
		if (this$.comparer.Equals(k, bucket[i] ?? item(i, bucket))) found = i | 0;
		i = i + 1 | 0;
	}
	return found | 0;
}
function HashSet__Clear(this$) {
	this$.hashMap.clear();
	this$.count = 0;
}
function HashSet__get_Count(this$) {
	return this$.count | 0;
}
function HashSet__Add_2B595(this$, k) {
	const h = this$.comparer.GetHashCode(k) | 0;
	const matchValue = HashSet__TryFindBucket_Z524259A4(this$, h);
	if (matchValue == null) {
		this$.hashMap.set(h, [k]);
		this$.count = this$.count + 1 | 0;
		return true;
	} else {
		const bucket = matchValue;
		if (HashSet__FindIndex_Z142BBCA7(this$, k, bucket) > -1) return false;
		else {
			bucket.push(k);
			this$.count = this$.count + 1 | 0;
			return true;
		}
	}
}
function HashSet__Contains_2B595(this$, k) {
	const matchValue = HashSet__TryFindBucket_Z524259A4(this$, this$.comparer.GetHashCode(k));
	if (matchValue == null) return false;
	else return HashSet__FindIndex_Z142BBCA7(this$, k, matchValue) > -1;
}
function HashSet__Remove_2B595(this$, k) {
	const h = this$.comparer.GetHashCode(k) | 0;
	const matchValue = HashSet__TryFindBucket_Z524259A4(this$, h);
	if (matchValue == null) return false;
	else {
		const bucket = matchValue;
		const i = HashSet__FindIndex_Z142BBCA7(this$, k, bucket) | 0;
		if (i > -1) {
			bucket.splice(i, 1);
			this$.count = this$.count - 1 | 0;
			if (bucket.length === 0) this$.hashMap.delete(h);
			return true;
		} else return false;
	}
}
//#endregion
export { HashSet, HashSet__Add_2B595, HashSet__Clear, HashSet__Contains_2B595, HashSet__Remove_2B595, HashSet__get_Count };

//# sourceMappingURL=MutableSet.js.map