import { int32ToString } from "./Util.js";
import { ArgumentNullException_$ctor_Z721C83C5, ArgumentOutOfRangeException_$ctor_Z384F8060 } from "./System.js";
//#region fable_modules/fable-library-js.5.28.0/Random.js
function checkMaxValue(maxValue) {
	if (maxValue < 0) throw ArgumentOutOfRangeException_$ctor_Z384F8060("maxValue", "maxValue ('" + int32ToString(maxValue) + "') must be a non-negative value.");
}
function checkMinMaxValue(minValue, maxValue) {
	if (minValue > maxValue) throw ArgumentOutOfRangeException_$ctor_Z384F8060("minValue", "'minValue' cannot be greater than maxValue.");
}
function Native_random() {
	return Math.random();
}
function Native_randomNext(minValue, maxValue) {
	checkMinMaxValue(minValue, maxValue);
	return Math.floor(Math.random() * (maxValue - minValue)) + minValue;
}
function Native_randomBytes(buffer) {
	if (buffer == null) throw ArgumentNullException_$ctor_Z721C83C5("buffer");
	for (let i = 0; i < buffer.length; i += 6) {
		let r = Math.floor(Math.random() * 281474976710656);
		const rhi = Math.floor(r / 16777216);
		for (let j = 0; j < 6 && i + j < buffer.length; j++) {
			if (j === 3) r = rhi;
			buffer[i + j] = r & 255;
			r >>>= 8;
		}
	}
}
var NonSeeded = class {
	constructor() {}
	Next0() {
		return Native_randomNext(0, 2147483647) | 0;
	}
	Next1(maxValue) {
		checkMaxValue(maxValue);
		return Native_randomNext(0, maxValue) | 0;
	}
	Next2(minValue, maxValue) {
		return Native_randomNext(minValue, maxValue) | 0;
	}
	NextDouble() {
		return Native_random();
	}
	NextBytes(buffer) {
		Native_randomBytes(buffer);
	}
};
function NonSeeded_$ctor() {
	return new NonSeeded();
}
NonSeeded_$ctor();
function nonSeeded() {
	return NonSeeded_$ctor();
}
//#endregion
export { NonSeeded, NonSeeded_$ctor, nonSeeded };

//# sourceMappingURL=Random.js.map