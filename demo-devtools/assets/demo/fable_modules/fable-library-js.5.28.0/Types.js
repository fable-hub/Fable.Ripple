import { combineHashCode, compare, compareArrays, equalArrays, equals, numberHash, sameConstructor, structuralHash } from "./Util.js";
//#region fable_modules/fable-library-js.5.28.0/Types.js
function seqToString(self) {
	let count = 0;
	let str = "[";
	for (const x of self) {
		if (count === 0) str += toStringQuoted(x);
		else if (count === 100) {
			str += "; ...";
			break;
		} else str += "; " + toStringQuoted(x);
		count++;
	}
	return str + "]";
}
function toStringQuoted(x, callStack = 0) {
	return typeof x === "string" ? "\"" + x + "\"" : toString(x, callStack);
}
function toString(x, callStack = 0) {
	if (x != null && typeof x === "object") if (typeof x.toString === "function" && x.toString !== Object.prototype.toString) return x.toString();
	else if (Symbol.iterator in x) return seqToString(x);
	else {
		const cons = Object.getPrototypeOf(x)?.constructor;
		return cons === Object && callStack < 10 ? "{ " + Object.entries(x).map(([k, v]) => k + " = " + toStringQuoted(v, callStack + 1)).join("\n  ") + " }" : cons?.name ?? "";
	}
	return String(x);
}
function toStringOrEmpty(x) {
	return x == null ? "" : toString(x);
}
function unionToString(name, fields) {
	if (fields.length === 0) return name;
	else {
		let fieldStr;
		let withParens = true;
		if (fields.length === 1) {
			fieldStr = toStringQuoted(fields[0]);
			withParens = fieldStr.indexOf(" ") >= 0;
		} else fieldStr = fields.map((x) => toStringQuoted(x)).join(", ");
		return name + (withParens ? " (" : " ") + fieldStr + (withParens ? ")" : "");
	}
}
var Union = class {
	get name() {
		return this.cases()[this.tag];
	}
	toJSON() {
		return this.fields.length === 0 ? this.name : [this.name].concat(this.fields);
	}
	toString() {
		return unionToString(this.name, this.fields);
	}
	GetHashCode() {
		let h = combineHashCode(0, numberHash(this.tag));
		for (let i = 0; i < this.fields.length; i++) h = combineHashCode(h, structuralHash(this.fields[i]));
		return h;
	}
	Equals(other) {
		if (this === other) return true;
		else if (!sameConstructor(this, other)) return false;
		else if (this.tag === other.tag) return equalArrays(this.fields, other.fields);
		else return false;
	}
	CompareTo(other) {
		if (this === other) return 0;
		else if (!sameConstructor(this, other)) return -1;
		else if (this.tag === other.tag) return compareArrays(this.fields, other.fields);
		else return this.tag < other.tag ? -1 : 1;
	}
};
function recordToJSON(self) {
	const o = {};
	const keys = Object.keys(self);
	for (let i = 0; i < keys.length; i++) o[keys[i]] = self[keys[i]];
	return o;
}
var recordsBeingFormatted = /* @__PURE__ */ new Set();
function recordToString(self) {
	if (recordsBeingFormatted.has(self)) return "...";
	recordsBeingFormatted.add(self);
	try {
		return "{ " + Object.entries(self).map(([k, v]) => k + " = " + toStringQuoted(v)).join("\n  ") + " }";
	} finally {
		recordsBeingFormatted.delete(self);
	}
}
function recordGetHashCode(self) {
	const values = Object.values(self);
	let hash = 0;
	for (let i = 0; i < values.length; i++) hash = combineHashCode(hash, structuralHash(values[i]));
	return hash;
}
function recordEquals(self, other) {
	if (self === other) return true;
	else if (!sameConstructor(self, other)) return false;
	else {
		const thisNames = Object.keys(self);
		for (let i = 0; i < thisNames.length; i++) if (!equals(self[thisNames[i]], other[thisNames[i]])) return false;
		return true;
	}
}
function recordCompareTo(self, other) {
	if (self === other) return 0;
	else if (!sameConstructor(self, other)) return -1;
	else {
		const thisNames = Object.keys(self);
		for (let i = 0; i < thisNames.length; i++) {
			const result = compare(self[thisNames[i]], other[thisNames[i]]);
			if (result !== 0) return result;
		}
		return 0;
	}
}
var Record = class {
	toJSON() {
		return recordToJSON(this);
	}
	toString() {
		return recordToString(this);
	}
	GetHashCode() {
		return recordGetHashCode(this);
	}
	Equals(other) {
		return recordEquals(this, other);
	}
	CompareTo(other) {
		return recordCompareTo(this, other);
	}
};
var FSharpRef = class {
	get contents() {
		return this.getter === void 0 ? this.value : this.getter();
	}
	set contents(v) {
		if (this.setter === void 0) this.value = v;
		else this.setter(v);
	}
	constructor(contentsOrGetter, setter) {
		if (typeof setter === "function") {
			this.getter = contentsOrGetter;
			this.setter = setter;
			this.value = void 0;
		} else {
			this.getter = void 0;
			this.setter = void 0;
			this.value = contentsOrGetter;
		}
	}
};
//#endregion
export { FSharpRef, Record, Union, seqToString, toString, toStringOrEmpty, unionToString };

//# sourceMappingURL=Types.js.map