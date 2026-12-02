import { comparePrimitives, disposeSafe, equals, getEnumerator } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { float64ToString, printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { max } from "../../fable_modules/fable-library-js.5.28.0/Double.js";
import { nonSeeded } from "../../fable_modules/fable-library-js.5.28.0/Random.js";
import { find, head, length, map, mapIndexed, max as max$1, ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Signal_batch, Signal_computed, Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_classList_ZA225E0A, attr_className_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_fragment_Z714D7FBE, Html_p_Z714D7FBE, Html_show_Z593B4D6, Html_small_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_mouseEnter_2527B487, on_mouseLeave_2527B487 } from "../../../src/Fable.Ripple.Dom/Events.fs.js";
import { Svg_g_Z714D7FBE, Svg_line_Z714D7FBE, Svg_rect_Z714D7FBE, Svg_svg_Z714D7FBE, Svg_text_Z714D7FBE, svgAttr_custom_1B55B38A, svgAttr_custom_Z384F8060, svgAttr_fill_Z721C83C5, svgAttr_strokeWidth_Z524259A4, svgAttr_stroke_Z721C83C5, svgAttr_viewBox_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Svg.fs.js";
import { Button_action_Z23F5BD83, Button_primary_Z23F5BD83, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { Probe_$ctor_Z721C83C5, Probe__Hit, Probe__Reset, Repaint_$ctor, Repaint__Now, probes, readout } from "../Widgets.fs.js";
//#region Examples/Recipes/SvgChart.fs.js
var Point = class extends Record {
	constructor(Month, Value) {
		super();
		this.Month = Month;
		this.Value = Value;
	}
};
var months = ofArray([
	"jan",
	"feb",
	"mar",
	"apr",
	"may",
	"jun",
	"jul",
	"aug"
]);
var chartWidth = 560;
var chartHeight = 250;
var padding = 30;
var axisY = chartHeight - 44;
var plotHeight = axisY - padding;
function render() {
	const repaint = Repaint_$ctor();
	const scaleHits = Probe_$ctor_Z721C83C5("scale recomputed");
	const rnd = nonSeeded();
	const data = map((m) => new Point(m, Var_create(rnd.Next2(20, 100))), months);
	const hovered = Var_create(void 0);
	const maxValue = Signal_computed(() => {
		Probe__Hit(scaleHits);
		return max(1, max$1(map((p) => Var$1__get_Value(p.Value), data), { Compare: (x, y) => comparePrimitives(x, y) | 0 }));
	});
	const barWidth = (chartWidth - padding * 2) / length(months);
	const randomise = () => {
		Signal_batch(() => {
			const enumerator = getEnumerator(data);
			try {
				while (enumerator["System.Collections.IEnumerator.MoveNext"]()) Var$1__set_Value_2B595(enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]().Value, rnd.Next2(20, 100));
			} finally {
				disposeSafe(enumerator);
			}
		});
		Repaint__Now(repaint);
	};
	const bar = (index, p_2) => {
		const x_1 = padding + index * barWidth;
		return Svg_g_Z714D7FBE(ofArray([
			on_mouseEnter_2527B487((_arg) => {
				Var$1__set_Value_2B595(hovered, p_2.Month);
			}),
			on_mouseLeave_2527B487((_arg_1) => {
				Var$1__set_Value_2B595(hovered, void 0);
			}),
			Svg_rect_Z714D7FBE(ofArray([
				svgAttr_custom_Z384F8060("x", float64ToString(x_1 + 3)),
				svgAttr_custom_Z384F8060("width", float64ToString(barWidth - 6)),
				svgAttr_custom_1B55B38A("y", () => float64ToString(axisY - Var$1__get_Value(p_2.Value) / maxValue.Value * plotHeight)),
				svgAttr_custom_1B55B38A("height", () => float64ToString(Var$1__get_Value(p_2.Value) / maxValue.Value * plotHeight)),
				attr_className_Z721C83C5("bar"),
				attr_classList_ZA225E0A(() => singleton(["is-selected", equals(Var$1__get_Value(hovered), p_2.Month)]))
			])),
			Svg_text_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("axis-label"),
				svgAttr_custom_Z384F8060("x", float64ToString(x_1 + barWidth / 2)),
				svgAttr_custom_Z384F8060("y", float64ToString(232)),
				svgAttr_custom_Z384F8060("text-anchor", "middle"),
				svgAttr_fill_Z721C83C5("currentColor"),
				Html_text_Z721C83C5(p_2.Month)
			]))
		]));
	};
	return Stack_stack(ofArray([
		Try_observe("Press `New data`: eight bars change and the shared scale recomputes once. `Set jan to 100` changes one bar. Hover a bar to read its value."),
		Row_row(ofArray([
			Button_primary_Z23F5BD83("New data", (_arg_2) => {
				randomise();
			}),
			Button_action_Z23F5BD83("Set jan to 100", (_arg_3) => {
				Var$1__set_Value_2B595(head(data).Value, 100);
				Repaint__Now(repaint);
			}),
			Button_action_Z23F5BD83("Reset counter", (_arg_4) => {
				Probe__Reset(scaleHits);
				Repaint__Now(repaint);
			}),
			readout("max", () => {
				const arg = maxValue.Value;
				return toText(printf("%.0f"))(arg);
			}),
			readout("hovered", () => {
				const matchValue = Var$1__get_Value(hovered);
				if (matchValue == null) return "none";
				else return matchValue;
			})
		])),
		probes(repaint, singleton(scaleHits)),
		Svg_svg_Z714D7FBE(ofArray([
			svgAttr_viewBox_Z721C83C5(toText(printf("0 0 %.0f %.0f"))(chartWidth)(chartHeight)),
			attr_className_Z721C83C5("figure"),
			Svg_line_Z714D7FBE(ofArray([
				svgAttr_custom_Z384F8060("x1", float64ToString(padding)),
				svgAttr_custom_Z384F8060("y1", float64ToString(axisY)),
				svgAttr_custom_Z384F8060("x2", float64ToString(chartWidth - padding)),
				svgAttr_custom_Z384F8060("y2", float64ToString(axisY)),
				svgAttr_stroke_Z721C83C5("currentColor"),
				svgAttr_strokeWidth_Z524259A4(1)
			])),
			Html_fragment_Z714D7FBE(mapIndexed(bar, data))
		])),
		Html_show_Z593B4D6(() => Var$1__get_Value(hovered) != null, () => Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_5106B011(() => {
			const matchValue_1 = Var$1__get_Value(hovered);
			if (matchValue_1 == null) return "";
			else {
				const m_2 = matchValue_1;
				const arg_4 = Var$1__get_Value(find((x_2) => x_2.Month === m_2, data).Value);
				return toText(printf("%s = %.0f"))(m_2)(arg_4);
			}
		}))))))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=SvgChart.fs.js.map