import { compare, defaultOf, disposeSafe, equals, getEnumerator, isArrayLike, structuralHash, toIterator } from "./Util.js";
import { toStringOrEmpty } from "./Types.js";
import { SR_indexOutOfBounds, SR_inputMustBeNonNegative, SR_inputSequenceEmpty, SR_inputWasEmpty, SR_keyNotFoundAlt, SR_notEnoughElements } from "./Global.js";
import { ArgumentOutOfRangeException_$ctor_Z384F8060 } from "./System.js";
import { some, value } from "./Option.js";
import { Operators_InvalidArg, Operators_InvalidOp } from "./FSharp.Core.js";
import { fill, foldBack as foldBack$1, item as item$1, setItem } from "./Array.js";
import { KeyNotFoundException_$ctor_Z721C83C5 } from "./System.Collections.Generic.js";
//#region fable_modules/fable-library-js.5.28.0/List.js
var FSharpList = class FSharpList {
	constructor(head, tail) {
		this.head = head;
		this.tail = tail;
	}
	toString() {
		const xs = this;
		let result = "[";
		let first = true;
		const enumerator = getEnumerator(xs);
		try {
			while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
				let x = void 0, matchValue = void 0, s = void 0;
				const x_1 = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
				result = (first ? result : result + "; ") + (x = x_1, matchValue = x, typeof matchValue === "string" ? (s = matchValue, "\"" + s + "\"") : toStringOrEmpty(x));
				first = false;
			}
		} finally {
			disposeSafe(enumerator);
		}
		return result + "]";
	}
	Equals(other) {
		const xs = this;
		if (xs === other) return true;
		else if (other instanceof FSharpList) {
			const ys = other;
			const loop = (xs_1_mut, ys_1_mut) => {
				loop: while (true) {
					const xs_1 = xs_1_mut, ys_1 = ys_1_mut;
					const matchValue = xs_1.tail;
					const matchValue_1 = ys_1.tail;
					if (matchValue != null) if (matchValue_1 != null) {
						const xt = matchValue;
						const yt = matchValue_1;
						if (equals(xs_1.head, ys_1.head)) {
							xs_1_mut = xt;
							ys_1_mut = yt;
							continue loop;
						} else return false;
					} else return false;
					else if (matchValue_1 != null) return false;
					else return true;
					break;
				}
			};
			return loop(xs, ys);
		} else return false;
	}
	GetHashCode() {
		const xs = this;
		const loop = (i_mut, h_mut, xs_1_mut) => {
			loop: while (true) {
				const i = i_mut, h = h_mut, xs_1 = xs_1_mut;
				const matchValue = xs_1.tail;
				if (matchValue != null) {
					const t = matchValue;
					if (i > 18) return h | 0;
					else {
						i_mut = i + 1 | 0;
						h_mut = ((h << 1) + structuralHash(xs_1.head) | 0) + Math.imul(631, i) | 0;
						xs_1_mut = t;
						continue loop;
					}
				} else return h | 0;
				break;
			}
		};
		return loop(0, 0, xs) | 0;
	}
	toJSON() {
		const this$ = this;
		return Array.from(this$);
	}
	CompareTo(other) {
		const xs = this;
		if (other instanceof FSharpList) {
			const ys = other;
			const loop = (xs_1_mut, ys_1_mut) => {
				loop: while (true) {
					const xs_1 = xs_1_mut, ys_1 = ys_1_mut;
					const matchValue = xs_1.tail;
					const matchValue_1 = ys_1.tail;
					if (matchValue != null) if (matchValue_1 != null) {
						const xt = matchValue;
						const yt = matchValue_1;
						const c = compare(xs_1.head, ys_1.head) | 0;
						if (c === 0) {
							xs_1_mut = xt;
							ys_1_mut = yt;
							continue loop;
						} else return c | 0;
					} else return 1;
					else if (matchValue_1 != null) return -1;
					else return 0;
					break;
				}
			};
			return loop(xs, ys) | 0;
		} else return 1;
	}
	GetEnumerator() {
		return ListEnumerator$1_$ctor_3002E699(this);
	}
	[Symbol.iterator]() {
		return toIterator(getEnumerator(this));
	}
	"System.Collections.IEnumerable.GetEnumerator"() {
		return getEnumerator(this);
	}
};
var ListEnumerator$1 = class {
	constructor(xs) {
		this.xs = xs;
		this.it = this.xs;
		this.current = defaultOf();
	}
	"System.Collections.Generic.IEnumerator`1.get_Current"() {
		return this.current;
	}
	"System.Collections.IEnumerator.get_Current"() {
		return this.current;
	}
	"System.Collections.IEnumerator.MoveNext"() {
		const _ = this;
		const matchValue = _.it.tail;
		if (matchValue != null) {
			const t = matchValue;
			_.current = _.it.head;
			_.it = t;
			return true;
		} else return false;
	}
	"System.Collections.IEnumerator.Reset"() {
		const _ = this;
		_.it = _.xs;
		_.current = defaultOf();
	}
	Dispose() {}
};
function ListEnumerator$1_$ctor_3002E699(xs) {
	return new ListEnumerator$1(xs);
}
function FSharpList_$ctor_Z23DD7291(head_1, tail_1) {
	return new FSharpList(head_1, tail_1);
}
function FSharpList__get_IsEmpty(xs) {
	return xs.tail == null;
}
function FSharpList__get_Length(xs) {
	const loop = (i_mut, xs_1_mut) => {
		loop: while (true) {
			const i = i_mut;
			const matchValue = xs_1_mut.tail;
			if (matchValue != null) {
				i_mut = i + 1 | 0;
				xs_1_mut = matchValue;
				continue loop;
			} else return i | 0;
			break;
		}
	};
	return loop(0, xs) | 0;
}
function FSharpList__get_Head(xs) {
	if (xs.tail != null) return xs.head;
	else throw Operators_InvalidOp(SR_inputWasEmpty);
}
function FSharpList__get_Tail(xs) {
	const matchValue = xs.tail;
	if (matchValue != null) return matchValue;
	else throw Operators_InvalidOp(SR_inputWasEmpty);
}
function FSharpList__get_Item_Z524259A4(xs, index) {
	const loop = (i_mut, xs_1_mut) => {
		loop: while (true) {
			const i = i_mut, xs_1 = xs_1_mut;
			const matchValue = xs_1.tail;
			if (matchValue != null) {
				const t = matchValue;
				if (i === index) return xs_1.head;
				else {
					i_mut = i + 1 | 0;
					xs_1_mut = t;
					continue loop;
				}
			} else throw Operators_InvalidArg("index", SR_indexOutOfBounds);
			break;
		}
	};
	return loop(0, xs);
}
var emptyNode = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
function empty() {
	return emptyNode;
}
function indexNotFound() {
	throw KeyNotFoundException_$ctor_Z721C83C5(SR_keyNotFoundAlt);
}
function cons(x, xs) {
	return FSharpList_$ctor_Z23DD7291(x, xs);
}
function singleton(x) {
	return FSharpList_$ctor_Z23DD7291(x, empty());
}
function isEmpty(xs) {
	return FSharpList__get_IsEmpty(xs);
}
function length(xs) {
	return FSharpList__get_Length(xs) | 0;
}
function head(xs) {
	if (xs.tail != null) return xs.head;
	else throw Operators_InvalidArg("list", SR_inputWasEmpty);
}
function tail(xs) {
	const matchValue = xs.tail;
	if (matchValue != null) return matchValue;
	else throw Operators_InvalidArg("list", SR_inputWasEmpty);
}
function toArray(xs) {
	const len = FSharpList__get_Length(xs) | 0;
	const res = fill(new Array(len), 0, len, null);
	const loop = (i_mut, xs_1_mut) => {
		loop: while (true) {
			const i = i_mut, xs_1 = xs_1_mut;
			if (!FSharpList__get_IsEmpty(xs_1)) {
				setItem(res, i, FSharpList__get_Head(xs_1));
				i_mut = i + 1 | 0;
				xs_1_mut = FSharpList__get_Tail(xs_1);
				continue loop;
			}
			break;
		}
	};
	loop(0, xs);
	return res;
}
function fold(folder, state, xs) {
	let acc = state;
	let xs_1 = xs;
	while (!FSharpList__get_IsEmpty(xs_1)) {
		acc = folder(acc, head(xs_1));
		xs_1 = FSharpList__get_Tail(xs_1);
	}
	return acc;
}
function reverse(xs) {
	return fold((acc, x) => FSharpList_$ctor_Z23DD7291(x, acc), empty(), xs);
}
function foldBack(folder, xs, state) {
	return foldBack$1(folder, toArray(xs), state);
}
function foldIndexed(folder, state, xs) {
	const loop = (i_mut, acc_mut, xs_1_mut) => {
		loop: while (true) {
			const i = i_mut, acc = acc_mut, xs_1 = xs_1_mut;
			if (FSharpList__get_IsEmpty(xs_1)) return acc;
			else {
				i_mut = i + 1 | 0;
				acc_mut = folder(i, acc, FSharpList__get_Head(xs_1));
				xs_1_mut = FSharpList__get_Tail(xs_1);
				continue loop;
			}
			break;
		}
	};
	return loop(0, state, xs);
}
function iterate(action, xs) {
	fold((unitVar, x) => {
		action(x);
	}, void 0, xs);
}
function ofArrayWithTail(xs, tail_1) {
	let res = tail_1;
	for (let i = xs.length - 1 | 0; i >= 0; i--) res = FSharpList_$ctor_Z23DD7291(xs[i] ?? item$1(i, xs), res);
	return res;
}
function ofArray(xs) {
	return ofArrayWithTail(xs, empty());
}
function ofSeq(xs) {
	if (isArrayLike(xs)) return ofArray(xs);
	else if (xs instanceof FSharpList) return xs;
	else {
		const root = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
		let node = root;
		const enumerator = getEnumerator(xs);
		try {
			while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
				let xs_3 = void 0, t = void 0;
				const x_1 = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
				node = (xs_3 = node, t = FSharpList_$ctor_Z23DD7291(x_1, void 0), xs_3.tail = t, t);
			}
		} finally {
			disposeSafe(enumerator);
		}
		const xs_5 = node;
		xs_5.tail = empty();
		return FSharpList__get_Tail(root);
	}
}
function append(xs, ys) {
	const root = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
	let node = root;
	let rest = xs;
	while (rest.tail != null) {
		let xs_1 = void 0, t = void 0;
		node = (xs_1 = node, t = FSharpList_$ctor_Z23DD7291(rest.head, void 0), xs_1.tail = t, t);
		rest = rest.tail;
	}
	const xs_3 = node;
	xs_3.tail = ys;
	return FSharpList__get_Tail(root);
}
function collect(mapping, xs) {
	const root = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
	let node = root;
	let ys = xs;
	while (!FSharpList__get_IsEmpty(ys)) {
		let zs = mapping(FSharpList__get_Head(ys));
		while (!FSharpList__get_IsEmpty(zs)) {
			let xs_1 = void 0, t = void 0;
			node = (xs_1 = node, t = FSharpList_$ctor_Z23DD7291(FSharpList__get_Head(zs), void 0), xs_1.tail = t, t);
			zs = FSharpList__get_Tail(zs);
		}
		ys = FSharpList__get_Tail(ys);
	}
	const xs_3 = node;
	xs_3.tail = empty();
	return FSharpList__get_Tail(root);
}
function mapIndexed(mapping, xs) {
	const root = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
	const node = foldIndexed((i, acc, x_1) => {
		const t = FSharpList_$ctor_Z23DD7291(mapping(i, x_1), void 0);
		acc.tail = t;
		return t;
	}, root, xs);
	node.tail = empty();
	return FSharpList__get_Tail(root);
}
function map(mapping, xs) {
	const root = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
	const node = fold((acc, x_1) => {
		const t = FSharpList_$ctor_Z23DD7291(mapping(x_1), void 0);
		acc.tail = t;
		return t;
	}, root, xs);
	node.tail = empty();
	return FSharpList__get_Tail(root);
}
function indexed(xs) {
	return mapIndexed((i, x) => [i, x], xs);
}
function tryPick(f, xs) {
	const loop = (xs_1_mut) => {
		loop: while (true) {
			const xs_1 = xs_1_mut;
			if (FSharpList__get_IsEmpty(xs_1)) return;
			else {
				const matchValue = f(FSharpList__get_Head(xs_1));
				if (matchValue == null) {
					xs_1_mut = FSharpList__get_Tail(xs_1);
					continue loop;
				} else return matchValue;
			}
			break;
		}
	};
	return loop(xs);
}
function tryFind(f, xs) {
	return tryPick((x) => f(x) ? some(x) : void 0, xs);
}
function find(f, xs) {
	const matchValue = tryFind(f, xs);
	if (matchValue == null) return indexNotFound();
	else return value(matchValue);
}
function tryFindIndex(f, xs) {
	const loop = (i_mut, xs_1_mut) => {
		loop: while (true) {
			const i = i_mut, xs_1 = xs_1_mut;
			if (FSharpList__get_IsEmpty(xs_1)) return;
			else if (f(FSharpList__get_Head(xs_1))) return i;
			else {
				i_mut = i + 1 | 0;
				xs_1_mut = FSharpList__get_Tail(xs_1);
				continue loop;
			}
			break;
		}
	};
	return loop(0, xs);
}
function item(n, xs) {
	return FSharpList__get_Item_Z524259A4(xs, n);
}
function filter(f, xs) {
	const root = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
	const node = fold((acc, x_1) => {
		if (f(x_1)) {
			const t = FSharpList_$ctor_Z23DD7291(x_1, void 0);
			acc.tail = t;
			return t;
		} else return acc;
	}, root, xs);
	node.tail = empty();
	return FSharpList__get_Tail(root);
}
function choose(f, xs) {
	const root = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
	const node = fold((acc, x_1) => {
		const matchValue = f(x_1);
		if (matchValue == null) return acc;
		else {
			const t = FSharpList_$ctor_Z23DD7291(value(matchValue), void 0);
			acc.tail = t;
			return t;
		}
	}, root, xs);
	node.tail = empty();
	return FSharpList__get_Tail(root);
}
function reduce(f, xs) {
	if (FSharpList__get_IsEmpty(xs)) throw Operators_InvalidArg("list", SR_inputWasEmpty);
	else return fold(f, head(xs), tail(xs));
}
function forAll(f, xs) {
	return fold((acc, x) => acc && f(x), true, xs);
}
function exists(f, xs) {
	return tryFindIndex(f, xs) != null;
}
function sortWith(comparer, xs) {
	const arr = toArray(xs);
	arr.sort(comparer);
	return ofArray(arr);
}
function sortBy(projection, xs, comparer) {
	return sortWith((x, y) => comparer.Compare(projection(x), projection(y)) | 0, xs);
}
function max(xs, comparer) {
	return reduce((x, y) => comparer.Compare(y, x) > 0 ? y : x, xs);
}
function min(xs, comparer) {
	return reduce((x, y) => comparer.Compare(y, x) > 0 ? x : y, xs);
}
function average(xs, averager) {
	if (FSharpList__get_IsEmpty(xs)) throw Operators_InvalidArg("source", SR_inputSequenceEmpty);
	let count = 0;
	const total = fold((acc, x) => {
		count = count + 1 | 0;
		return averager.Add(acc, x);
	}, averager.GetZero(), xs);
	return averager.DivideByInt(total, count);
}
function skip(count_mut, xs_mut) {
	skip: while (true) {
		const count = count_mut, xs = xs_mut;
		if (count <= 0) return xs;
		else if (FSharpList__get_IsEmpty(xs)) throw ArgumentOutOfRangeException_$ctor_Z384F8060("count", "The index is outside the legal range.");
		else {
			count_mut = count - 1 | 0;
			xs_mut = FSharpList__get_Tail(xs);
			continue skip;
		}
		break;
	}
}
function skipWhile(predicate_mut, xs_mut) {
	skipWhile: while (true) {
		const predicate = predicate_mut, xs = xs_mut;
		if (FSharpList__get_IsEmpty(xs)) return xs;
		else if (!predicate(FSharpList__get_Head(xs))) return xs;
		else {
			predicate_mut = predicate;
			xs_mut = FSharpList__get_Tail(xs);
			continue skipWhile;
		}
		break;
	}
}
function take(count, xs) {
	if (count < 0) throw Operators_InvalidArg("count", SR_inputMustBeNonNegative);
	const loop = (i_mut, acc_mut, xs_1_mut) => {
		loop: while (true) {
			const i = i_mut, acc = acc_mut, xs_1 = xs_1_mut;
			let t = void 0;
			if (i <= 0) return acc;
			else if (FSharpList__get_IsEmpty(xs_1)) throw Operators_InvalidOp(SR_notEnoughElements);
			else {
				i_mut = i - 1 | 0;
				acc_mut = (t = FSharpList_$ctor_Z23DD7291(FSharpList__get_Head(xs_1), void 0), acc.tail = t, t);
				xs_1_mut = FSharpList__get_Tail(xs_1);
				continue loop;
			}
			break;
		}
	};
	const root = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
	const node = loop(count, root, xs);
	node.tail = empty();
	return FSharpList__get_Tail(root);
}
function truncate(count, xs) {
	const loop = (i_mut, acc_mut, xs_1_mut) => {
		loop: while (true) {
			const i = i_mut, acc = acc_mut, xs_1 = xs_1_mut;
			let t = void 0;
			if (i <= 0) return acc;
			else if (FSharpList__get_IsEmpty(xs_1)) return acc;
			else {
				i_mut = i - 1 | 0;
				acc_mut = (t = FSharpList_$ctor_Z23DD7291(FSharpList__get_Head(xs_1), void 0), acc.tail = t, t);
				xs_1_mut = FSharpList__get_Tail(xs_1);
				continue loop;
			}
			break;
		}
	};
	const root = FSharpList_$ctor_Z23DD7291(defaultOf(), void 0);
	const node = loop(count, root, xs);
	node.tail = empty();
	return FSharpList__get_Tail(root);
}
//#endregion
export { FSharpList, FSharpList_$ctor_Z23DD7291, FSharpList__get_Head, FSharpList__get_IsEmpty, FSharpList__get_Item_Z524259A4, FSharpList__get_Length, FSharpList__get_Tail, ListEnumerator$1, ListEnumerator$1_$ctor_3002E699, append, average, choose, collect, cons, empty, exists, filter, find, fold, foldBack, foldIndexed, forAll, head, indexNotFound, indexed, isEmpty, item, iterate, length, map, mapIndexed, max, min, ofArray, ofArrayWithTail, ofSeq, reduce, reverse, singleton, skip, skipWhile, sortBy, sortWith, tail, take, toArray, truncate, tryFind, tryFindIndex, tryPick };

//# sourceMappingURL=List.js.map