import { defaultOf, disposeSafe, getEnumerator, physicalHash } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef, Record, Union } from "../../demo/fable_modules/fable-library-js.5.28.0/Types.js";
import { tryGetValue } from "../../demo/fable_modules/fable-library-js.5.28.0/MapUtil.js";
import { Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import { Signal_batch, Var_create } from "../Fable.Ripple/Api.fs.js";
//#region ../src/Fable.Ripple.Form/Types.fs.js
/**
* Why a field or a form has no output.
*/
var Error_Error = class Error_Error extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"RequiredFieldIsEmpty",
			"ValidationFailed",
			"External"
		];
	}
	static RequiredFieldIsEmpty = new Error_Error(0, []);
};
/**
* When a field starts showing its own error.
* 
* External errors are shown as soon as they exist, whatever the mode.
*/
var Validation = class Validation extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"ValidateOnBlur",
			"ValidateOnSubmit",
			"ValidateOnChange"
		];
	}
	static ValidateOnBlur = new Validation(0, []);
	static ValidateOnSubmit = new Validation(1, []);
	static ValidateOnChange = new Validation(2, []);
};
/**
* Which errors a view shows: every one after a failed submit, and one field's after it lost focus.
* 
* Create one per form with <see cref="M:Fable.Ripple.Form.ErrorVisibility.create"/> and hand it to the view.
*/
var ErrorVisibility = class extends Record {
	constructor(ShowAllErrors, Touched) {
		super();
		this.ShowAllErrors = ShowAllErrors;
		this.Touched = Touched;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* A visibility with nothing shown.
*/
function ErrorVisibility_create() {
	return new ErrorVisibility(Var_create(false), /* @__PURE__ */ new Map([]));
}
/**
* The touched flag of a field, created on first use.
*/
function ErrorVisibility__TouchedFlag_Z721C83C5(this$, id) {
	let matchValue;
	const cell = new FSharpRef(defaultOf());
	matchValue = [tryGetValue(this$.Touched, id, cell), cell.contents];
	if (matchValue[0]) return matchValue[1];
	else {
		const flag_1 = Var_create(false);
		this$.Touched.set(id, flag_1);
		return flag_1;
	}
}
/**
* Hides every error again: clears <c>ShowAllErrors</c> and every touched flag.
*/
function ErrorVisibility__Reset(this$) {
	Signal_batch(() => {
		Var$1__set_Value_2B595(this$.ShowAllErrors, false);
		let enumerator = getEnumerator(this$.Touched.values());
		try {
			while (enumerator["System.Collections.IEnumerator.MoveNext"]()) Var$1__set_Value_2B595(enumerator["System.Collections.Generic.IEnumerator`1.get_Current"](), false);
		} finally {
			disposeSafe(enumerator);
		}
	});
}
/**
* What the combinators tell a renderer about a subtree.
* 
* A view builds the root context with <see cref="M:Fable.Ripple.Form.Base.renderContext"/>; combinators such as
* <see cref="M:Fable.Ripple.Form.Base.disableIf"/> or <see cref="M:Fable.Ripple.Form.Base.withLabel"/> derive a
* new one for their subtree. Every function member is a tracked read.
*/
var RenderContext = class extends Record {
	constructor(Disabled, ReadOnly, ShowAllErrors, HideErrors, Touched, Validation, Label, ExternalError, Validating, RenderItems) {
		super();
		this.Disabled = Disabled;
		this.ReadOnly = ReadOnly;
		this.ShowAllErrors = ShowAllErrors;
		this.HideErrors = HideErrors;
		this.Touched = Touched;
		this.Validation = Validation;
		this.Label = Label;
		this.ExternalError = ExternalError;
		this.Validating = Validating;
		this.RenderItems = RenderItems;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* One node of a form's render tree.
* 
* A renderer maps each case to markup; nested items come back to it through
* <see cref="P:Fable.Ripple.Form.RenderContext.RenderItems"/>.
*/
var Item = class extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return ["FieldItem", "Dynamic"];
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* How a form's fields map to a plain record, written by the caller for
* <see cref="M:Fable.Ripple.Form.Base.load"/> and <see cref="M:Fable.Ripple.Form.Base.snapshot"/>.
*/
var FormValues$1 = class extends Record {
	constructor(Snapshot, Load) {
		super();
		this.Snapshot = Snapshot;
		this.Load = Load;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* One field's value as the form sees it, without its type.
*/
var FieldHandle = class extends Record {
	constructor(Id, Reset, Commit, IsDirty) {
		super();
		this.Id = Id;
		this.Reset = Reset;
		this.Commit = Commit;
		this.IsDirty = IsDirty;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* A form: its render tree and its state as signals.
* 
* Built from fields with <see cref="M:Fable.Ripple.Form.Base.succeed"/> and
* <see cref="M:Fable.Ripple.Form.Base.append"/>; every field holds its value in a <c>Var</c> and nothing
* here is a function of a values record.
*/
var Form$1 = class extends Record {
	constructor(Items, Result, IsEmpty, Validating, Fields) {
		super();
		this.Items = Items;
		this.Result = Result;
		this.IsEmpty = IsEmpty;
		this.Validating = Validating;
		this.Fields = Fields;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* How one field behaves. Built with <see cref="M:Fable.Ripple.Form.Field.create"/>, or written by hand
* for an external error.
*/
var FieldConfig$3 = class extends Record {
	constructor(Parser, Value, Error$, Attributes) {
		super();
		this.Parser = Parser;
		this.Value = Value;
		this.Error = Error$;
		this.Attributes = Attributes;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* What a field's render function receives from <see cref="M:Fable.Ripple.Form.Base.field"/>.
* Every function member is a tracked read.
*/
var FieldRenderConfig$2 = class extends Record {
	constructor(Id, Value, Error$, ShowError, Touched, Dirty, Disabled, ReadOnly, OnBlur, Label, Validating, Attributes) {
		super();
		this.Id = Id;
		this.Value = Value;
		this.Error = Error$;
		this.ShowError = ShowError;
		this.Touched = Touched;
		this.Dirty = Dirty;
		this.Disabled = Disabled;
		this.ReadOnly = ReadOnly;
		this.OnBlur = OnBlur;
		this.Label = Label;
		this.Validating = Validating;
		this.Attributes = Attributes;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
/**
* The config of a field with no external error.
* 
* <para>
* <code lang="fsharp">
* TextField.create "email"
* |> TextField.withLabel "Email"
* |> Field.create email (fun value -> if value.Contains "@" then Ok value else Error "An email needs an @")
* |> Form.textField
* </code>
* </para>
*/
function Field_create(value, parser, attributes) {
	return new FieldConfig$3(parser, value, () => void 0, attributes);
}
//#endregion
export { ErrorVisibility, ErrorVisibility__Reset, ErrorVisibility__TouchedFlag_Z721C83C5, ErrorVisibility_create, Error_Error, FieldConfig$3, FieldHandle, FieldRenderConfig$2, Field_create, Form$1, FormValues$1, Item, RenderContext, Validation };

//# sourceMappingURL=Types.fs.js.map