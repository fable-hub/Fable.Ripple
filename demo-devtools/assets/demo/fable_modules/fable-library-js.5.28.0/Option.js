import { Exception, compare, equals, structuralHash } from "./Util.js";
//#region fable_modules/fable-library-js.5.28.0/Option.js
var Some = class Some {
	constructor(value) {
		this.value = value;
	}
	toJSON() {
		return this.value;
	}
	toString() {
		return String(this.value);
	}
	GetHashCode() {
		return structuralHash(this.value);
	}
	Equals(other) {
		if (other == null) return false;
		else return equals(this.value, other instanceof Some ? other.value : other);
	}
	CompareTo(other) {
		if (other == null) return 1;
		else return compare(this.value, other instanceof Some ? other.value : other);
	}
};
function value(x) {
	if (x == null) throw new Exception("Option has no value");
	else return x instanceof Some ? x.value : x;
}
function some(x) {
	return x == null || x instanceof Some ? new Some(x) : x;
}
function ofNullable(x) {
	return x == null ? void 0 : x;
}
function toNullable(x) {
	return x == null ? null : value(x);
}
function toArray(opt) {
	return opt == null ? [] : [value(opt)];
}
function defaultArg(opt, defaultValue) {
	return opt != null ? value(opt) : defaultValue;
}
//#endregion
export { Some, defaultArg, ofNullable, some, toArray, toNullable, value };

//# sourceMappingURL=Option.js.map