import { equals } from "./fable_modules/fable-library-js.5.28.0/Util.js";
import { Record, Union } from "./fable_modules/fable-library-js.5.28.0/Types.js";
import { collect, exists, head, ofArray, tryFind } from "./fable_modules/fable-library-js.5.28.0/List.js";
import { ProductQueryModule_empty, render } from "./Examples/Routing/UrlState.fs.js";
import { render as render$1 } from "./Examples/Signals/Sources.fs.js";
import { render as render$2 } from "./Examples/Signals/Derived.fs.js";
import { render as render$3 } from "./Examples/Signals/Combining.fs.js";
import { render as render$4 } from "./Examples/Signals/Builder.fs.js";
import { render as render$5 } from "./Examples/Signals/AutoTracking.fs.js";
import { render as render$6 } from "./Examples/Signals/Untracked.fs.js";
import { render as render$7 } from "./Examples/Signals/Effects.fs.js";
import { render as render$8 } from "./Examples/Signals/Sharing.fs.js";
import { render as render$9 } from "./Examples/Rendering/Elements.fs.js";
import { render as render$10 } from "./Examples/Rendering/Attributes.fs.js";
import { render as render$11 } from "./Examples/Rendering/Classes.fs.js";
import { render as render$12 } from "./Examples/Rendering/Bindings.fs.js";
import { render as render$13 } from "./Examples/Rendering/AttributeVsProperty.fs.js";
import { render as render$14 } from "./Examples/Rendering/Refs.fs.js";
import { render as render$15 } from "./Examples/Rendering/SvgBasics.fs.js";
import { render as render$16 } from "./Examples/ControlFlow/Show.fs.js";
import { render as render$17 } from "./Examples/ControlFlow/Switch.fs.js";
import { render as render$18 } from "./Examples/ControlFlow/KeyedLists.fs.js";
import { render as render$19 } from "./Examples/ControlFlow/Fragments.fs.js";
import { render as render$20 } from "./Examples/Routing/HashRouting.fs.js";
import { render as render$21 } from "./Examples/Routing/PathParameters.fs.js";
import { render as render$22 } from "./Examples/Routing/QueryStrings.fs.js";
import { render as render$23 } from "./Examples/Routing/ValuesDialect.fs.js";
import { render as render$24 } from "./Examples/UnderTheHood/WhenItRuns.fs.js";
import { render as render$25 } from "./Examples/UnderTheHood/Batching.fs.js";
import { render as render$26 } from "./Examples/UnderTheHood/Cutoff.fs.js";
import { render as render$27 } from "./Examples/UnderTheHood/Cleanup.fs.js";
import { render as render$28 } from "./Examples/Recipes/AsyncData.fs.js";
import { render as render$29 } from "./Examples/Recipes/ActiveSearch.fs.js";
import { render as render$30 } from "./Examples/Recipes/ClickToEdit.fs.js";
import { render as render$31 } from "./Examples/Recipes/ModalDialog.fs.js";
import { render as render$32 } from "./Examples/Recipes/Wizard.fs.js";
import { render as render$33 } from "./Examples/Recipes/DragToReorder.fs.js";
import { render as render$34 } from "./Examples/Recipes/SvgChart.fs.js";
import { render as render$35 } from "./Examples/Recipes/ManyRows.fs.js";
import { render as render$36 } from "./Examples/Forms/SignUp.fs.js";
import { render as render$37 } from "./Examples/Forms/DynamicForm.fs.js";
import { render as render$38 } from "./Examples/Forms/FormList.fs.js";
import { render as render$39 } from "./Examples/Forms/Conditional.fs.js";
import { render as render$40 } from "./Examples/Forms/Wizard.fs.js";
import { render as render$41 } from "./Examples/Forms/FormState.fs.js";
import { render as render$42 } from "./7GUIs/Counter.fs.js";
import { render as render$43 } from "./7GUIs/TemperatureConverter.fs.js";
import { render as render$44 } from "./7GUIs/FlightBooker.fs.js";
import { render as render$45 } from "./7GUIs/Timer.fs.js";
import { render as render$46 } from "./7GUIs/Crud.fs.js";
import { render as render$47 } from "./7GUIs/CircleDrawer.fs.js";
import { render as render$48 } from "./7GUIs/Cells.fs.js";
import { render as render$49 } from "./7GUIs/Todos.fs.js";
//#region Catalogue.fs.js
var SignalsExample = class SignalsExample extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Sources",
			"Derived",
			"AutoTracking",
			"Combining",
			"Builder",
			"Effects",
			"Sharing",
			"Untracked"
		];
	}
	static Sources = new SignalsExample(0, []);
	static Derived = new SignalsExample(1, []);
	static AutoTracking = new SignalsExample(2, []);
	static Combining = new SignalsExample(3, []);
	static Builder = new SignalsExample(4, []);
	static Effects = new SignalsExample(5, []);
	static Sharing = new SignalsExample(6, []);
	static Untracked = new SignalsExample(7, []);
};
var RenderingExample = class RenderingExample extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Elements",
			"Attributes",
			"Classes",
			"Bindings",
			"AttributeVsProperty",
			"Refs",
			"Svg"
		];
	}
	static Elements = new RenderingExample(0, []);
	static Attributes = new RenderingExample(1, []);
	static Classes = new RenderingExample(2, []);
	static Bindings = new RenderingExample(3, []);
	static AttributeVsProperty = new RenderingExample(4, []);
	static Refs = new RenderingExample(5, []);
	static Svg = new RenderingExample(6, []);
};
var ControlFlowExample = class ControlFlowExample extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Show",
			"Fragments",
			"Switch",
			"KeyedLists"
		];
	}
	static Show = new ControlFlowExample(0, []);
	static Fragments = new ControlFlowExample(1, []);
	static Switch = new ControlFlowExample(2, []);
	static KeyedLists = new ControlFlowExample(3, []);
};
var RoutingExample = class RoutingExample extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"HashRouting",
			"PathParameters",
			"QueryStrings",
			"ValuesDialect",
			"UrlState"
		];
	}
	static HashRouting = new RoutingExample(0, []);
	static PathParameters = new RoutingExample(1, []);
	static QueryStrings = new RoutingExample(2, []);
	static ValuesDialect = new RoutingExample(3, []);
};
var UnderTheHoodExample = class UnderTheHoodExample extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Cutoff",
			"WhenItRuns",
			"Batching",
			"Cleanup"
		];
	}
	static Cutoff = new UnderTheHoodExample(0, []);
	static WhenItRuns = new UnderTheHoodExample(1, []);
	static Batching = new UnderTheHoodExample(2, []);
	static Cleanup = new UnderTheHoodExample(3, []);
};
var RecipeExample = class RecipeExample extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"AsyncData",
			"ClickToEdit",
			"ActiveSearch",
			"ModalDialog",
			"DragToReorder",
			"ManyRows",
			"SvgChart",
			"Wizard"
		];
	}
	static AsyncData = new RecipeExample(0, []);
	static ClickToEdit = new RecipeExample(1, []);
	static ActiveSearch = new RecipeExample(2, []);
	static ModalDialog = new RecipeExample(3, []);
	static DragToReorder = new RecipeExample(4, []);
	static ManyRows = new RecipeExample(5, []);
	static SvgChart = new RecipeExample(6, []);
	static Wizard = new RecipeExample(7, []);
};
var FormsExample = class FormsExample extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"SignUp",
			"DynamicForm",
			"FormList",
			"Conditional",
			"Wizard",
			"FormState"
		];
	}
	static SignUp = new FormsExample(0, []);
	static DynamicForm = new FormsExample(1, []);
	static FormList = new FormsExample(2, []);
	static Conditional = new FormsExample(3, []);
	static Wizard = new FormsExample(4, []);
	static FormState = new FormsExample(5, []);
};
var SevenGUIsExample = class SevenGUIsExample extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Counter",
			"Temperature",
			"FlightBooker",
			"Timer",
			"Crud",
			"CircleDrawer",
			"Cells",
			"Todos"
		];
	}
	static Counter = new SevenGUIsExample(0, []);
	static Temperature = new SevenGUIsExample(1, []);
	static FlightBooker = new SevenGUIsExample(2, []);
	static Timer = new SevenGUIsExample(3, []);
	static Crud = new SevenGUIsExample(4, []);
	static CircleDrawer = new SevenGUIsExample(5, []);
	static Cells = new SevenGUIsExample(6, []);
	static Todos = new SevenGUIsExample(7, []);
};
var Route = class Route extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"Home",
			"Examples",
			"Signals",
			"Rendering",
			"ControlFlow",
			"Routing",
			"UnderTheHood",
			"Recipes",
			"Forms",
			"SevenGUIs"
		];
	}
	static Home = new Route(0, []);
	static Examples = new Route(1, []);
};
/**
* One example: its route, what it teaches, how to render it, and where its
* source lives (the key into the `import.meta.glob` in Sources.fs).
*/
var Entry = class extends Record {
	constructor(Route, Slug, Title, Description, View, Source) {
		super();
		this.Route = Route;
		this.Slug = Slug;
		this.Title = Title;
		this.Description = Description;
		this.View = View;
		this.Source = Source;
	}
};
var Section = class extends Record {
	constructor(Slug, Title, Entries) {
		super();
		this.Slug = Slug;
		this.Title = Title;
		this.Entries = Entries;
	}
};
function entry(route, slug, title, description, view, source) {
	return new Entry(route, slug, title, description, view, source);
}
var catalogue = ofArray([
	new Section("signals", "Signals", ofArray([
		entry(new Route(2, [SignalsExample.Sources]), "sources", "Sources", "A Var holds a value you can change. A change re-runs only what reads it.", render$1, "./Examples/Signals/Sources.fs"),
		entry(new Route(2, [SignalsExample.Derived]), "derived", "Derived values", "A value built from other signals is computed once, however many places read it.", render$2, "./Examples/Signals/Derived.fs"),
		entry(new Route(2, [SignalsExample.Combining]), "combining", "Combining signals", "map2 and map3 build one value from several signals.", render$3, "./Examples/Signals/Combining.fs"),
		entry(new Route(2, [SignalsExample.Builder]), "builder", "The signal {\xA0} builder", "let! and and! combine signals without nesting maps.", render$4, "./Examples/Signals/Builder.fs"),
		entry(new Route(2, [SignalsExample.AutoTracking]), "auto-tracking", "Automatic dependencies", "A computation depends on whatever it read the last time it ran. There is nothing to declare.", render$5, "./Examples/Signals/AutoTracking.fs"),
		entry(new Route(2, [SignalsExample.Untracked]), "untracked", "Reading without subscribing", "Peek and Signal.untracked read a value without depending on it.", render$6, "./Examples/Signals/Untracked.fs"),
		entry(new Route(2, [SignalsExample.Effects]), "effects", "Effects", "Run code when signals change, and stop it by disposing it.", render$7, "./Examples/Signals/Effects.fs"),
		entry(new Route(2, [SignalsExample.Sharing]), "sharing", "Sharing state", "A Var in a module is shared by every page that reads it.", render$8, "./Examples/Signals/Sharing.fs")
	])),
	new Section("rendering", "Rendering", ofArray([
		entry(new Route(3, [RenderingExample.Elements]), "elements", "Elements and text", "One list per element holds its attributes, events and children.", render$9, "./Examples/Rendering/Elements.fs"),
		entry(new Route(3, [RenderingExample.Attributes]), "attributes", "Reactive attributes", "An attribute takes a value, a function or a signal, and updates itself.", render$10, "./Examples/Rendering/Attributes.fs"),
		entry(new Route(3, [RenderingExample.Classes]), "classes", "Classes", "Toggle one class without touching the others.", render$11, "./Examples/Rendering/Classes.fs"),
		entry(new Route(3, [RenderingExample.Bindings]), "bindings", "Two-way bindings", "bindValue and bindChecked keep a field and a Var in step.", render$12, "./Examples/Rendering/Bindings.fs"),
		entry(new Route(3, [RenderingExample.AttributeVsProperty]), "attribute-vs-property", "Attribute vs property", "Why a value set as an attribute stops updating once the user types.", render$13, "./Examples/Rendering/AttributeVsProperty.fs"),
		entry(new Route(3, [RenderingExample.Refs]), "refs", "Refs", "attr.ref gets the element before it is on the page, so focusing and measuring wait a tick.", render$14, "./Examples/Rendering/Refs.fs"),
		entry(new Route(3, [RenderingExample.Svg]), "svg", "SVG", "SVG elements mix with HTML in the same list.", render$15, "./Examples/Rendering/SvgBasics.fs")
	])),
	new Section("control-flow", "Control Flow", ofArray([
		entry(new Route(4, [ControlFlowExample.Show]), "show", "Html.show", "A branch is built when it appears and destroyed when it goes.", render$16, "./Examples/ControlFlow/Show.fs"),
		entry(new Route(4, [ControlFlowExample.Switch]), "switch", "Html.switch", "Switch views on one signal without losing what the user typed.", render$17, "./Examples/ControlFlow/Switch.fs"),
		entry(new Route(4, [ControlFlowExample.KeyedLists]), "keyed-lists", "Keyed lists", "Rows are moved, not rebuilt, so each one keeps its own state.", render$18, "./Examples/ControlFlow/KeyedLists.fs"),
		entry(new Route(4, [ControlFlowExample.Fragments]), "fragments", "Fragments", "Add several children without a wrapper element, and adopt nodes built elsewhere.", render$19, "./Examples/ControlFlow/Fragments.fs")
	])),
	new Section("routing", "Routing and URLs", ofArray([
		entry(new Route(5, [RoutingExample.HashRouting]), "hash-routing", "Hash routing", "One list of codecs reads the address bar and builds every link.", render$20, "./Examples/Routing/HashRouting.fs"),
		entry(new Route(5, [RoutingExample.PathParameters]), "path-parameters", "Path parameters", "Typed segments, and errors that say which part did not match.", render$21, "./Examples/Routing/PathParameters.fs"),
		entry(new Route(5, [RoutingExample.QueryStrings]), "query-strings", "Query strings", "Required, optional, flag and repeated query parameters.", render$22, "./Examples/Routing/QueryStrings.fs"),
		entry(new Route(5, [RoutingExample.ValuesDialect]), "values-dialect", "The Values dialect", "Route codecs built from named fields instead of positions.", render$23, "./Examples/Routing/ValuesDialect.fs"),
		entry(new Route(5, [new RoutingExample(4, [ProductQueryModule_empty])]), "url-state", "State in the URL", "Search, page and sort live in the query string, so reload and Back just work.", render, "./Examples/Routing/UrlState.fs")
	])),
	new Section("under-the-hood", "Under the Hood", ofArray([
		entry(new Route(6, [UnderTheHoodExample.WhenItRuns]), "when-it-runs", "When computations run", "A derived value waits for its first read, and a write applies immediately.", render$24, "./Examples/UnderTheHood/WhenItRuns.fs"),
		entry(new Route(6, [UnderTheHoodExample.Batching]), "batching", "Batching", "Several writes, one update: automatic in event handlers, Signal.batch everywhere else.", render$25, "./Examples/UnderTheHood/Batching.fs"),
		entry(new Route(6, [UnderTheHoodExample.Cutoff]), "cutoff", "Equality cutoff", "When a value recomputes to the same result, nothing after it runs.", render$26, "./Examples/UnderTheHood/Cutoff.fs"),
		entry(new Route(6, [UnderTheHoodExample.Cleanup]), "cleanup", "Cleanup is automatic", "A timer started in a row stops when the row goes.", render$27, "./Examples/UnderTheHood/Cleanup.fs")
	])),
	new Section("recipes", "Recipes", ofArray([
		entry(new Route(7, [RecipeExample.AsyncData]), "async-data", "Async data", "Loading, success and error states, and ignoring responses that arrive too late.", render$28, "./Examples/Recipes/AsyncData.fs"),
		entry(new Route(7, [RecipeExample.ActiveSearch]), "active-search", "Active search", "Search as you type, with a hand-written debounce.", render$29, "./Examples/Recipes/ActiveSearch.fs"),
		entry(new Route(7, [RecipeExample.ClickToEdit]), "click-to-edit", "Click to edit", "Show a value, edit it in place, then save or cancel.", render$30, "./Examples/Recipes/ClickToEdit.fs"),
		entry(new Route(7, [RecipeExample.ModalDialog]), "modal-dialog", "Modal dialog", "The native dialog element, with Escape and focus return built in.", render$31, "./Examples/Recipes/ModalDialog.fs"),
		entry(new Route(7, [RecipeExample.Wizard]), "wizard", "Multi-step form", "Steps, validation, and answers that survive going back.", render$32, "./Examples/Recipes/Wizard.fs"),
		entry(new Route(7, [RecipeExample.DragToReorder]), "drag-to-reorder", "Drag to reorder", "Drag rows in a keyed list, and their state moves with them.", render$33, "./Examples/Recipes/DragToReorder.fs"),
		entry(new Route(7, [RecipeExample.SvgChart]), "svg-chart", "SVG chart", "Bars, a shared scale and a tooltip, all derived from the data.", render$34, "./Examples/Recipes/SvgChart.fs"),
		entry(new Route(7, [RecipeExample.ManyRows]), "many-rows", "1,000 and 10,000 rows", "The js-framework-benchmark operations, timed on the page.", render$35, "./Examples/Recipes/ManyRows.fs")
	])),
	new Section("forms", "Forms", ofArray([
		entry(new Route(8, [FormsExample.SignUp]), "sign-up", "Sign up", "One Var per field, typed output, a cross-field check and an async one.", render$36, "./Examples/Forms/SignUp.fs"),
		entry(new Route(8, [FormsExample.DynamicForm]), "dynamic-form", "Dynamic form", "andThen builds the rest of the form from a field's value.", render$37, "./Examples/Forms/DynamicForm.fs"),
		entry(new Route(8, [FormsExample.FormList]), "form-list", "Form list", "A list of sub-forms: add, remove, keyed rows that keep their text.", render$38, "./Examples/Forms/FormList.fs"),
		entry(new Route(8, [FormsExample.Conditional]), "conditional", "Conditional fields", "showIf and disableIf follow a signal; a hidden field keeps its value.", render$39, "./Examples/Forms/Conditional.fs"),
		entry(new Route(8, [FormsExample.Wizard]), "wizard", "Wizard", "Typed steps, one of them conditional, validated one at a time.", render$40, "./Examples/Forms/Wizard.fs"),
		entry(new Route(8, [FormsExample.FormState]), "form-state", "Dirty, reset, commit, load", "Every field remembers its baseline; the buttons follow isDirty.", render$41, "./Examples/Forms/FormState.fs")
	])),
	new Section("seven-guis", "7GUIs", ofArray([
		entry(new Route(9, [SevenGUIsExample.Counter]), "counter", "Counter", "The smallest reactive app: a value and a button that changes it.", render$42, "./7GUIs/Counter.fs"),
		entry(new Route(9, [SevenGUIsExample.Temperature]), "temperature", "Temperature Converter", "Two fields that convert into each other, each validating its own input.", render$43, "./7GUIs/TemperatureConverter.fs"),
		entry(new Route(9, [SevenGUIsExample.FlightBooker]), "flight-booker", "Flight Booker", "The form decides which flights can be booked.", render$44, "./7GUIs/FlightBooker.fs"),
		entry(new Route(9, [SevenGUIsExample.Timer]), "timer", "Timer", "A progress gauge driven by a timer that stops when you leave.", render$45, "./7GUIs/Timer.fs"),
		entry(new Route(9, [SevenGUIsExample.Crud]), "crud", "CRUD", "Create, update and delete people in a filtered list.", render$46, "./7GUIs/Crud.fs"),
		entry(new Route(9, [SevenGUIsExample.CircleDrawer]), "circle-drawer", "Circle Drawer", "Undo and redo, hover selection, a right-click menu and a dialog.", render$47, "./7GUIs/CircleDrawer.fs"),
		entry(new Route(9, [SevenGUIsExample.Cells]), "cells", "Cells", "A 100 by 26 spreadsheet where every formula is a derived value.", render$48, "./7GUIs/Cells.fs"),
		entry(new Route(9, [SevenGUIsExample.Todos]), "todos", "Todos", "TodoMVC: add, edit, complete and filter todos.", render$49, "./7GUIs/Todos.fs")
	]))
]);
var all = collect((s) => s.Entries, catalogue);
var firstRoute = head(head(catalogue).Entries).Route;
/**
* A route with any per-example payload stripped back to its default, so it can
* be looked up in the catalogue. Only the URL-state example carries one: its
* query string is part of its route, and every distinct query would otherwise
* be a route the catalogue has never heard of.
*/
function canonical(route) {
	let matchResult, other;
	if (route.tag === 5) if (route.fields[0].tag === 4) matchResult = 0;
	else {
		matchResult = 1;
		other = route;
	}
	else {
		matchResult = 1;
		other = route;
	}
	switch (matchResult) {
		case 0: return new Route(5, [new RoutingExample(4, [ProductQueryModule_empty])]);
		default: return other;
	}
}
function entryOf(route) {
	const key = canonical(route);
	return tryFind((e) => equals(e.Route, key), all);
}
function sectionOf(route) {
	const key = canonical(route);
	return tryFind((s) => exists((e) => equals(e.Route, key), s.Entries), catalogue);
}
//#endregion
export { ControlFlowExample, Entry, FormsExample, RecipeExample, RenderingExample, Route, RoutingExample, Section, SevenGUIsExample, SignalsExample, UnderTheHoodExample, all, canonical, catalogue, entryOf, firstRoute, sectionOf };

//# sourceMappingURL=Catalogue.fs.js.map