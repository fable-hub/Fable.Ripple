import { Exception, defaultOf, getEnumerator, toIterator } from "./Util.js";
import { SR_Arg_KeyNotFound } from "./Global.js";
import { ArgumentOutOfRangeException_$ctor_Z721C83C5 } from "./System.js";
import { Operators_InvalidOp } from "./FSharp.Core.js";
import { copyTo, fill, item } from "./Array.js";
import { append, delay, empty, enumerateWhile, singleton } from "./Seq.js";
//#region fable_modules/fable-library-js.5.28.0/System.Collections.Generic.js
var KeyNotFoundException = class extends Exception {
	constructor(message) {
		super(message);
	}
};
function KeyNotFoundException_$ctor_Z721C83C5(message) {
	return new KeyNotFoundException(message);
}
function KeyNotFoundException_$ctor() {
	return KeyNotFoundException_$ctor_Z721C83C5(SR_Arg_KeyNotFound);
}
var Queue$1 = class {
	constructor(initialContents, initialCount) {
		this.contents = initialContents;
		this.count = initialCount | 0;
		this.head = 0;
		this.tail = (initialCount === this.contents.length ? 0 : initialCount) | 0;
	}
	GetEnumerator() {
		return getEnumerator(Queue$1__toSeq(this));
	}
	[Symbol.iterator]() {
		return toIterator(getEnumerator(this));
	}
	"System.Collections.IEnumerable.GetEnumerator"() {
		return getEnumerator(this);
	}
};
function Queue$1_$ctor_Z3B4C077E(initialContents, initialCount) {
	return new Queue$1(initialContents, initialCount);
}
function Queue$1_$ctor_Z524259A4(initialCapacity) {
	if (initialCapacity < 0) throw ArgumentOutOfRangeException_$ctor_Z721C83C5("capacity is less than 0");
	return Queue$1_$ctor_Z3B4C077E(fill(new Array(initialCapacity), 0, initialCapacity, null), 0);
}
function Queue$1_$ctor() {
	return Queue$1_$ctor_Z524259A4(4);
}
function Queue$1__get_Count(_) {
	return _.count | 0;
}
function Queue$1__Enqueue_2B595(_, value) {
	if (_.count === Queue$1__size(_)) Queue$1__ensure_Z524259A4(_, _.count + 1 | 0);
	_.contents[_.tail] = value;
	_.tail = (_.tail + 1 | 0) % Queue$1__size(_) | 0;
	_.count = _.count + 1 | 0;
}
function Queue$1__Dequeue(_) {
	if (_.count === 0) throw Operators_InvalidOp("Queue is empty");
	const value = item(_.head, _.contents);
	_.head = (_.head + 1 | 0) % Queue$1__size(_) | 0;
	_.count = _.count - 1 | 0;
	return value;
}
function Queue$1__Clear(_) {
	_.count = 0;
	_.head = 0;
	_.tail = 0;
	fill(_.contents, 0, Queue$1__size(_), defaultOf());
}
function Queue$1__size(this$) {
	return this$.contents.length | 0;
}
function Queue$1__toIndex_Z524259A4(this$, i) {
	return (this$.head + i | 0) % Queue$1__size(this$) | 0;
}
function Queue$1__ensure_Z524259A4(this$, requiredSize) {
	const newBuffer = fill(new Array(requiredSize), 0, requiredSize, null);
	if (this$.head < this$.tail) copyTo(this$.contents, this$.head, newBuffer, 0, this$.count);
	else {
		copyTo(this$.contents, this$.head, newBuffer, 0, Queue$1__size(this$) - this$.head | 0);
		copyTo(this$.contents, 0, newBuffer, Queue$1__size(this$) - this$.head | 0, this$.tail);
	}
	this$.head = 0;
	this$.contents = newBuffer;
	this$.tail = (this$.count === Queue$1__size(this$) ? 0 : this$.count) | 0;
}
function Queue$1__toSeq(this$) {
	return delay(() => {
		let i = 0;
		return enumerateWhile(() => i < this$.count, delay(() => append(singleton(item(Queue$1__toIndex_Z524259A4(this$, i), this$.contents)), delay(() => {
			i = i + 1 | 0;
			return empty();
		}))));
	});
}
//#endregion
export { KeyNotFoundException, KeyNotFoundException_$ctor, KeyNotFoundException_$ctor_Z721C83C5, Queue$1, Queue$1_$ctor, Queue$1_$ctor_Z524259A4, Queue$1__Clear, Queue$1__Dequeue, Queue$1__Enqueue_2B595, Queue$1__ensure_Z524259A4, Queue$1__get_Count, Queue$1__size, Queue$1__toIndex_Z524259A4, Queue$1__toSeq };

//# sourceMappingURL=System.Collections.Generic.js.map