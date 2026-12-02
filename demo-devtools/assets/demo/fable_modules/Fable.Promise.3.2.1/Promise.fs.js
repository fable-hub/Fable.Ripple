//#region fable_modules/Fable.Promise.3.2.1/Promise.fs.js
/**
* A builder to provide promise Computation Expression support.
* 
* The CE is available via <c>promise { ... }</c>
* <example>
* <code lang="fsharp">
* let double (value : int) =
* promise {
* return value * 2
* }
* </code>
* </example>
*/
var PromiseBuilder = class {
	constructor() {}
};
function PromiseBuilder_$ctor() {
	return new PromiseBuilder();
}
function PromiseBuilder__Delay_62FBFDE1(_, generator) {
	return {
		then: (onSuccess, onError) => {
			try {
				return generator().then(onSuccess, onError);
			} catch (er) {
				if (onError == null) return Promise.reject(er);
				else try {
					const a = onError(er);
					return Promise.resolve(a);
				} catch (er_1) {
					return Promise.reject(er_1);
				}
			}
		},
		catch: (onError_1) => {
			try {
				return generator().catch(onError_1);
			} catch (er_2) {
				try {
					const a_1 = onError_1(er_2);
					return Promise.resolve(a_1);
				} catch (er_3) {
					return Promise.reject(er_3);
				}
			}
		}
	};
}
function PromiseBuilder__Run_212F1D4B(_, p) {
	return p.then((x) => x);
}
//#endregion
export { PromiseBuilder, PromiseBuilder_$ctor, PromiseBuilder__Delay_62FBFDE1, PromiseBuilder__Run_212F1D4B };

//# sourceMappingURL=Promise.fs.js.map