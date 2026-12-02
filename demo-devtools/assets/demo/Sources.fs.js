import { comparePrimitives, disposeSafe, getEnumerator } from "./fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "./fable_modules/fable-library-js.5.28.0/Types.js";
import { concat, join, replace, split as split$1, substring } from "./fable_modules/fable-library-js.5.28.0/String.js";
import { addToSet } from "./fable_modules/fable-library-js.5.28.0/MapUtil.js";
import { item } from "./fable_modules/fable-library-js.5.28.0/Array.js";
import { cons, empty, fold, head, isEmpty, ofSeq, reverse, skipWhile } from "./fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../src/Fable.Ripple/Types.fs.js";
import { FSharpSet__Contains, ofSeq as ofSeq$1 } from "./fable_modules/fable-library-js.5.28.0/Set.js";
import { Var_create } from "../src/Fable.Ripple/Api.fs.js";
import { add, empty as empty$1, tryFind } from "./fable_modules/fable-library-js.5.28.0/Map.js";
import { entryOf } from "./Catalogue.fs.js";
import { __vitePreload } from "../_virtual/_vite/preload-helper.js";
//#region Sources.fs.js
var sources = /* #__PURE__ */ Object.assign({
	"./7GUIs/Cells.fs": () => __vitePreload(() => import("./7GUIs/Cells.js").then((m) => m["default"]), []),
	"./7GUIs/CircleDrawer.fs": () => __vitePreload(() => import("./7GUIs/CircleDrawer.js").then((m) => m["default"]), []),
	"./7GUIs/Counter.fs": () => __vitePreload(() => import("./7GUIs/Counter.js").then((m) => m["default"]), []),
	"./7GUIs/Crud.fs": () => __vitePreload(() => import("./7GUIs/Crud.js").then((m) => m["default"]), []),
	"./7GUIs/FlightBooker.fs": () => __vitePreload(() => import("./7GUIs/FlightBooker.js").then((m) => m["default"]), []),
	"./7GUIs/TemperatureConverter.fs": () => __vitePreload(() => import("./7GUIs/TemperatureConverter.js").then((m) => m["default"]), []),
	"./7GUIs/Timer.fs": () => __vitePreload(() => import("./7GUIs/Timer.js").then((m) => m["default"]), []),
	"./7GUIs/Todos.fs": () => __vitePreload(() => import("./7GUIs/Todos.js").then((m) => m["default"]), []),
	"./Examples/Components.fs": () => __vitePreload(() => import("./Examples/Components.js").then((m) => m["default"]), []),
	"./Examples/ControlFlow/Fragments.fs": () => __vitePreload(() => import("./Examples/ControlFlow/Fragments.js").then((m) => m["default"]), []),
	"./Examples/ControlFlow/KeyedLists.fs": () => __vitePreload(() => import("./Examples/ControlFlow/KeyedLists.js").then((m) => m["default"]), []),
	"./Examples/ControlFlow/Show.fs": () => __vitePreload(() => import("./Examples/ControlFlow/Show.js").then((m) => m["default"]), []),
	"./Examples/ControlFlow/Switch.fs": () => __vitePreload(() => import("./Examples/ControlFlow/Switch.js").then((m) => m["default"]), []),
	"./Examples/Forms/Conditional.fs": () => __vitePreload(() => import("./Examples/Forms/Conditional.js").then((m) => m["default"]), []),
	"./Examples/Forms/DynamicForm.fs": () => __vitePreload(() => import("./Examples/Forms/DynamicForm.js").then((m) => m["default"]), []),
	"./Examples/Forms/FormList.fs": () => __vitePreload(() => import("./Examples/Forms/FormList.js").then((m) => m["default"]), []),
	"./Examples/Forms/FormState.fs": () => __vitePreload(() => import("./Examples/Forms/FormState.js").then((m) => m["default"]), []),
	"./Examples/Forms/SignUp.fs": () => __vitePreload(() => import("./Examples/Forms/SignUp.js").then((m) => m["default"]), []),
	"./Examples/Forms/Wizard.fs": () => __vitePreload(() => import("./Examples/Forms/Wizard.js").then((m) => m["default"]), []),
	"./Examples/Recipes/ActiveSearch.fs": () => __vitePreload(() => import("./Examples/Recipes/ActiveSearch.js").then((m) => m["default"]), []),
	"./Examples/Recipes/AsyncData.fs": () => __vitePreload(() => import("./Examples/Recipes/AsyncData.js").then((m) => m["default"]), []),
	"./Examples/Recipes/ClickToEdit.fs": () => __vitePreload(() => import("./Examples/Recipes/ClickToEdit.js").then((m) => m["default"]), []),
	"./Examples/Recipes/DragToReorder.fs": () => __vitePreload(() => import("./Examples/Recipes/DragToReorder.js").then((m) => m["default"]), []),
	"./Examples/Recipes/ManyRows.fs": () => __vitePreload(() => import("./Examples/Recipes/ManyRows.js").then((m) => m["default"]), []),
	"./Examples/Recipes/ModalDialog.fs": () => __vitePreload(() => import("./Examples/Recipes/ModalDialog.js").then((m) => m["default"]), []),
	"./Examples/Recipes/SvgChart.fs": () => __vitePreload(() => import("./Examples/Recipes/SvgChart.js").then((m) => m["default"]), []),
	"./Examples/Recipes/Wizard.fs": () => __vitePreload(() => import("./Examples/Recipes/Wizard.js").then((m) => m["default"]), []),
	"./Examples/Rendering/AttributeVsProperty.fs": () => __vitePreload(() => import("./Examples/Rendering/AttributeVsProperty.js").then((m) => m["default"]), []),
	"./Examples/Rendering/Attributes.fs": () => __vitePreload(() => import("./Examples/Rendering/Attributes.js").then((m) => m["default"]), []),
	"./Examples/Rendering/Bindings.fs": () => __vitePreload(() => import("./Examples/Rendering/Bindings.js").then((m) => m["default"]), []),
	"./Examples/Rendering/Classes.fs": () => __vitePreload(() => import("./Examples/Rendering/Classes.js").then((m) => m["default"]), []),
	"./Examples/Rendering/Elements.fs": () => __vitePreload(() => import("./Examples/Rendering/Elements.js").then((m) => m["default"]), []),
	"./Examples/Rendering/Refs.fs": () => __vitePreload(() => import("./Examples/Rendering/Refs.js").then((m) => m["default"]), []),
	"./Examples/Rendering/SvgBasics.fs": () => __vitePreload(() => import("./Examples/Rendering/SvgBasics.js").then((m) => m["default"]), []),
	"./Examples/Routing/HashRouting.fs": () => __vitePreload(() => import("./Examples/Routing/HashRouting.js").then((m) => m["default"]), []),
	"./Examples/Routing/PathParameters.fs": () => __vitePreload(() => import("./Examples/Routing/PathParameters.js").then((m) => m["default"]), []),
	"./Examples/Routing/QueryStrings.fs": () => __vitePreload(() => import("./Examples/Routing/QueryStrings.js").then((m) => m["default"]), []),
	"./Examples/Routing/UrlState.fs": () => __vitePreload(() => import("./Examples/Routing/UrlState.js").then((m) => m["default"]), []),
	"./Examples/Routing/ValuesDialect.fs": () => __vitePreload(() => import("./Examples/Routing/ValuesDialect.js").then((m) => m["default"]), []),
	"./Examples/Schematic.fs": () => __vitePreload(() => import("./Examples/Schematic.js").then((m) => m["default"]), []),
	"./Examples/Signals/AutoTracking.fs": () => __vitePreload(() => import("./Examples/Signals/AutoTracking.js").then((m) => m["default"]), []),
	"./Examples/Signals/Builder.fs": () => __vitePreload(() => import("./Examples/Signals/Builder.js").then((m) => m["default"]), []),
	"./Examples/Signals/Combining.fs": () => __vitePreload(() => import("./Examples/Signals/Combining.js").then((m) => m["default"]), []),
	"./Examples/Signals/Derived.fs": () => __vitePreload(() => import("./Examples/Signals/Derived.js").then((m) => m["default"]), []),
	"./Examples/Signals/Effects.fs": () => __vitePreload(() => import("./Examples/Signals/Effects.js").then((m) => m["default"]), []),
	"./Examples/Signals/Sharing.fs": () => __vitePreload(() => import("./Examples/Signals/Sharing.js").then((m) => m["default"]), []),
	"./Examples/Signals/Sources.fs": () => __vitePreload(() => import("./Examples/Signals/Sources.js").then((m) => m["default"]), []),
	"./Examples/Signals/Untracked.fs": () => __vitePreload(() => import("./Examples/Signals/Untracked.js").then((m) => m["default"]), []),
	"./Examples/UnderTheHood/Batching.fs": () => __vitePreload(() => import("./Examples/UnderTheHood/Batching.js").then((m) => m["default"]), []),
	"./Examples/UnderTheHood/Cleanup.fs": () => __vitePreload(() => import("./Examples/UnderTheHood/Cleanup.js").then((m) => m["default"]), []),
	"./Examples/UnderTheHood/Cutoff.fs": () => __vitePreload(() => import("./Examples/UnderTheHood/Cutoff.js").then((m) => m["default"]), []),
	"./Examples/UnderTheHood/WhenItRuns.fs": () => __vitePreload(() => import("./Examples/UnderTheHood/WhenItRuns.js").then((m) => m["default"]), []),
	"./Examples/Widgets.fs": () => __vitePreload(() => import("./Examples/Widgets.js").then((m) => m["default"]), [])
});
function collapseBlanks(lines) {
	return reverse(skipWhile((line_1) => line_1.trim() === "", fold((acc, line) => {
		let previous;
		const matchValue = line.trim();
		let matchResult;
		if (!isEmpty(acc)) if (matchValue === "") if (previous = head(acc), previous === "") {
			matchResult = 1;
			head(acc);
		} else matchResult = 2;
		else matchResult = 2;
		else if (matchValue === "") matchResult = 0;
		else matchResult = 2;
		switch (matchResult) {
			case 0: return acc;
			case 1: return acc;
			default: return cons(line, acc);
		}
	}, empty(), lines)));
}
var Split = class extends Record {
	constructor(Trimmed, Problems) {
		super();
		this.Trimmed = Trimmed;
		this.Problems = Problems;
	}
};
function split(code) {
	const opened = [];
	const problems = [];
	let skipNext = false;
	let lineNumber = 0;
	const trimmed = [];
	const indentOf = (s) => s.length - s.trimStart().length | 0;
	let justClosed = void 0;
	const arr = split$1(replace(code, "\r\n", "\n"), ["\n"], void 0, 0);
	for (let idx = 0; idx <= (arr.length - 1 | 0); idx++) {
		const raw = arr[idx] ?? item(idx, arr);
		lineNumber = lineNumber + 1 | 0;
		const line = raw.trim();
		switch (line) {
			case "// demo-hide":
				opened.push([lineNumber, indentOf(raw)]);
				break;
			case "// demo-show":
				if (opened.length === 0) problems.push(`line ${lineNumber}: \`// demo-show\` closes nothing`);
				else {
					justClosed = item(opened.length - 1 | 0, opened);
					opened.splice(opened.length - 1 | 0, 1);
				}
				break;
			case "// demo-hide-next-line":
				skipNext = true;
				break;
			default: {
				let matchResult, startIndent_1, startLine_1;
				if (justClosed != null) if (justClosed[0] | 0, justClosed[1] | 0, line !== "") {
					matchResult = 0;
					startIndent_1 = justClosed[1];
					startLine_1 = justClosed[0];
				} else matchResult = 1;
				else matchResult = 1;
				switch (matchResult) {
					case 0:
						if (opened.length === 0 && indentOf(raw) > startIndent_1) problems.push(`line ${startLine_1}: block ends mid-expression, so line ${lineNumber} is left stranded`);
						justClosed = void 0;
						break;
				}
				const trailing = line.endsWith("// demo-hide-line");
				const cleaned = trailing ? substring(raw, 0, raw.lastIndexOf("// demo-hide-line")).trimEnd() : raw;
				if (!((opened.length > 0 ? true : skipNext) ? true : trailing)) trimmed.push(cleaned);
				skipNext = false;
			}
		}
	}
	let enumerator = getEnumerator(opened);
	try {
		while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
			const startLine_2 = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]()[0] | 0;
			problems.push(`line ${startLine_2}: \`// demo-hide\` is never closed, so every line below it is hidden`);
		}
	} finally {
		disposeSafe(enumerator);
	}
	const join$1 = (lines) => join("\n", collapseBlanks(ofSeq(lines)));
	return new Split(join$1(trimmed), ofSeq(problems));
}
/**
* A listing, ready to inject.
*/
var Listing = class extends Record {
	constructor(Name, Text$) {
		super();
		this.Name = Name;
		this.Text = Text$;
	}
};
var ready = Var_create(empty$1({ Compare: (x, y) => comparePrimitives(x, y) | 0 }));
var pending = /* @__PURE__ */ new Set([]);
function beginLoad(path, name) {
	let pr_1, pr;
	if (!pending.has(path)) {
		addToSet(path, pending);
		const loader = sources[path];
		if (loader == null) console.warn("No source for " + path + " - restart the dev server if that file was added after it started.");
		else pr_1 = (pr = loader(), pr.then((code) => {
			const parts = split(code.trimEnd());
			const enumerator = getEnumerator(parts.Problems);
			try {
				while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
					const problem = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
					console.error(concat(path, " - ", problem));
				}
			} finally {
				disposeSafe(enumerator);
			}
			Var$1__set_Value_2B595(ready, add(path, new Listing(name, parts.Trimmed), Var$1__Peek(ready)));
		})), pr_1.catch((error) => {
			console.warn("Could not load " + path + ": " + error.message);
		});
	}
}
/**
* Put text on the clipboard. Not in Fable's DOM bindings, so one line of
* interop - the same shape as `performance.now()` in the Recipes examples.
* 
* Guarded, and that is the load-bearing part: `navigator.clipboard` is
* UNDEFINED outside a secure context - plain HTTP on a LAN address, which is
* exactly how `--watch` serves with `host: true`. Reading `.writeText` off
* undefined throws synchronously instead of rejecting, which would sail past
* a `Promise.catch` and leave the button claiming success. The guard turns
* every failure into a rejection, so one handler covers them all.
*/
function copyToClipboard(text) {
	return navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject(/* @__PURE__ */ new Error("clipboard unavailable"));
}
var withoutListing = ofSeq$1(["./Examples/Signals/Builder.fs"], { Compare: (x, y) => comparePrimitives(x, y) | 0 });
/**
* The listing for a route.
* 
* `None` means either "this route has no listing" (the home page) or "not
* loaded yet" - and the second resolves itself, because the read of `ready`
* below subscribes the caller to the load.
*/
function listingForRoute(route) {
	let option_3;
	const option_1 = entryOf(route);
	option_3 = option_1 != null ? !FSharpSet__Contains(withoutListing, option_1.Source) ? option_1 : void 0 : void 0;
	if (option_3 != null) {
		const e_1 = option_3;
		const name = substring(e_1.Source, e_1.Source.lastIndexOf("/") + 1 | 0);
		const matchValue = tryFind(e_1.Source, Var$1__get_Value(ready));
		if (matchValue == null) {
			beginLoad(e_1.Source, name);
			return;
		} else return matchValue;
	} else return;
}
/**
* The listing to show right now: (file name, source).
*/
function sourceForRoute(route) {
	let listing;
	const option_1 = listingForRoute(route);
	if (option_1 != null) return listing = option_1, [listing.Name, listing.Text];
	else return;
}
//#endregion
export { Listing, copyToClipboard, listingForRoute, sourceForRoute };

//# sourceMappingURL=Sources.fs.js.map