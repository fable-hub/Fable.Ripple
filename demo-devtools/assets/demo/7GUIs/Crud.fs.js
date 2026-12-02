import { curry2, equals } from "../fable_modules/fable-library-js.5.28.0/Util.js";
import { FSharpRef, Record } from "../fable_modules/fable-library-js.5.28.0/Types.js";
import { append, map, tryFind } from "../fable_modules/fable-library-js.5.28.0/Array.js";
import { ofArray, singleton } from "../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../src/Fable.Ripple/Api.fs.js";
import { attr_bindValue_Z5BF31D29, attr_classList_ZA225E0A, attr_className_Z721C83C5, attr_role_Z721C83C5 } from "../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_button_Z714D7FBE, Html_div_Z714D7FBE, Html_each_Z7426A257, Html_input_Z714D7FBE, Html_label_Z714D7FBE, Html_li_Z714D7FBE, Html_text_5106B011, Html_text_Z721C83C5, Html_ul_Z714D7FBE } from "../../src/Fable.Ripple.Dom/Html.fs.js";
import { on_click_2527B487 } from "../../src/Fable.Ripple.Dom/Events.fs.js";
//#region 7GUIs/Crud.fs.js
var Person = class extends Record {
	constructor(Id, Name, Surname) {
		super();
		this.Id = Id | 0;
		this.Name = Name;
		this.Surname = Surname;
	}
};
function render() {
	const people = Var_create([
		new Person(1, "Hans", "Emil"),
		new Person(2, "Max", "Mustermann"),
		new Person(3, "Roman", "Tisch")
	]);
	const filter = Var_create("");
	const name = Var_create("");
	const surname = Var_create("");
	const selected = Var_create(void 0);
	const nextId = new FSharpRef(4);
	const filtered = () => {
		const f = Var$1__get_Value(filter).toLocaleLowerCase();
		return Var$1__get_Value(people).filter((p) => p.Surname.toLocaleLowerCase().startsWith(f));
	};
	const create = () => {
		if (Var$1__get_Value(name) !== "" ? true : Var$1__get_Value(surname) !== "") {
			Var$1__set_Value_2B595(people, append(Var$1__get_Value(people), [new Person(nextId.contents, Var$1__get_Value(name), Var$1__get_Value(surname))]));
			nextId.contents = nextId.contents + 1 | 0;
		}
	};
	const update = () => {
		const matchValue = Var$1__get_Value(selected);
		if (matchValue == null) {} else {
			const id = matchValue | 0;
			Var$1__set_Value_2B595(people, map((p_1) => {
				if (p_1.Id === id) return new Person(p_1.Id, Var$1__get_Value(name), Var$1__get_Value(surname));
				else return p_1;
			}, Var$1__get_Value(people)));
		}
	};
	const delete$ = () => {
		let array_2;
		const matchValue_1 = Var$1__get_Value(selected);
		if (matchValue_1 == null) {} else {
			const id_1 = matchValue_1 | 0;
			Var$1__set_Value_2B595(people, (array_2 = Var$1__get_Value(people), array_2.filter((p_2) => p_2.Id !== id_1)));
			Var$1__set_Value_2B595(selected, void 0);
		}
	};
	const selectRow = (p_3) => {
		Var$1__set_Value_2B595(selected, p_3.Id);
		Var$1__set_Value_2B595(name, p_3.Name);
		Var$1__set_Value_2B595(surname, p_3.Surname);
	};
	const rowText = (p_4, unitVar_5) => {
		const matchValue_2 = tryFind((x) => x.Id === p_4.Id, Var$1__get_Value(people));
		if (matchValue_2 == null) return p_4.Surname + ", " + p_4.Name;
		else {
			const x_1 = matchValue_2;
			return x_1.Surname + ", " + x_1.Name;
		}
	};
	return Html_div_Z714D7FBE(ofArray([
		attr_className_Z721C83C5("stack"),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("row is-top"),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("stack"),
				Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("Filter surname"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(filter)))])),
				Html_ul_Z714D7FBE(ofArray([
					attr_className_Z721C83C5("listbox"),
					attr_role_Z721C83C5("listbox"),
					Html_each_Z7426A257(filtered, (p_5) => p_5.Id | 0, (p_6) => Html_li_Z714D7FBE(ofArray([
						attr_role_Z721C83C5("option"),
						attr_classList_ZA225E0A(() => singleton(["is-selected", equals(Var$1__get_Value(selected), p_6.Id)])),
						on_click_2527B487((_arg) => {
							selectRow(p_6);
						}),
						Html_text_5106B011(curry2(rowText)(p_6))
					])))
				]))
			])),
			Html_div_Z714D7FBE(ofArray([
				attr_className_Z721C83C5("stack"),
				Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("Name"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(name)))])),
				Html_label_Z714D7FBE(ofArray([Html_text_Z721C83C5("Surname"), Html_input_Z714D7FBE(singleton(attr_bindValue_Z5BF31D29(surname)))]))
			]))
		])),
		Html_div_Z714D7FBE(ofArray([
			attr_className_Z721C83C5("row"),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_1) => {
				create();
			}), Html_text_Z721C83C5("Create")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_2) => {
				update();
			}), Html_text_Z721C83C5("Update")])),
			Html_button_Z714D7FBE(ofArray([on_click_2527B487((_arg_3) => {
				delete$();
			}), Html_text_Z721C83C5("Delete")]))
		]))
	]));
}
//#endregion
export { render };

//# sourceMappingURL=Crud.fs.js.map