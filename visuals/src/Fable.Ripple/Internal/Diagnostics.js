
import { numberHash, safeHash, clear, disposeSafe, getEnumerator, equals, int32ToString, createAtom, defaultOf } from "../../../fable_modules/fable-library-js.5.28.0/Util.js";
import { record_type, array_type, float64_type, bool_type, string_type, int32_type, class_type } from "../../../fable_modules/fable-library-js.5.28.0/Reflection.js";
import { FSharpRef, toStringOrEmpty, Record } from "../../../fable_modules/fable-library-js.5.28.0/Types.js";
import { DebugStep, DebugUpdate, DebugStep_$reflection } from "../DebugTypes.js";
import { replace, trimEnd, split, join, substring } from "../../../fable_modules/fable-library-js.5.28.0/String.js";
import { toArray, map, delay, toList } from "../../../fable_modules/fable-library-js.5.28.0/Seq.js";
import { rangeDouble } from "../../../fable_modules/fable-library-js.5.28.0/Range.js";
import { max, min } from "../../../fable_modules/fable-library-js.5.28.0/Double.js";
import { ReactiveNode__get_Flags, ReactiveNode__get_IsEffect, ReactiveNode } from "../ReactiveNode.js";
import { findAll, setItem, tryPick, tryFindBack, removeInPlace, removeAllInPlace, truncate, map as map_1, item as item_1 } from "../../../fable_modules/fable-library-js.5.28.0/Array.js";
import { getItemFromDict, tryGetValue } from "../../../fable_modules/fable-library-js.5.28.0/MapUtil.js";
import { groupSuccess, groups, groupValue, match, isMatch } from "../../../fable_modules/fable-library-js.5.28.0/RegExp.js";
import { defaultArg } from "../../../fable_modules/fable-library-js.5.28.0/Option.js";

export class NodeInfo {
    constructor(id, kind, node) {
        this["Id@"] = (id | 0);
        this["Kind@"] = kind;
        this["Node@"] = node;
        this["Name@"] = defaultOf();
        this["InferredName@"] = defaultOf();
        this["Binding@"] = defaultOf();
        this["Target@"] = defaultOf();
        this["Peek@"] = defaultOf();
        this["ScopeId@"] = -1;
        this["Scope@"] = defaultOf();
        this["Origin@"] = defaultOf();
        this["Site@"] = defaultOf();
        this["Hidden@"] = false;
        this["Disposed@"] = false;
        this["Runs@"] = 0;
        this["Time@"] = 0;
        this["CauseId@"] = -1;
        this["CauseUpdate@"] = -1;
        this["CreatedIn@"] = -1;
        this["LastUpdate@"] = -1;
        this["Missed@"] = 0;
    }
}

export function NodeInfo_$reflection() {
    return class_type("Fable.Ripple.Internal.NodeInfo", undefined, NodeInfo);
}

export function NodeInfo_$ctor_Z590EC3C2(id, kind, node) {
    return new NodeInfo(id, kind, node);
}

export function NodeInfo__get_Id(__) {
    return __["Id@"] | 0;
}

export function NodeInfo__get_Kind(__) {
    return __["Kind@"];
}

export function NodeInfo__get_Node(__) {
    return __["Node@"];
}

export function NodeInfo__get_Name(__) {
    return __["Name@"];
}

export function NodeInfo__set_Name_Z721C83C5(__, v) {
    __["Name@"] = v;
}

/**
 * A name the devtools guessed from the generated code; `Name` wins over it.
 */
export function NodeInfo__get_InferredName(__) {
    return __["InferredName@"];
}

/**
 * A name the devtools guessed from the generated code; `Name` wins over it.
 */
export function NodeInfo__set_InferredName_Z721C83C5(__, v) {
    __["InferredName@"] = v;
}

export function NodeInfo__get_Binding(__) {
    return __["Binding@"];
}

export function NodeInfo__set_Binding_Z721C83C5(__, v) {
    __["Binding@"] = v;
}

export function NodeInfo__get_Target(__) {
    return __["Target@"];
}

export function NodeInfo__set_Target_4E60E31B(__, v) {
    __["Target@"] = v;
}

export function NodeInfo__get_Peek(__) {
    return __["Peek@"];
}

export function NodeInfo__set_Peek_4E60E31B(__, v) {
    __["Peek@"] = v;
}

export function NodeInfo__get_ScopeId(__) {
    return __["ScopeId@"] | 0;
}

export function NodeInfo__set_ScopeId_Z524259A4(__, v) {
    __["ScopeId@"] = (v | 0);
}

export function NodeInfo__get_Scope(__) {
    return __["Scope@"];
}

export function NodeInfo__set_Scope_4E60E31B(__, v) {
    __["Scope@"] = v;
}

export function NodeInfo__get_Origin(__) {
    return __["Origin@"];
}

export function NodeInfo__set_Origin_4E60E31B(__, v) {
    __["Origin@"] = v;
}

export function NodeInfo__get_Site(__) {
    return __["Site@"];
}

export function NodeInfo__set_Site_4E60E31B(__, v) {
    __["Site@"] = v;
}

export function NodeInfo__get_Hidden(__) {
    return __["Hidden@"];
}

export function NodeInfo__set_Hidden_Z1FBCCD16(__, v) {
    __["Hidden@"] = v;
}

export function NodeInfo__get_Disposed(__) {
    return __["Disposed@"];
}

export function NodeInfo__set_Disposed_Z1FBCCD16(__, v) {
    __["Disposed@"] = v;
}

export function NodeInfo__get_Runs(__) {
    return __["Runs@"] | 0;
}

export function NodeInfo__set_Runs_Z524259A4(__, v) {
    __["Runs@"] = (v | 0);
}

export function NodeInfo__get_Time(__) {
    return __["Time@"];
}

export function NodeInfo__set_Time_5E38073B(__, v) {
    __["Time@"] = v;
}

export function NodeInfo__get_CauseId(__) {
    return __["CauseId@"] | 0;
}

export function NodeInfo__set_CauseId_Z524259A4(__, v) {
    __["CauseId@"] = (v | 0);
}

export function NodeInfo__get_CauseUpdate(__) {
    return __["CauseUpdate@"] | 0;
}

export function NodeInfo__set_CauseUpdate_Z524259A4(__, v) {
    __["CauseUpdate@"] = (v | 0);
}

export function NodeInfo__get_CreatedIn(__) {
    return __["CreatedIn@"] | 0;
}

export function NodeInfo__set_CreatedIn_Z524259A4(__, v) {
    __["CreatedIn@"] = (v | 0);
}

export function NodeInfo__get_LastUpdate(__) {
    return __["LastUpdate@"] | 0;
}

export function NodeInfo__set_LastUpdate_Z524259A4(__, v) {
    __["LastUpdate@"] = (v | 0);
}

/**
 * Writes or runs since the node's last recorded step that were not recorded.
 */
export function NodeInfo__get_Missed(__) {
    return __["Missed@"] | 0;
}

/**
 * Writes or runs since the node's last recorded step that were not recorded.
 */
export function NodeInfo__set_Missed_Z524259A4(__, v) {
    __["Missed@"] = (v | 0);
}

export class ScopeInfo {
    constructor(id, scopeRef, label, detail, parent, hidden) {
        this["Id@"] = (id | 0);
        this["ScopeRef@"] = scopeRef;
        this["Label@"] = label;
        this["Detail@"] = detail;
        this["Parent@"] = parent;
        this["Hidden@"] = hidden;
        this["Children@"] = [];
        this["Sources@"] = [];
        this["SourcesLimit@"] = 64;
        this["DeadChildren@"] = 0;
        this["Disposed@"] = false;
        this["CreatedIn@"] = -1;
        this["OpenedUnder@"] = -1;
        this["Generation@"] = 0;
    }
}

export function ScopeInfo_$reflection() {
    return class_type("Fable.Ripple.Internal.ScopeInfo", undefined, ScopeInfo);
}

