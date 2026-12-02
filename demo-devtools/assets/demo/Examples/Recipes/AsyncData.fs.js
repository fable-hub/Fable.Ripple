import { Exception } from "../../fable_modules/fable-library-js.5.28.0/Util.js";
import { Union } from "../../fable_modules/fable-library-js.5.28.0/Types.js";
import { printf, toText } from "../../fable_modules/fable-library-js.5.28.0/String.js";
import { ofArray, singleton } from "../../fable_modules/fable-library-js.5.28.0/List.js";
import { Var$1__get_Value, Var$1__set_Value_2B595 } from "../../../src/Fable.Ripple/Types.fs.js";
import { Var_create } from "../../../src/Fable.Ripple/Api.fs.js";
import { attr_className_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Attributes.fs.js";
import { Html_dynamic_70E9CA6A, Html_get_none, Html_p_Z714D7FBE, Html_small_Z714D7FBE, Html_text_Z721C83C5 } from "../../../src/Fable.Ripple.Dom/Html.fs.js";
import { Button_action_Z23F5BD83, Button_primary_Z23F5BD83, Compare_compare, Compare_side, Row_row, Stack_stack, Try_observe } from "../Components.fs.js";
import { Log_$ctor, Log__Add_Z721C83C5, Log__Clear, logPane, readout } from "../Widgets.fs.js";
//#region Examples/Recipes/AsyncData.fs.js
var RemoteData$1 = class RemoteData$1 extends Union {
	constructor(tag, fields) {
		super();
		this.tag = tag;
		this.fields = fields;
	}
	cases() {
		return [
			"NotAsked",
			"Loading",
			"Reloading",
			"Loaded",
			"Failed"
		];
	}
	static NotAsked = new RemoteData$1(0, []);
	static Loading = new RemoteData$1(1, []);
};
function fetchUser(id, delay, fail) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (fail) reject(new Exception(toText(printf("user %d is unavailable"))(id)));
			else resolve(toText(printf("user %d"))(id));
		}, delay);
	});
}
function render() {
	const guarded = Var_create(RemoteData$1.NotAsked);
	const unguarded = Var_create(RemoteData$1.NotAsked);
	const log = Log_$ctor();
	let generation = 0;
	const load = (id, delay, fail) => {
		let matchValue, previous, pr_1, pr;
		generation = generation + 1 | 0;
		const mine = generation | 0;
		Var$1__set_Value_2B595(guarded, (matchValue = Var$1__get_Value(guarded), matchValue.tag === 3 ? (previous = matchValue.fields[0], new RemoteData$1(2, [previous])) : matchValue.tag === 2 ? (previous = matchValue.fields[0], new RemoteData$1(2, [previous])) : RemoteData$1.Loading));
		Var$1__set_Value_2B595(unguarded, RemoteData$1.Loading);
		pr_1 = (pr = fetchUser(id, delay, fail), pr.then((value) => {
			let arg_3;
			Var$1__set_Value_2B595(unguarded, new RemoteData$1(3, [value]));
			if (mine === generation) {
				Var$1__set_Value_2B595(guarded, new RemoteData$1(3, [value]));
				Log__Add_Z721C83C5(log, toText(printf("#%d accepted (%s)"))(mine)(value));
			} else Log__Add_Z721C83C5(log, (arg_3 = generation | 0, toText(printf("#%d DROPPED - #%d is newer"))(mine)(arg_3)));
		})), pr_1.catch((error) => {
			Var$1__set_Value_2B595(unguarded, new RemoteData$1(4, [error.message]));
			if (mine === generation) {
				Var$1__set_Value_2B595(guarded, new RemoteData$1(4, [error.message]));
				Log__Add_Z721C83C5(log, toText(printf("#%d failed"))(mine));
			} else Log__Add_Z721C83C5(log, toText(printf("#%d dropped a failure"))(mine));
		});
	};
	const race = () => {
		Log__Clear(log);
		load(3, 900, false);
		setTimeout(() => {
			load(4, 100, false);
		}, 50);
	};
	const describe = (d) => {
		switch (d.tag) {
			case 1: return "loading...";
			case 2: return d.fields[0] + "  (refreshing)";
			case 3: return d.fields[0];
			case 4: return "failed: " + d.fields[0];
			default: return "not asked";
		}
	};
	return Stack_stack(ofArray([
		Try_observe("Load a user, then a failing one, then press the race. The slow first request answers last. Only the column with the generation guard ignores it and keeps the newer user."),
		Row_row(ofArray([
			Button_primary_Z23F5BD83("Load a user", (_arg) => {
				Log__Clear(log);
				load(1, 400, false);
			}),
			Button_action_Z23F5BD83("Load one that fails", (_arg_1) => {
				Log__Clear(log);
				load(2, 400, true);
			}),
			Button_action_Z23F5BD83("Race: slow #3, then fast #4", (_arg_2) => {
				race();
			})
		])),
		Compare_compare(ofArray([Compare_side("with the generation guard", "A response that is no longer the newest is dropped, so a slow first request cannot overwrite a fast second.", Stack_stack(ofArray([readout("state", () => describe(Var$1__get_Value(guarded))), Html_dynamic_70E9CA6A(() => {
			const matchValue_1 = Var$1__get_Value(guarded);
			switch (matchValue_1.tag) {
				case 4: {
					const message_1 = matchValue_1.fields[0];
					return Html_p_Z714D7FBE(ofArray([attr_className_Z721C83C5("error"), Html_text_Z721C83C5(message_1)]));
				}
				case 2: {
					const previous_2 = matchValue_1.fields[0];
					return Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_Z721C83C5("still showing " + previous_2)))));
				}
				default: return Html_get_none();
			}
		})]))), Compare_side("without it", "Whichever response lands last wins, even when it answers an older question.", Stack_stack(ofArray([readout("state", () => describe(Var$1__get_Value(unguarded))), Html_p_Z714D7FBE(singleton(Html_small_Z714D7FBE(singleton(Html_text_Z721C83C5("last response to arrive, whichever it was")))))])))])),
		logPane(log)
	]));
}
//#endregion
export { render };

//# sourceMappingURL=AsyncData.fs.js.map