import { clear, defaultOf, equals, numberHash, structuralHash } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { equalsWith, item } from "../../demo/fable_modules/fable-library-js.5.28.0/Array.js";
import { cons, head, isEmpty, tail } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { choose, filter, map } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { Diagnostics_offMessage, Diagnostics_onCollected } from "../Fable.Ripple/Internal/Diagnostics.fs.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import { distinct } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq2.js";
import { Debug_brief, Debug_enable, Debug_exposeGlobal, Debug_isRecording, Debug_missedWrites, Debug_mute, Debug_node, Debug_onUpdate, Debug_resolveLocations, Debug_setRecording, Debug_sourceNow, Debug_updates, Debug_whenNamesReady } from "../Fable.Ripple/Debug.fs.js";
import { Signal_effect, Signal_untracked } from "../Fable.Ripple/Api.fs.js";
import { altShift, animationFrame, createElement, dock, eventCode, flash, installStyle, keepSelectedRow, listenCapture, loadFlag, onReady, persistFlag, resolveAll, save, sourceText, swallow } from "./Page.fs.js";
import { Html_mount } from "../Fable.Ripple.Dom/Html.fs.js";
import { ThemeModule_attribute, create, nameSoon, resolveUpdate, sourceOf, view, whenNamed } from "./Panel.fs.js";
//#region ../src/Fable.Ripple.Devtools/Devtools.fs.js
var installed = false;
function exposeSource() {
	globalThis.__RIPPLE_DEBUG__ && (globalThis.__RIPPLE_DEBUG__.source = ((id) => {
		let n, n_1, n_2;
		const matchValue = Debug_node(id);
		return matchValue == null ? Promise.resolve(defaultOf()) : (n = matchValue, n.Location !== "") ? (n_1 = matchValue, sourceText(n_1.Location, n_1.Site)) : (n_2 = matchValue, Promise.resolve(n_2.Site));
	}));
}
function resolveLocations() {
	Debug_resolveLocations((locations, reply) => {
		resolveAll(locations, reply);
	});
	Debug_sourceNow(sourceOf);
	Debug_whenNamesReady((reply_1) => {
		Debug_mute(() => {
			whenNamed(reply_1);
		});
	});
}
function mountPanel() {
	Debug_mute(() => {
		installStyle();
		const host = createElement("div");
		host.id = "ripple-devtools";
		document.body.appendChild(host);
		const state = create();
		let scheduled = false;
		let collectedPending = false;
		Diagnostics_onCollected(() => {
			if (!collectedPending) {
				collectedPending = true;
				animationFrame(() => {
					collectedPending = false;
					Debug_mute(() => {
						Var$1__set_Value_2B595(state.Collected, Var$1__get_Value(state.Collected) + 1 | 0);
					});
				});
			}
		});
		const toFlash = [];
		Debug_onUpdate((update) => {
			resolveUpdate(update);
			if (Var$1__Peek(state.Flash) && !update.IsMount && toFlash.length < 2e3) {
				const arr = update.Steps;
				for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
					const step = arr[idx] ?? item(idx, arr);
					if (step.Kind === 2) toFlash.push(step.NodeId);
				}
			}
			if (!scheduled) {
				scheduled = true;
				animationFrame(() => {
					scheduled = false;
					nameSoon();
					if (toFlash.length > 0) {
						flash(distinct(map((b_1) => b_1.Target, filter((b) => !(b.Binding == null), choose(Debug_brief, distinct(toFlash, {
							Equals: (x, y) => x === y,
							GetHashCode: (x) => numberHash(x) | 0
						})))), {
							Equals: equals,
							GetHashCode: (x_1) => structuralHash(x_1) | 0
						}));
						clear(toFlash);
					}
					if (Var$1__Peek(state.Follow)) Var$1__set_Value_2B595(state.Tick, Var$1__get_Value(state.Tick) + 1 | 0);
					else keepSelectedRow(() => {
						Var$1__set_Value_2B595(state.Tick, Var$1__get_Value(state.Tick) + 1 | 0);
					});
				});
			}
		});
		let wasRecording = Debug_isRecording();
		let missedBefore = Debug_missedWrites();
		Signal_effect(() => {
			const paused = !Var$1__get_Value(state.Recording);
			const on = !paused && (Var$1__get_Value(state.Open) ? true : Var$1__get_Value(state.Background));
			Debug_setRecording(on);
			Diagnostics_offMessage(paused ? "[ripple] recording is paused: press Recording in the devtools panel to resume" : "[ripple] recording is off: open the devtools panel, or turn on While closed");
			if (on && !wasRecording) {
				const missed = Debug_missedWrites() - missedBefore | 0;
				if (missed > 0) Signal_untracked(() => {
					let matchValue_1, last, older_1, writes_1, gaps;
					let after;
					const matchValue = Debug_updates();
					if (!equalsWith(equals, matchValue, defaultOf()) && matchValue.length === 0) after = -1;
					else {
						const all = matchValue;
						after = item(all.length - 1 | 0, all).Id;
					}
					Var$1__set_Value_2B595(state.Gaps, (matchValue_1 = Var$1__get_Value(state.Gaps), !isEmpty(matchValue_1) ? (head(matchValue_1)[1] | 0, tail(matchValue_1), last = head(matchValue_1)[0] | 0, last === after) ? (head(matchValue_1)[0] | 0, older_1 = tail(matchValue_1), writes_1 = head(matchValue_1)[1] | 0, cons([after, writes_1 + missed | 0], older_1)) : (gaps = matchValue_1, cons([after, missed], gaps)) : (gaps = matchValue_1, cons([after, missed], gaps))));
					Var$1__set_Value_2B595(state.Tick, Var$1__get_Value(state.Tick) + 1 | 0);
				});
			} else if (!on && wasRecording) missedBefore = Debug_missedWrites() | 0;
			wasRecording = on;
		});
		persistFlag("rdt-open", state.Open);
		persistFlag("rdt-flash", state.Flash);
		persistFlag("rdt-background", state.Background);
		persistFlag("rdt-dock", state.Dock);
		Signal_effect(() => {
			dock(Var$1__get_Value(state.Open) && Var$1__get_Value(state.Dock) ? Var$1__get_Value(state.Height) : 0);
		});
		Signal_effect(() => {
			const theme = ThemeModule_attribute(Var$1__get_Value(state.Theme));
			host.setAttribute("data-theme", theme);
			save("rdt-theme", theme);
		});
		listenCapture("keydown", (event) => {
			if (altShift(event) && eventCode(event) === "KeyD") {
				swallow(event);
				Var$1__set_Value_2B595(state.Open, !Var$1__get_Value(state.Open));
			}
		});
		Html_mount("ripple-devtools", () => view(state, void 0));
		nameSoon();
	});
}
/**
* Enable `Debug` and add the devtools panel to the page. Call it first thing in
* the entry module. Does nothing in a Release build. Alt+Shift+D opens and closes the panel.
*/
function install() {
	if (!installed) {
		installed = true;
		Debug_setRecording(loadFlag("rdt-open") ? true : loadFlag("rdt-background"));
		Debug_enable();
		Debug_exposeGlobal();
		exposeSource();
		resolveLocations();
		if (document.readyState === "loading") onReady(() => {
			mountPanel();
		});
		else mountPanel();
	}
}
//#endregion
export { install };

//# sourceMappingURL=Devtools.fs.js.map