export function ScopeInfo_$ctor_68D22BB(id, scopeRef, label, detail, parent, hidden) {
    return new ScopeInfo(id, scopeRef, label, detail, parent, hidden);
}

export function ScopeInfo__get_Id(__) {
    return __["Id@"] | 0;
}

export function ScopeInfo__get_ScopeRef(__) {
    return __["ScopeRef@"];
}

export function ScopeInfo__get_Label(__) {
    return __["Label@"];
}

export function ScopeInfo__set_Label_Z721C83C5(__, v) {
    __["Label@"] = v;
}

export function ScopeInfo__get_Detail(__) {
    return __["Detail@"];
}

export function ScopeInfo__get_Parent(__) {
    return __["Parent@"];
}

export function ScopeInfo__set_Parent_Z5DAC5D2A(__, v) {
    __["Parent@"] = v;
}

export function ScopeInfo__get_Hidden(__) {
    return __["Hidden@"];
}

export function ScopeInfo__get_Children(__) {
    return __["Children@"];
}

/**
 * `WeakRef`s to the sources created in the scope: it never disposes them.
 */
export function ScopeInfo__get_Sources(__) {
    return __["Sources@"];
}

export function ScopeInfo__get_SourcesLimit(__) {
    return __["SourcesLimit@"] | 0;
}

export function ScopeInfo__set_SourcesLimit_Z524259A4(__, v) {
    __["SourcesLimit@"] = (v | 0);
}

export function ScopeInfo__get_DeadChildren(__) {
    return __["DeadChildren@"] | 0;
}

export function ScopeInfo__set_DeadChildren_Z524259A4(__, v) {
    __["DeadChildren@"] = (v | 0);
}

export function ScopeInfo__get_Disposed(__) {
    return __["Disposed@"];
}

export function ScopeInfo__set_Disposed_Z1FBCCD16(__, v) {
    __["Disposed@"] = v;
}

export function ScopeInfo__get_CreatedIn(__) {
    return __["CreatedIn@"] | 0;
}

export function ScopeInfo__set_CreatedIn_Z524259A4(__, v) {
    __["CreatedIn@"] = (v | 0);
}

/**
 * The id of the node evaluating when the scope opened, which does not own what it creates there.
 */
export function ScopeInfo__get_OpenedUnder(__) {
    return __["OpenedUnder@"] | 0;
}

/**
 * The id of the node evaluating when the scope opened, which does not own what it creates there.
 */
export function ScopeInfo__set_OpenedUnder_Z524259A4(__, v) {
    __["OpenedUnder@"] = (v | 0);
}

export function ScopeInfo__get_Generation(__) {
    return __["Generation@"] | 0;
}

export function ScopeInfo__set_Generation_Z524259A4(__, v) {
    __["Generation@"] = (v | 0);
}

export class EvalFrame {
    constructor(info, prev, started, before, depth) {
        this["Info@"] = info;
        this["Prev@"] = prev;
        this["Started@"] = started;
        this["Before@"] = before;
        this["Depth@"] = (depth | 0);
        this["Slot@"] = -1;
        this["SlotUpdate@"] = -1;
    }
}

export function EvalFrame_$reflection() {
    return class_type("Fable.Ripple.Internal.EvalFrame", undefined, EvalFrame);
}

export function EvalFrame_$ctor_Z6050228F(info, prev, started, before, depth) {
    return new EvalFrame(info, prev, started, before, depth);
}

export function EvalFrame__get_Info(__) {
    return __["Info@"];
}

export function EvalFrame__get_Prev(__) {
    return __["Prev@"];
}

export function EvalFrame__get_Started(__) {
    return __["Started@"];
}

export function EvalFrame__get_Before(__) {
    return __["Before@"];
}

export function EvalFrame__get_Depth(__) {
    return __["Depth@"] | 0;
}

/**
 * The index of the step reserved for this run, and the update it is in.
 */
export function EvalFrame__get_Slot(__) {
    return __["Slot@"] | 0;
}

/**
 * The index of the step reserved for this run, and the update it is in.
 */
export function EvalFrame__set_Slot_Z524259A4(__, v) {
    __["Slot@"] = (v | 0);
}

export function EvalFrame__get_SlotUpdate(__) {
    return __["SlotUpdate@"] | 0;
}

export function EvalFrame__set_SlotUpdate_Z524259A4(__, v) {
    __["SlotUpdate@"] = (v | 0);
}

/**
 * The update being recorded. `Diagnostics.close` freezes it into a `DebugUpdate`.
 */
export class OpenUpdate extends Record {
    constructor(Id, Task, Trigger, TriggerLocation, IsMount, Started, Steps, Dropped, Created, Disposed, ScopesCreated, ScopesDisposed, Located) {
        super();
        this.Id = (Id | 0);
        this.Task = (Task | 0);
        this.Trigger = Trigger;
        this.TriggerLocation = TriggerLocation;
        this.IsMount = IsMount;
        this.Started = Started;
        this.Steps = Steps;
        this.Dropped = (Dropped | 0);
        this.Created = Created;
        this.Disposed = Disposed;
        this.ScopesCreated = (ScopesCreated | 0);
        this.ScopesDisposed = (ScopesDisposed | 0);
        this.Located = (Located | 0);
    }
}

export function OpenUpdate_$reflection() {
    return record_type("Fable.Ripple.Internal.OpenUpdate", [], OpenUpdate, () => [["Id", int32_type], ["Task", int32_type], ["Trigger", string_type], ["TriggerLocation", string_type], ["IsMount", bool_type], ["Started", float64_type], ["Steps", array_type(DebugStep_$reflection())], ["Dropped", int32_type], ["Created", array_type(int32_type)], ["Disposed", array_type(int32_type)], ["ScopesCreated", int32_type], ["ScopesDisposed", int32_type], ["Located", int32_type]]);
}

export let Diagnostics_enabled = createAtom(false);

export let Diagnostics_recording = createAtom(true);

export let Diagnostics_captureOrigins = createAtom(true);

export let Diagnostics_muted = createAtom(0);

export const Diagnostics_maxUpdates = 400;

export const Diagnostics_maxSteps = 20000;

export const Diagnostics_maxLocated = 200;

const Diagnostics_maxRecorded = 200000;

function Diagnostics_newWeakMap() {
    return new WeakMap();
}

function Diagnostics_deref(reference) {
    return reference.deref();
}

export function Diagnostics_truncate(limit, text) {
    if (text == null) {
        return "";
    }
    else if (text.length <= limit) {
        return text;
    }
    else {
        return substring(text, 0, (limit - 1) | 0) + "…";
    }
}

export function Diagnostics_quoted(text) {
    return ("\"" + Diagnostics_truncate(60, text)) + "\"";
}

export let Diagnostics_isDomNode = createAtom((_arg) => false);

export let Diagnostics_describeDom = createAtom((node) => ((node == null) ? "(detached)" : "node"));

export let Diagnostics_tagOf = createAtom((_arg) => "");

export let Diagnostics_describeBindingTarget = createAtom((node) => Diagnostics_describeDom()(node));

export let Diagnostics_offMessage = createAtom("[ripple] recording is off: open the devtools panel, or turn on While closed");

export let Diagnostics_describeWrite = createAtom((_arg, _arg_1) => "");

let Diagnostics_nodeInfos = Diagnostics_newWeakMap();

function Diagnostics_items(n) {
    if (n === 1) {
        return "1 item";
    }
    else {
        return int32ToString(n) + " items";
    }
}

function Diagnostics_entries(previewItem, pairs, value) {
    const iterator = value[Symbol.iterator]();
    const shown = [];
    let next = iterator.next();
    while (!next.done && (shown.length < 3)) {
        const item = next.value;
        void (shown.push(pairs ? (((("(" + previewItem(item[0])) + ", ") + previewItem(item[1])) + ")") : previewItem(item)));
        next = (iterator.next());
    }
    const more = next.done ? "" : "; …";
    return (("[" + join("; ", shown)) + more) + "]";
}

