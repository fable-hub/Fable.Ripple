import { physicalHash } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Record } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { concat, interpolate } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { length, ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { Stack_stack, Try_observe } from "../Components.fs.js";
import { FSharpResult$2 } from "../../fable_modules/fable-library-js.5.28.0/Result.js";
import { Field_create, Validation } from "../../../src/Fable.Ripple.Form/Types.fs.js";
import { Action, State, ViewConfig$1, errorVisibility } from "../../../src/Fable.Ripple.Form.Plain/View.fs.js";
import { TextField_create_Z721C83C5 } from "../../../src/Fable.Ripple.Form.Plain/Fields/TextField.fs.js";
import { FormListModule_Config$1, FormList_create_Z721C83C5, FormList_withAdd, FormList_withDelete, FormList_withLabel } from "../../../src/Fable.Ripple.Form.Plain/Fields/FormList.fs.js";
import { View_asHtml, append, list, succeed, textField, withLabel } from "../../../src/Fable.Ripple.Form.Plain/Form.fs.js";
//#region Examples/Forms/FormList.fs.js
var BookFields = class extends Record {
	constructor(Title, Author) {
		super();
		this.Title = Title;
		this.Author = Author;
	}
	Equals(other) {
		return this === other;
	}
	GetHashCode() {
		return physicalHash(this);
	}
};
var Book = class extends Record {
	constructor(Title, Author) {
		super();
		this.Title = Title;
		this.Author = Author;
	}
};
function render() {
	const book = (title, author) => new BookFields(Var_create(title), Var_create(author));
	const form_2 = list(new FormListModule_Config$1(Var_create(singleton(book("The Painted Man", "Peter V. Brett"))), () => book("", "")), (context, fields) => {
		let currentForm_1;
		const currentForm = succeed((title_1) => ((author_1) => new Book(title_1, author_1)));
		currentForm_1 = append(withLabel(() => `Title of book #${interpolate("%d%P()", [context.Index.Value + 1 | 0])}`, textField(Field_create(fields.Title, (ResultValue) => new FSharpResult$2(0, [ResultValue]), TextField_create_Z721C83C5(concat(context.FieldIdPrefix, "-title"))))), currentForm);
		return append(withLabel(() => `Author of book #${interpolate("%d%P()", [context.Index.Value + 1 | 0])}`, textField(Field_create(fields.Author, (ResultValue_1) => new FSharpResult$2(0, [ResultValue_1]), TextField_create_Z721C83C5(concat(context.FieldIdPrefix, "-author"))))), currentForm_1);
	}, FormList_withDelete("Remove", FormList_withAdd("Add a book", FormList_withLabel("Books", FormList_create_Z721C83C5("books")))));
	const state = Var_create(State.Idle);
	return Stack_stack(ofArray([Try_observe("Add a book, type in it, then remove the first one: the second keeps its text and becomes #1."), View_asHtml(new ViewConfig$1((books_1) => {
		Var$1__set_Value_2B595(state, new State(4, [`${interpolate("%d%P()", [length(books_1)])} book(s)`]));
	}, state, errorVisibility(), new Action(0, ["Save"]), Validation.ValidateOnSubmit), form_2)]));
}
//#endregion
export { Book, BookFields, render };

//# sourceMappingURL=FormList.fs.js.map