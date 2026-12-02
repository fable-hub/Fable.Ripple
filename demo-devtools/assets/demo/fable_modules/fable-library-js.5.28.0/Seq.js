import { disposeSafe, getEnumerator, isArrayLike, toIterator } from "./Util.js";
import { toStringOrEmpty } from "./Types.js";
import { SR_inputMustBeNonNegative } from "./Global.js";
import { InvalidOperationException_$ctor_Z721C83C5, NotSupportedException_$ctor_Z721C83C5 } from "./System.js";
import { some, value } from "./Option.js";
import { Operators_InvalidArg, Operators_NullArgCheck } from "./FSharp.Core.js";
import { singleton as singleton$1 } from "./Array.js";
import { FSharpList, ofArray as ofArray$1, ofSeq as ofSeq$1, toArray as toArray$1 } from "./List.js";
//#region fable_modules/fable-library-js.5.28.0/Seq.js
var SR_enumerationAlreadyFinished = "Enumeration already finished.";
var SR_enumerationNotStarted = "Enumeration has not started. Call MoveNext.";
var SR_inputSequenceEmpty = "The input sequence was empty.";
var SR_resetNotSupported = "Reset is not supported on this enumerator.";
function Enumerator_noReset() {
	throw NotSupportedException_$ctor_Z721C83C5(SR_resetNotSupported);
}
function Enumerator_notStarted() {
	throw InvalidOperationException_$ctor_Z721C83C5(SR_enumerationNotStarted);
}
function Enumerator_alreadyFinished() {
	throw InvalidOperationException_$ctor_Z721C83C5(SR_enumerationAlreadyFinished);
}
var Enumerator_Seq = class {
	constructor(f) {
		this.f = f;
	}
	toString() {
		const xs = this;
		let i = 0;
		let str = "seq [";
		const e = getEnumerator(xs);
		try {
			while (i < 4 && e["System.Collections.IEnumerator.MoveNext"]()) {
				if (i > 0) str = str + "; ";
				str = str + toStringOrEmpty(e["System.Collections.Generic.IEnumerator`1.get_Current"]());
				i = i + 1 | 0;
			}
			if (i === 4) str = str + "; ...";
			return str + "]";
		} finally {
			disposeSafe(e);
		}
	}
	GetEnumerator() {
		return this.f();
	}
	[Symbol.iterator]() {
		return toIterator(getEnumerator(this));
	}
	"System.Collections.IEnumerable.GetEnumerator"() {
		return this.f();
	}
};
function Enumerator_Seq_$ctor_673A07F2(f) {
	return new Enumerator_Seq(f);
}
var Enumerator_FromFunctions$1 = class {
	constructor(current, next, dispose) {
		this.current = current;
		this.next = next;
		this.dispose = dispose;
	}
	"System.Collections.Generic.IEnumerator`1.get_Current"() {
		return this.current();
	}
	"System.Collections.IEnumerator.get_Current"() {
		return this.current();
	}
	"System.Collections.IEnumerator.MoveNext"() {
		return this.next();
	}
	"System.Collections.IEnumerator.Reset"() {
		Enumerator_noReset();
	}
	Dispose() {
		this.dispose();
	}
};
function Enumerator_FromFunctions$1_$ctor_58C54629(current, next, dispose) {
	return new Enumerator_FromFunctions$1(current, next, dispose);
}
function Enumerator_concat(sources) {
	let outerOpt = void 0;
	let innerOpt = void 0;
	let started = false;
	let finished = false;
	let curr = void 0;
	const finish = () => {
		finished = true;
		if (innerOpt != null) {
			const inner = innerOpt;
			try {
				disposeSafe(inner);
			} finally {
				innerOpt = void 0;
			}
		}
		if (outerOpt != null) {
			const outer = outerOpt;
			try {
				disposeSafe(outer);
			} finally {
				outerOpt = void 0;
			}
		}
	};
	return Enumerator_FromFunctions$1_$ctor_58C54629(() => {
		if (!started) Enumerator_notStarted();
		else if (finished) Enumerator_alreadyFinished();
		if (curr != null) return value(curr);
		else return Enumerator_alreadyFinished();
	}, () => {
		if (!started) started = true;
		if (finished) return false;
		else {
			let res = void 0;
			while (res == null) {
				let copyOfStruct = void 0;
				const outerOpt_1 = outerOpt;
				const innerOpt_1 = innerOpt;
				if (outerOpt_1 != null) if (innerOpt_1 != null) {
					const inner_1 = innerOpt_1;
					if (inner_1["System.Collections.IEnumerator.MoveNext"]()) {
						curr = some(inner_1["System.Collections.Generic.IEnumerator`1.get_Current"]());
						res = true;
					} else try {
						disposeSafe(inner_1);
					} finally {
						innerOpt = void 0;
					}
				} else {
					const outer_1 = outerOpt_1;
					if (outer_1["System.Collections.IEnumerator.MoveNext"]()) innerOpt = (copyOfStruct = outer_1["System.Collections.Generic.IEnumerator`1.get_Current"](), getEnumerator(copyOfStruct));
					else {
						finish();
						res = false;
					}
				}
				else outerOpt = getEnumerator(sources);
			}
			return value(res);
		}
	}, () => {
		if (!finished) finish();
	});
}
function Enumerator_generateWhileSome(openf, compute, closef) {
	let started = false;
	let curr = void 0;
	let state = some(openf());
	const dispose = () => {
		if (state != null) {
			const x_1 = value(state);
			try {
				closef(x_1);
			} finally {
				state = void 0;
			}
		}
	};
	const finish = () => {
		try {
			dispose();
		} finally {
			curr = void 0;
		}
	};
	return Enumerator_FromFunctions$1_$ctor_58C54629(() => {
		if (!started) Enumerator_notStarted();
		if (curr != null) return value(curr);
		else return Enumerator_alreadyFinished();
	}, () => {
		if (!started) started = true;
		if (state != null) {
			const s = value(state);
			let matchValue_1;
			try {
				matchValue_1 = compute(s);
			} catch (matchValue) {
				finish();
				throw matchValue;
			}
			if (matchValue_1 != null) {
				curr = matchValue_1;
				return true;
			} else {
				finish();
				return false;
			}
		} else return false;
	}, dispose);
}
function Enumerator_unfold(f, state) {
	let curr = void 0;
	let acc = state;
	return Enumerator_FromFunctions$1_$ctor_58C54629(() => {
		if (curr != null) {
			const x = curr[0];
			curr[1];
			return x;
		} else return Enumerator_notStarted();
	}, () => {
		curr = f(acc);
		if (curr != null) {
			curr[0];
			acc = curr[1];
			return true;
		} else return false;
	}, () => {});
}
function mkSeq(f) {
	return Enumerator_Seq_$ctor_673A07F2(f);
}
function ofSeq(xs) {
	return getEnumerator(Operators_NullArgCheck("source", xs));
}
function delay(generator) {
	return mkSeq(() => getEnumerator(generator()));
}
function concat(sources) {
	return mkSeq(() => Enumerator_concat(sources));
}
function unfold(generator, state) {
	return mkSeq(() => Enumerator_unfold(generator, state));
}
function empty() {
	return delay(() => new Array(0));
}
function singleton(x) {
	return delay(() => singleton$1(x));
}
function ofArray(arr) {
	return arr;
}
function toArray(xs) {
	if (isArrayLike(xs)) return Array.from(xs);
	else if (xs instanceof FSharpList) return toArray$1(xs);
	else {
		const res = [];
		const e = getEnumerator(xs);
		try {
			while (e["System.Collections.IEnumerator.MoveNext"]()) res.push(e["System.Collections.Generic.IEnumerator`1.get_Current"]());
			return res.slice();
		} finally {
			disposeSafe(e);
		}
	}
}
function toList(xs) {
	if (isArrayLike(xs)) return ofArray$1(xs);
	else if (xs instanceof FSharpList) return xs;
	else return ofSeq$1(xs);
}
function generate(create, compute, dispose) {
	return mkSeq(() => Enumerator_generateWhileSome(create, compute, dispose));
}
function generateIndexed(create, compute, dispose) {
	return mkSeq(() => {
		let i = -1;
		return Enumerator_generateWhileSome(create, (x) => {
			i = i + 1 | 0;
			return compute(i, x);
		}, dispose);
	});
}
function append(xs, ys) {
	return concat([xs, ys]);
}
function choose(chooser, xs) {
	return generate(() => ofSeq(xs), (e) => {
		let curr = void 0;
		while (curr == null && e["System.Collections.IEnumerator.MoveNext"]()) curr = chooser(e["System.Collections.Generic.IEnumerator`1.get_Current"]());
		return curr;
	}, (e_1) => {
		disposeSafe(e_1);
	});
}
function compareWith(comparer, xs, ys) {
	const e1 = ofSeq(xs);
	try {
		const e2 = ofSeq(ys);
		try {
			let c = 0;
			let b1 = e1["System.Collections.IEnumerator.MoveNext"]();
			let b2 = e2["System.Collections.IEnumerator.MoveNext"]();
			while (c === 0 && b1 && b2) {
				c = comparer(e1["System.Collections.Generic.IEnumerator`1.get_Current"](), e2["System.Collections.Generic.IEnumerator`1.get_Current"]()) | 0;
				if (c === 0) {
					b1 = e1["System.Collections.IEnumerator.MoveNext"]();
					b2 = e2["System.Collections.IEnumerator.MoveNext"]();
				}
			}
			return (c !== 0 ? c : b1 ? 1 : b2 ? -1 : 0) | 0;
		} finally {
			disposeSafe(e2);
		}
	} finally {
		disposeSafe(e1);
	}
}
function enumerateWhile(guard, xs) {
	return concat(unfold((i) => guard() ? [xs, i + 1 | 0] : void 0, 0));
}
function filter(f, xs) {
	return choose((x) => {
		if (f(x)) return some(x);
		else return;
	}, xs);
}
function exists(predicate, xs) {
	const e = ofSeq(xs);
	try {
		let found = false;
		while (!found && e["System.Collections.IEnumerator.MoveNext"]()) found = predicate(e["System.Collections.Generic.IEnumerator`1.get_Current"]());
		return found;
	} finally {
		disposeSafe(e);
	}
}
function tryFind(predicate, xs) {
	const e = ofSeq(xs);
	try {
		let res = void 0;
		while (res == null && e["System.Collections.IEnumerator.MoveNext"]()) {
			const c = e["System.Collections.Generic.IEnumerator`1.get_Current"]();
			if (predicate(c)) res = some(c);
		}
		return res;
	} finally {
		disposeSafe(e);
	}
}
function fold(folder, state, xs) {
	const e = ofSeq(xs);
	try {
		let acc = state;
		while (e["System.Collections.IEnumerator.MoveNext"]()) acc = folder(acc, e["System.Collections.Generic.IEnumerator`1.get_Current"]());
		return acc;
	} finally {
		disposeSafe(e);
	}
}
function initialize(count, f) {
	if (count < 0) throw Operators_InvalidArg("count", SR_inputMustBeNonNegative);
	return unfold((i) => i < count ? [f(i), i + 1 | 0] : void 0, 0);
}
function iterate(action, xs) {
	fold((unitVar, x) => {
		action(x);
	}, void 0, xs);
}
function iterateIndexed(action, xs) {
	fold((i, x) => {
		action(i, x);
		return i + 1 | 0;
	}, 0, xs);
}
function map(mapping, xs) {
	return generate(() => ofSeq(xs), (e) => e["System.Collections.IEnumerator.MoveNext"]() ? some(mapping(e["System.Collections.Generic.IEnumerator`1.get_Current"]())) : void 0, (e_1) => {
		disposeSafe(e_1);
	});
}
function mapIndexed(mapping, xs) {
	return generateIndexed(() => ofSeq(xs), (i, e) => e["System.Collections.IEnumerator.MoveNext"]() ? some(mapping(i, e["System.Collections.Generic.IEnumerator`1.get_Current"]())) : void 0, (e_1) => {
		disposeSafe(e_1);
	});
}
function reduce(folder, xs) {
	const e = ofSeq(xs);
	try {
		const loop = (acc_mut) => {
			loop: while (true) {
				const acc = acc_mut;
				if (e["System.Collections.IEnumerator.MoveNext"]()) {
					acc_mut = folder(acc, e["System.Collections.Generic.IEnumerator`1.get_Current"]());
					continue loop;
				} else return acc;
				break;
			}
		};
		if (e["System.Collections.IEnumerator.MoveNext"]()) return loop(e["System.Collections.Generic.IEnumerator`1.get_Current"]());
		else throw Operators_InvalidArg("source", SR_inputSequenceEmpty);
	} finally {
		disposeSafe(e);
	}
}
function truncate(count, xs) {
	return generateIndexed(() => ofSeq(xs), (i, e) => i < count && e["System.Collections.IEnumerator.MoveNext"]() ? some(e["System.Collections.Generic.IEnumerator`1.get_Current"]()) : void 0, (e_1) => {
		disposeSafe(e_1);
	});
}
function collect(mapping, xs) {
	return delay(() => concat(map(mapping, xs)));
}
function sortWith(comparer, xs) {
	return delay(() => {
		const arr = toArray(xs);
		arr.sort(comparer);
		return ofArray(arr);
	});
}
function sort(xs, comparer) {
	return sortWith((x, y) => comparer.Compare(x, y) | 0, xs);
}
function sortBy(projection, xs, comparer) {
	return sortWith((x, y) => comparer.Compare(projection(x), projection(y)) | 0, xs);
}
function sumBy(f, xs, adder) {
	return fold((acc, x) => adder.Add(acc, f(x)), adder.GetZero(), xs);
}
function max(xs, comparer) {
	return reduce((x, y) => comparer.Compare(y, x) > 0 ? y : x, xs);
}
function min(xs, comparer) {
	return reduce((x, y) => comparer.Compare(y, x) > 0 ? x : y, xs);
}
//#endregion
export { Enumerator_FromFunctions$1, Enumerator_FromFunctions$1_$ctor_58C54629, Enumerator_Seq, Enumerator_Seq_$ctor_673A07F2, Enumerator_alreadyFinished, Enumerator_concat, Enumerator_generateWhileSome, Enumerator_noReset, Enumerator_notStarted, Enumerator_unfold, SR_enumerationAlreadyFinished, SR_enumerationNotStarted, SR_inputSequenceEmpty, SR_resetNotSupported, append, choose, collect, compareWith, concat, delay, empty, enumerateWhile, exists, filter, fold, generate, generateIndexed, initialize, iterate, iterateIndexed, map, mapIndexed, max, min, mkSeq, ofArray, ofSeq, reduce, singleton, sort, sortBy, sortWith, sumBy, toArray, toList, truncate, tryFind, unfold };

//# sourceMappingURL=Seq.js.map