export function Diagnostics_preview(depth, value) {
    let depth_1;
    if (value == null) {
        return "null";
    }
    else {
        const matchValue = typeof value;
        switch (matchValue) {
            case "string":
                return Diagnostics_quoted(value);
            case "number":
            case "boolean":
            case "bigint":
                return toStringOrEmpty(value);
            case "function":
                return "fn";
            case "symbol":
                return toStringOrEmpty(value);
            default:
                if (Array.isArray(value)) {
                    const n = value.length | 0;
                    if (n === 0) {
                        return "[||]";
                    }
                    else if (depth >= 2) {
                        return ("[|" + Diagnostics_items(n)) + "|]";
                    }
                    else {
                        const shown = join("; ", toList(delay(() => map((i) => Diagnostics_preview((depth + 1) | 0, value[i]), rangeDouble(0, 1, (min(n, 3) - 1) | 0)))));
                        if (n > 3) {
                            return ((("[|" + shown) + "; … ") + Diagnostics_items(n)) + "|]";
                        }
                        else {
                            return ("[|" + shown) + "|]";
                        }
                    }
                }
                else if (Diagnostics_isDomNode()(value)) {
                    return Diagnostics_describeDom()(value);
                }
                else if (value instanceof ReactiveNode) {
                    const info = Diagnostics_nodeInfos.get(value);
                    if (info == null) {
                        return "signal";
                    }
                    else {
                        const info_1 = info;
                        if (NodeInfo__get_Name(info_1) == null) {
                            return "signal #" + int32ToString(NodeInfo__get_Id(info_1));
                        }
                        else {
                            return (NodeInfo__get_Name(info_1) + " #") + int32ToString(NodeInfo__get_Id(info_1));
                        }
                    }
                }
                else if (((typeof value.cases) === "function") && ((typeof value.tag) === "number")) {
                    const cases = value.cases();
                    const name = item_1(value.tag, cases);
                    const fields = value.fields;
                    const count = ((fields == null) ? 0 : fields.length) | 0;
                    if (count === 0) {
                        return name;
                    }
                    else if (depth >= 2) {
                        return name + " …";
                    }
                    else {
                        return ((name + "(") + join(", ", toList(delay(() => map((i_1) => Diagnostics_preview((depth + 1) | 0, fields[i_1]), rangeDouble(0, 1, (count - 1) | 0)))))) + ")";
                    }
                }
                else {
                    const matchValue_1 = (value.constructor == null ? "" : value.constructor.name);
                    let matchResult, name_3;
                    if (matchValue_1.startsWith("FSharpList")) {
                        matchResult = 0;
                    }
                    else {
                        switch (matchValue_1) {
                            case "FSharpSet": {
                                matchResult = 1;
                                name_3 = matchValue_1;
                                break;
                            }
                            case "FSharpMap": {
                                matchResult = 1;
                                name_3 = matchValue_1;
                                break;
                            }
                            case "Dictionary": {
                                matchResult = 1;
                                name_3 = matchValue_1;
                                break;
                            }
                            case "HashSet": {
                                matchResult = 1;
                                name_3 = matchValue_1;
                                break;
                            }
                            case "Map": {
                                matchResult = 1;
                                name_3 = matchValue_1;
                                break;
                            }
                            case "Set": {
                                matchResult = 1;
                                name_3 = matchValue_1;
                                break;
                            }
                            case "Date": {
                                matchResult = 2;
                                break;
                            }
                            case "Promise": {
                                matchResult = 3;
                                break;
                            }
                            default:
                                matchResult = 4;
                        }
                    }
                    switch (matchResult) {
                        case 0: {
                            const items = [];
                            let cursor = value;
                            while (!(cursor.tail == null) && (items.length < 3)) {
                                void (items.push((depth >= 2) ? "…" : Diagnostics_preview((depth + 1) | 0, cursor.head)));
                                cursor = cursor.tail;
                            }
                            const more = (cursor.tail == null) ? "" : "; …";
                            return (("[" + join("; ", items)) + more) + "]";
                        }
                        case 1: {
                            const isPairs = ((name_3 === "FSharpMap") ? true : (name_3 === "Dictionary")) ? true : (name_3 === "Map");
                            const prefix = (name_3 === "FSharpMap") ? "map " : ((name_3 === "FSharpSet") ? "set " : ((name_3 === "Dictionary") ? "dict " : (name_3 + " ")));
                            if (depth >= 2) {
                                return prefix + "[…]";
                            }
                            else {
                                return prefix + Diagnostics_entries((depth_1 = ((depth + 1) | 0), (value_1) => Diagnostics_preview(depth_1, value_1)), isPairs, value);
                            }
                        }
                        case 2:
                            return Diagnostics_truncate(60, toStringOrEmpty(value));
                        case 3:
                            return "Promise";
                        default: {
                            const keys = toArray(Object.keys(value));
                            if (depth >= 2) {
                                return "{…}";
                            }
                            else {
                                return (("{ " + join("; ", map_1((key) => ((key + " = ") + Diagnostics_preview((depth + 1) | 0, value[key])), truncate(4, keys)))) + ((keys.length > 4) ? "; …" : "")) + " }";
                            }
                        }
                    }
                }
        }
    }
}

/**
 * Never throws: a value's own getters, or a revoked proxy, can.
 */
export function Diagnostics_previewValue(value) {
    try {
        const text = Diagnostics_preview(0, value);
        if ((text.length > 120) && Array.isArray(value)) {
            const suffix = (" … " + Diagnostics_items(value.length)) + "|]";
            return substring(text, 0, (120 - suffix.length) | 0) + suffix;
        }
        else {
            return Diagnostics_truncate(120, text);
        }
    }
    catch (matchValue) {
        return "?";
    }
}

let Diagnostics_nextNodeId = 1;

let Diagnostics_nextScopeId = 1;

let Diagnostics_nextUpdateId = 1;

let Diagnostics_taskId = 0;

let Diagnostics_taskOpen = false;

const Diagnostics_registry = new Map([]);

export let Diagnostics_onCollected = createAtom(() => {
});

const Diagnostics_collectedNodes = new FinalizationRegistry((id) => {
    if (Diagnostics_registry.delete(id)) {
        Diagnostics_onCollected()();
    }
});

let Diagnostics_scopeInfos = Diagnostics_newWeakMap();

let Diagnostics_scopeParents = Diagnostics_newWeakMap();

let Diagnostics_generation = 0;

export const Diagnostics_scopes = new Map([]);

export const Diagnostics_roots = [];

let Diagnostics_targets = Diagnostics_newWeakMap();

function Diagnostics_compactChildren(children) {
    removeAllInPlace(ScopeInfo__get_Disposed, children);
}

function Diagnostics_retire(info) {
    ScopeInfo__set_Disposed_Z1FBCCD16(info, true);
    Diagnostics_scopes.delete(ScopeInfo__get_Id(info));
    const matchValue = Diagnostics_deref(ScopeInfo__get_ScopeRef(info));
    if (equals(matchValue, defaultOf())) {
    }
    else {
        Diagnostics_scopeParents.delete(matchValue);
    }
    let enumerator = getEnumerator(ScopeInfo__get_Children(info));
    try {
        while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
            const child = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
            if (!ScopeInfo__get_Disposed(child)) {
                ScopeInfo__set_Parent_Z5DAC5D2A(child, defaultOf());
                void (Diagnostics_roots.push(child));
            }
        }
    }
    finally {
        disposeSafe(enumerator);
    }
    clear(ScopeInfo__get_Children(info));
    const parent = ScopeInfo__get_Parent(info);
    if (parent == null) {
        removeInPlace(info, Diagnostics_roots, {
            Equals: equals,
            GetHashCode: (x) => (safeHash(x) | 0),
        });
    }
    else {
        ScopeInfo__set_DeadChildren_Z524259A4(parent, (ScopeInfo__get_DeadChildren(parent) + 1) | 0);
        if (Math.imul(ScopeInfo__get_DeadChildren(parent), 2) >= ScopeInfo__get_Children(parent).length) {
            Diagnostics_compactChildren(ScopeInfo__get_Children(parent));
            ScopeInfo__set_DeadChildren_Z524259A4(parent, 0);
        }
    }
}

