import { defaultOf, disposeSafe } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Var$1__get_Signal, Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import { Signal_map, Var_create } from "../Fable.Ripple/Api.fs.js";
//#region ../src/Fable.Ripple.Dom/Routing.fs.js
/**
* Push `url` onto the history stack and notify any listening router.
*/
function Advanced_newUrl(url) {
	history.pushState(defaultOf(), "", url);
	window.dispatchEvent(new CustomEvent("signals:navigated"));
}
/**
* Replace the current history entry with `url` (no new stack entry).
*/
function Advanced_modifyUrl(url) {
	history.replaceState(defaultOf(), "", url);
	window.dispatchEvent(new CustomEvent("signals:navigated"));
}
/**
* Jump n steps in the history stack (e.g. -1 for back, 1 for forward).
*/
function Advanced_jump(n) {
	history.go(n);
}
/**
* Reactive hash-based location. Returns a `Signal<string>` that always reflects
* `location.hash`, plus an `IDisposable` that tears the listeners down.
*/
function Advanced_useHash() {
	const current = Var_create(window.location.hash);
	let lastHref = window.location.href;
	const onLocationChange = (_arg) => {
		const href = window.location.href;
		if (href !== lastHref) {
			lastHref = href;
			Var$1__set_Value_2B595(current, window.location.hash);
		}
	};
	window.addEventListener("popstate", onLocationChange);
	window.addEventListener("hashchange", onLocationChange);
	window.addEventListener("signals:navigated", onLocationChange);
	return [Var$1__get_Signal(current), { Dispose() {
		window.removeEventListener("popstate", onLocationChange);
		window.removeEventListener("hashchange", onLocationChange);
		window.removeEventListener("signals:navigated", onLocationChange);
	} }];
}
/**
* A hash-based router that can both parse and build URLs.
*/
var HashRouter$1 = class {
	constructor(parse, toUrl) {
		this.toUrl = toUrl;
		const patternInput = Advanced_useHash();
		this.disposable = patternInput[1];
		const currentHash = patternInput[0];
		this.currentRoute = Signal_map(parse, currentHash);
	}
	Dispose() {
		disposeSafe(this.disposable);
	}
};
function HashRouter$1_$ctor_601EBCC3(parse, toUrl) {
	return new HashRouter$1(parse, toUrl);
}
/**
* The current parsed route, re-evaluated on every navigation.
* `None` if the current hash does not match any known route.
*/
function HashRouter$1__get_CurrentRoute(_) {
	return _.currentRoute;
}
/**
* The hash string for the given route, e.g. for use as an <c>&lt;a href&gt;</c>.
*/
function HashRouter$1__Href_2B595(_, route) {
	return _.toUrl(route);
}
/**
* Push the URL for the given route onto the history stack.
*/
function HashRouter$1__NewUrl_2B595(_, route) {
	Advanced_newUrl(_.toUrl(route));
}
/**
* Replace the current history entry with the URL for the given route.
*/
function HashRouter$1__ModifyUrl_2B595(_, route) {
	Advanced_modifyUrl(_.toUrl(route));
}
/**
* Jump n steps in the history stack (e.g. -1 for back, 1 for forward).
*/
function HashRouter$1__Jump_Z524259A4(_, n) {
	Advanced_jump(n);
}
//#endregion
export { Advanced_jump, Advanced_modifyUrl, Advanced_newUrl, Advanced_useHash, HashRouter$1, HashRouter$1_$ctor_601EBCC3, HashRouter$1__Href_2B595, HashRouter$1__Jump_Z524259A4, HashRouter$1__ModifyUrl_2B595, HashRouter$1__NewUrl_2B595, HashRouter$1__get_CurrentRoute };

//# sourceMappingURL=Routing.fs.js.map