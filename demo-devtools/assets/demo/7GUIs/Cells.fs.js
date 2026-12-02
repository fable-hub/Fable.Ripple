import { defaultOf, disposeSafe, equals, getEnumerator, int32ToString } from "../fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef } from "../fable_modules/fable-library-js.5.28.0/Types.js";
import { getCharAtIndex, printf, split, substring, toText } from "../fable_modules/fable-library-js.5.28.0/String.js";
import { tryParse } from "../fable_modules/fable-library-js.5.28.0/Double.js";
import { getItemFromDict, tryGetValue } from "../fable_modules/fable-library-js.5.28.0/MapUtil.js";
import { fold } from "../fable_modules/fable-library-js.5.28.0/Array.js";
import { ofArray, singleton } from "../fable_modules/fable-library-js.5.28.0/List.js";
import { append, collect, delay, map, singleton as singleton$1, toArray, toList } from "../fable_modules/fable-library-js.5.28.0/Seq.js";
import { rangeChar, rangeDouble } from "../fable_modules/fable-library-js.5.28.0/Range.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../src/Fable.Ripple/Types.fs.js";
import { Signal_computed, Var_create } from "../../src/Fable.Ripple/Api.fs.js";
import { Base_bindProperty } from "../../src/Fable.Ripple.Dom/Base.fs.js";
import { attr_aria_Z384F8060, attr_className_Z721C83C5, attr_ref_7CBEC989, attr_title_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_div_Z714D7FBE, Html_input_Z714D7FBE, Html_p_Z714D7FBE, Html_show_371C7A00, Html_small_Z714D7FBE, Html_span_Z714D7FBE, Html_table_Z714D7FBE, Html_tbody_Z714D7FBE, Html_td_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5, Html_th_Z714D7FBE, Html_th_Z721C83C5, Html_thead_Z714D7FBE, Html_tr_Z714D7FBE } from "../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_blur_41BEA0AA, on_dblClick_2527B487, on_input_41EFD311, on_keyDown_Z3CE1335 } from "../../src/Fable.Ripple.Dom/Events.fs.js";
import { isLetter } from "../fable_modules/fable-library-js.5.28.0/Char.js";
//#region 7GUIs/Cells.fs.js
function render() {
	const cols = toArray(rangeChar("A", "Z"));
	const rows = toArray(rangeDouble(0, 1, 99));
	const keys = toList(delay(() => collect((c) => map((r) => toText(printf("%c%d"))(c)(r), rows), cols)));
	const raw = /* @__PURE__ */ new Map([]);
	const computed = /* @__PURE__ */ new Map([]);
	const editing = Var_create(void 0);
	const enumerator = getEnumerator(keys);
	try {
		while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
			const k = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
			raw.set(k, Var_create(""));
		}
	} finally {
		disposeSafe(enumerator);
	}
	const evalFactor = (f) => {
		const f_1 = f.trim();
		if (f_1 === "") return 0;
		else if (isLetter(f_1[0] ?? getCharAtIndex(f_1, 0))) {
			let matchValue;
			const cell = new FSharpRef(defaultOf());
			matchValue = [tryGetValue(computed, f_1.toLocaleUpperCase(), cell), cell.contents];
			if (matchValue[0]) {
				const c_1 = matchValue[1];
				return c_1();
			} else return 0;
		} else {
			let matchValue_1;
			const cell_1 = new FSharpRef(0);
			matchValue_1 = [tryParse(f_1, 231, cell_1), cell_1.contents];
			if (matchValue_1[0]) return matchValue_1[1];
			else return 0;
		}
	};
	const evalTerm = (t) => fold((acc, f_2) => acc * evalFactor(f_2), 1, split(t, ["*"], void 0, 0));
	const evalFormula = (expr) => {
		let sum = 0;
		let sign = 1;
		let cur = "";
		const flush = () => {
			if (cur.trim() !== "") sum = sum + sign * evalTerm(cur);
			cur = "";
		};
		const enumerator_1 = getEnumerator(expr.split(""));
		try {
			while (enumerator_1["System.Collections.IEnumerator.MoveNext"]()) {
				const ch = enumerator_1["System.Collections.Generic.IEnumerator`1.get_Current"]();
				switch (ch) {
					case "+":
						flush();
						sign = 1;
						break;
					case "-":
						flush();
						sign = -1;
						break;
					default: cur = cur + ch;
				}
			}
		} finally {
			disposeSafe(enumerator_1);
		}
		flush();
		return sum;
	};
	const enumerator_2 = getEnumerator(keys);
	try {
		while (enumerator_2["System.Collections.IEnumerator.MoveNext"]()) {
			const k_1 = enumerator_2["System.Collections.Generic.IEnumerator`1.get_Current"]();
			const cell_3 = Signal_computed(() => {
				const s = Var$1__get_Value(getItemFromDict(raw, k_1)).trim();
				if (s.startsWith("=")) return evalFormula(substring(s, 1));
				else if (s === "") return 0;
				else {
					let matchValue_2;
					const cell_2 = new FSharpRef(0);
					matchValue_2 = [tryParse(s, 231, cell_2), cell_2.contents];
					if (matchValue_2[0]) return matchValue_2[1];
					else return 0;
				}
			});
			computed.set(k_1, () => cell_3.Value);
		}
	} finally {
		disposeSafe(enumerator_2);
	}
	Var$1__set_Value_2B595(getItemFromDict(raw, "A0"), "5");
	Var$1__set_Value_2B595(getItemFromDict(raw, "B0"), "10");
	Var$1__set_Value_2B595(getItemFromDict(raw, "C0"), "=A0+B0");
	Var$1__set_Value_2B595(getItemFromDict(raw, "C1"), "=A0*2");
	Var$1__set_Value_2B595(getItemFromDict(raw, "C2"), "=C0-C1");
	const fmt = (v_2) => {
		if (Number.isNaN(v_2)) return "";
		else if (v_2 === Math.floor(v_2)) return int32ToString(~~v_2);
		else return toText(printf("%.2f"))(v_2);
	};
	const cell_4 = (key) => Html_td_Z714D7FBE(singleton(Html_show_371C7A00(() => equals(Var$1__get_Value(editing), key), () => {
		let s_1;
		return Html_input_Z714D7FBE(ofArray([
			(s_1 = getItemFromDict(raw, key), Base_bindProperty("value", () => s_1.Value || "")),
			attr_aria_Z384F8060("label", key),
			attr_ref_7CBEC989((el) => {
				window.setTimeout(() => {
					el.focus();
				}, 0);
			}),
			on_input_41EFD311((v_3) => {
				Var$1__set_Value_2B595(getItemFromDict(raw, key), v_3);
			}),
			on_keyDown_Z3CE1335((e) => {
				switch (e.key) {
					case "Enter":
					case "Escape":
						Var$1__set_Value_2B595(editing, void 0);
						break;
					default:
				}
			}),
			on_blur_41BEA0AA((_arg) => {
				Var$1__set_Value_2B595(editing, void 0);
			})
		]));
	}, () => Html_span_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("cell-value"),
		attr_title_Z721C83C5("Double-click to edit"),
		on_dblClick_2527B487((_arg_1) => {
			Var$1__set_Value_2B595(editing, key);
		}),
		Html_text_5106B011(() => Var$1__get_Value(getItemFromDict(raw, key)).trim() === "" ? "" : fmt(getItemFromDict(computed, key)()))
	])))));
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("stack"),
		Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_Z721C83C5("Double-click a cell to edit its formula, e.g. =A0+B0 or =A0*2. Edit a referenced cell and only its dependents recompute."))))),
		Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("sheet-scroll"), Html_table_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("sheet"),
			Html_thead_Z714D7FBE(singleton(Html_tr_Z714D7FBE(toList(delay(() => append(singleton$1(Html_th_Z721C83C5("")), delay(() => map((c_2) => Html_th_Z714D7FBE(singleton(Html_text_Z721C83C5(c_2))), cols)))))))),
			Html_tbody_Z714D7FBE(toList(delay(() => map((r_1) => Html_tr_Z714D7FBE(toList(delay(() => append(singleton$1(Html_th_Z714D7FBE(singleton(Html_text_Z721C83C5(int32ToString(r_1))))), delay(() => map((c_3) => cell_4(toText(printf("%c%d"))(c_3)(r_1)), cols)))))), rows))))
		]))]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Cells.fs.js.map