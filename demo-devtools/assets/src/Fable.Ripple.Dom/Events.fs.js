import { value } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { Base_onEvent } from "./Base.fs.js";
//#region ../src/Fable.Ripple.Dom/Events.fs.js
function on_click_2527B487(h) {
	return Base_onEvent("click", h);
}
function on_dblClick_2527B487(h) {
	return Base_onEvent("dblclick", h);
}
function on_contextMenu_2527B487(h) {
	return Base_onEvent("contextmenu", h);
}
function on_mouseDown_2527B487(h) {
	return Base_onEvent("mousedown", h);
}
function on_mouseEnter_2527B487(h) {
	return Base_onEvent("mouseenter", h);
}
function on_mouseLeave_2527B487(h) {
	return Base_onEvent("mouseleave", h);
}
function on_mouseMove_2527B487(h) {
	return Base_onEvent("mousemove", h);
}
function on_keyDown_Z3CE1335(h) {
	return Base_onEvent("keydown", h);
}
function on_focus_41BEA0AA(h) {
	return Base_onEvent("focus", h);
}
function on_blur_41BEA0AA(h) {
	return Base_onEvent("blur", h);
}
/**
* Fires on each keystroke; hands the input's current text.
*/
function on_input_41EFD311(h) {
	return Base_onEvent("input", (ev) => {
		h(value(ev.target).value);
	});
}
/**
* Fires on commit (blur/enter); hands the input's current text.
*/
function on_change_41EFD311(h) {
	return Base_onEvent("change", (ev) => {
		h(value(ev.target).value);
	});
}
/**
* Checkbox/radio commit; hands the `checked` state.
*/
function on_checkedChange_50F94480(h) {
	return Base_onEvent("change", (ev) => {
		h(value(ev.target).checked);
	});
}
function on_submit_6763566(h) {
	return Base_onEvent("submit", h);
}
function on_dragStart_D9F39F6(h) {
	return Base_onEvent("dragstart", h);
}
function on_dragEnd_D9F39F6(h) {
	return Base_onEvent("dragend", h);
}
function on_dragOver_D9F39F6(h) {
	return Base_onEvent("dragover", h);
}
function on_drop_D9F39F6(h) {
	return Base_onEvent("drop", h);
}
/**
* Any event by name.
*/
function on_event_4C2536FD(name, h) {
	return Base_onEvent(name, h);
}
//#endregion
export { on_blur_41BEA0AA, on_change_41EFD311, on_checkedChange_50F94480, on_click_2527B487, on_contextMenu_2527B487, on_dblClick_2527B487, on_dragEnd_D9F39F6, on_dragOver_D9F39F6, on_dragStart_D9F39F6, on_drop_D9F39F6, on_event_4C2536FD, on_focus_41BEA0AA, on_input_41EFD311, on_keyDown_Z3CE1335, on_mouseDown_2527B487, on_mouseEnter_2527B487, on_mouseLeave_2527B487, on_mouseMove_2527B487, on_submit_6763566 };

//# sourceMappingURL=Events.fs.js.map