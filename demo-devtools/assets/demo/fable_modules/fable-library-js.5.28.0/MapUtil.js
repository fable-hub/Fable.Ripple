import { Exception } from "./Util.js";
//#region fable_modules/fable-library-js.5.28.0/MapUtil.js
function tryGetValue(map, key, defaultValue) {
	if (map.has(key)) {
		defaultValue.contents = map.get(key);
		return true;
	}
	return false;
}
function addToSet(v, set) {
	if (set.has(v)) return false;
	set.add(v);
	return true;
}
function addToDict(dict, k, v) {
	if (dict.has(k)) throw new Exception("An item with the same key has already been added. Key: " + k);
	dict.set(k, v);
}
function getItemFromDict(map, key) {
	if (map.has(key)) return map.get(key);
	else throw new Exception(`The given key '${key}' was not present in the dictionary.`);
}
//#endregion
export { addToDict, addToSet, getItemFromDict, tryGetValue };

//# sourceMappingURL=MapUtil.js.map