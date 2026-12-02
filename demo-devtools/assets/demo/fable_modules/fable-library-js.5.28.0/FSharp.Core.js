import { defaultOf, equals } from "./Util.js";
import { ArgumentException_$ctor_Z384F8060, ArgumentNullException_$ctor_Z721C83C5, InvalidOperationException_$ctor_Z721C83C5 } from "./System.js";
//#region fable_modules/fable-library-js.5.28.0/FSharp.Core.js
function Operators_InvalidArg(argumentName, message) {
	throw ArgumentException_$ctor_Z384F8060(message, argumentName);
}
function Operators_InvalidOp(message) {
	throw InvalidOperationException_$ctor_Z721C83C5(message);
}
function Operators_NullArgCheck(argumentName, value) {
	if (equals(value, defaultOf())) throw ArgumentNullException_$ctor_Z721C83C5(argumentName);
	else return value;
}
//#endregion
export { Operators_InvalidArg, Operators_InvalidOp, Operators_NullArgCheck };

//# sourceMappingURL=FSharp.Core.js.map