import { defaultOf, equals, structuralHash } from "../../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { item, setItem } from "../../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
//#region ../src/Fable.Ripple/Internal/KeyMap.fs.js
/**
* Map keyed by F# equality. Primitive keys live in a JS `Map`; object keys are
* bucketed by structural hash and compared with structural equality.
*/
var KeyMap$2 = class {
	constructor() {
		this.direct = /* @__PURE__ */ new Map();
		this.buckets = defaultOf();
	}
};
function KeyMap$2_$ctor() {
	return new KeyMap$2();
}
/**
* The value for `k`, or `null`/default when absent.
*/
function KeyMap$2__Get_2B595(_, k) {
	if (KeyMap$2__isObject_2B595(_, k)) {
		const b = KeyMap$2__bucketOf(_, k, false);
		if (b == null) return defaultOf();
		else {
			const matchValue = KeyMap$2__indexIn(_, b, k) | 0;
			if (matchValue === -1) return defaultOf();
			else {
				const i = matchValue | 0;
				return (b[i] ?? item(i, b))[1];
			}
		}
	} else return _.direct.get(k);
}
function KeyMap$2__Set_5BDDA1(_, k, v) {
	if (KeyMap$2__isObject_2B595(_, k)) {
		const b = KeyMap$2__bucketOf(_, k, true);
		const matchValue = KeyMap$2__indexIn(_, b, k) | 0;
		if (matchValue === -1) b.push([k, v]);
		else setItem(b, matchValue | 0, [k, v]);
	} else _.direct.set(k, v);
}
function KeyMap$2__Delete_2B595(_, k) {
	if (KeyMap$2__isObject_2B595(_, k)) {
		if (!(_.buckets == null)) {
			const h = structuralHash(k) | 0;
			const b = _.buckets.get(h);
			if (!(b == null)) {
				const matchValue = KeyMap$2__indexIn(_, b, k) | 0;
				if (matchValue === -1) {} else {
					const i = matchValue | 0;
					if (b.length === 1) _.buckets.delete(h);
					else b.splice(i, 1);
				}
			}
		}
	} else _.direct.delete(k);
}
function KeyMap$2__Clear(_) {
	_.direct.clear();
	if (!(_.buckets == null)) _.buckets.clear();
}
function KeyMap$2__isObject_2B595(this$, k) {
	if (typeof k === "object") return !(k == null);
	else return false;
}
function KeyMap$2__indexIn(this$, bucket, k) {
	let i = bucket.length - 1 | 0;
	while (i >= 0 && !equals((bucket[i] ?? item(i, bucket))[0], k)) i = i - 1 | 0;
	return i | 0;
}
function KeyMap$2__bucketOf(this$, k, create) {
	if (this$.buckets == null) {
		if (create) this$.buckets = /* @__PURE__ */ new Map();
	}
	if (this$.buckets == null) return defaultOf();
	else {
		const h = structuralHash(k) | 0;
		const b = this$.buckets.get(h);
		if (b == null && create) {
			const b_1 = [];
			this$.buckets.set(h, b_1);
			return b_1;
		} else return b;
	}
}
//#endregion
export { KeyMap$2, KeyMap$2_$ctor, KeyMap$2__Clear, KeyMap$2__Delete_2B595, KeyMap$2__Get_2B595, KeyMap$2__Set_5BDDA1, KeyMap$2__bucketOf, KeyMap$2__indexIn, KeyMap$2__isObject_2B595 };

//# sourceMappingURL=KeyMap.fs.js.map