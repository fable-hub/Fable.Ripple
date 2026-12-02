import { Exception, disposeSafe, equals } from "../../demo/fable_modules/fable-library-js.5.28.0/Util.js";
import { some, value } from "../../demo/fable_modules/fable-library-js.5.28.0/Option.js";
import { append as append$1, cons, empty, exists, iterate, map as map$1, singleton } from "../../demo/fable_modules/fable-library-js.5.28.0/List.js";
import { delay, toList } from "../../demo/fable_modules/fable-library-js.5.28.0/Seq.js";
import { Var$1__Peek, Var$1__get_Value, Var$1__set_Value_2B595 } from "../Fable.Ripple/Types.fs.js";
import { Signal_batch, Signal_computed, Signal_computedWith, Signal_constant, Signal_effect, Signal_onCleanup, Signal_root, Signal_untracked, Var_create, Var_createWith } from "../Fable.Ripple/Api.fs.js";
import { Html_div_Z714D7FBE, Html_dynamic_70E9CA6A, Html_get_none, Html_show_Z593B4D6 } from "../Fable.Ripple.Dom/Html.fs.js";
import { FSharpResult$2, Result_Map } from "../../demo/fable_modules/fable-library-js.5.28.0/Result.js";
import { ErrorVisibility__TouchedFlag_Z721C83C5, Error_Error, FieldHandle, FieldRenderConfig$2, Form$1, Item, RenderContext } from "./Types.fs.js";
//#region ../src/Fable.Ripple.Form/Base.fs.js
function never(_arg, _arg_1) {
	return false;
}
function sameChild(a, b) {
	let matchResult, a_1, b_1;
	if (a != null) if (b != null) {
		matchResult = 1;
		a_1 = value(a);
		b_1 = value(b);
	} else matchResult = 2;
	else if (b == null) matchResult = 0;
	else matchResult = 2;
	switch (matchResult) {
		case 0: return true;
		case 1: return a_1 === b_1;
		default: return false;
	}
}
function mapContext(f, item) {
	if (item.tag === 1) {
		const render_1 = item.fields[0];
		return new Item(1, [(context_1) => render_1(f(context_1))]);
	} else {
		const render = item.fields[1];
		const id = item.fields[0];
		return new Item(0, [id, (context) => render(f(context))]);
	}
}
function withContext(f, form) {
	return new Form$1(map$1((item) => mapContext(f, item), form.Items), form.Result, form.IsEmpty, form.Validating, form.Fields);
}
/**
* A form with no field whose output is <paramref name="output"/>.
* 
* Start a composition with the function that builds the output, then <see cref="M:Fable.Ripple.Form.Base.append"/> the fields.
* An argument can be discarded, as for a repeat-password field:
* 
* <para>
* <code lang="fsharp">
* Form.succeed (fun password _ -> password)
* |> Form.append passwordField
* |> Form.append repeatPasswordField
* </code>
* </para>
*/
function succeed(output) {
	return new Form$1(empty(), Signal_constant(new FSharpResult$2(0, [output])), Signal_constant(true), Signal_constant(false), empty);
}
/**
* Transforms the output of a form.
* 
* The fields, the emptiness, the async state and the handles are those of <paramref name="form"/>;
* only <c>Result</c> changes. An <c>Error</c> passes through untouched.
*/
function map(fn, form) {
	return new Form$1(form.Items, Signal_computedWith(never, () => Result_Map(fn, form.Result.Value)), form.IsEmpty, form.Validating, form.Fields);
}
/**
* Appends a form to another one and feeds its output to the function the other one yields.
* 
* The errors of both forms are collected: the result is <c>Error</c> with the first error and the
* others as soon as either form fails.
*/
function append(newForm, current) {
	return new Form$1(append$1(current.Items, newForm.Items), Signal_computedWith(never, () => {
		let first, newFirst, newOthers, others, errors;
		const matchValue = current.Result.Value;
		const matchValue_1 = newForm.Result.Value;
		const copyOfStruct = matchValue;
		if (copyOfStruct.tag === 1) {
			const copyOfStruct_1 = matchValue_1;
			return copyOfStruct_1.tag === 1 ? (first = copyOfStruct.fields[0][0], newFirst = copyOfStruct_1.fields[0][0], newOthers = copyOfStruct_1.fields[0][1], others = copyOfStruct.fields[0][1], new FSharpResult$2(1, [[first, append$1(others, cons(newFirst, newOthers))]])) : (errors = copyOfStruct.fields[0], new FSharpResult$2(1, [errors]));
		} else {
			const fn = copyOfStruct.fields[0];
			return Result_Map(fn, matchValue_1);
		}
	}), Signal_computed(() => current.IsEmpty.Value && newForm.IsEmpty.Value), Signal_computed(() => current.Validating.Value ? true : newForm.Validating.Value), () => append$1(current.Fields(), newForm.Fields()));
}
/**
* A form with one field.
* 
* The field's <c>Result</c> is computed from its <c>Var</c>: <see cref="F:Fable.Ripple.Form.Error.Error.RequiredFieldIsEmpty"/>
* while <paramref name="isEmpty"/> holds, then the parser's result, then the config's external error.
* The render function is called by the view with a <see cref="T:Fable.Ripple.Form.FieldRenderConfig`2"/>
* built from the config and the <see cref="T:Fable.Ripple.Form.RenderContext"/> of the subtree.
* 
* Every field constructor of a renderer is this function with a render function:
* 
* <para>
* <code lang="fsharp">
* let textField config = Base.field System.String.IsNullOrEmpty Fields.text config
* </code>
* </para>
*/
function field(isEmpty, render, config) {
	let id;
	id = config.Attributes.GetFieldId();
	const result = Signal_computedWith(never, () => {
		const value = Var$1__get_Value(config.Value);
		if (isEmpty(value)) return new FSharpResult$2(1, [[Error_Error.RequiredFieldIsEmpty, empty()]]);
		else {
			const matchValue = config.Parser(value);
			if (matchValue.tag === 0) {
				const output = matchValue.fields[0];
				const matchValue_1 = config.Error();
				if (matchValue_1 == null) return new FSharpResult$2(0, [output]);
				else return new FSharpResult$2(1, [[new Error_Error(2, [matchValue_1]), empty()]]);
			} else {
				const error = matchValue.fields[0];
				return new FSharpResult$2(1, [[new Error_Error(1, [error]), empty()]]);
			}
		}
	});
	const error_2 = Signal_computed(() => {
		const matchValue_2 = result.Value;
		if (matchValue_2.tag === 1) return matchValue_2.fields[0][0];
		else return;
	});
	const initial = Var_create(Var$1__Peek(config.Value));
	const dirty = () => !equals(Var$1__get_Value(config.Value), Var$1__get_Value(initial));
	const handle = new FieldHandle(id, () => {
		Var$1__set_Value_2B595(config.Value, Var$1__Peek(initial));
	}, () => {
		Var$1__set_Value_2B595(initial, Var$1__Peek(config.Value));
	}, dirty);
	return new Form$1(singleton(new Item(0, [id, (context) => {
		const touched = context.Touched(id);
		return render(new FieldRenderConfig$2(id, config.Value, Signal_computed(() => {
			const matchValue_3 = error_2.Value;
			if (matchValue_3 == null) return context.ExternalError();
			else return matchValue_3;
		}), () => {
			if (!context.HideErrors()) if (context.ShowAllErrors()) return true;
			else {
				const matchValue_4 = context.Validation;
				return matchValue_4.tag === 0 ? Var$1__get_Value(touched) : matchValue_4.tag === 2 && (Var$1__get_Value(touched) ? true : dirty());
			}
			else return false;
		}, () => Var$1__get_Value(touched), dirty, context.Disabled, context.ReadOnly, () => {
			Var$1__set_Value_2B595(touched, true);
		}, context.Label, context.Validating, config.Attributes));
	}])), result, Signal_computed(() => isEmpty(Var$1__get_Value(config.Value))), Signal_constant(false), () => singleton(handle));
}
/**
* Runs an asynchronous check on the output of a form once it parses, after a debounce.
* 
* <c>Validating</c> is <c>true</c> while the check runs. A rejection is shown on every field as an
* <see cref="F:Fable.Ripple.Form.Error.Error.External"/> error. A result that arrives after the output
* changed again is dropped. A view waits for a pending check before submitting.
*/
function validateAsync(debounceMs, check, form) {
	const asyncError = Var_create(void 0);
	const validating = Var_create(false);
	let generation = 0;
	let timer = void 0;
	const cancel = () => {
		generation = generation + 1 | 0;
		clearTimeout(timer);
		timer = void 0;
	};
	Signal_effect(() => {
		const result = form.Result.Value;
		Signal_untracked(() => {
			cancel();
			if (result.tag === 0) {
				const output = result.fields[0];
				const current = generation | 0;
				Var$1__set_Value_2B595(validating, true);
				timer = setTimeout(() => {
					timer = void 0;
					check(output).then((outcome) => {
						if (current === generation) Signal_batch(() => {
							let message;
							Var$1__set_Value_2B595(asyncError, outcome.tag === 1 ? (message = outcome.fields[0], new Error_Error(2, [message])) : void 0);
							Var$1__set_Value_2B595(validating, false);
						});
					});
				}, debounceMs);
			} else Signal_batch(() => {
				Var$1__set_Value_2B595(asyncError, void 0);
				Var$1__set_Value_2B595(validating, false);
			});
		});
	});
	Signal_onCleanup(cancel);
	const form$0027 = withContext((context) => new RenderContext(context.Disabled, context.ReadOnly, context.ShowAllErrors, context.HideErrors, context.Touched, context.Validation, context.Label, () => {
		const matchValue = Var$1__get_Value(asyncError);
		if (matchValue == null) return context.ExternalError();
		else return matchValue;
	}, () => {
		if (context.Validating()) return true;
		else return Var$1__get_Value(validating);
	}, context.RenderItems), form);
	return new Form$1(form$0027.Items, Signal_computedWith(never, () => {
		const matchValue_1 = form.Result.Value;
		const matchValue_2 = Var$1__get_Value(asyncError);
		let matchResult, error_1, result_1;
		if (matchValue_1.tag === 0) if (matchValue_2 != null) {
			matchResult = 0;
			error_1 = matchValue_2;
		} else {
			matchResult = 1;
			result_1 = matchValue_1;
		}
		else {
			matchResult = 1;
			result_1 = matchValue_1;
		}
		switch (matchResult) {
			case 0: return new FSharpResult$2(1, [[error_1, empty()]]);
			default: return result_1;
		}
	}), form$0027.IsEmpty, Signal_computed(() => form.Validating.Value ? true : Var$1__get_Value(validating)), form$0027.Fields);
}
/**
* Builds a value in its own <c>Signal.root</c> each time a source yields one, disposing the previous one.
* 
* The building block of <see cref="M:Fable.Ripple.Form.Base.andThen"/> and <c>Wizard.andThen</c>.
*/
function switchRoot(source, build) {
	const current = Var_createWith(sameChild, void 0);
	let owned = void 0;
	const release = () => {
		const option_1 = owned;
		if (option_1 != null) disposeSafe(option_1);
		owned = void 0;
	};
	Signal_effect(() => {
		const value$1 = source();
		Signal_untracked(() => {
			let option_3, value_1, patternInput, dispose_1, built;
			release();
			Var$1__set_Value_2B595(current, (option_3 = value$1, option_3 != null ? some((value_1 = value(option_3), patternInput = Signal_root(() => build(value_1)), dispose_1 = patternInput[1], built = patternInput[0], owned = dispose_1, built)) : void 0));
		});
	});
	Signal_onCleanup(release);
	return current;
}
/**
* <see cref="M:Fable.Ripple.Form.Base.andThen"/> over a value that carries a form, such as a wizard.
*/
function andThenWith(child, formOf, parent) {
	const parentOutput = Signal_computed(() => {
		const matchValue = parent.Result.Value;
		if (matchValue.tag === 1) return;
		else {
			const output = matchValue.fields[0];
			return some(output);
		}
	});
	const current = switchRoot(() => parentOutput.Value, child);
	const currentForm = () => {
		const option_1 = Var$1__get_Value(current);
		if (option_1 != null) return formOf(value(option_1));
		else return;
	};
	return [new Form$1(append$1(parent.Items, singleton(new Item(1, [(context) => Html_dynamic_70E9CA6A(() => {
		const matchValue_1 = currentForm();
		if (matchValue_1 == null) return Html_get_none();
		else {
			const form = matchValue_1;
			return Html_div_Z714D7FBE(toList(delay(() => context.RenderItems(context, form.Items))));
		}
	})]))), Signal_computedWith(never, () => {
		const matchValue_2 = currentForm();
		if (matchValue_2 == null) {
			const matchValue_3 = parent.Result.Value;
			if (matchValue_3.tag === 0) throw new Exception("andThen: parent succeeded but no child form was built");
			else {
				const errors = matchValue_3.fields[0];
				return new FSharpResult$2(1, [errors]);
			}
		} else return matchValue_2.Result.Value;
	}), Signal_computed(() => {
		if (parent.IsEmpty.Value) {
			const matchValue_4 = currentForm();
			if (matchValue_4 == null) return true;
			else return matchValue_4.IsEmpty.Value;
		} else return false;
	}), Signal_computed(() => {
		if (parent.Validating.Value) return true;
		else {
			const matchValue_5 = currentForm();
			if (matchValue_5 == null) return false;
			else return matchValue_5.Validating.Value;
		}
	}), () => {
		let matchValue_6, form_4;
		return append$1(parent.Fields(), (matchValue_6 = currentForm(), matchValue_6 == null ? empty() : (form_4 = matchValue_6, form_4.Fields())));
	}), current];
}
/**
* Builds the rest of a form from the output of its first part.
* 
* The child form is built when the parent's output changes and disposed when it changes again, in its
* own <c>Signal.root</c>. Values live in the <c>Var</c>s the child reads, so a child built again finds them.
* While the parent fails, the result is the parent's errors.
*/
function andThen(child, parent) {
	return andThenWith(child, (x) => x, parent)[0];
}
/**
* Makes a form optional.
* 
* While every field is empty, the output is <c>Ok None</c> and no error is shown. Once a field has a
* value, the form must parse: the output is then <c>Ok (Some value)</c>.
*/
function optional(form) {
	return new Form$1(withContext((context) => new RenderContext(context.Disabled, context.ReadOnly, context.ShowAllErrors, () => {
		if (context.HideErrors()) return true;
		else return form.IsEmpty.Value;
	}, context.Touched, context.Validation, context.Label, context.ExternalError, context.Validating, context.RenderItems), form).Items, Signal_computedWith(never, () => {
		const matchValue = form.Result.Value;
		if (matchValue.tag === 1) {
			const errors = matchValue.fields[0];
			return form.IsEmpty.Value ? new FSharpResult$2(0, [void 0]) : new FSharpResult$2(1, [errors]);
		} else {
			const value = matchValue.fields[0];
			return new FSharpResult$2(0, [some(value)]);
		}
	}), form.IsEmpty, form.Validating, form.Fields);
}
/**
* Shows a form while a condition holds.
* 
* Hidden, the form renders nothing, yields <c>Ok None</c>, reports no error and no handle. Its fields keep
* their values, so showing it again restores them.
*/
function showIf(condition, form) {
	const shown = Signal_computed(condition);
	return new Form$1(singleton(new Item(1, [(context) => Html_show_Z593B4D6(() => shown.Value, () => Html_div_Z714D7FBE(toList(delay(() => context.RenderItems(context, form.Items)))))])), Signal_computedWith(never, () => shown.Value ? Result_Map(some, form.Result.Value) : new FSharpResult$2(0, [void 0])), Signal_computed(() => !shown.Value ? true : form.IsEmpty.Value), Signal_computed(() => shown.Value && form.Validating.Value), () => shown.Value ? form.Fields() : empty());
}
/**
* Disables every field of a form while a condition holds.
*/
function disableIf(condition, form) {
	return withContext((context) => new RenderContext(() => context.Disabled() ? true : condition(), context.ReadOnly, context.ShowAllErrors, context.HideErrors, context.Touched, context.Validation, context.Label, context.ExternalError, context.Validating, context.RenderItems), form);
}
/**
* Replaces the label of every field of a form.
*/
function withLabel(label, form) {
	return withContext((context) => new RenderContext(context.Disabled, context.ReadOnly, context.ShowAllErrors, context.HideErrors, context.Touched, context.Validation, label, context.ExternalError, context.Validating, context.RenderItems), form);
}
/**
* Writes every field's baseline back: its initial value, or the value at the last <see cref="M:Fable.Ripple.Form.Base.commit"/>.
*/
function reset(form) {
	Signal_batch(() => {
		iterate((field_1) => {
			field_1.Reset();
		}, Signal_untracked(form.Fields));
	});
}
/**
* Makes the current values the baseline <see cref="M:Fable.Ripple.Form.Base.reset"/> returns to and
* <see cref="M:Fable.Ripple.Form.Base.isDirty"/> compares with.
*/
function commit(form) {
	Signal_batch(() => {
		iterate((field_1) => {
			field_1.Commit();
		}, Signal_untracked(form.Fields));
	});
}
/**
* Writes a record into the fields in one batch, then commits, so the form is clean afterwards.
*/
function load(values, form, data) {
	Signal_batch(() => {
		values.Load(data);
		commit(form);
	});
}
/**
* Tracked read: whether any field differs from its initial or last committed value.
*/
function isDirty(form, unitVar) {
	return exists((field_1) => field_1.IsDirty(), form.Fields());
}
/**
* Replaces the items of a form with one element drawn by a function, which receives them to place in its
* markup with <c>context.RenderItems context items</c>.
* 
* The hook a renderer builds sections, groups and other layouts from:
* 
* <para>
* <code lang="fsharp">
* let section title form =
* form
* |> Base.wrap (fun context items ->
* Html.fieldset [ Html.legend title; yield! context.RenderItems context items ])
* </code>
* </para>
*/
function wrap(render, form) {
	const items = form.Items;
	return new Form$1(singleton(new Item(1, [(context) => render(context, items)])), form.Result, form.IsEmpty, form.Validating, form.Fields);
}
/**
* The context a view hands the root items.
*/
function renderContext(renderItems, errors, validation, disabled, readOnly_1) {
	return new RenderContext(disabled, readOnly_1, () => Var$1__get_Value(errors.ShowAllErrors), () => false, (id) => ErrorVisibility__TouchedFlag_Z721C83C5(errors, id), validation, void 0, () => void 0, () => false, renderItems);
}
/**
* Runs an action once no async check is pending, as a check may still reject the value.
* 
* Runs it at once when nothing is pending.
*/
function whenSettled(validating, action) {
	if (validating.Peek()) {
		let subscription = void 0;
		subscription = Signal_effect(() => {
			if (!validating.Value) {
				const option_1 = subscription;
				if (option_1 != null) disposeSafe(option_1);
				Signal_untracked(action);
			}
		});
	} else action();
}
//#endregion
export { andThen, andThenWith, append, commit, disableIf, field, isDirty, load, map, optional, renderContext, reset, showIf, succeed, switchRoot, validateAsync, whenSettled, withLabel, wrap };

//# sourceMappingURL=Base.fs.js.map