const Diagnostics_collectedScopes = new FinalizationRegistry((id) => {
    let matchValue;
    const cell = new FSharpRef(defaultOf());
    matchValue = [tryGetValue(Diagnostics_scopes, id, cell), cell.contents];
    let matchResult;
    if (matchValue[0]) {
        if (!ScopeInfo__get_Disposed(matchValue[1])) {
            matchResult = 0;
        }
        else {
            matchResult = 1;
        }
    }
    else {
        matchResult = 1;
    }
    switch (matchResult) {
        case 0: {
            Diagnostics_retire(matchValue[1]);
            break;
        }
        case 1: {
            break;
        }
    }
});

export const Diagnostics_updates = [];

export const Diagnostics_taskFlushes = new Map([]);

const Diagnostics_keptPerTask = new Map([]);

export const Diagnostics_listeners = [];

let Diagnostics_current = undefined;

let Diagnostics_currentScope = defaultOf();

let Diagnostics_evaluating = defaultOf();

let Diagnostics_pendingScopeLabel = defaultOf();

let Diagnostics_pendingScopeDetail = defaultOf();

export let Diagnostics_trigger = createAtom(defaultOf());

let Diagnostics_pendingTrigger = defaultOf();

function Diagnostics_hasTrigger() {
    if (!(Diagnostics_trigger() == null)) {
        return true;
    }
    else {
        return !(Diagnostics_pendingTrigger == null);
    }
}

function Diagnostics_triggerNow() {
    if ((Diagnostics_trigger() == null) && !(Diagnostics_pendingTrigger == null)) {
        Diagnostics_trigger(Diagnostics_pendingTrigger());
    }
    return Diagnostics_trigger();
}

export function Diagnostics_duringEvent(describe, fn) {
    const outer = Diagnostics_trigger();
    const outerPending = Diagnostics_pendingTrigger;
    Diagnostics_trigger(defaultOf());
    Diagnostics_pendingTrigger = describe;
    try {
        fn();
    }
    finally {
        Diagnostics_trigger(outer);
        Diagnostics_pendingTrigger = outerPending;
    }
}

let Diagnostics_writeSite = defaultOf();

export let Diagnostics_peekOf = createAtom((_arg) => defaultOf());

function Diagnostics_newInfo(kind, node) {
    const info = NodeInfo_$ctor_Z590EC3C2(Diagnostics_nextNodeId, kind, node);
    Diagnostics_nextNodeId = ((Diagnostics_nextNodeId + 1) | 0);
    Diagnostics_nodeInfos.set(node, info);
    Diagnostics_registry.set(NodeInfo__get_Id(info), new WeakRef(node));
    Diagnostics_collectedNodes.register(node, NodeInfo__get_Id(info));
    return info;
}

export function Diagnostics_infoOf(node) {
    const found = Diagnostics_nodeInfos.get(node);
    if (found == null) {
        if (ReactiveNode__get_IsEffect(node)) {
            return Diagnostics_newInfo(2, node);
        }
        else {
            const info = ((ReactiveNode__get_Flags(node) & 64) !== 0) ? Diagnostics_newInfo(1, node) : Diagnostics_newInfo(0, node);
            NodeInfo__set_Peek_4E60E31B(info, Diagnostics_peekOf()(node));
            return info;
        }
    }
    else {
        return found;
    }
}

export function Diagnostics_tryInfoOf(node) {
    const found = Diagnostics_nodeInfos.get(node);
    if (found == null) {
        return defaultOf();
    }
    else {
        return found;
    }
}

export function Diagnostics_nodeById(id) {
    let matchValue;
    const cell = new FSharpRef(defaultOf());
    matchValue = [tryGetValue(Diagnostics_registry, id, cell), cell.contents];
    if (matchValue[0]) {
        const node = Diagnostics_deref(matchValue[1]);
        if (node == null) {
            Diagnostics_registry.delete(id);
            return defaultOf();
        }
        else {
            return node;
        }
    }
    else {
        return defaultOf();
    }
}

export function Diagnostics_liveIds() {
    const ids = [];
    const dead = [];
    let enumerator = getEnumerator(Diagnostics_registry);
    try {
        while (enumerator["System.Collections.IEnumerator.MoveNext"]()) {
            const activePatternResult = enumerator["System.Collections.Generic.IEnumerator`1.get_Current"]();
            const id = activePatternResult[0] | 0;
            if (Diagnostics_deref(activePatternResult[1]) == null) {
                void (dead.push(id));
            }
            else {
                void (ids.push(id));
            }
        }
    }
    finally {
        disposeSafe(enumerator);
    }
    let enumerator_1 = getEnumerator(dead);
    try {
        while (enumerator_1["System.Collections.IEnumerator.MoveNext"]()) {
            const id_1 = enumerator_1["System.Collections.Generic.IEnumerator`1.get_Current"]() | 0;
            Diagnostics_registry.delete(id_1);
        }
    }
    finally {
        disposeSafe(enumerator_1);
    }
    return ids.slice();
}

/**
 * The scope, or null once it has been collected.
 */
export function Diagnostics_scopeOf(info) {
    return Diagnostics_deref(ScopeInfo__get_ScopeRef(info));
}

export function Diagnostics_scopeInfoOf(scope) {
    const found = Diagnostics_scopeInfos.get(scope);
    if (found == null) {
        return defaultOf();
    }
    else {
        return found;
    }
}

export function Diagnostics_nodesAt(target) {
    const found = Diagnostics_targets.get(target);
    if (found == null) {
        return new Int32Array([]);
    }
    else {
        return found.slice();
    }
}

export function Diagnostics_peekValue(info) {
    if (NodeInfo__get_Peek(info) == null) {
        return defaultOf();
    }
    else {
        return NodeInfo__get_Peek(info)();
    }
}

const Diagnostics_pendingNotifications = [];

let Diagnostics_notifying = false;

const Diagnostics_maxNotifications = 100;

function Diagnostics_notify(update) {
    void (Diagnostics_pendingNotifications.push(update));
    if (!Diagnostics_notifying) {
        Diagnostics_notifying = true;
        try {
            let i = 0;
            while (i < Diagnostics_pendingNotifications.length) {
                if (i === Diagnostics_maxNotifications) {
                    console.error(("[ripple devtools] Debug.onUpdate handlers wrote signals for " + int32ToString(Diagnostics_maxNotifications)) + " updates in a row: stopped notifying them");
                    i = (Diagnostics_pendingNotifications.length | 0);
                }
                else {
                    const next = Diagnostics_pendingNotifications[i] ?? item_1(i, Diagnostics_pendingNotifications);
                    const arr = Diagnostics_listeners.slice();
                    for (let idx = 0; idx <= ((arr.length - 1) | 0); idx++) {
                        const listener = arr[idx] ?? item_1(idx, arr);
                        try {
                            listener(next);
                        }
                        catch (error) {
                            console.error("[ripple devtools] listener failed", error);
                        }
                    }
                    i = ((i + 1) | 0);
                }
            }
        }
        finally {
            clear(Diagnostics_pendingNotifications);
            Diagnostics_notifying = false;
        }
    }
}

let Diagnostics_recorded = 0;

function Diagnostics_sizeOf(update) {
    return ((update.Steps.length + update.Created.length) + update.Disposed.length) | 0;
}

