//#region fable_modules/fable-library-js.5.28.0/RegExp.js
function escape(str) {
	return str.replace(/[$()*+.?[\\\^{|}\]]/g, "\\$&");
}
function startsInsideSurrogatePair(reg, input, startAt) {
	return startAt > 0 && reg.unicode && (input.charCodeAt(startAt) & 64512) === 56320 && (input.charCodeAt(startAt - 1) & 64512) === 55296;
}
function execFrom(reg, input, startAt) {
	if (startsInsideSurrogatePair(reg, input, startAt)) {
		reg.lastIndex = startAt;
		const m = reg.exec(input.substring(0, startAt - 1) + "�" + input.substring(startAt));
		if (m != null && m.index === startAt) {
			m.input = input;
			return m;
		}
		startAt++;
	}
	reg.lastIndex = startAt;
	return reg.exec(input);
}
function isMatch(reg, input, startAt = 0) {
	if (startsInsideSurrogatePair(reg, input, startAt)) return execFrom(reg, input, startAt) != null;
	reg.lastIndex = startAt;
	return reg.test(input);
}
var matchRegex = Symbol("matchRegex");
function setMatchRegex(m, reg) {
	if (m != null) m[matchRegex] = reg;
	return m;
}
var groupInfosByRegex = /* @__PURE__ */ new WeakMap();
var groupInfosBySource = /* @__PURE__ */ new Map();
function scanGroups(source) {
	const info = {
		unnamed: [],
		names: [],
		reordered: false
	};
	let index = 0;
	let inClass = false;
	for (let i = 0; i < source.length; i++) {
		const c = source[i];
		if (c === "\\") i++;
		else if (inClass) inClass = c !== "]";
		else if (c === "[") inClass = true;
		else if (c === "(") {
			if (source[i + 1] !== "?") {
				info.unnamed.push(++index);
				info.reordered || (info.reordered = info.names.length > 0);
			} else if (source[i + 2] === "<" && source[i + 3] !== "=" && source[i + 3] !== "!") {
				index++;
				const name = source.substring(i + 3, source.indexOf(">", i));
				if (info.names.includes(name)) info.reordered = true;
				else info.names.push(name);
			}
		}
	}
	return [info, index];
}
function checkedGroupInfo(reg) {
	const [scanned, count] = scanGroups(reg.source);
	const probe = new RegExp("(?:" + reg.source + ")|", reg.flags).exec("");
	const names = Object.keys(probe.groups ?? {});
	if (count === probe.length - 1 && scanned.names.join(">") === names.join(">")) return scanned;
	return {
		unnamed: Array.from({ length: probe.length - 1 - names.length }, (_, i) => i + 1),
		names,
		reordered: false
	};
}
function getGroupInfo(reg) {
	let info = groupInfosByRegex.get(reg);
	if (info == null) {
		info = groupInfosBySource.get(reg.source);
		if (info == null) {
			info = checkedGroupInfo(reg);
			if (groupInfosBySource.size >= 256) groupInfosBySource.clear();
			groupInfosBySource.set(reg.source, info);
			groupInfosByRegex.set(reg, info);
		}
	}
	return info;
}
function toNetGroups(m, reg) {
	if (m.groups === void 0) return m;
	const info = getGroupInfo(reg);
	if (!info.reordered) return m;
	const { unnamed, names } = info;
	const res = new Array(1 + unnamed.length + names.length);
	res[0] = m[0];
	for (let k = 0; k < unnamed.length; k++) res[k + 1] = m[unnamed[k]];
	for (let k = 0; k < names.length; k++) res[k + 1 + unnamed.length] = m.groups[names[k]];
	res.index = m.index;
	res.input = m.input;
	res.groups = m.groups;
	res[matchRegex] = reg;
	return res;
}
var emptyMatch = Object.assign([void 0], {
	index: 0,
	input: ""
});
function matchOrNull(reg, input, startAt) {
	return setMatchRegex(execFrom(reg, input, startAt), reg);
}
function match(reg, input, startAt = 0) {
	return matchOrNull(reg, input, startAt) ?? emptyMatch;
}
function groups(m) {
	if (m == null) return emptyMatch;
	if (m.groups === void 0) return m;
	const reg = m[matchRegex];
	return reg == null ? m : toNetGroups(m, reg);
}
function groupValue(g) {
	return (Array.isArray(g) ? g[0] : g) ?? "";
}
function groupSuccess(g) {
	return (Array.isArray(g) ? g[0] : g) != null;
}
//#endregion
export { escape, groupSuccess, groupValue, groups, isMatch, match };

//# sourceMappingURL=RegExp.js.map