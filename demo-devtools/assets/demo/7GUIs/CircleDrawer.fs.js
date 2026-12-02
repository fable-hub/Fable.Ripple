import { comparePrimitives, equals } from "../fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef, Record } from "../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../fable_modules/fable-library-js.5.28.0/String.js";
import { defaultArg } from "../fable_modules/fable-library-js.5.28.0/Option.js";
import { max, min, parseIgnoringUnderscores } from "../fable_modules/fable-library-js.5.28.0/Double.js";
import { append, map, sortBy, tryFind, tryHead } from "../fable_modules/fable-library-js.5.28.0/Array.js";
import { cons, empty, head, isEmpty, ofArray, singleton, tail } from "../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../src/Fable.Ripple/Api.fs.js";
import { attr_classList_ZA225E0A, attr_className_Z721C83C5, attr_disabled_233A5940, attr_hidden_233A5940, attr_max_Z721C83C5, attr_min_Z721C83C5, attr_prop_7CDAB96A, attr_ref_7CBEC989, attr_style_5106B011, attr_style_Z721C83C5, attr_type$0027_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_dialog_Z714D7FBE, Html_div_Z714D7FBE, Html_each_Z415C6E8C, Html_input_Z714D7FBE, Html_p_Z714D7FBE, Html_show_Z593B4D6, Html_small_Z721C83C5, Html_text_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487, on_contextMenu_2527B487, on_event_4C2536FD, on_input_41EFD311, on_keyDown_Z3CE1335, on_mouseLeave_2527B487, on_mouseMove_2527B487 } from "../../src/Fable.Ripple.Dom/Events.fs.js";
//#region 7GUIs/CircleDrawer.fs.js
var Circle = class extends Record {
	constructor(Id, X, Y, R) {
		super();
		this.Id = Id | 0;
		this.X = X;
		this.Y = Y;
		this.R = R;
	}
};
var newRadius = 25;
function render() {
	const circles = Var_create([]);
	const hovered = Var_create(void 0);
	const menuAt = Var_create(void 0);
	const adjusting = Var_create(void 0);
	const undo = Var_create(empty());
	const redo = Var_create(empty());
	const nextId = new FSharpRef(1);
	const beforeAdjust = new FSharpRef([]);
	const dialogEl = new FSharpRef(void 0);
	const adjustAt = new FSharpRef([0, 0]);
	const pushHistory = (before) => {
		Var$1__set_Value_2B595(undo, cons(before, Var$1__get_Value(undo)));
		Var$1__set_Value_2B595(redo, empty());
	};
	const hitTest = (x, y) => {
		let array;
		return tryHead(sortBy((c_1) => {
			const dx_1 = c_1.X - x;
			const dy_1 = c_1.Y - y;
			return dx_1 * dx_1 + dy_1 * dy_1;
		}, (array = Var$1__get_Value(circles), array.filter((c) => {
			const dx = c.X - x;
			const dy = c.Y - y;
			return Math.sqrt(dx * dx + dy * dy) <= c.R;
		})), { Compare: (x_1, y_1) => comparePrimitives(x_1, y_1) | 0 }));
	};
	const localXY = (e) => {
		const rect = e.currentTarget.getBoundingClientRect();
		return [e.clientX - rect.left, e.clientY - rect.top];
	};
	const onMove = (e_1) => {
		let option_1;
		if (Var$1__get_Value(adjusting) == null) {
			const patternInput = localXY(e_1);
			const y_2 = patternInput[1];
			const x_2 = patternInput[0];
			Var$1__set_Value_2B595(hovered, (option_1 = hitTest(x_2, y_2), option_1 != null ? option_1.Id : void 0));
		}
	};
	const onLeave = (_arg) => {
		if (Var$1__get_Value(adjusting) == null) Var$1__set_Value_2B595(hovered, void 0);
	};
	const onClick = (e_2) => {
		Var$1__set_Value_2B595(menuAt, void 0);
		const patternInput_1 = localXY(e_2);
		const y_3 = patternInput_1[1];
		const x_3 = patternInput_1[0];
		if (Var$1__get_Value(adjusting) == null && hitTest(x_3, y_3) == null) {
			pushHistory(Var$1__get_Value(circles));
			Var$1__set_Value_2B595(circles, append(Var$1__get_Value(circles), [new Circle(nextId.contents, x_3, y_3, newRadius)]));
			Var$1__set_Value_2B595(hovered, nextId.contents);
			nextId.contents = nextId.contents + 1 | 0;
		}
	};
	const onContextMenu = (e_3) => {
		e_3.preventDefault();
		if (Var$1__get_Value(adjusting) == null) {
			const patternInput_2 = localXY(e_3);
			const y_4 = patternInput_2[1];
			const x_4 = patternInput_2[0];
			const matchValue = hitTest(x_4, y_4);
			if (matchValue == null) Var$1__set_Value_2B595(menuAt, void 0);
			else {
				const c_3 = matchValue;
				Var$1__set_Value_2B595(hovered, c_3.Id);
				Var$1__set_Value_2B595(menuAt, [
					x_4,
					y_4,
					c_3.Id
				]);
			}
		}
	};
	const openAdjust = () => {
		const matchValue_1 = Var$1__get_Value(menuAt);
		if (matchValue_1 == null) {} else {
			const y_5 = matchValue_1[1];
			const x_5 = matchValue_1[0];
			const id = matchValue_1[2] | 0;
			beforeAdjust.contents = Var$1__get_Value(circles);
			adjustAt.contents = [x_5, y_5];
			Var$1__set_Value_2B595(hovered, id);
			Var$1__set_Value_2B595(adjusting, id);
			Var$1__set_Value_2B595(menuAt, void 0);
		}
	};
	const requestClose = () => {
		const option_3 = dialogEl.contents;
		if (option_3 != null) option_3.close();
	};
	const closeAdjust = () => {
		if (!(beforeAdjust.contents === Var$1__get_Value(circles))) pushHistory(beforeAdjust.contents);
		Var$1__set_Value_2B595(adjusting, void 0);
	};
	const setRadius = (r) => {
		const matchValue_2 = Var$1__get_Value(adjusting);
		if (matchValue_2 == null) {} else {
			const id_1 = matchValue_2 | 0;
			Var$1__set_Value_2B595(circles, map((c_4) => {
				if (c_4.Id === id_1) return new Circle(c_4.Id, c_4.X, c_4.Y, r);
				else return c_4;
			}, Var$1__get_Value(circles)));
		}
	};
	const adjustingRadius = () => {
		let option_5;
		const matchValue_3 = Var$1__get_Value(adjusting);
		if (matchValue_3 == null) return newRadius;
		else {
			const id_2 = matchValue_3 | 0;
			return defaultArg((option_5 = tryFind((c_5) => c_5.Id === id_2, Var$1__get_Value(circles)), option_5 != null ? option_5.R : void 0), newRadius);
		}
	};
	const undoAction = () => {
		const matchValue_4 = Var$1__get_Value(undo);
		if (isEmpty(matchValue_4)) {} else {
			const rest = tail(matchValue_4);
			const prev = head(matchValue_4);
			Var$1__set_Value_2B595(redo, cons(Var$1__get_Value(circles), Var$1__get_Value(redo)));
			Var$1__set_Value_2B595(circles, prev);
			Var$1__set_Value_2B595(undo, rest);
		}
	};
	const redoAction = () => {
		const matchValue_5 = Var$1__get_Value(redo);
		if (isEmpty(matchValue_5)) {} else {
			const rest_1 = tail(matchValue_5);
			const next = head(matchValue_5);
			Var$1__set_Value_2B595(undo, cons(Var$1__get_Value(circles), Var$1__get_Value(undo)));
			Var$1__set_Value_2B595(circles, next);
			Var$1__set_Value_2B595(redo, rest_1);
		}
	};
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("stack"),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("row"),
			Html_button_Z714D7FBE(ofArray([
				on_click_2527B487((_arg_1) => {
					undoAction();
				}),
				attr_disabled_233A5940(() => isEmpty(Var$1__get_Value(undo))),
				Html_text_Z721C83C5("Undo")
			])),
			Html_button_Z714D7FBE(ofArray([
				on_click_2527B487((_arg_2) => {
					redoAction();
				}),
				attr_disabled_233A5940(() => isEmpty(Var$1__get_Value(redo))),
				Html_text_Z721C83C5("Redo")
			]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("canvas"),
			on_click_2527B487(onClick),
			on_mouseMove_2527B487(onMove),
			on_mouseLeave_2527B487(onLeave),
			on_contextMenu_2527B487(onContextMenu),
			Html_each_Z415C6E8C(circles, (c_7) => c_7.Id | 0, (c_8) => Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("circle"),
				attr_classList_ZA225E0A(() => {
					let matchValue_6, id_3;
					return singleton(["is-filled", (matchValue_6 = Var$1__get_Value(adjusting), matchValue_6 == null ? equals(Var$1__get_Value(hovered), c_8.Id) : (id_3 = matchValue_6 | 0, id_3 === c_8.Id))]);
				}),
				attr_style_5106B011(() => {
					const cur = defaultArg(tryFind((x_6) => x_6.Id === c_8.Id, Var$1__get_Value(circles)), c_8);
					const arg_2 = cur.R * 2;
					const arg_3 = cur.R * 2;
					const arg_4 = -cur.R;
					const arg_5 = -cur.R;
					return toText(printf("left:%fpx;top:%fpx;width:%fpx;height:%fpx;margin-left:%fpx;margin-top:%fpx"))(cur.X)(cur.Y)(arg_2)(arg_3)(arg_4)(arg_5);
				})
			]))),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("canvas-scrim"),
				attr_hidden_233A5940(() => Var$1__get_Value(adjusting) == null),
				on_click_2527B487((e_4) => {
					e_4.stopPropagation();
					requestClose();
				})
			])),
			Html_show_Z593B4D6(() => Var$1__get_Value(menuAt) != null, () => {
				const patternInput_3 = defaultArg(Var$1__get_Value(menuAt), [
					0,
					0,
					0
				]);
				const y_6 = patternInput_3[1];
				const x_7 = patternInput_3[0];
				return Html_div_Z714D7FBE(ofArray([
					attr_className_Z721C83C5("context-menu"),
					attr_style_Z721C83C5(toText(printf("left:%fpx;top:%fpx"))(x_7)(y_6)),
					on_click_2527B487((e_5) => {
						e_5.stopPropagation();
					}),
					on_mouseMove_2527B487((e_6) => {
						e_6.stopPropagation();
					}),
					Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_3) => {
						openAdjust();
					}), Html_text_Z721C83C5("Adjust diameter..")]))
				]));
			}),
			Html_show_Z593B4D6(() => Var$1__get_Value(adjusting) != null, () => Html_dialog_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("adjust-dialog"),
				on_click_2527B487((e_7) => {
					e_7.stopPropagation();
				}),
				on_mouseMove_2527B487((e_8) => {
					e_8.stopPropagation();
				}),
				on_contextMenu_2527B487((e_9) => {
					e_9.stopPropagation();
				}),
				on_keyDown_Z3CE1335((e_10) => {
					if (e_10.key === "Escape") requestClose();
				}),
				attr_ref_7CBEC989((el) => {
					const d_1 = el;
					dialogEl.contents = d_1;
					window.setTimeout(() => {
						let arg_8, arg_9;
						d_1.show();
						const matchValue_7 = d_1.parentElement;
						if (matchValue_7 != null) {
							const pr = matchValue_7.getBoundingClientRect();
							const dr = d_1.getBoundingClientRect();
							const patternInput_4 = adjustAt.contents;
							const y_7 = patternInput_4[1];
							const x_8 = patternInput_4[0];
							const pad = 8;
							const clamp = (v, limit) => max(pad, min(v, limit - pad));
							d_1.style.left = (arg_8 = clamp(x_8, pr.width - dr.width), toText(printf("%fpx"))(arg_8));
							d_1.style.top = (arg_9 = clamp(y_7, pr.height - dr.height), toText(printf("%fpx"))(arg_9));
						}
					}, 0);
				}),
				on_event_4C2536FD("close", (_arg_4) => {
					closeAdjust();
				}),
				Html_p_Z714D7FBE(singleton(Html_small_Z721C83C5("Adjust diameter.."))),
				Html_input_Z714D7FBE(ofArray([
					attr_type$0027_Z721C83C5("range"),
					attr_min_Z721C83C5("5"),
					attr_max_Z721C83C5("150"),
					attr_prop_7CDAB96A("value", adjustingRadius),
					on_input_41EFD311((v_1) => {
						setRadius(parseIgnoringUnderscores(v_1));
					})
				])),
				Html_button_Z714D7FBE(ofArray([
					attr_className_Z721C83C5("primary"),
					on_click_2527B487((_arg_5) => {
						requestClose();
					}),
					Html_text_Z721C83C5("Close")
				]))
			])))
		])),
		Html_small_Z721C83C5("click to add a circle, then right-click it to adjust")
	]));
}
//#endregion
export { render };

//# sourceMappingURL=CircleDrawer.fs.js.map