export function Diagnostics_close() {
    let matchValue, cell, matchValue_1, cell_1;
    if (Diagnostics_current != null) {
        const update = Diagnostics_current;
        Diagnostics_current = undefined;
        if (!((((((update.Steps.length === 0) && (update.Dropped === 0)) && (update.Created.length === 0)) && (update.Disposed.length === 0)) && (update.ScopesCreated === 0)) && (update.ScopesDisposed === 0))) {
            const update_1 = new DebugUpdate(update.Id, update.Task, update.Trigger, update.TriggerLocation, update.IsMount, update.Started, ((typeof performance !== 'undefined' ? performance.now() : Date.now())) - update.Started, update.Steps.slice(), update.Dropped, update.Created.slice(), update.Disposed.slice(), update.ScopesCreated, update.ScopesDisposed);
            void (Diagnostics_updates.push(update_1));
            Diagnostics_recorded = ((Diagnostics_recorded + Diagnostics_sizeOf(update_1)) | 0);
            Diagnostics_keptPerTask.set(update_1.Task, (((matchValue = ((cell = (new FSharpRef(0)), [tryGetValue(Diagnostics_keptPerTask, update_1.Task, cell), cell.contents])), matchValue[0] ? matchValue[1] : 0)) + 1) | 0);
            if (!update_1.IsMount) {
                Diagnostics_taskFlushes.set(update_1.Task, (((matchValue_1 = ((cell_1 = (new FSharpRef(0)), [tryGetValue(Diagnostics_taskFlushes, update_1.Task, cell_1), cell_1.contents])), matchValue_1[0] ? matchValue_1[1] : 0)) + 1) | 0);
            }
            const drop = (index) => {
                const dropped = Diagnostics_updates[index] ?? item_1(index, Diagnostics_updates);
                Diagnostics_recorded = ((Diagnostics_recorded - Diagnostics_sizeOf(dropped)) | 0);
                Diagnostics_updates.splice(index, 1);
                const matchValue_2 = getItemFromDict(Diagnostics_keptPerTask, dropped.Task) | 0;
                if (matchValue_2 === 1) {
                    Diagnostics_keptPerTask.delete(dropped.Task);
                }
                else {
                    Diagnostics_keptPerTask.set(dropped.Task, (matchValue_2 - 1) | 0);
                }
            };
            if (getItemFromDict(Diagnostics_keptPerTask, update_1.Task) > Diagnostics_maxUpdates) {
                drop(Diagnostics_updates.findIndex((u) => (u.Task === update_1.Task)));
            }
            while ((Diagnostics_updates.length > 1) && ((Diagnostics_keptPerTask.size > Diagnostics_maxUpdates) ? true : (Diagnostics_recorded > Diagnostics_maxRecorded))) {
                drop(0);
            }
            if (Diagnostics_taskFlushes.size > Math.imul(2, Diagnostics_maxUpdates)) {
                const oldest = (Diagnostics_updates[0] ?? item_1(0, Diagnostics_updates)).Task | 0;
                const arr = toArray(Diagnostics_taskFlushes.keys());
                for (let idx = 0; idx <= ((arr.length - 1) | 0); idx++) {
                    const task = (arr[idx] ?? item_1(idx, arr)) | 0;
                    if (task < oldest) {
                        Diagnostics_taskFlushes.delete(task);
                    }
                }
            }
            Diagnostics_notify(update_1);
        }
    }
}

const Diagnostics_frameRegex = /^\s*(?:at\s+)?(?:(.*?)\s+\(|(.*?)@)?(.*?):(\d+):(\d+)\)?\s*$/gu;

const Diagnostics_libraryFolder = /\/src\/Fable\.Ripple(\.Dom|\.Devtools|\.Form|\.Form\.Plain)?\/|fable_modules\/|fable-library|node_modules\/|\/@vite\//gu;

function Diagnostics_isLibraryFrame(url) {
    return isMatch(Diagnostics_libraryFolder, url);
}

export function Diagnostics_siteOf(origin) {
    if (origin == null) {
        return ["", "", ""];
    }
    else {
        const stack = origin.stack;
        if (stack == null) {
            return ["", "", ""];
        }
        else {
            const lines = split(stack, ["\n"], undefined, 0);
            let result = ["", "", ""];
            let found = false;
            let i = 0;
            while (!found && (i < lines.length)) {
                const m = match(Diagnostics_frameRegex, lines[i] ?? item_1(i, lines));
                if (m?.[0] != null) {
                    const url = groupValue(groups(m)[3]);
                    if (((((url.length > 0) && (url.indexOf("/") >= 0)) && !(url.indexOf("<anonymous>") >= 0)) && !Diagnostics_isLibraryFrame(url)) && !url.startsWith("Error")) {
                        let fn;
                        const named = groupSuccess(groups(m)[1]) ? groupValue(groups(m)[1]) : groupValue(groups(m)[2]);
                        let named_1;
                        const bracket = named.indexOf(" [") | 0;
                        named_1 = ((bracket >= 0) ? substring(named, 0, bracket) : named);
                        const named_2 = named_1.startsWith("new ") ? substring(named_1, 4) : named_1;
                        let named_3;
                        if ((named_2.indexOf("/") >= 0) ? true : named_2.endsWith("<")) {
                            let parts;
                            const array = split(named_2, ["/"], undefined, 0);
                            parts = array.filter((part) => {
                                if (part !== "") {
                                    return part !== "<";
                                }
                                else {
                                    return false;
                                }
                            });
                            const matchValue = tryFindBack((part_1) => !part_1.endsWith("<"), parts);
                            named_3 = ((matchValue == null) ? ((parts.length > 0) ? trimEnd(parts[0] ?? item_1(0, parts), "<") : "") : matchValue);
                        }
                        else {
                            named_3 = named_2;
                        }
                        const named_4 = substring(named_3, (named_3.lastIndexOf(".") + 1) | 0);
                        fn = ((named_4 === "<anonymous>") ? "" : named_4);
                        const path = item_1(0, split(url, ["?"], undefined, 0));
                        const file = substring(path, (path.lastIndexOf("/") + 1) | 0);
                        result = [fn, (file + ":") + groupValue(groups(m)[4]), (((path + ":") + groupValue(groups(m)[4])) + ":") + groupValue(groups(m)[5])];
                        found = true;
                    }
                }
                i = ((i + 1) | 0);
            }
            return result;
        }
    }
}

const Diagnostics_engineFile = /\/src\/Fable\.Ripple\/|fable_modules\/|fable-library|node_modules\/|\/@vite\/|\/Base\.fs\.js|\/Attributes\.fs\.js|\/Events\.fs\.js/gu;

/**
 * The library file that made a write when no application frame is on the stack, like `Routing.fs`.
 */
export function Diagnostics_libraryFileOf(origin) {
    if (origin == null) {
        return "";
    }
    else {
        const stack = origin.stack;
        if (stack == null) {
            return "";
        }
        else {
            return defaultArg(tryPick((line) => {
                const m = match(Diagnostics_frameRegex, line);
                if (m?.[0] != null) {
                    const url = item_1(0, split(groupValue(groups(m)[3]), ["?"], undefined, 0));
                    if (((url.indexOf("/") >= 0) && Diagnostics_isLibraryFrame(url)) && !isMatch(Diagnostics_engineFile, url)) {
                        return replace(substring(url, (url.lastIndexOf("/") + 1) | 0), ".fs.js", ".fs");
                    }
                    else {
                        return undefined;
                    }
                }
                else {
                    return undefined;
                }
            }, split(stack, ["\n"], undefined, 0)), "");
        }
    }
}

export function Diagnostics_siteOfInfo(info) {
    if (NodeInfo__get_Site(info) == null) {
        NodeInfo__set_Site_4E60E31B(info, Diagnostics_siteOf(NodeInfo__get_Origin(info)));
        NodeInfo__set_Origin_4E60E31B(info, defaultOf());
    }
    return NodeInfo__get_Site(info);
}

/**
 * The next update starts a new task.
 */
export function Diagnostics_endTask() {
    Diagnostics_taskOpen = false;
}

