import { Union } from "./Types.js";
//#region fable_modules/fable-library-js.5.28.0/Result.js
function FSharpResult$2_Ok(ResultValue) {
	return new FSharpResult$2(0, [ResultValue]);
}
function FSharpResult$2_Error$(ErrorValue) {
	return new FSharpResult$2(1, [ErrorValue]);
}
var FSharpResult$2 = class extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return ["Ok", "Error"];
	}
};
function Result_Map(mapping, result) {
	if (result.tag === 0) return FSharpResult$2_Ok(mapping(result.fields[0]));
	else return FSharpResult$2_Error$(result.fields[0]);
}
function Result_MapError(mapping, result) {
	if (result.tag === 0) return FSharpResult$2_Ok(result.fields[0]);
	else return FSharpResult$2_Error$(mapping(result.fields[0]));
}
function Result_Bind(binder, result) {
	if (result.tag === 0) return binder(result.fields[0]);
	else return FSharpResult$2_Error$(result.fields[0]);
}
function Result_IsError(result) {
	if (result.tag === 0) return false;
	else return true;
}
//#endregion
export { FSharpResult$2, FSharpResult$2_Error$, FSharpResult$2_Ok, Result_Bind, Result_IsError, Result_Map, Result_MapError };

//# sourceMappingURL=Result.js.map