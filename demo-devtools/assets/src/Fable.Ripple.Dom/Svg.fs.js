import { int32ToString } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Base_attribute, Base_bindAttribute, Base_createElementNS, Base_svgNamespace } from "./Base.fs.js";
//#region ../src/Fable.Ripple.Dom/Svg.fs.js
/**
* Generic SVG element by tag name.
*/
function Svg_elem(tag, items) {
	return Base_createElementNS(Base_svgNamespace, tag, items);
}
function Svg_svg_Z714D7FBE(items) {
	return Base_createElementNS(Base_svgNamespace, "svg", items);
}
function Svg_g_Z714D7FBE(items) {
	return Base_createElementNS(Base_svgNamespace, "g", items);
}
function Svg_defs_Z714D7FBE(items) {
	return Base_createElementNS(Base_svgNamespace, "defs", items);
}
function Svg_marker_Z714D7FBE(items) {
	return Base_createElementNS(Base_svgNamespace, "marker", items);
}
function Svg_circle_Z714D7FBE(items) {
	return Base_createElementNS(Base_svgNamespace, "circle", items);
}
function Svg_line_Z714D7FBE(items) {
	return Base_createElementNS(Base_svgNamespace, "line", items);
}
function Svg_rect_Z714D7FBE(items) {
	return Base_createElementNS(Base_svgNamespace, "rect", items);
}
function Svg_path_Z714D7FBE(items) {
	return Base_createElementNS(Base_svgNamespace, "path", items);
}
function Svg_text_Z714D7FBE(items) {
	return Base_createElementNS(Base_svgNamespace, "text", items);
}
function svgAttr_x_Z524259A4(v) {
	return Base_attribute("x", int32ToString(v));
}
function svgAttr_y_Z524259A4(v) {
	return Base_attribute("y", int32ToString(v));
}
function svgAttr_x1_Z524259A4(v) {
	return Base_attribute("x1", int32ToString(v));
}
function svgAttr_y1_Z524259A4(v) {
	return Base_attribute("y1", int32ToString(v));
}
function svgAttr_x2_Z524259A4(v) {
	return Base_attribute("x2", int32ToString(v));
}
function svgAttr_y2_Z524259A4(v) {
	return Base_attribute("y2", int32ToString(v));
}
function svgAttr_cx_Z524259A4(v) {
	return Base_attribute("cx", int32ToString(v));
}
function svgAttr_cy_Z524259A4(v) {
	return Base_attribute("cy", int32ToString(v));
}
function svgAttr_width_Z524259A4(v) {
	return Base_attribute("width", int32ToString(v));
}
function svgAttr_height_Z524259A4(v) {
	return Base_attribute("height", int32ToString(v));
}
function svgAttr_viewBox_Z721C83C5(v) {
	return Base_attribute("viewBox", v);
}
function svgAttr_fill_Z721C83C5(v) {
	return Base_attribute("fill", v);
}
function svgAttr_stroke_Z721C83C5(v) {
	return Base_attribute("stroke", v);
}
function svgAttr_strokeWidth_Z524259A4(v) {
	return Base_attribute("stroke-width", int32ToString(v));
}
function svgAttr_custom_Z384F8060(name, v) {
	return Base_attribute(name, v);
}
function svgAttr_custom_1B55B38A(name, f) {
	return Base_bindAttribute(name, f);
}
//#endregion
export { Svg_circle_Z714D7FBE, Svg_defs_Z714D7FBE, Svg_elem, Svg_g_Z714D7FBE, Svg_line_Z714D7FBE, Svg_marker_Z714D7FBE, Svg_path_Z714D7FBE, Svg_rect_Z714D7FBE, Svg_svg_Z714D7FBE, Svg_text_Z714D7FBE, svgAttr_custom_1B55B38A, svgAttr_custom_Z384F8060, svgAttr_cx_Z524259A4, svgAttr_cy_Z524259A4, svgAttr_fill_Z721C83C5, svgAttr_height_Z524259A4, svgAttr_strokeWidth_Z524259A4, svgAttr_stroke_Z721C83C5, svgAttr_viewBox_Z721C83C5, svgAttr_width_Z524259A4, svgAttr_x1_Z524259A4, svgAttr_x2_Z524259A4, svgAttr_x_Z524259A4, svgAttr_y1_Z524259A4, svgAttr_y2_Z524259A4, svgAttr_y_Z524259A4 };

//# sourceMappingURL=Svg.fs.js.map