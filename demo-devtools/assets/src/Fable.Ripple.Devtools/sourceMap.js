//#region ../src/Fable.Ripple.Devtools/sourceMap.js
var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var maps = /* @__PURE__ */ new Map();
var resolved = /* @__PURE__ */ new Map();
function decodeSegment(text) {
	const values = [];
	let value = 0;
	let shift = 0;
	for (const char of text) {
		const digit = B64.indexOf(char);
		value += (digit & 31) << shift;
		if (digit & 32) shift += 5;
		else {
			values.push(value & 1 ? -(value >>> 1) : value >>> 1);
			value = 0;
			shift = 0;
		}
	}
	return values;
}
function lookup(map, line, column, preferred) {
	const lines = map.mappings.split(";");
	let source = 0;
	let originalLine = 0;
	let originalColumn = 0;
	let best = null;
	let bestPreferred = null;
	let lastPreferred = null;
	let nextPreferred = null;
	for (let i = 0; i < lines.length && i <= line; i++) {
		let generatedColumn = 0;
		for (const segment of lines[i].split(",")) {
			if (!segment) continue;
			const v = decodeSegment(segment);
			generatedColumn += v[0];
			if (v.length < 4) continue;
			source += v[1];
			originalLine += v[2];
			originalColumn += v[3];
			const hit = {
				source,
				line: originalLine,
				column: originalColumn
			};
			const isPreferred = preferred(source);
			if (i < line || generatedColumn <= column) {
				if (isPreferred) lastPreferred = hit;
			}
			if (i === line) {
				if (best === null || generatedColumn <= column) best = hit;
				if (isPreferred && (bestPreferred === null || generatedColumn <= column)) bestPreferred = hit;
				if (isPreferred && generatedColumn > column && nextPreferred === null) nextPreferred = hit;
			}
		}
	}
	if (best && !preferred(best.source) && nextPreferred) return nextPreferred;
	return bestPreferred || lastPreferred || best;
}
async function loadMap(url) {
	if (!maps.has(url)) maps.set(url, (async () => {
		const text = await (await fetch(url)).text();
		const lines = text.split("\n");
		const refs = [...text.matchAll(/\/\/[#@] sourceMappingURL=(\S+)/g)];
		if (refs.length === 0) return {
			lines,
			map: null
		};
		const ref = refs[refs.length - 1][1];
		if (ref.startsWith("data:")) {
			const data = ref.slice(ref.indexOf(",") + 1);
			const json = ref.includes(";base64,") ? new TextDecoder().decode(Uint8Array.from(atob(data), (c) => c.charCodeAt(0))) : decodeURIComponent(data);
			return {
				lines,
				map: JSON.parse(json)
			};
		}
		return {
			lines,
			map: await (await fetch(new URL(ref, url))).json()
		};
	})().catch(() => {
		maps.delete(url);
		return null;
	}));
	return maps.get(url);
}
function resolveSource(location) {
	if (!location) return Promise.resolve(null);
	if (!resolved.has(location)) {
		const m = /^(.*):(\d+):(\d+)$/.exec(location);
		if (!m) return Promise.resolve(null);
		const [, url, line, column] = m;
		resolved.set(location, loadMap(url).then((loaded) => {
			if (!loaded || !loaded.map) return null;
			const map = loaded.map;
			const generated = (loaded.lines[Number(line) - 1] || "").slice(0, Number(column) - 1);
			let declared = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*$/.exec(generated);
			if (!declared && /^\s*(?:return\s+)?$/.test(generated)) {
				let open = 0;
				for (let back = Number(line) - 2; !declared && back >= 0 && back >= Number(line) - 7; back--) {
					const text = loaded.lines[back] || "";
					open += (text.match(/[({[]/g) || []).length - (text.match(/[)}\]]/g) || []).length;
					const candidate = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:\(\(\)\s*=>\s*\{)?\s*$/.exec(text);
					if (candidate && (open > 0 || back === Number(line) - 2 && /=\s*$/.test(text))) declared = candidate;
					else if (open <= 0 && /[;}]\s*$/.test(text)) break;
				}
			}
			const name = declared ? declared[1].replace(/_\d+$/, "").replace(/\$([0-9A-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16))) : null;
			const urlPath = url.split("?")[0];
			const base = urlPath.slice(urlPath.lastIndexOf("/") + 1).replace(/\.js$/, "");
			const owns = [base, base.endsWith(".fs") ? base : base + ".fs"];
			const hit = lookup(map, Number(line) - 1, Number(column) - 1, (i) => {
				const source = (map.sources[i] || "").split("?")[0];
				return owns.some((own) => source === own || source.endsWith("/" + own));
			});
			if (!hit) return null;
			const source = map.sources[hit.source] || "";
			const root = map.sourceRoot || "";
			let path = source;
			if (!source.startsWith("/") && !/^[a-z]+:/i.test(source)) path = new URL(root + source, url).pathname;
			else if (/^[a-z]+:/i.test(source)) path = new URL(source).pathname;
			return {
				file: path.slice(path.lastIndexOf("/") + 1),
				line: hit.line + 1,
				column: hit.column + 1,
				path,
				name
			};
		}).catch(() => null));
	}
	return resolved.get(location);
}
function openInEditor(path, line, column) {
	const base = "/Fable.Ripple/demo-devtools/";
	let file = decodeURIComponent(path.startsWith(base) ? path.slice(28) : path.replace(/^\/+/, ""));
	if (file.startsWith("@fs/")) file = /^@fs\/[A-Za-z]:\//.test(file) ? file.slice(4) : file.slice(3);
	fetch(`${base}__open-in-editor?file=${encodeURIComponent(`${file}:${line}:${column}`)}`).catch(() => {});
}
//#endregion
export { openInEditor, resolveSource };

//# sourceMappingURL=sourceMap.js.map