function Diagnostics_openUpdate(isMount, writeLabel, location) {
    if (Diagnostics_current == null) {
        const trigger = Diagnostics_triggerNow();
        const label = !(trigger == null) ? trigger : (isMount ? "build" : ((writeLabel === "") ? "write" : writeLabel));
        if (!Diagnostics_taskOpen) {
            Diagnostics_taskOpen = true;
            Diagnostics_taskId = ((Diagnostics_taskId + 1) | 0);
            queueMicrotask(() => {
                Diagnostics_endTask();
            });
        }
        const update_1 = new OpenUpdate(Diagnostics_nextUpdateId, Diagnostics_taskId, label, (trigger == null) ? location : "", isMount, (typeof performance !== 'undefined' ? performance.now() : Date.now()), [], 0, [], [], 0, 0, 0);
        Diagnostics_nextUpdateId = ((Diagnostics_nextUpdateId + 1) | 0);
        Diagnostics_current = update_1;
        if (isMount) {
            queueMicrotask(() => {
                Diagnostics_close();
            });
        }
        return update_1;
    }
    else {
        return Diagnostics_current;
    }
}

function Diagnostics_currentUpdateId() {
    if (Diagnostics_current == null) {
        return -1;
    }
    else {
        return Diagnostics_current.Id | 0;
    }
}

function Diagnostics_addStep(update, kind, info, causeId, writerId, changed, before, after, duration, depth, location) {
    if (update.Steps.length < Diagnostics_maxSteps) {
        void (update.Steps.push(new DebugStep(update.Steps.length, kind, NodeInfo__get_Id(info), causeId, writerId, changed, before, after, duration, depth, location)));
    }
    else {
        update.Dropped = ((update.Dropped + 1) | 0);
    }
}

function Diagnostics_isHidden() {
    if ((Diagnostics_muted() > 0) ? true : (!(Diagnostics_currentScope == null) && ScopeInfo__get_Hidden(Diagnostics_currentScope))) {
        return true;
    }
    else if (!(Diagnostics_evaluating == null)) {
        return NodeInfo__get_Hidden(EvalFrame__get_Info(Diagnostics_evaluating));
    }
    else {
        return false;
    }
}

function Diagnostics_runsOwn() {
    if (!(Diagnostics_evaluating == null)) {
        if (Diagnostics_currentScope == null) {
            return true;
        }
        else {
            return NodeInfo__get_Id(EvalFrame__get_Info(Diagnostics_evaluating)) !== ScopeInfo__get_OpenedUnder(Diagnostics_currentScope);
        }
    }
    else {
        return false;
    }
}

function Diagnostics_ownerScope() {
    if (Diagnostics_runsOwn()) {
        let matchValue;
        const cell = new FSharpRef(defaultOf());
        matchValue = [tryGetValue(Diagnostics_scopes, NodeInfo__get_ScopeId(EvalFrame__get_Info(Diagnostics_evaluating)), cell), cell.contents];
        if (matchValue[0]) {
            return matchValue[1];
        }
        else {
            return defaultOf();
        }
    }
    else {
        return Diagnostics_currentScope;
    }
}

let Diagnostics_nextOrigin = defaultOf();

/**
 * The next node created takes `site` as its creation site.
 */
export function Diagnostics_originNext(site) {
    Diagnostics_nextOrigin = site;
}

export function Diagnostics_created(node, kind, peek) {
    const info = Diagnostics_newInfo(kind, node);
    NodeInfo__set_Peek_4E60E31B(info, peek);
    NodeInfo__set_Hidden_Z1FBCCD16(info, Diagnostics_isHidden());
    const origin = Diagnostics_nextOrigin;
    Diagnostics_nextOrigin = defaultOf();
    const owner = Diagnostics_ownerScope();
    if (!(owner == null)) {
        NodeInfo__set_ScopeId_Z524259A4(info, ScopeInfo__get_Id(owner));
        if (kind !== 0) {
            NodeInfo__set_Scope_4E60E31B(info, Diagnostics_scopeOf(owner));
        }
        else if (!NodeInfo__get_Hidden(info)) {
            void (ScopeInfo__get_Sources(owner).push(new WeakRef(node)));
            if (ScopeInfo__get_Sources(owner).length >= ScopeInfo__get_SourcesLimit(owner)) {
                removeAllInPlace((reference) => (Diagnostics_deref(reference) == null), ScopeInfo__get_Sources(owner));
                ScopeInfo__set_SourcesLimit_Z524259A4(owner, max(64, Math.imul(ScopeInfo__get_Sources(owner).length, 2)));
            }
        }
    }
    if ((Diagnostics_captureOrigins() && Diagnostics_recording()) && !NodeInfo__get_Hidden(info)) {
        NodeInfo__set_Origin_4E60E31B(info, (origin == null) ? (new Error()) : origin);
    }
    if (Diagnostics_recording() && !NodeInfo__get_Hidden(info)) {
        const update = Diagnostics_openUpdate(true, "", "");
        NodeInfo__set_CreatedIn_Z524259A4(info, update.Id);
        void (update.Created.push(NodeInfo__get_Id(info)));
    }
}

let Diagnostics_nextBinding = defaultOf();

let Diagnostics_nextTarget = defaultOf();

export function Diagnostics_bindNext(binding, target) {
    Diagnostics_nextBinding = binding;
    Diagnostics_nextTarget = target;
}

export function Diagnostics_takeBinding() {
    const taken = [Diagnostics_nextBinding, Diagnostics_nextTarget];
    Diagnostics_nextBinding = defaultOf();
    Diagnostics_nextTarget = defaultOf();
    return taken;
}

export function Diagnostics_attachBinding(node, binding, target) {
    const info = Diagnostics_infoOf(node);
    NodeInfo__set_Binding_Z721C83C5(info, binding);
    NodeInfo__set_Target_4E60E31B(info, target);
    const existing = Diagnostics_targets.get(target);
    if (existing == null) {
        Diagnostics_targets.set(target, [NodeInfo__get_Id(info)]);
    }
    else {
        void (existing.push(NodeInfo__get_Id(info)));
    }
}

export function Diagnostics_describeScope(label, detail) {
    Diagnostics_pendingScopeLabel = label;
    Diagnostics_pendingScopeDetail = detail;
}

export function Diagnostics_previewOf(info) {
    if (NodeInfo__get_Peek(info) == null) {
        return "";
    }
    else {
        return Diagnostics_previewValue(Diagnostics_peekValue(info));
    }
}

function Diagnostics_bindingResult(info) {
    const target = NodeInfo__get_Target(info);
    if ((NodeInfo__get_Binding(info) == null) ? true : (target == null)) {
        return "";
    }
    else {
        try {
            return NodeInfo__get_Binding(info).startsWith("prop:") ? Diagnostics_previewValue(target[substring(NodeInfo__get_Binding(info), 5)]) : Diagnostics_describeWrite()(NodeInfo__get_Binding(info), target);
        }
        catch (matchValue) {
            return "";
        }
    }
}

function Diagnostics_currentDepth() {
    if (Diagnostics_evaluating == null) {
        return 0;
    }
    else {
        return (EvalFrame__get_Depth(Diagnostics_evaluating) + 1) | 0;
    }
}

export function Diagnostics_captureSite() {
    if ((Diagnostics_enabled() && Diagnostics_recording()) && Diagnostics_captureOrigins()) {
        return new Error();
    }
    else {
        return defaultOf();
    }
}

/**
 * `captureSite`, also while not recording.
 */
export function Diagnostics_captureSiteAlways() {
    if (Diagnostics_enabled() && Diagnostics_captureOrigins()) {
        return new Error();
    }
    else {
        return defaultOf();
    }
}

let Diagnostics_missed = 0;

/**
 * Writes made while Debug was enabled but not recording.
 */
export function Diagnostics_missedWrites() {
    return Diagnostics_missed | 0;
}

export function Diagnostics_writingFrom(site, fn) {
    if (site == null) {
        fn();
    }
    else {
        const outer = Diagnostics_writeSite;
        Diagnostics_writeSite = site;
        try {
            fn();
        }
        finally {
            Diagnostics_writeSite = outer;
        }
    }
}

