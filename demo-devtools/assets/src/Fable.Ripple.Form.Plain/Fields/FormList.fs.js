import { disposeSafe, physicalHash } from "../../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { append, collect, cons, empty, exists, filter, foldBack, forAll, map, mapIndexed, ofArray, singleton, toArray } from "../../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { append as append$1, delay, singleton as singleton$1, toList } from "../../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__Peek, Var$1__get_Signal, Var$1__get_Value, Var$1__set_Value_2B595 } from "../../Fable.Ripple/Types.fs.js";
import { Signal_computed, Signal_computedWith, Signal_effect, Signal_onCleanup, Signal_root, Signal_untracked, Var_create, Var_createWith } from "../../Fable.Ripple/Api.fs.js";
import { attr_className_Z721C83C5, attr_type$0027_Z721C83C5 } from "../../Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_each_Z7426A257, Html_get_none, Html_p_Z714D7FBE, Html_show_Z593B4D6, Html_text_Z721C83C5 } from "../../Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../Fable.Ripple.Dom/Events.fs.js";
import { FSharpResult$2, Result_Map } from "../../../demo/fable_modules/fable-library-js.5.28.0/Result.js";
import { Form$1, Item } from "../../Fable.Ripple.Form/Types.fs.js";
//#region ../src/Fable.Ripple.Form.Plain/Fields/FormList.fs.js
var FormListModule_Attributes = class extends Record {
	constructor(FieldId, Label, Add, Delete) {
		super();
		this.FieldId = FieldId;
		this.Label = Label;
		this.Add = Add;
		this.Delete = Delete;
	}
};
var FormListModule_Config$1 = class extends Record {
	constructor(Items, Default) {
		super();
		this.Items = Items;
		this.Default = Default;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
var FormListModule_ElementContext = class extends Record {
	constructor(FieldIdPrefix, Index) {
		super();
		this.FieldIdPrefix = FieldIdPrefix;
		this.Index = Index;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
var FormListModule_Element = class extends Record {
	constructor(Key, Items, Delete) {
		super();
		this.Key = Key | 0;
		this.Items = Items;
		this.Delete = Delete;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
var FormListModule_RenderConfig = class extends Record {
	constructor(Elements, Add, Disabled) {
		super();
		this.Elements = Elements;
		this.Add = Add;
		this.Disabled = Disabled;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
var FormListModule_Entry$2 = class extends Record {
	constructor(Key, Item, Index, Form, Dispose) {
		super();
		this.Key = Key | 0;
		this.Item = Item;
		this.Index = Index;
		this.Form = Form;
		this.Dispose = Dispose;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
function FormListModule_never(_arg, _arg_1) {
	return false;
}
/**
* The list as a form. `idPrefix` starts the ids of the items' fields; `render` draws the list.
*/
function FormListModule_form(idPrefix, render, config, elementFor) {
	const cache = /* @__PURE__ */ new Map();
	let nextKey = 0;
	const entries = Var_createWith(FormListModule_never, empty());
	Signal_effect(() => {
		const items = Var$1__get_Value(config.Items);
		Signal_untracked(() => {
			const live = new Set(items);
			cache.forEach((entry, item, _arg) => {
				if (!live.has(item)) {
					disposeSafe(entry.Dispose);
					cache.delete(item);
				}
			});
			Var$1__set_Value_2B595(entries, mapIndexed((index, item_1) => {
				if (cache.has(item_1)) {
					const entry_1 = cache.get(item_1);
					Var$1__set_Value_2B595(entry_1.Index, index);
					return entry_1;
				} else {
					const key = nextKey | 0;
					nextKey = nextKey + 1 | 0;
					const indexVar = Var_create(index);
					const patternInput = Signal_root(() => elementFor(new FormListModule_ElementContext(`${idPrefix}-${key}`, Var$1__get_Signal(indexVar)), item_1));
					const form = patternInput[0];
					const dispose = patternInput[1];
					const entry_2 = new FormListModule_Entry$2(key, item_1, indexVar, form, dispose);
					cache.set(item_1, entry_2);
					return entry_2;
				}
			}, items));
		});
	});
	Signal_onCleanup(() => {
		cache.forEach((entry_3, _arg_1, _arg_2) => {
			disposeSafe(entry_3.Dispose);
		});
	});
	const remove = (item_2) => {
		Var$1__set_Value_2B595(config.Items, filter((other) => !(other === item_2), Var$1__Peek(config.Items)));
	};
	return new Form$1(singleton(new Item(1, [(context) => render(context, new FormListModule_RenderConfig(() => toArray(map((entry_4) => new FormListModule_Element(entry_4.Key, entry_4.Form.Items, () => {
		remove(entry_4.Item);
	}), Var$1__get_Value(entries))), () => {
		Var$1__set_Value_2B595(config.Items, append(Var$1__Peek(config.Items), singleton(config.Default())));
	}, context.Disabled))])), Signal_computedWith(FormListModule_never, () => foldBack((entry_5, current) => {
		let currentFirst, currentOthers, first, others, errors;
		const copyOfStruct = entry_5.Form.Result.Value;
		if (copyOfStruct.tag === 1) {
			const copyOfStruct_1 = current;
			return copyOfStruct_1.tag === 1 ? (currentFirst = copyOfStruct_1.fields[0][0], currentOthers = copyOfStruct_1.fields[0][1], first = copyOfStruct.fields[0][0], others = copyOfStruct.fields[0][1], new FSharpResult$2(1, [[first, append(others, cons(currentFirst, currentOthers))]])) : (errors = copyOfStruct.fields[0], new FSharpResult$2(1, [errors]));
		} else {
			const output = copyOfStruct.fields[0];
			return Result_Map((outputs) => cons(output, outputs), current);
		}
	}, Var$1__get_Value(entries), new FSharpResult$2(0, [empty()]))), Signal_computed(() => forAll((entry_6) => entry_6.Form.IsEmpty.Value, Var$1__get_Value(entries))), Signal_computed(() => exists((entry_7) => entry_7.Form.Validating.Value, Var$1__get_Value(entries))), () => collect((entry_8) => entry_8.Form.Fields(), Var$1__get_Value(entries)));
}
/**
* The list as `div.rf-list`: a label, one `div.rf-list__item` per element, the delete and add buttons.
*/
function FormListModule_render(attributes, context, config) {
	const enabled = () => !config.Disabled();
	return Html_div_Z714D7FBE(toList(delay(() => append$1(singleton$1(attr_className_Z721C83C5("rf-list")), delay(() => append$1(singleton$1(Html_p_Z714D7FBE(ofArray([attr_className_Z721C83C5("rf-label"), Html_text_Z721C83C5(attributes.Label)]))), delay(() => append$1(singleton$1(Html_div_Z714D7FBE(ofArray([attr_className_Z721C83C5("rf-list__items"), Html_each_Z7426A257(config.Elements, (element) => element.Key | 0, (element_1) => Html_div_Z714D7FBE(toList(delay(() => append$1(singleton$1(attr_className_Z721C83C5("rf-list__item")), delay(() => append$1(context.RenderItems(context, element_1.Items), delay(() => {
		const matchValue = attributes.Delete;
		if (matchValue == null) return singleton$1(Html_get_none());
		else {
			const label = matchValue;
			return singleton$1(Html_show_Z593B4D6(enabled, () => Html_button_Z714D7FBE(ofArray([
				attr_type$0027_Z721C83C5("button"),
				attr_className_Z721C83C5("rf-button rf-button--small"),
				on_click_2527B487((_arg) => {
					element_1.Delete();
				}),
				Html_text_Z721C83C5(label)
			]))));
		}
	}))))))))]))), delay(() => {
		const matchValue_1 = attributes.Add;
		if (matchValue_1 == null) return singleton$1(Html_get_none());
		else {
			const label_1 = matchValue_1;
			return singleton$1(Html_show_Z593B4D6(enabled, () => Html_button_Z714D7FBE(ofArray([
				attr_type$0027_Z721C83C5("button"),
				attr_className_Z721C83C5("rf-button rf-button--small"),
				on_click_2527B487((_arg_1) => {
					config.Add();
				}),
				Html_text_Z721C83C5(label_1)
			]))));
		}
	})))))))));
}
function FormList_create_Z721C83C5(fieldId) {
	return new FormListModule_Attributes(fieldId, "", void 0, void 0);
}
function FormList_withLabel(label, attributes) {
	return new FormListModule_Attributes(attributes.FieldId, label, attributes.Add, attributes.Delete);
}
function FormList_withAdd(add, attributes) {
	return new FormListModule_Attributes(attributes.FieldId, attributes.Label, add, attributes.Delete);
}
function FormList_withDelete(delete$, attributes) {
	return new FormListModule_Attributes(attributes.FieldId, attributes.Label, attributes.Add, delete$);
}
//#endregion
export { FormListModule_Attributes, FormListModule_Config$1, FormListModule_Element, FormListModule_ElementContext, FormListModule_RenderConfig, FormListModule_form, FormListModule_render, FormList_create_Z721C83C5, FormList_withAdd, FormList_withDelete, FormList_withLabel };

//# sourceMappingURL=FormList.fs.js.map