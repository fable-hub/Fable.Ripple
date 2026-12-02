//#region fable_modules/fable-library-js.5.28.0/Util.js
var DateTimeKind = {
	Unspecified: 0,
	Utc: 1,
	Local: 2
};
var Exception = class {
	constructor(msg, innerException) {
		this.message = msg ?? "";
		this.innerException = innerException;
	}
	toString() {
		return this.message;
	}
};
function isArrayLike(x) {
	return Array.isArray(x) || ArrayBuffer.isView(x);
}
function isEnumerable(x) {
	return x != null && typeof x.GetEnumerator === "function";
}
function isComparable(x) {
	return x != null && typeof x.CompareTo === "function";
}
function isEquatable(x) {
	return x != null && typeof x.Equals === "function";
}
function isHashable(x) {
	return x != null && typeof x.GetHashCode === "function";
}
function isDisposable(x) {
	return x != null && typeof x.Dispose === "function";
}
function disposeSafe(x) {
	if (isDisposable(x)) x.Dispose();
}
function defaultOf() {
	return null;
}
function sameConstructor(x, y) {
	return Object.getPrototypeOf(x)?.constructor === Object.getPrototypeOf(y)?.constructor;
}
var Enumerator = class {
	constructor(iter) {
		this.current = defaultOf();
		this.iter = iter;
	}
	["System.Collections.Generic.IEnumerator`1.get_Current"]() {
		return this.current;
	}
	["System.Collections.IEnumerator.get_Current"]() {
		return this.current;
	}
	["System.Collections.IEnumerator.MoveNext"]() {
		const cur = this.iter.next();
		this.current = cur.value;
		return !cur.done;
	}
	["System.Collections.IEnumerator.Reset"]() {
		throw new Exception("JS iterators cannot be reset");
	}
	Dispose() {}
};
var ArrayEnumerator = class {
	constructor(array) {
		this.current = defaultOf();
		this.index = -1;
		this.array = array;
	}
	["System.Collections.Generic.IEnumerator`1.get_Current"]() {
		return this.current;
	}
	["System.Collections.IEnumerator.get_Current"]() {
		return this.current;
	}
	["System.Collections.IEnumerator.MoveNext"]() {
		const i = ++this.index;
		if (i < this.array.length) {
			this.current = this.array[i];
			return true;
		}
		this.current = defaultOf();
		return false;
	}
	["System.Collections.IEnumerator.Reset"]() {
		this.index = -1;
		this.current = defaultOf();
	}
	Dispose() {}
};
function getEnumerator(e) {
	if (isEnumerable(e)) return e.GetEnumerator();
	else if (Array.isArray(e)) return new ArrayEnumerator(e);
	else return new Enumerator(e[Symbol.iterator]());
}
function toIterator(en) {
	return { next() {
		const hasNext = en["System.Collections.IEnumerator.MoveNext"]();
		const current = hasNext ? en["System.Collections.Generic.IEnumerator`1.get_Current"]() : void 0;
		return {
			done: !hasNext,
			value: current
		};
	} };
}
function padWithZeros(i, length) {
	return i.toString(10).padStart(length, "0");
}
function dateOffset(date) {
	const date1 = date;
	return typeof date1.offset === "number" ? date1.offset : date.kind === DateTimeKind.Utc ? 0 : date.getTimezoneOffset() * -6e4;
}
function int32ToString(i, radix) {
	i = i < 0 && radix != null && radix !== 10 ? 4294967295 + i + 1 : i;
	return i.toString(radix);
}
var ObjectRef = class ObjectRef {
	static id(o) {
		if (!ObjectRef.idMap.has(o)) ObjectRef.idMap.set(o, ++ObjectRef.count);
		return ObjectRef.idMap.get(o);
	}
};
ObjectRef.idMap = /* @__PURE__ */ new WeakMap();
ObjectRef.count = 0;
function stringHash(s) {
	let i = 0;
	let h = 5381;
	const len = s.length;
	while (i < len) h = h * 33 ^ s.charCodeAt(i++);
	return h;
}
function numberHash(x) {
	return x * 2654435761 | 0;
}
function bigintHash(x) {
	return stringHash(x.toString(32));
}
function combineHashCode(h1, h2) {
	return (h1 << 5) + h1 ^ h2;
}
function physicalHash(x) {
	if (x == null) return 0;
	switch (typeof x) {
		case "boolean": return x ? 1 : 0;
		case "number": return numberHash(x);
		case "bigint": return bigintHash(x);
		case "string": return stringHash(x);
		default: return numberHash(ObjectRef.id(x));
	}
}
function identityHash(x) {
	if (isHashable(x)) return x.GetHashCode();
	else return physicalHash(x);
}
function dateHash(x) {
	return x.getTime();
}
function arrayHash(x) {
	let h = 0;
	for (let i = 0; i < x.length; i++) h = combineHashCode(h, structuralHash(x[i]));
	return h;
}
function structuralHash(x) {
	if (x == null) return 0;
	switch (typeof x) {
		case "boolean": return x ? 1 : 0;
		case "number": return numberHash(x);
		case "bigint": return bigintHash(x);
		case "string": return stringHash(x);
		default: if (isHashable(x)) return x.GetHashCode();
		else if (isArrayLike(x)) return arrayHash(x);
		else if (x instanceof Date) return dateHash(x);
		else if (Object.getPrototypeOf(x)?.constructor === Object) {
			const values = Object.values(x);
			let hash = 0;
			for (let i = 0; i < values.length; i++) hash = combineHashCode(hash, structuralHash(values[i]));
			return hash;
		} else return numberHash(ObjectRef.id(x));
	}
}
function safeHash(x) {
	return identityHash(x);
}
function equalArraysWith(x, y, eq) {
	if (x == null) return y == null;
	if (y == null) return false;
	if (x.length !== y.length) return false;
	for (let i = 0; i < x.length; i++) if (!eq(x[i], y[i])) return false;
	return true;
}
function equalArrays(x, y) {
	return equalArraysWith(x, y, equals);
}
function equalObjects(x, y) {
	const xKeys = Object.keys(x);
	const yKeys = Object.keys(y);
	if (xKeys.length !== yKeys.length) return false;
	xKeys.sort();
	yKeys.sort();
	for (let i = 0; i < xKeys.length; i++) if (xKeys[i] !== yKeys[i] || !equals(x[xKeys[i]], y[yKeys[i]])) return false;
	return true;
}
function equals(x, y) {
	if (x === y) return true;
	else if (x == null) return y == null;
	else if (y == null) return false;
	else if (isEquatable(x)) return x.Equals(y);
	else if (isArrayLike(x)) return isArrayLike(y) && equalArrays(x, y);
	else if (typeof x !== "object") return false;
	else if (x instanceof Date) return y instanceof Date && compareDates(x, y) === 0;
	else return Object.getPrototypeOf(x)?.constructor === Object && equalObjects(x, y);
}
function compareDates(x, y) {
	let xtime;
	let ytime;
	if ("offset" in x && "offset" in y) {
		xtime = x.getTime();
		ytime = y.getTime();
	} else {
		xtime = x.getTime() + dateOffset(x);
		ytime = y.getTime() + dateOffset(y);
	}
	return xtime === ytime ? 0 : xtime < ytime ? -1 : 1;
}
function comparePrimitives(x, y) {
	if (x === y) return 0;
	if (x < y) return -1;
	if (x > y) return 1;
	return Number.isNaN(x) ? Number.isNaN(y) ? 0 : -1 : 1;
}
function compareArraysWith(x, y, comp) {
	if (x == null) return y == null ? 0 : 1;
	if (y == null) return -1;
	if (x.length !== y.length) return x.length < y.length ? -1 : 1;
	for (let i = 0, j = 0; i < x.length; i++) {
		j = comp(x[i], y[i]);
		if (j !== 0) return j;
	}
	return 0;
}
function compareArrays(x, y) {
	return compareArraysWith(x, y, compare);
}
function compareObjects(x, y) {
	const xKeys = Object.keys(x);
	const yKeys = Object.keys(y);
	if (xKeys.length !== yKeys.length) return xKeys.length < yKeys.length ? -1 : 1;
	xKeys.sort();
	yKeys.sort();
	for (let i = 0, j = 0; i < xKeys.length; i++) {
		const key = xKeys[i];
		if (key !== yKeys[i]) return key < yKeys[i] ? -1 : 1;
		else {
			j = compare(x[key], y[key]);
			if (j !== 0) return j;
		}
	}
	return 0;
}
function compare(x, y) {
	if (x === y) return 0;
	else if (x == null) return y == null ? 0 : -1;
	else if (y == null) return 1;
	else if (isComparable(x)) return x.CompareTo(y);
	else if (isArrayLike(x)) return isArrayLike(y) ? compareArrays(x, y) : -1;
	else if (typeof x !== "object") return comparePrimitives(x, y);
	else if (x instanceof Date) return y instanceof Date ? compareDates(x, y) : -1;
	else return Object.getPrototypeOf(x)?.constructor === Object ? compareObjects(x, y) : -1;
}
function createAtom(value) {
	let atom = value;
	return (...args) => {
		if (args.length === 0) return atom;
		else atom = args[0];
	};
}
function createObj(fields) {
	const obj = {};
	for (const kv of fields) obj[kv[0]] = kv[1];
	return obj;
}
function round(value, digits = 0) {
	return roundToMode(value, digits, MidpointRounding.ToEven);
}
var MidpointRounding = {
	ToEven: 0,
	AwayFromZero: 1,
	ToZero: 2,
	ToNegativeInfinity: 3,
	ToPositiveInfinity: 4
};
function invalidMidpointRounding(mode) {
	return new Exception(`The value '${mode}' is not valid for this usage of the type MidpointRounding. (Parameter 'mode')`);
}
function roundToModeWithLimits(value, digits, mode, maxDigits, limit) {
	if (!(digits >= 0 && digits <= maxDigits)) throw new Exception(`Rounding digits must be between 0 and ${maxDigits}, inclusive. (Parameter 'digits')`);
	if (!(Math.abs(value) < limit)) return value;
	const m = Math.pow(10, digits);
	let v = value * m;
	switch (mode) {
		case MidpointRounding.ToEven: {
			const r = Math.round(v);
			v = r - v === .5 && r % 2 !== 0 ? r - 1 : r;
			break;
		}
		case MidpointRounding.AwayFromZero: {
			const i = Math.trunc(v);
			const f = v - i;
			v = Math.abs(f) >= .5 ? i + Math.sign(f) : i;
			break;
		}
		case MidpointRounding.ToZero:
			v = Math.trunc(v);
			break;
		case MidpointRounding.ToNegativeInfinity:
			v = Math.floor(v);
			break;
		case MidpointRounding.ToPositiveInfinity:
			v = Math.ceil(v);
			break;
		default: throw invalidMidpointRounding(mode);
	}
	return v / m;
}
function roundToMode(value, digits, mode) {
	return roundToModeWithLimits(value, digits, mode, 15, 0x2386f26fc10000);
}
function clear(col) {
	if (Array.isArray(col)) col.length = 0;
	else if (ArrayBuffer.isView(col)) {} else if (typeof col.clear === "function") col.clear();
	else if (typeof col["System.Collections.Generic.ICollection`1.Clear"] === "function") col["System.Collections.Generic.ICollection`1.Clear"]();
	else if (typeof col["System.Collections.IList.Clear"] === "function") col["System.Collections.IList.Clear"]();
}
var curriedKey = Symbol("curried");
function getCurried(f) {
	return f == null ? void 0 : f[curriedKey];
}
function curry2(f) {
	if (f == null) return null;
	return getCurried(f) ?? ((a1) => (a2) => f(a1, a2));
}
//#endregion
export { ArrayEnumerator, DateTimeKind, Enumerator, Exception, MidpointRounding, ObjectRef, arrayHash, bigintHash, clear, combineHashCode, compare, compareArrays, compareArraysWith, compareDates, comparePrimitives, createAtom, createObj, curry2, dateHash, dateOffset, defaultOf, disposeSafe, equalArrays, equalArraysWith, equals, getEnumerator, identityHash, int32ToString, isArrayLike, isComparable, isDisposable, isEnumerable, isEquatable, isHashable, numberHash, padWithZeros, physicalHash, round, roundToMode, safeHash, sameConstructor, stringHash, structuralHash, toIterator };

//# sourceMappingURL=Util.js.map