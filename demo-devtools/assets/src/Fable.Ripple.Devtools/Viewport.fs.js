import { defaultOf } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../demo/fable_modules/fable-library-js.5.28.0/String.js";
import { max, min } from "../../demo/fable_modules/fable-library-js.5.28.0/Double.js";
import { Var$1__Peek, Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import { Var_create } from "../Fable.Ripple/Api.fs.js";
//#region ../src/Fable.Ripple.Devtools/Viewport.fs.js
var View = class extends Record {
	constructor(X, Y, Scale, Auto, CentredOn) {
		super();
		this.X = X;
		this.Y = Y;
		this.Scale = Scale;
		this.Auto = Auto;
		this.CentredOn = CentredOn | 0;
	}
};
function create() {
	return new View(0, 0, Var_create(1), true, -1);
}
var minScale = .2;
var maxScale = 2;
function clampScale(k) {
	return max(minScale, min(maxScale, k));
}
var Surface = class {
	constructor(view, width, height, focus) {
		this.view = view;
		this.width = width;
		this.height = height;
		this.focus = focus;
		this.container = defaultOf();
		this.content = defaultOf();
		this.observer = defaultOf();
		this.placed = false;
		this.dragging = false;
		this.lastX = 0;
		this.lastY = 0;
	}
};
function Surface_$ctor_Z61081DF(view, width, height, focus) {
	return new Surface(view, width, height, focus);
}
function Surface__Container_4EA22CA3(_, element) {
	_.container = element;
	_.container.addEventListener("wheel", (event) => {
		Surface__onWheel_7DAAB58C(_, event);
	}, { passive: false });
	_.container.addEventListener("pointerdown", (event_1) => {
		Surface__onPointerDown_7DAAB58C(_, event_1);
	});
	_.container.addEventListener("pointermove", (event_2) => {
		Surface__onPointerMove_7DAAB58C(_, event_2);
	});
	_.container.addEventListener("pointerup", (event_3) => {
		Surface__onPointerUp_7DAAB58C(_, event_3);
	});
	_.container.addEventListener("pointercancel", (event_4) => {
		Surface__onPointerUp_7DAAB58C(_, event_4);
	});
	_.observer = new ResizeObserver((_arg, _arg_1) => {
		if (_.view.Auto ? true : !_.placed) {
			_.placed = true;
			Surface__place(_);
		}
	});
	_.observer.observe(_.container);
}
function Surface__Content_4EA22CA3(_, element) {
	_.content = element;
	Surface__apply(_);
}
function Surface__ZoomBy_5E38073B(_, factor) {
	if (!(_.container == null)) Surface__zoomAt(_, factor, _.container.clientWidth / 2, _.container.clientHeight / 2);
}
function Surface__Reset(_) {
	_.view.Auto = false;
	_.view.X = 0;
	_.view.Y = 0;
	Var$1__set_Value_2B595(_.view.Scale, 1);
	Surface__apply(_);
}
function Surface__Fit(_) {
	_.view.Auto = true;
	Surface__place(_);
}
function Surface__Dispose(_) {
	if (!(_.observer == null)) _.observer.disconnect();
}
function Surface__apply(this$) {
	let arg, arg_1, arg_2;
	if (!(this$.content == null)) this$.content.style.transform = (arg = this$.view.X, arg_1 = this$.view.Y, arg_2 = Var$1__Peek(this$.view.Scale), toText(printf("translate(%.1fpx, %.1fpx) scale(%.3f)"))(arg)(arg_1)(arg_2));
}
function Surface__place(this$) {
	let id;
	if (!(this$.container == null)) {
		const vw = this$.container.clientWidth;
		const vh = this$.container.clientHeight;
		if (this$.view.Auto) {
			const vh_1 = max(1, vh - 44);
			const k = clampScale(min(1, min(vw / this$.width, vh_1 / this$.height)));
			Var$1__set_Value_2B595(this$.view.Scale, k);
			if (k < 1) {
				this$.view.X = max(0, (vw - this$.width * k) / 2);
				this$.view.Y = max(0, (vh_1 - this$.height * k) / 2);
			} else {
				this$.view.X = 0;
				this$.view.Y = 0;
			}
		} else {
			const matchValue = this$.focus;
			let matchResult, fx_1, fy_1, id_1;
			if (matchValue != null) if (id = matchValue[0] | 0, matchValue[2], matchValue[1], id !== this$.view.CentredOn) {
				matchResult = 0;
				fx_1 = matchValue[1];
				fy_1 = matchValue[2];
				id_1 = matchValue[0];
			} else matchResult = 1;
			else matchResult = 1;
			switch (matchResult) {
				case 0: {
					const k_1 = Var$1__Peek(this$.view.Scale);
					this$.view.X = vw / 2 - fx_1 * k_1;
					this$.view.Y = vh / 2 - fy_1 * k_1;
					this$.view.CentredOn = id_1 | 0;
					break;
				}
			}
		}
		Surface__apply(this$);
	}
}
function Surface__zoomAt(this$, factor, cx, cy) {
	const k = Var$1__Peek(this$.view.Scale);
	const next = clampScale(k * factor);
	this$.view.X = cx - (cx - this$.view.X) * next / k;
	this$.view.Y = cy - (cy - this$.view.Y) * next / k;
	this$.view.Auto = false;
	Var$1__set_Value_2B595(this$.view.Scale, next);
	Surface__apply(this$);
}
function Surface__panBy(this$, dx, dy) {
	this$.view.X = this$.view.X + dx;
	this$.view.Y = this$.view.Y + dy;
	this$.view.Auto = false;
	Surface__apply(this$);
}
function Surface__onWheel_7DAAB58C(this$, event) {
	const wheel = event;
	event.preventDefault();
	if (wheel.ctrlKey ? true : wheel.metaKey) {
		const rect = this$.container.getBoundingClientRect();
		const delta = max(-100, min(100, wheel.deltaY));
		Surface__zoomAt(this$, Math.exp(-delta * .002), wheel.clientX - rect.left, wheel.clientY - rect.top);
	} else Surface__panBy(this$, -wheel.deltaX, -wheel.deltaY);
}
function Surface__onPointerDown_7DAAB58C(this$, event) {
	const pointer = event;
	const target = event.target;
	if (pointer.button === 0 && target.closest(".rdt-box, .rdt-zoom") == null) {
		this$.dragging = true;
		this$.lastX = pointer.clientX;
		this$.lastY = pointer.clientY;
		this$.container.setPointerCapture(pointer.pointerId);
		this$.container.classList.add("rdt-grabbing");
	}
}
function Surface__onPointerMove_7DAAB58C(this$, event) {
	if (this$.dragging) {
		const pointer = event;
		Surface__panBy(this$, pointer.clientX - this$.lastX, pointer.clientY - this$.lastY);
		this$.lastX = pointer.clientX;
		this$.lastY = pointer.clientY;
	}
}
function Surface__onPointerUp_7DAAB58C(this$, event) {
	if (this$.dragging) {
		this$.dragging = false;
		this$.container.releasePointerCapture(event.pointerId);
		this$.container.classList.remove("rdt-grabbing");
	}
}
//#endregion
export { Surface, Surface_$ctor_Z61081DF, Surface__Container_4EA22CA3, Surface__Content_4EA22CA3, Surface__Dispose, Surface__Fit, Surface__Reset, Surface__ZoomBy_5E38073B, Surface__apply, Surface__onPointerDown_7DAAB58C, Surface__onPointerMove_7DAAB58C, Surface__onPointerUp_7DAAB58C, Surface__onWheel_7DAAB58C, Surface__panBy, Surface__place, Surface__zoomAt, View, create };

//# sourceMappingURL=Viewport.fs.js.map