export function Diagnostics_write(node, before, after) {
    const info = (Diagnostics_recording() && !Diagnostics_isHidden()) ? Diagnostics_infoOf(node) : defaultOf();
    if (!Diagnostics_recording() && !Diagnostics_isHidden()) {
        const target = Diagnostics_tryInfoOf(node);
        if ((target == null) ? true : !NodeInfo__get_Hidden(target)) {
            Diagnostics_missed = ((Diagnostics_missed + 1) | 0);
        }
        if (!(target == null) && !NodeInfo__get_Hidden(target)) {
            NodeInfo__set_Missed_Z524259A4(target, (NodeInfo__get_Missed(target) + 1) | 0);
        }
    }
    if ((Diagnostics_recording() && Diagnostics_isHidden()) && (Diagnostics_evaluating == null)) {
        const target_1 = Diagnostics_tryInfoOf(node);
        if (!(target_1 == null) && !NodeInfo__get_Hidden(target_1)) {
            Diagnostics_openUpdate(false, "", "").IsMount = false;
        }
    }
    if (!(info == null) && !NodeInfo__get_Hidden(info)) {
        let locate;
        if (Diagnostics_captureOrigins()) {
            if (Diagnostics_current == null) {
                locate = true;
            }
            else {
                const update = Diagnostics_current;
                locate = (update.Located < Diagnostics_maxLocated);
            }
        }
        else {
            locate = false;
        }
        let patternInput;
        if (locate) {
            const origin = (Diagnostics_writeSite == null) ? (new Error()) : Diagnostics_writeSite;
            const matchValue = Diagnostics_siteOf(origin);
            if (matchValue[1] === "") {
                const matchValue_1 = Diagnostics_libraryFileOf(origin);
                patternInput = ((matchValue_1 === "") ? ["", ""] : ["write in " + matchValue_1, ""]);
            }
            else {
                patternInput = ["write at " + matchValue[1], matchValue[2]];
            }
        }
        else {
            patternInput = ["", ""];
        }
        const writeLabel = patternInput[0];
        const location_1 = patternInput[1];
        const update_1 = (!Diagnostics_hasTrigger() && (Diagnostics_evaluating == null)) ? Diagnostics_openUpdate(false, writeLabel, location_1) : Diagnostics_openUpdate(false, "", "");
        if (locate) {
            update_1.Located = ((update_1.Located + 1) | 0);
        }
        const trigger = Diagnostics_triggerNow();
        NodeInfo__set_LastUpdate_Z524259A4(info, update_1.Id);
        NodeInfo__set_Missed_Z524259A4(info, 0);
        const relabel = () => {
            update_1.Trigger = ((writeLabel === "") ? "write" : writeLabel);
            update_1.TriggerLocation = location_1;
        };
        if (update_1.IsMount) {
            update_1.IsMount = false;
            if ((update_1.Trigger === "build") && !(trigger == null)) {
                update_1.Trigger = trigger;
            }
            else if (update_1.Trigger === "build") {
                relabel();
            }
        }
        else if (((update_1.Trigger === "dispose") && (trigger == null)) && (Diagnostics_evaluating == null)) {
            relabel();
        }
        if (((!(trigger == null) && (Diagnostics_evaluating == null)) && (update_1.TriggerLocation === "")) && (update_1.Trigger === trigger)) {
            update_1.TriggerLocation = location_1;
        }
        Diagnostics_addStep(update_1, 0, info, -1, (Diagnostics_evaluating == null) ? -1 : NodeInfo__get_Id(EvalFrame__get_Info(Diagnostics_evaluating)), true, Diagnostics_previewValue(before), Diagnostics_previewValue(after), 0, 0, location_1);
    }
}

export function Diagnostics_dirtied(observer, source) {
    const id = Diagnostics_currentUpdateId() | 0;
    if (id >= 0) {
        const info = Diagnostics_infoOf(observer);
        if (NodeInfo__get_CauseUpdate(info) !== id) {
            NodeInfo__set_CauseUpdate_Z524259A4(info, id);
            NodeInfo__set_CauseId_Z524259A4(info, NodeInfo__get_Id(Diagnostics_infoOf(source)));
        }
    }
}

export function Diagnostics_beginEval(node) {
    const info = Diagnostics_infoOf(node);
    const before = (((Diagnostics_recording() && !NodeInfo__get_Hidden(info)) && (NodeInfo__get_Kind(info) === 1)) && (NodeInfo__get_Runs(info) > 0)) ? Diagnostics_previewOf(info) : "";
    const started = Diagnostics_recording() ? ((typeof performance !== 'undefined' ? performance.now() : Date.now())) : 0;
    const frame = EvalFrame_$ctor_Z6050228F(info, Diagnostics_evaluating, started, before, Diagnostics_currentDepth());
    if ((Diagnostics_recording() && !NodeInfo__get_Hidden(info)) && !Diagnostics_isHidden()) {
        const update = Diagnostics_openUpdate(true, "", "");
        if (update.Steps.length < Diagnostics_maxSteps) {
            EvalFrame__set_Slot_Z524259A4(frame, update.Steps.length);
            EvalFrame__set_SlotUpdate_Z524259A4(frame, update.Id);
            Diagnostics_addStep(update, (NodeInfo__get_Kind(info) === 2) ? 2 : 1, info, (NodeInfo__get_CauseUpdate(info) >= 0) ? NodeInfo__get_CauseId(info) : -1, -1, false, before, "", 0, EvalFrame__get_Depth(frame), "");
        }
    }
    Diagnostics_evaluating = frame;
    return frame;
}

export function Diagnostics_endEval(frame, completed, changed) {
    let bind$0040;
    Diagnostics_evaluating = EvalFrame__get_Prev(frame);
    const info = EvalFrame__get_Info(frame);
    NodeInfo__set_Runs_Z524259A4(info, (NodeInfo__get_Runs(info) + 1) | 0);
    const causeUpdate = NodeInfo__get_CauseUpdate(info) | 0;
    NodeInfo__set_CauseUpdate_Z524259A4(info, -1);
    if (Diagnostics_recording() && !NodeInfo__get_Hidden(info)) {
        const duration = ((typeof performance !== 'undefined' ? performance.now() : Date.now())) - EvalFrame__get_Started(frame);
        NodeInfo__set_Time_5E38073B(info, NodeInfo__get_Time(info) + duration);
        const update = Diagnostics_openUpdate(true, "", "");
        NodeInfo__set_LastUpdate_Z524259A4(info, update.Id);
        NodeInfo__set_Missed_Z524259A4(info, 0);
        const cause = ((causeUpdate >= 0) ? NodeInfo__get_CauseId(info) : -1) | 0;
        const isEffect = NodeInfo__get_Kind(info) === 2;
        const after = !completed ? "threw" : (isEffect ? Diagnostics_bindingResult(info) : Diagnostics_previewOf(info));
        const changed_1 = completed && ((isEffect ? true : changed) ? true : (NodeInfo__get_Runs(info) === 1));
        if (((EvalFrame__get_SlotUpdate(frame) === update.Id) && (EvalFrame__get_Slot(frame) < update.Steps.length)) && (item_1(EvalFrame__get_Slot(frame), update.Steps).NodeId === NodeInfo__get_Id(info))) {
            setItem(update.Steps, EvalFrame__get_Slot(frame), (bind$0040 = item_1(EvalFrame__get_Slot(frame), update.Steps), new DebugStep(bind$0040.Order, bind$0040.Kind, bind$0040.NodeId, cause, bind$0040.WriterId, changed_1, bind$0040.Before, after, duration, bind$0040.Depth, bind$0040.Location)));
        }
        else {
            Diagnostics_addStep(update, isEffect ? 2 : 1, info, cause, -1, changed_1, EvalFrame__get_Before(frame), after, duration, EvalFrame__get_Depth(frame), "");
        }
    }
    else if (!NodeInfo__get_Hidden(info)) {
        NodeInfo__set_Missed_Z524259A4(info, (NodeInfo__get_Missed(info) + 1) | 0);
    }
}

