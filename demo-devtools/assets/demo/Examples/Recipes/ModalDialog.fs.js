import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_className_Z721C83C5, attr_ref_7CBEC989 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_dialog_Z714D7FBE, Html_div_Z714D7FBE, Html_h3_Z721C83C5, Html_p_Z714D7FBE, Html_show_Z1F1C6A69, Html_small_Z714D7FBE, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487, on_event_4C2536FD } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Button_action_Z23F5BD83, Button_primary_Z23F5BD83, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/Recipes/ModalDialog.fs.js
function render() {
	const open$0027 = Var_create(false);
	const result = Var_create("nothing yet");
	const focusReturned = Var_create("");
	let dialogEl = void 0;
	const close = (answer) => {
		Var$1__set_Value_2B595(result, answer);
		const option_1 = dialogEl;
		if (option_1 != null) option_1.close();
		Var$1__set_Value_2B595(open$0027, false);
		window.setTimeout(() => {
			let matchValue, el;
			Var$1__set_Value_2B595(focusReturned, (matchValue = document.activeElement, matchValue != null ? (el = matchValue, el.tagName.toLocaleLowerCase() + " \"" + el.textContent.trim() + "\"") : "(none)"));
		}, 0);
	};
	return Stack_stack(ofArray([
		Try_observe("Open the dialog, then close it with Escape or by clicking outside. Both report `dismissed`, and focus goes back to the button that opened it."),
		Row_row(ofArray([
			Button_primary_Z23F5BD83("Delete the thing", (_arg) => {
				Var$1__set_Value_2B595(open$0027, true);
			}),
			readout("result", () => Var$1__get_Value(result)),
			readout("focus went back to", () => Var$1__get_Value(focusReturned))
		])),
		Html_show_Z1F1C6A69(open$0027, () => Html_dialog_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("sheet-dialog"),
			attr_ref_7CBEC989((el_1) => {
				dialogEl = el_1;
				window.setTimeout(() => {
					el_1.showModal();
				}, 0);
			}),
			on_event_4C2536FD("close", (_arg_1) => {
				if (Var$1__get_Value(open$0027)) close("dismissed");
			}),
			on_click_2527B487((ev) => {
				const option_3 = dialogEl;
				if (option_3 != null) {
					const el_2 = option_3;
					const onDialogItself = ev.target === el_2;
					const r = el_2.getBoundingClientRect();
					const inside = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
					if (Var$1__get_Value(open$0027) && onDialogItself && !inside) close("dismissed");
				}
			}),
			Html_h3_Z721C83C5("Are you sure?"),
			Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_Z721C83C5("This dialog is in the browser's top layer. Press Escape, or click outside it."))))),
			Row_row(ofArray([Button_primary_Z23F5BD83("Delete", (_arg_2) => {
				close("deleted");
			}), Button_action_Z23F5BD83("Cancel", (_arg_3) => {
				close("cancelled");
			})]))
		]))),
		Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("clipper"), Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_Z721C83C5("This box has overflow: hidden and a z-index. The dialog is not inside it - but it would escape it even if it were.")))))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=ModalDialog.fs.js.map