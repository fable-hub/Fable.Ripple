import { int32ToString } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { join } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { map } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { Diagnostics_captureSiteAlways, Diagnostics_originNext } from "../Fable.Ripple/Internal/Diagnostics.fs.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import "../Fable.Ripple/Api.fs.js";
import { Binding_autorunOn } from "./DomDescription.fs.js";
import { Base_ClassList_add, Base_ClassList_bind, Base_ClassList_bindToggle, Base_ClassList_toggle, Base_Recording_active, Base_Recording_dynamic, Base_attribute, Base_bindAttribute, Base_bindProperty, Base_booleanAttribute, Base_listenWriting, Base_property } from "./Base.fs.js";
//#region ../src/Fable.Ripple.Dom/Attributes.fs.js
function attr_className_Z721C83C5(v) {
	return Base_attribute("class", v);
}
/**
* Join a list of class names with spaces.
*/
function attr_classes_7F866359(names) {
	return Base_attribute("class", join(" ", names));
}
/**
* Conditional classes (clsx / Solid `classList` style): keep each name whose
* flag is true. E.g. `[ "btn", true; "active", isActive; "disabled", busy ]`.
* Adds the tokens via the `classList` DOM API, so it composes with a base
* `class` (and other bindings) instead of overwriting the whole attribute.
*/
function attr_classList_Z30A5DE4(pairs) {
	return Base_ClassList_add(pairs);
}
/**
* Reactive conditional classes: re-evaluates the flags whenever the signals
* they read change, toggling only the tokens that actually changed.
* E.g. `attr.classList (fun () -> [ "active", isActive.Value ])`.
*/
function attr_classList_ZA225E0A(f) {
	return Base_ClassList_bind(f);
}
/**
* Add or remove a single class token by a flag - composes with other class
* sources (like Sutil `toggleClass` / WebSharper `DynamicClass`).
*/
function attr_toggleClass_Z55EFCE8F(name, on) {
	return Base_ClassList_toggle(name, on);
}
/**
* Reactive single-token toggle: flips the class whenever the flag changes.
*/
function attr_toggleClass_69695ADB(name, cond) {
	return Base_ClassList_bindToggle(name, cond);
}
/**
* Single-token toggle driven directly by a `Var`/`Signal<bool>`.
*/
function attr_toggleClass_Z7BA3283A(name, cond) {
	return Base_ClassList_bindToggle(name, () => cond.Value);
}
function attr_style_Z721C83C5(v) {
	return Base_attribute("style", v);
}
function attr_style_5106B011(f) {
	return Base_bindAttribute("style", f);
}
function attr_style_Z108492D4(s) {
	return Base_bindAttribute("style", () => s.Value);
}
/**
* Build the `style` string from `property, value` pairs.
*/
function attr_style_Z51B1D053(props) {
	return Base_attribute("style", join(";", map((tupledArg) => {
		const k = tupledArg[0];
		const v = tupledArg[1];
		return k + ":" + v;
	}, props)));
}
function attr_value_Z721C83C5(v) {
	return Base_property("value", v);
}
function attr_value_Z524259A4(v) {
	return Base_property("value", v);
}
function attr_value_5106B011(f) {
	return Base_bindProperty("value", f);
}
function attr_checked$0027_233A5940(f) {
	return Base_bindProperty("checked", f);
}
function attr_checked$0027_Z31F02BA3(s) {
	return Base_bindProperty("checked", () => s.Value);
}
function attr_disabled_Z1FBCCD16(v) {
	return Base_property("disabled", v);
}
function attr_disabled_233A5940(f) {
	return Base_bindProperty("disabled", f);
}
function attr_disabled_Z31F02BA3(s) {
	return Base_bindProperty("disabled", () => s.Value);
}
function attr_hidden_233A5940(f) {
	return Base_bindProperty("hidden", f);
}
function attr_readOnly_233A5940(f) {
	return Base_bindProperty("readOnly", f);
}
/**
* Two-way text binding: input follows the var, typing writes back.
*/
function attr_bindValue_Z5BF31D29(c) {
	const site = Diagnostics_captureSiteAlways();
	return (e) => {
		const inp = e;
		Diagnostics_originNext(site);
		Binding_autorunOn("prop", "value", inp, () => {
			inp.value = Var$1__get_Value(c);
		});
		Base_listenWriting(site, e, "input", (_arg) => {
			Var$1__set_Value_2B595(c, inp.value);
		});
	};
}
/**
* Two-way checkbox binding.
*/
function attr_bindChecked_5AB39E06(c) {
	const site = Diagnostics_captureSiteAlways();
	return (e) => {
		const inp = e;
		Diagnostics_originNext(site);
		Binding_autorunOn("prop", "checked", inp, () => {
			inp.checked = Var$1__get_Value(c);
		});
		Base_listenWriting(site, e, "change", (_arg) => {
			Var$1__set_Value_2B595(c, inp.checked);
		});
	};
}
function attr_id_Z721C83C5(v) {
	return Base_attribute("id", v);
}
function attr_title_Z721C83C5(v) {
	return Base_attribute("title", v);
}
function attr_role_Z721C83C5(v) {
	return Base_attribute("role", v);
}
function attr_tabIndex_Z524259A4(v) {
	return Base_attribute("tabindex", int32ToString(v));
}
function attr_href_Z721C83C5(v) {
	return Base_attribute("href", v);
}
function attr_type$0027_Z721C83C5(v) {
	return Base_attribute("type", v);
}
function attr_placeholder_Z721C83C5(v) {
	return Base_attribute("placeholder", v);
}
function attr_autoComplete_Z721C83C5(v) {
	return Base_attribute("autocomplete", v);
}
function attr_htmlFor_Z721C83C5(v) {
	return Base_attribute("for", v);
}
function attr_min_Z721C83C5(v) {
	return Base_attribute("min", v);
}
function attr_max_Z721C83C5(v) {
	return Base_attribute("max", v);
}
function attr_step_Z721C83C5(v) {
	return Base_attribute("step", v);
}
function attr_rows_Z524259A4(v) {
	return Base_attribute("rows", int32ToString(v));
}
function attr_autoFocus_Z1FBCCD16(v) {
	return Base_booleanAttribute("autofocus", v);
}
function attr_data_Z384F8060(name, v) {
	return Base_attribute("data-" + name, v);
}
function attr_aria_Z384F8060(name, v) {
	return Base_attribute("aria-" + name, v);
}
/**
* Arbitrary attribute (static or reactive), for anything without a named
* member above - `data-*` or a bleeding-edge attribute.
*/
function attr_custom_Z384F8060(name, v) {
	return Base_attribute(name, v);
}
function attr_custom_1B55B38A(name, f) {
	return Base_bindAttribute(name, f);
}
function attr_prop_7CDAB96A(name, f) {
	return Base_bindProperty(name, f);
}
/**
* Escape hatch: run arbitrary code against the element - capture a reference,
* focus it, attach an observer, mount a third-party widget. Runs while the
* element is being built, inside the enclosing `Signal.root`, so any effect or
* `Signal.onCleanup` registered here tears down with the element.
*/
function attr_ref_7CBEC989(f) {
	return (e) => {
		if (Base_Recording_active()) Base_Recording_dynamic(true);
		else f(e);
	};
}
//#endregion
export { attr_aria_Z384F8060, attr_autoComplete_Z721C83C5, attr_autoFocus_Z1FBCCD16, attr_bindChecked_5AB39E06, attr_bindValue_Z5BF31D29, attr_checked$0027_233A5940, attr_checked$0027_Z31F02BA3, attr_classList_Z30A5DE4, attr_classList_ZA225E0A, attr_className_Z721C83C5, attr_classes_7F866359, attr_custom_1B55B38A, attr_custom_Z384F8060, attr_data_Z384F8060, attr_disabled_233A5940, attr_disabled_Z1FBCCD16, attr_disabled_Z31F02BA3, attr_hidden_233A5940, attr_href_Z721C83C5, attr_htmlFor_Z721C83C5, attr_id_Z721C83C5, attr_max_Z721C83C5, attr_min_Z721C83C5, attr_placeholder_Z721C83C5, attr_prop_7CDAB96A, attr_readOnly_233A5940, attr_ref_7CBEC989, attr_role_Z721C83C5, attr_rows_Z524259A4, attr_step_Z721C83C5, attr_style_5106B011, attr_style_Z108492D4, attr_style_Z51B1D053, attr_style_Z721C83C5, attr_tabIndex_Z524259A4, attr_title_Z721C83C5, attr_toggleClass_69695ADB, attr_toggleClass_Z55EFCE8F, attr_toggleClass_Z7BA3283A, attr_type$0027_Z721C83C5, attr_value_5106B011, attr_value_Z524259A4, attr_value_Z721C83C5 };

//# sourceMappingURL=Attributes.fs.js.map