function Diagnostics_openForDisposal() {
    if (Diagnostics_current == null) {
        const update_1 = Diagnostics_openUpdate(true, "", "");
        update_1.IsMount = false;
        if (Diagnostics_triggerNow() == null) {
            update_1.Trigger = "dispose";
        }
        return update_1;
    }
    else {
        return Diagnostics_current;
    }
}

export function Diagnostics_nodeDisposed(node) {
    const info = Diagnostics_tryInfoOf(node);
    if (!(info == null) && !NodeInfo__get_Disposed(info)) {
        NodeInfo__set_Disposed_Z1FBCCD16(info, true);
        Diagnostics_registry.delete(NodeInfo__get_Id(info));
        if (!(NodeInfo__get_Target(info) == null)) {
            const ids = Diagnostics_targets.get(NodeInfo__get_Target(info));
            if (!(ids == null)) {
                removeInPlace(NodeInfo__get_Id(info), ids, {
                    Equals: (x, y) => (x === y),
                    GetHashCode: (x) => (numberHash(x) | 0),
                });
            }
        }
        if (Diagnostics_recording() && !NodeInfo__get_Hidden(info)) {
            void (Diagnostics_openForDisposal().Disposed.push(NodeInfo__get_Id(info)));
        }
    }
}

/**
 * Forget an effect that ran once and was not kept, as if it never existed.
 */
export function Diagnostics_discard(node) {
    const info = Diagnostics_tryInfoOf(node);
    if (!(info == null)) {
        Diagnostics_nodeDisposed(node);
        if (Diagnostics_current == null) {
        }
        else {
            const update = Diagnostics_current;
            removeInPlace(NodeInfo__get_Id(info), update.Created, {
                Equals: (x, y) => (x === y),
                GetHashCode: (x) => (numberHash(x) | 0),
            });
            removeInPlace(NodeInfo__get_Id(info), update.Disposed, {
                Equals: (x_1, y_1) => (x_1 === y_1),
                GetHashCode: (x_1) => (numberHash(x_1) | 0),
            });
            const kept = findAll((step) => (step.NodeId !== NodeInfo__get_Id(info)), update.Steps);
            if (kept.length !== update.Steps.length) {
                clear(update.Steps);
                for (let i = 0, limit = ((kept.length - 1) | 0); i <= limit; i++) {
                    let bind$0040;
                    void (update.Steps.push((bind$0040 = (kept[i] ?? item_1(i, kept)), new DebugStep(i, bind$0040.Kind, bind$0040.NodeId, bind$0040.CauseId, bind$0040.WriterId, bind$0040.Changed, bind$0040.Before, bind$0040.After, bind$0040.Duration, bind$0040.Depth, bind$0040.Location))));
                }
            }
        }
    }
}

export function Diagnostics_scopeOpened(scope) {
    const previous = Diagnostics_currentScope;
    const displayOnly = Diagnostics_runsOwn();
    const parent = Diagnostics_ownerScope();
    const hidden = Diagnostics_isHidden();
    const label = (Diagnostics_pendingScopeLabel == null) ? "Signal.root" : Diagnostics_pendingScopeLabel;
    const detail = Diagnostics_pendingScopeDetail;
    Diagnostics_pendingScopeLabel = defaultOf();
    Diagnostics_pendingScopeDetail = defaultOf();
    const info = ScopeInfo_$ctor_68D22BB(Diagnostics_nextScopeId, new WeakRef(scope), label, detail, parent, hidden);
    ScopeInfo__set_Generation_Z524259A4(info, Diagnostics_generation);
    if (!(Diagnostics_evaluating == null)) {
        ScopeInfo__set_OpenedUnder_Z524259A4(info, NodeInfo__get_Id(EvalFrame__get_Info(Diagnostics_evaluating)));
    }
    if (!(parent == null) && !displayOnly) {
        Diagnostics_scopeParents.set(scope, Diagnostics_scopeOf(parent));
    }
    Diagnostics_nextScopeId = ((Diagnostics_nextScopeId + 1) | 0);
    Diagnostics_scopeInfos.set(scope, info);
    Diagnostics_scopes.set(ScopeInfo__get_Id(info), info);
    Diagnostics_collectedScopes.register(scope, ScopeInfo__get_Id(info));
    if (parent == null) {
        void (Diagnostics_roots.push(info));
    }
    else {
        void (ScopeInfo__get_Children(parent).push(info));
    }
    if (Diagnostics_recording() && !hidden) {
        const update = Diagnostics_openUpdate(true, "", "");
        ScopeInfo__set_CreatedIn_Z524259A4(info, update.Id);
        update.ScopesCreated = ((update.ScopesCreated + 1) | 0);
    }
    Diagnostics_currentScope = info;
    return previous;
}

export function Diagnostics_scopeClosed(previous) {
    Diagnostics_currentScope = (((previous == null) ? true : (ScopeInfo__get_Generation(previous) === Diagnostics_generation)) ? previous : defaultOf());
}

export function Diagnostics_renameCurrentScope(label) {
    if (!(Diagnostics_currentScope == null)) {
        ScopeInfo__set_Label_Z721C83C5(Diagnostics_currentScope, label);
    }
}

export function Diagnostics_scopeDisposed(scope) {
    const info = Diagnostics_scopeInfoOf(scope);
    if (!(info == null) && !ScopeInfo__get_Disposed(info)) {
        Diagnostics_retire(info);
        if (Diagnostics_recording() && !ScopeInfo__get_Hidden(info)) {
            const update = Diagnostics_openForDisposal();
            update.ScopesDisposed = ((update.ScopesDisposed + 1) | 0);
        }
    }
}

export function Diagnostics_flushed() {
    let update;
    let matchResult, update_1;
    if (Diagnostics_current != null) {
        if ((update = Diagnostics_current, !update.IsMount)) {
            matchResult = 0;
            update_1 = Diagnostics_current;
        }
        else {
            matchResult = 1;
        }
    }
    else {
        matchResult = 1;
    }
    switch (matchResult) {
        case 0: {
            if (Diagnostics_evaluating == null) {
                Diagnostics_close();
            }
            else {
                queueMicrotask(() => {
                    Diagnostics_close();
                });
            }
            break;
        }
        case 1: {
            break;
        }
    }
}

export function Diagnostics_clearUpdates() {
    clear(Diagnostics_updates);
    Diagnostics_taskFlushes.clear();
    Diagnostics_keptPerTask.clear();
    Diagnostics_recorded = 0;
}

export function Diagnostics_reset() {
    Diagnostics_recording(true);
    Diagnostics_captureOrigins(true);
    Diagnostics_generation = ((Diagnostics_generation + 1) | 0);
    Diagnostics_nodeInfos = Diagnostics_newWeakMap();
    Diagnostics_scopeInfos = Diagnostics_newWeakMap();
    Diagnostics_scopeParents = Diagnostics_newWeakMap();
    Diagnostics_targets = Diagnostics_newWeakMap();
    Diagnostics_current = undefined;
    clear(Diagnostics_updates);
    Diagnostics_taskFlushes.clear();
    Diagnostics_keptPerTask.clear();
    Diagnostics_recorded = 0;
    Diagnostics_registry.clear();
    Diagnostics_scopes.clear();
    clear(Diagnostics_roots);
    Diagnostics_currentScope = defaultOf();
    Diagnostics_evaluating = defaultOf();
    Diagnostics_pendingScopeLabel = defaultOf();
    Diagnostics_pendingScopeDetail = defaultOf();
    Diagnostics_nextBinding = defaultOf();
    Diagnostics_nextTarget = defaultOf();
    Diagnostics_nextOrigin = defaultOf();
    Diagnostics_trigger(defaultOf());
    Diagnostics_pendingTrigger = defaultOf();
}

