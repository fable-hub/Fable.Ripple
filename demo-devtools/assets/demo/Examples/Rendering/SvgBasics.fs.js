import { float64ToString, printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { max, min } from "../../fable_modules/fable-library-js.5.28.0/Double.js";
import { indexed, item, ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { append, collect, delay, singleton as singleton$1, toList } from "../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_classList_ZA225E0A, attr_className_Z721C83C5, attr_role_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_fragment_Z714D7FBE, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Svg_circle_Z714D7FBE, Svg_g_Z714D7FBE, Svg_line_Z714D7FBE, Svg_rect_Z714D7FBE, Svg_svg_Z714D7FBE, Svg_text_Z714D7FBE, svgAttr_custom_1B55B38A, svgAttr_custom_Z384F8060, svgAttr_cx_Z524259A4, svgAttr_cy_Z524259A4, svgAttr_fill_Z721C83C5, svgAttr_height_Z524259A4, svgAttr_strokeWidth_Z524259A4, svgAttr_stroke_Z721C83C5, svgAttr_viewBox_Z721C83C5, svgAttr_width_Z524259A4, svgAttr_x1_Z524259A4, svgAttr_x2_Z524259A4, svgAttr_x_Z524259A4, svgAttr_y1_Z524259A4, svgAttr_y2_Z524259A4, svgAttr_y_Z524259A4 } from "../../../src/Fable.Ripple.Dom/Svg.fs.js";
import { Try_observe } from "../Components.fs.js";
import { readout } from "../Widgets.fs.js";
//#region Examples/Rendering/SvgBasics.fs.js
function render() {
	const size = Var_create(34);
	const selected = Var_create(-1);
	const bars = ofArray([
		["a", 40],
		["b", 72],
		["c", 28],
		["d", 95],
		["e", 60]
	]);
	return Html_fragment_Z714D7FBE(ofArray([
		Try_observe("Press `Grow` and `Shrink`, then click a bar. SVG elements take the same attributes and events as HTML ones."),
		Html_div_Z714D7FBE(ofArray([
			attr_role_Z721C83C5("group"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg) => {
				Var$1__set_Value_2B595(size, min(60, Var$1__get_Value(size) + 8));
			}), Html_text_Z721C83C5("Grow")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				Var$1__set_Value_2B595(size, max(10, Var$1__get_Value(size) - 8));
			}), Html_text_Z721C83C5("Shrink")])),
			readout("r", () => {
				const arg = Var$1__get_Value(size);
				return toText(printf("%.0f"))(arg);
			}),
			readout("clicked bar", () => Var$1__get_Value(selected) < 0 ? "none" : item(Var$1__get_Value(selected), bars)[0])
		])),
		Svg_svg_Z714D7FBE(ofArray([
			svgAttr_viewBox_Z721C83C5("0 0 300 120"),
			svgAttr_width_Z524259A4(300),
			svgAttr_height_Z524259A4(120),
			attr_className_Z721C83C5("figure"),
			Svg_circle_Z714D7FBE(ofArray([
				svgAttr_cx_Z524259A4(60),
				svgAttr_cy_Z524259A4(60),
				svgAttr_custom_1B55B38A("r", () => float64ToString(Var$1__get_Value(size))),
				attr_className_Z721C83C5("dot")
			])),
			Svg_line_Z714D7FBE(ofArray([
				svgAttr_x1_Z524259A4(10),
				svgAttr_y1_Z524259A4(110),
				svgAttr_x2_Z524259A4(290),
				svgAttr_y2_Z524259A4(110),
				svgAttr_stroke_Z721C83C5("currentColor"),
				svgAttr_strokeWidth_Z524259A4(1)
			])),
			Svg_g_Z714D7FBE(toList(delay(() => collect((matchValue) => {
				const label = matchValue[1][0];
				const i = matchValue[0] | 0;
				const h = matchValue[1][1];
				return append(singleton$1(Svg_rect_Z714D7FBE(ofArray([
					attr_className_Z721C83C5("bar"),
					svgAttr_x_Z524259A4(140 + Math.imul(i, 30) | 0),
					svgAttr_custom_Z384F8060("y", float64ToString(110 - h)),
					svgAttr_width_Z524259A4(20),
					svgAttr_custom_Z384F8060("height", float64ToString(h)),
					attr_classList_ZA225E0A(() => singleton(["is-selected", Var$1__get_Value(selected) === i])),
					on_click_2527B487((_arg_2) => {
						Var$1__set_Value_2B595(selected, i);
					})
				]))), delay(() => singleton$1(Svg_text_Z714D7FBE(ofArray([
					svgAttr_x_Z524259A4(146 + Math.imul(i, 30) | 0),
					svgAttr_y_Z524259A4(118),
					svgAttr_custom_Z384F8060("font-size", "9"),
					svgAttr_fill_Z721C83C5("currentColor"),
					Html_text_Z721C83C5(label)
				])))));
			}, indexed(bars)))))
		]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=SvgBasics.fs.js.map