import { Exception, defaultOf } from "./Util.js";
import { SR_Arg_ArgumentOutOfRangeException, SR_Arg_IndexOutOfRangeException, SR_Arg_ParamName_Name, SR_ArgumentNull_Generic } from "./Global.js";
import { isNullOrEmpty } from "./String.js";
//#region fable_modules/fable-library-js.5.28.0/System.js
var FormatException = class extends Exception {
	constructor(message) {
		super(message);
	}
};
function FormatException_$ctor_Z721C83C5(message) {
	return new FormatException(message);
}
var IndexOutOfRangeException = class extends Exception {
	constructor(message) {
		super(message);
	}
};
function IndexOutOfRangeException_$ctor_Z721C83C5(message) {
	return new IndexOutOfRangeException(message);
}
function IndexOutOfRangeException_$ctor() {
	return IndexOutOfRangeException_$ctor_Z721C83C5(SR_Arg_IndexOutOfRangeException);
}
var InvalidOperationException = class extends Exception {
	constructor(message) {
		super(message);
	}
};
function InvalidOperationException_$ctor_Z721C83C5(message) {
	return new InvalidOperationException(message);
}
var NotSupportedException = class extends Exception {
	constructor(message) {
		super(message);
	}
};
function NotSupportedException_$ctor_Z721C83C5(message) {
	return new NotSupportedException(message);
}
var OverflowException = class extends Exception {
	constructor(message) {
		super(message);
	}
};
function OverflowException_$ctor_Z721C83C5(message) {
	return new OverflowException(message);
}
var ArgumentException = class extends Exception {
	constructor(message, paramName, innerException) {
		super(isNullOrEmpty(paramName) ? message : message + SR_Arg_ParamName_Name + paramName + "')", innerException);
		this.paramName = paramName;
	}
};
function ArgumentException_$ctor_Z60A2B367(message, paramName, innerException) {
	return new ArgumentException(message, paramName, innerException);
}
function ArgumentException_$ctor_Z721C83C5(message) {
	return ArgumentException_$ctor_Z60A2B367(message, defaultOf(), defaultOf());
}
function ArgumentException_$ctor_Z384F8060(message, paramName) {
	return ArgumentException_$ctor_Z60A2B367(message, paramName, defaultOf());
}
var ArgumentNullException = class extends ArgumentException {
	constructor(paramName, message) {
		super(message, paramName, defaultOf());
	}
};
function ArgumentNullException_$ctor_Z384F8060(paramName, message) {
	return new ArgumentNullException(paramName, message);
}
function ArgumentNullException_$ctor_Z721C83C5(paramName) {
	return ArgumentNullException_$ctor_Z384F8060(paramName, SR_ArgumentNull_Generic);
}
var ArgumentOutOfRangeException = class extends ArgumentException {
	constructor(paramName, message) {
		super(message, paramName, defaultOf());
	}
};
function ArgumentOutOfRangeException_$ctor_Z384F8060(paramName, message) {
	return new ArgumentOutOfRangeException(paramName, message);
}
function ArgumentOutOfRangeException_$ctor_Z721C83C5(paramName) {
	return ArgumentOutOfRangeException_$ctor_Z384F8060(paramName, SR_Arg_ArgumentOutOfRangeException);
}
//#endregion
export { ArgumentException, ArgumentException_$ctor_Z384F8060, ArgumentException_$ctor_Z60A2B367, ArgumentException_$ctor_Z721C83C5, ArgumentNullException, ArgumentNullException_$ctor_Z384F8060, ArgumentNullException_$ctor_Z721C83C5, ArgumentOutOfRangeException, ArgumentOutOfRangeException_$ctor_Z384F8060, ArgumentOutOfRangeException_$ctor_Z721C83C5, FormatException, FormatException_$ctor_Z721C83C5, IndexOutOfRangeException, IndexOutOfRangeException_$ctor, IndexOutOfRangeException_$ctor_Z721C83C5, InvalidOperationException, InvalidOperationException_$ctor_Z721C83C5, NotSupportedException, NotSupportedException_$ctor_Z721C83C5, OverflowException, OverflowException_$ctor_Z721C83C5 };

//# sourceMappingURL=System.js.map