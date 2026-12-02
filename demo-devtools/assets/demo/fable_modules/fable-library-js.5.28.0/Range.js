import { compare } from "./Util.js";
import { Operators_InvalidArg } from "./FSharp.Core.js";
import { delay, unfold } from "./Seq.js";
//#region fable_modules/fable-library-js.5.28.0/Range.js
function makeRangeStepFunction(step, stop, zero, add) {
	const stepComparedWithZero = compare(step, zero) | 0;
	if (stepComparedWithZero === 0) throw Operators_InvalidArg("step", "The step of a range cannot be zero.");
	const stepGreaterThanZero = stepComparedWithZero > 0;
	return (x) => {
		const comparedWithLast = compare(x, stop) | 0;
		return (stepGreaterThanZero && comparedWithLast <= 0 ? true : !stepGreaterThanZero && comparedWithLast >= 0) ? [x, add(x, step)] : void 0;
	};
}
function integralRangeStep(start, step, stop, zero, add) {
	const stepFn = makeRangeStepFunction(step, stop, zero, add);
	return delay(() => unfold(stepFn, start));
}
function rangeDouble(start, step, stop) {
	return integralRangeStep(start, step, stop, 0, (x, y) => x + y);
}
function rangeChar(start, stop) {
	const intStop = ~~stop.charCodeAt(0);
	return delay(() => unfold((i) => {
		if (i <= intStop) return [String.fromCharCode(~~i & 65535), i + 1 | 0];
		else return;
	}, ~~start.charCodeAt(0)));
}
//#endregion
export { integralRangeStep, makeRangeStepFunction, rangeChar, rangeDouble };

//# sourceMappingURL=Range.js.map