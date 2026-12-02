//#region fable_modules/fable-library-js.5.28.0/Native.js
function Helpers_allocateArrayFromCons(cons, len) {
	if (cons == null) return new Array(len);
	else {
		const cons_1 = cons;
		if (typeof cons_1 === "function") return new cons_1(len);
		else return new Array(len);
	}
}
//#endregion
export { Helpers_allocateArrayFromCons };

//# sourceMappingURL=Native.js.map