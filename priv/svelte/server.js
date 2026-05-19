//#region ../deps/live_svelte/assets/js/live_svelte/utils.ts
function normalizeComponents(components) {
	if (!Array.isArray(components.default) || !Array.isArray(components.filenames)) return components;
	const normalized = {};
	const len = Math.min(components.default.length, components.filenames.length);
	for (let index = 0; index < len; index++) {
		const Component = components.default[index].default;
		const name = components.filenames[index].replace("../svelte/", "").replace(".svelte", "");
		normalized[name] = Component;
	}
	return normalized;
}
//#endregion
//#region ../node_modules/svelte/src/constants.js
var UNINITIALIZED = Symbol("uninitialized");
//#endregion
//#region ../node_modules/svelte/src/escaping.js
var ATTR_REGEX = /[&"<]/g;
var CONTENT_REGEX = /[&<]/g;
/**
* @template V
* @param {V} value
* @param {boolean} [is_attr]
*/
function escape_html(value, is_attr) {
	const str = String(value ?? "");
	const pattern = is_attr ? ATTR_REGEX : CONTENT_REGEX;
	pattern.lastIndex = 0;
	let escaped = "";
	let last = 0;
	while (pattern.test(str)) {
		const i = pattern.lastIndex - 1;
		const ch = str[i];
		escaped += str.substring(last, i) + (ch === "&" ? "&amp;" : ch === "\"" ? "&quot;" : "&lt;");
		last = i + 1;
	}
	return escaped + str.substring(last);
}
//#endregion
//#region ../node_modules/clsx/dist/clsx.mjs
function r(e) {
	var t, f, n = "";
	if ("string" == typeof e || "number" == typeof e) n += e;
	else if ("object" == typeof e) if (Array.isArray(e)) {
		var o = e.length;
		for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
	} else for (f in e) e[f] && (n && (n += " "), n += f);
	return n;
}
function clsx$1() {
	for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
	return n;
}
Array.isArray;
Array.prototype.indexOf;
Array.prototype.includes;
Array.from;
Array.prototype;
var has_own_property = Object.prototype.hasOwnProperty;
var noop = () => {};
/**
* TODO replace with Promise.withResolvers once supported widely enough
* @template [T=void]
*/
function deferred() {
	/** @type {(value: T) => void} */
	var resolve;
	/** @type {(reason: any) => void} */
	var reject;
	return {
		promise: new Promise((res, rej) => {
			resolve = res;
			reject = rej;
		}),
		resolve,
		reject
	};
}
//#endregion
//#region ../node_modules/svelte/src/internal/shared/attributes.js
/**
* `<div translate={false}>` should be rendered as `<div translate="no">` and _not_
* `<div translate="false">`, which is equivalent to `<div translate="yes">`. There
* may be other odd cases that need to be added to this list in future
* @type {Record<string, Map<any, string>>}
*/
var replacements = { translate: new Map([[true, "yes"], [false, "no"]]) };
/**
* @template V
* @param {string} name
* @param {V} value
* @param {boolean} [is_boolean]
* @returns {string}
*/
function attr(name, value, is_boolean = false) {
	if (name === "hidden" && value !== "until-found") is_boolean = true;
	if (value == null || !value && is_boolean) return "";
	const normalized = has_own_property.call(replacements, name) && replacements[name].get(value) || value;
	return ` ${name}${is_boolean ? `=""` : `="${escape_html(normalized, true)}"`}`;
}
/**
* Small wrapper around clsx to preserve Svelte's (weird) handling of falsy values.
* TODO Svelte 6 revisit this, and likely turn all falsy values into the empty string (what clsx also does)
* @param  {any} value
*/
function clsx(value) {
	if (typeof value === "object") return clsx$1(value);
	else return value ?? "";
}
var whitespace = [..." 	\n\r\f\xA0\v﻿"];
/**
* @param {any} value
* @param {string | null} [hash]
* @param {Record<string, boolean>} [directives]
* @returns {string | null}
*/
function to_class(value, hash, directives) {
	var classname = value == null ? "" : "" + value;
	if (hash) classname = classname ? classname + " " + hash : hash;
	if (directives) {
		for (var key of Object.keys(directives)) if (directives[key]) classname = classname ? classname + " " + key : key;
		else if (classname.length) {
			var len = key.length;
			var a = 0;
			while ((a = classname.indexOf(key, a)) >= 0) {
				var b = a + len;
				if ((a === 0 || whitespace.includes(classname[a - 1])) && (b === classname.length || whitespace.includes(classname[b]))) classname = (a === 0 ? "" : classname.substring(0, a)) + classname.substring(b + 1);
				else a = b;
			}
		}
	}
	return classname === "" ? null : classname;
}
/**
*
* @param {Record<string,any>} styles
* @param {boolean} important
*/
function append_styles(styles, important = false) {
	var separator = important ? " !important;" : ";";
	var css = "";
	for (var key of Object.keys(styles)) {
		var value = styles[key];
		if (value != null && value !== "") css += " " + key + ": " + value + separator;
	}
	return css;
}
/**
* @param {string} name
* @returns {string}
*/
function to_css_name(name) {
	if (name[0] !== "-" || name[1] !== "-") return name.toLowerCase();
	return name;
}
/**
* @param {any} value
* @param {Record<string, any> | [Record<string, any>, Record<string, any>]} [styles]
* @returns {string | null}
*/
function to_style(value, styles) {
	if (styles) {
		var new_style = "";
		/** @type {Record<string,any> | undefined} */
		var normal_styles;
		/** @type {Record<string,any> | undefined} */
		var important_styles;
		if (Array.isArray(styles)) {
			normal_styles = styles[0];
			important_styles = styles[1];
		} else normal_styles = styles;
		if (value) {
			value = String(value).replaceAll(/\s*\/\*.*?\*\/\s*/g, "").trim();
			/** @type {boolean | '"' | "'"} */
			var in_str = false;
			var in_apo = 0;
			var in_comment = false;
			var reserved_names = [];
			if (normal_styles) reserved_names.push(...Object.keys(normal_styles).map(to_css_name));
			if (important_styles) reserved_names.push(...Object.keys(important_styles).map(to_css_name));
			var start_index = 0;
			var name_index = -1;
			const len = value.length;
			for (var i = 0; i < len; i++) {
				var c = value[i];
				if (in_comment) {
					if (c === "/" && value[i - 1] === "*") in_comment = false;
				} else if (in_str) {
					if (in_str === c) in_str = false;
				} else if (c === "/" && value[i + 1] === "*") in_comment = true;
				else if (c === "\"" || c === "'") in_str = c;
				else if (c === "(") in_apo++;
				else if (c === ")") in_apo--;
				if (!in_comment && in_str === false && in_apo === 0) {
					if (c === ":" && name_index === -1) name_index = i;
					else if (c === ";" || i === len - 1) {
						if (name_index !== -1) {
							var name = to_css_name(value.substring(start_index, name_index).trim());
							if (!reserved_names.includes(name)) {
								if (c !== ";") i++;
								var property = value.substring(start_index, i).trim();
								new_style += " " + property + ";";
							}
						}
						start_index = i + 1;
						name_index = -1;
					}
				}
			}
		}
		if (normal_styles) new_style += append_styles(normal_styles);
		if (important_styles) new_style += append_styles(important_styles, true);
		new_style = new_style.trim();
		return new_style === "" ? null : new_style;
	}
	return value == null ? null : String(value);
}
//#endregion
//#region ../node_modules/svelte/src/internal/client/constants.js
var CLEAN = 1024;
var DIRTY = 2048;
var MAYBE_DIRTY = 4096;
/**
* 'Transparent' effects do not create a transition boundary.
* This is on a block effect 99% of the time but may also be on a branch effect if its parent block effect was pruned
*/
var EFFECT_TRANSPARENT = 65536;
var EFFECT_PRESERVED = 1 << 19;
/** allow users to ignore aborted signal errors if `reason.name === 'StaleReactionError` */
var STALE_REACTION = new class StaleReactionError extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}();
globalThis.document?.contentType;
//#endregion
//#region ../node_modules/svelte/src/internal/flags/index.js
/** True if experimental.async=true */
var async_mode_flag = false;
~(DIRTY | MAYBE_DIRTY | CLEAN);
EFFECT_TRANSPARENT | EFFECT_PRESERVED;
//#endregion
//#region ../node_modules/svelte/src/internal/server/hydration.js
var BLOCK_OPEN = `<!--[-->`;
var BLOCK_CLOSE = `<!--]-->`;
/**
* Attributes that are boolean, i.e. they are present or not present.
*/
var DOM_BOOLEAN_ATTRIBUTES = [
	"allowfullscreen",
	"async",
	"autofocus",
	"autoplay",
	"checked",
	"controls",
	"default",
	"disabled",
	"formnovalidate",
	"indeterminate",
	"inert",
	"ismap",
	"loop",
	"multiple",
	"muted",
	"nomodule",
	"novalidate",
	"open",
	"playsinline",
	"readonly",
	"required",
	"reversed",
	"seamless",
	"selected",
	"webkitdirectory",
	"defer",
	"disablepictureinpicture",
	"disableremoteplayback"
];
/**
* Returns `true` if `name` is a boolean attribute
* @param {string} name
*/
function is_boolean_attribute(name) {
	return DOM_BOOLEAN_ATTRIBUTES.includes(name);
}
[...DOM_BOOLEAN_ATTRIBUTES];
//#endregion
//#region ../node_modules/svelte/src/internal/server/abort-signal.js
/** @type {AbortController | null} */
var controller = null;
function abort() {
	controller?.abort(STALE_REACTION);
	controller = null;
}
//#endregion
//#region ../node_modules/svelte/src/internal/server/errors.js
/**
* The node API `AsyncLocalStorage` is not available, but is required to use async server rendering.
* @returns {never}
*/
function async_local_storage_unavailable() {
	const error = /* @__PURE__ */ new Error(`async_local_storage_unavailable\nThe node API \`AsyncLocalStorage\` is not available, but is required to use async server rendering.\nhttps://svelte.dev/e/async_local_storage_unavailable`);
	error.name = "Svelte error";
	throw error;
}
/**
* Encountered asynchronous work while rendering synchronously.
* @returns {never}
*/
function await_invalid() {
	const error = /* @__PURE__ */ new Error(`await_invalid\nEncountered asynchronous work while rendering synchronously.\nhttps://svelte.dev/e/await_invalid`);
	error.name = "Svelte error";
	throw error;
}
/**
* The `html` property of server render results has been deprecated. Use `body` instead.
* @returns {never}
*/
function html_deprecated() {
	const error = /* @__PURE__ */ new Error(`html_deprecated\nThe \`html\` property of server render results has been deprecated. Use \`body\` instead.\nhttps://svelte.dev/e/html_deprecated`);
	error.name = "Svelte error";
	throw error;
}
/**
* `csp.nonce` was set while `csp.hash` was `true`. These options cannot be used simultaneously.
* @returns {never}
*/
function invalid_csp() {
	const error = /* @__PURE__ */ new Error(`invalid_csp\n\`csp.nonce\` was set while \`csp.hash\` was \`true\`. These options cannot be used simultaneously.\nhttps://svelte.dev/e/invalid_csp`);
	error.name = "Svelte error";
	throw error;
}
/**
* The `idPrefix` option cannot include `--`.
* @returns {never}
*/
function invalid_id_prefix() {
	const error = /* @__PURE__ */ new Error(`invalid_id_prefix\nThe \`idPrefix\` option cannot include \`--\`.\nhttps://svelte.dev/e/invalid_id_prefix`);
	error.name = "Svelte error";
	throw error;
}
/**
* Could not resolve `render` context.
* @returns {never}
*/
function server_context_required() {
	const error = /* @__PURE__ */ new Error(`server_context_required\nCould not resolve \`render\` context.\nhttps://svelte.dev/e/server_context_required`);
	error.name = "Svelte error";
	throw error;
}
//#endregion
//#region ../node_modules/svelte/src/internal/server/context.js
/** @import { SSRContext } from '#server' */
/** @type {SSRContext | null} */
var ssr_context = null;
/** @param {SSRContext | null} v */
function set_ssr_context(v) {
	ssr_context = v;
}
/**
* @param {Function} [fn]
*/
function push(fn) {
	ssr_context = {
		p: ssr_context,
		c: null,
		r: null
	};
}
function pop() {
	ssr_context = ssr_context.p;
}
/**
* A `hydratable` value with key `%key%` was created, but at least part of it was not used during the render.
* 
* The `hydratable` was initialized in:
* %stack%
* @param {string} key
* @param {string} stack
*/
function unresolved_hydratable(key, stack) {
	console.warn(`https://svelte.dev/e/unresolved_hydratable`);
}
//#endregion
//#region ../node_modules/svelte/src/internal/server/render-context.js
/** @import { AsyncLocalStorage } from 'node:async_hooks' */
/** @import { RenderContext } from '#server' */
/** @type {Promise<void> | null} */
var current_render = null;
/** @type {RenderContext | null} */
var context = null;
/** @returns {RenderContext} */
function get_render_context() {
	const store = context ?? als?.getStore();
	if (!store) server_context_required();
	return store;
}
/**
* @template T
* @param {() => Promise<T>} fn
* @returns {Promise<T>}
*/
async function with_render_context(fn) {
	context = { hydratable: {
		lookup: /* @__PURE__ */ new Map(),
		comparisons: [],
		unresolved_promises: /* @__PURE__ */ new Map()
	} };
	if (in_webcontainer()) {
		const { promise, resolve } = deferred();
		const previous_render = current_render;
		current_render = promise;
		await previous_render;
		return fn().finally(resolve);
	}
	try {
		if (als === null) async_local_storage_unavailable();
		return als.run(context, fn);
	} finally {
		context = null;
	}
}
/** @type {AsyncLocalStorage<RenderContext | null> | null} */
var als = null;
/** @type {Promise<void> | null} */
var als_import = null;
/**
*
* @returns {Promise<void>}
*/
function init_render_context() {
	als_import ??= import("node:async_hooks").then((hooks) => {
		als = new hooks.AsyncLocalStorage();
	}).then(noop, noop);
	return als_import;
}
function in_webcontainer() {
	return !!globalThis.process?.versions?.webcontainer;
}
//#endregion
//#region ../node_modules/svelte/src/internal/server/crypto.js
var text_encoder;
var crypto;
/** @param {string} module_name */
var obfuscated_import = (module_name) => import(
	/* @vite-ignore */
	module_name
);
/** @param {string} data */
async function sha256(data) {
	text_encoder ??= new TextEncoder();
	crypto ??= globalThis.crypto?.subtle?.digest ? globalThis.crypto : (await obfuscated_import("node:crypto")).webcrypto;
	return base64_encode(await crypto.subtle.digest("SHA-256", text_encoder.encode(data)));
}
/**
* @param {Uint8Array} bytes
* @returns {string}
*/
function base64_encode(bytes) {
	if (globalThis.Buffer) return globalThis.Buffer.from(bytes).toString("base64");
	let binary = "";
	for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
	return btoa(binary);
}
var MAX_ARRAY_INDEX = 2 ** 32 - 1 - 1;
//#endregion
//#region ../node_modules/devalue/src/utils.js
/** @type {Record<string, string>} */
var escaped = {
	"<": "\\u003C",
	"\\": "\\\\",
	"\b": "\\b",
	"\f": "\\f",
	"\n": "\\n",
	"\r": "\\r",
	"	": "\\t",
	"\u2028": "\\u2028",
	"\u2029": "\\u2029"
};
var DevalueError = class extends Error {
	/**
	* @param {string} message
	* @param {string[]} keys
	* @param {any} [value] - The value that failed to be serialized
	* @param {any} [root] - The root value being serialized
	*/
	constructor(message, keys, value, root) {
		super(message);
		this.name = "DevalueError";
		this.path = keys.join("");
		this.value = value;
		this.root = root;
	}
};
/** @param {any} thing */
function is_primitive(thing) {
	return thing === null || typeof thing !== "object" && typeof thing !== "function";
}
var object_proto_names = /* @__PURE__ */ Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
/** @param {any} thing */
function is_plain_object(thing) {
	const proto = Object.getPrototypeOf(thing);
	return proto === Object.prototype || proto === null || Object.getPrototypeOf(proto) === null || Object.getOwnPropertyNames(proto).sort().join("\0") === object_proto_names;
}
/** @param {any} thing */
function get_type(thing) {
	return Object.prototype.toString.call(thing).slice(8, -1);
}
/** @param {string} char */
function get_escaped_char(char) {
	switch (char) {
		case "\"": return "\\\"";
		case "<": return "\\u003C";
		case "\\": return "\\\\";
		case "\n": return "\\n";
		case "\r": return "\\r";
		case "	": return "\\t";
		case "\b": return "\\b";
		case "\f": return "\\f";
		case "\u2028": return "\\u2028";
		case "\u2029": return "\\u2029";
		default: return char < " " ? `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}` : "";
	}
}
/** @param {string} str */
function stringify_string(str) {
	let result = "";
	let last_pos = 0;
	const len = str.length;
	for (let i = 0; i < len; i += 1) {
		const char = str[i];
		const replacement = get_escaped_char(char);
		if (replacement) {
			result += str.slice(last_pos, i) + replacement;
			last_pos = i + 1;
		}
	}
	return `"${last_pos === 0 ? str : result + str.slice(last_pos)}"`;
}
/** @param {Record<string | symbol, any>} object */
function enumerable_symbols(object) {
	return Object.getOwnPropertySymbols(object).filter((symbol) => Object.getOwnPropertyDescriptor(object, symbol).enumerable);
}
var is_identifier = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
/** @param {string} key */
function stringify_key(key) {
	return is_identifier.test(key) ? "." + key : "[" + JSON.stringify(key) + "]";
}
/** @param {number} n */
function is_valid_array_index(n) {
	if (!Number.isInteger(n)) return false;
	if (n < 0) return false;
	if (n > MAX_ARRAY_INDEX) return false;
	return true;
}
/** @param {string} s */
function is_valid_array_index_string(s) {
	if (s.length === 0) return false;
	if (s.length > 1 && s.charCodeAt(0) === 48) return false;
	for (let i = 0; i < s.length; i++) {
		const c = s.charCodeAt(i);
		if (c < 48 || c > 57) return false;
	}
	return is_valid_array_index(+s);
}
/**
* Finds the populated indices of an array.
* @param {unknown[]} array
*/
function valid_array_indices(array) {
	const keys = Object.keys(array);
	for (var i = keys.length - 1; i >= 0; i--) if (is_valid_array_index_string(keys[i])) break;
	keys.length = i + 1;
	return keys;
}
//#endregion
//#region ../node_modules/devalue/src/uneval.js
var chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$";
var unsafe_chars = /[<\b\f\n\r\t\0\u2028\u2029]/g;
var reserved = /^(?:do|if|in|for|int|let|new|try|var|byte|case|char|else|enum|goto|long|this|void|with|await|break|catch|class|const|final|float|short|super|throw|while|yield|delete|double|export|import|native|return|switch|throws|typeof|boolean|default|extends|finally|package|private|abstract|continue|debugger|function|volatile|interface|protected|transient|implements|instanceof|synchronized)$/;
/**
* Turn a value into the JavaScript that creates an equivalent value
* @param {any} value
* @param {(value: any, uneval: (value: any) => string) => string | void} [replacer]
*/
function uneval(value, replacer) {
	const counts = /* @__PURE__ */ new Map();
	/** @type {string[]} */
	const keys = [];
	const custom = /* @__PURE__ */ new Map();
	/** @param {any} thing */
	function walk(thing) {
		if (!is_primitive(thing)) {
			if (counts.has(thing)) {
				counts.set(thing, counts.get(thing) + 1);
				return;
			}
			counts.set(thing, 1);
			if (replacer) {
				const str = replacer(thing, (value) => uneval(value, replacer));
				if (typeof str === "string") {
					custom.set(thing, str);
					return;
				}
			}
			if (typeof thing === "function") throw new DevalueError(`Cannot stringify a function`, keys, thing, value);
			switch (get_type(thing)) {
				case "Number":
				case "BigInt":
				case "String":
				case "Boolean":
				case "Date":
				case "RegExp":
				case "URL":
				case "URLSearchParams": return;
				case "Array":
					/** @type {any[]} */ thing.forEach((value, i) => {
						keys.push(`[${i}]`);
						walk(value);
						keys.pop();
					});
					break;
				case "Set":
					Array.from(thing).forEach(walk);
					break;
				case "Map":
					for (const [key, value] of thing) {
						keys.push(`.get(${is_primitive(key) ? stringify_primitive(key) : "..."})`);
						walk(value);
						keys.pop();
					}
					break;
				case "Int8Array":
				case "Uint8Array":
				case "Uint8ClampedArray":
				case "Int16Array":
				case "Uint16Array":
				case "Float16Array":
				case "Int32Array":
				case "Uint32Array":
				case "Float32Array":
				case "Float64Array":
				case "BigInt64Array":
				case "BigUint64Array":
				case "DataView":
					walk(thing.buffer);
					return;
				case "ArrayBuffer": return;
				case "Temporal.Duration":
				case "Temporal.Instant":
				case "Temporal.PlainDate":
				case "Temporal.PlainTime":
				case "Temporal.PlainDateTime":
				case "Temporal.PlainMonthDay":
				case "Temporal.PlainYearMonth":
				case "Temporal.ZonedDateTime": return;
				default:
					if (!is_plain_object(thing)) throw new DevalueError(`Cannot stringify arbitrary non-POJOs`, keys, thing, value);
					if (enumerable_symbols(thing).length > 0) throw new DevalueError(`Cannot stringify POJOs with symbolic keys`, keys, thing, value);
					for (const key of Object.keys(thing)) {
						if (key === "__proto__") throw new DevalueError(`Cannot stringify objects with __proto__ keys`, keys, thing, value);
						keys.push(stringify_key(key));
						walk(thing[key]);
						keys.pop();
					}
			}
		} else if (typeof thing === "symbol") throw new DevalueError(`Cannot stringify a Symbol primitive`, keys, thing, value);
	}
	walk(value);
	const names = /* @__PURE__ */ new Map();
	Array.from(counts).filter((entry) => entry[1] > 1).sort((a, b) => b[1] - a[1]).forEach((entry, i) => {
		names.set(entry[0], get_name(i));
	});
	/**
	* @param {any} thing
	* @returns {string}
	*/
	function stringify(thing) {
		if (names.has(thing)) return names.get(thing);
		if (is_primitive(thing)) return stringify_primitive(thing);
		if (custom.has(thing)) return custom.get(thing);
		const type = get_type(thing);
		switch (type) {
			case "Number":
			case "String":
			case "Boolean":
			case "BigInt": return `Object(${stringify(thing.valueOf())})`;
			case "RegExp":
				const { source, flags } = thing;
				return flags ? `new RegExp(${stringify_string(source)},"${flags}")` : `new RegExp(${stringify_string(source)})`;
			case "Date": return `new Date(${thing.getTime()})`;
			case "URL": return `new URL(${stringify_string(thing.toString())})`;
			case "URLSearchParams": return `new URLSearchParams(${stringify_string(thing.toString())})`;
			case "Array": {
				let has_holes = false;
				let result = "[";
				for (let i = 0; i < thing.length; i += 1) {
					if (i > 0) result += ",";
					if (Object.hasOwn(thing, i)) result += stringify(thing[i]);
					else if (!has_holes) {
						const populated_keys = valid_array_indices(thing);
						const population = populated_keys.length;
						const d = String(thing.length).length;
						if (thing.length + 2 > 25 + d + population * (d + 2)) {
							const entries = populated_keys.map((k) => `${k}:${stringify(thing[k])}`).join(",");
							return `Object.assign(Array(${thing.length}),{${entries}})`;
						}
						has_holes = true;
						i -= 1;
					}
				}
				const tail = thing.length === 0 || thing.length - 1 in thing ? "" : ",";
				return result + tail + "]";
			}
			case "Set":
			case "Map": return `new ${type}([${Array.from(thing).map(stringify).join(",")}])`;
			case "Int8Array":
			case "Uint8Array":
			case "Uint8ClampedArray":
			case "Int16Array":
			case "Uint16Array":
			case "Float16Array":
			case "Int32Array":
			case "Uint32Array":
			case "Float32Array":
			case "Float64Array":
			case "BigInt64Array":
			case "BigUint64Array": {
				let str = `new ${type}`;
				if (!names.has(thing.buffer)) {
					const array = new thing.constructor(thing.buffer);
					str += `([${array}])`;
				} else str += `(${stringify(thing.buffer)})`;
				if (thing.byteLength !== thing.buffer.byteLength) {
					const start = thing.byteOffset / thing.BYTES_PER_ELEMENT;
					const end = start + thing.length;
					str += `.subarray(${start},${end})`;
				}
				return str;
			}
			case "DataView": {
				let str = `new DataView`;
				if (!names.has(thing.buffer)) str += `(new Uint8Array([${new Uint8Array(thing.buffer)}]).buffer`;
				else str += `(${stringify(thing.buffer)}`;
				if (thing.byteLength !== thing.buffer.byteLength) str += `,${thing.startOffset},${thing.byteLength}`;
				return str + ")";
			}
			case "ArrayBuffer": return `new Uint8Array([${new Uint8Array(thing).toString()}]).buffer`;
			case "Temporal.Duration":
			case "Temporal.Instant":
			case "Temporal.PlainDate":
			case "Temporal.PlainTime":
			case "Temporal.PlainDateTime":
			case "Temporal.PlainMonthDay":
			case "Temporal.PlainYearMonth":
			case "Temporal.ZonedDateTime": return `${type}.from(${stringify_string(thing.toString())})`;
			default:
				const keys = Object.keys(thing);
				const obj = keys.map((key) => `${safe_key(key)}:${stringify(thing[key])}`).join(",");
				if (Object.getPrototypeOf(thing) === null) return keys.length > 0 ? `{${obj},__proto__:null}` : `{__proto__:null}`;
				return `{${obj}}`;
		}
	}
	const str = stringify(value);
	if (names.size) {
		/** @type {string[]} */
		const params = [];
		/** @type {string[]} */
		const statements = [];
		/** @type {string[]} */
		const values = [];
		names.forEach((name, thing) => {
			params.push(name);
			if (custom.has(thing)) {
				values.push(custom.get(thing));
				return;
			}
			if (is_primitive(thing)) {
				values.push(stringify_primitive(thing));
				return;
			}
			const type = get_type(thing);
			switch (type) {
				case "Number":
				case "String":
				case "Boolean":
				case "BigInt":
					values.push(`Object(${stringify(thing.valueOf())})`);
					break;
				case "RegExp":
					const { source, flags } = thing;
					const regexp = flags ? `new RegExp(${stringify_string(source)},"${flags}")` : `new RegExp(${stringify_string(source)})`;
					values.push(regexp);
					break;
				case "Date":
					values.push(`new Date(${thing.getTime()})`);
					break;
				case "URL":
					values.push(`new URL(${stringify_string(thing.toString())})`);
					break;
				case "URLSearchParams":
					values.push(`new URLSearchParams(${stringify_string(thing.toString())})`);
					break;
				case "Array":
					values.push(`Array(${thing.length})`);
					/** @type {any[]} */ thing.forEach((v, i) => {
						statements.push(`${name}[${i}]=${stringify(v)}`);
					});
					break;
				case "Set":
					values.push(`new Set`);
					statements.push(`${name}.${Array.from(thing).map((v) => `add(${stringify(v)})`).join(".")}`);
					break;
				case "Map":
					values.push(`new Map`);
					statements.push(`${name}.${Array.from(thing).map(([k, v]) => `set(${stringify(k)}, ${stringify(v)})`).join(".")}`);
					break;
				case "Int8Array":
				case "Uint8Array":
				case "Uint8ClampedArray":
				case "Int16Array":
				case "Uint16Array":
				case "Float16Array":
				case "Int32Array":
				case "Uint32Array":
				case "Float32Array":
				case "Float64Array":
				case "BigInt64Array":
				case "BigUint64Array": {
					let str = `new ${type}`;
					if (!names.has(thing.buffer)) {
						const array = new thing.constructor(thing.buffer);
						str += `([${array}])`;
					} else str += `(${stringify(thing.buffer)})`;
					if (thing.byteLength !== thing.buffer.byteLength) {
						const start = thing.byteOffset / thing.BYTES_PER_ELEMENT;
						const end = start + thing.length;
						str += `.subarray(${start},${end})`;
					}
					values.push(`{}`);
					statements.push(`${name}=${str}`);
					break;
				}
				case "DataView": {
					let str = `new DataView`;
					if (!names.has(thing.buffer)) str += `(new Uint8Array([${new Uint8Array(thing.buffer)}]).buffer`;
					else str += `(${stringify(thing.buffer)}`;
					if (thing.byteLength !== thing.buffer.byteLength) str += `,${thing.byteOffset},${thing.byteLength}`;
					str += ")";
					values.push(`{}`);
					statements.push(`${name}=${str}`);
					break;
				}
				case "ArrayBuffer":
					values.push(`new Uint8Array([${new Uint8Array(thing)}]).buffer`);
					break;
				default:
					values.push(Object.getPrototypeOf(thing) === null ? "Object.create(null)" : "{}");
					Object.keys(thing).forEach((key) => {
						statements.push(`${name}${safe_prop(key)}=${stringify(thing[key])}`);
					});
			}
		});
		statements.push(`return ${str}`);
		return `(function(${params.join(",")}){${statements.join(";")}}(${values.join(",")}))`;
	} else return str;
}
/** @param {number} num */
function get_name(num) {
	let name = "";
	do {
		name = chars[num % 54] + name;
		num = ~~(num / 54) - 1;
	} while (num >= 0);
	return reserved.test(name) ? `${name}0` : name;
}
/** @param {string} c */
function escape_unsafe_char(c) {
	return escaped[c] || c;
}
/** @param {string} str */
function escape_unsafe_chars(str) {
	return str.replace(unsafe_chars, escape_unsafe_char);
}
/** @param {string} key */
function safe_key(key) {
	return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? key : escape_unsafe_chars(JSON.stringify(key));
}
/** @param {string} key */
function safe_prop(key) {
	return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? `.${key}` : `[${escape_unsafe_chars(JSON.stringify(key))}]`;
}
/** @param {any} thing */
function stringify_primitive(thing) {
	const type = typeof thing;
	if (type === "string") return stringify_string(thing);
	if (thing === void 0) return "void 0";
	if (thing === 0 && 1 / thing < 0) return "-0";
	const str = String(thing);
	if (type === "number") return str.replace(/^(-)?0\./, "$1.");
	if (type === "bigint") return thing + "n";
	return str;
}
//#endregion
//#region ../node_modules/svelte/src/internal/server/renderer.js
/** @import { Component } from 'svelte' */
/** @import { Csp, HydratableContext, RenderOutput, SSRContext, SyncRenderOutput, Sha256Source } from './types.js' */
/** @import { MaybePromise } from '#shared' */
/** @typedef {'head' | 'body'} RendererType */
/** @typedef {{ [key in RendererType]: string }} AccumulatedContent */
/**
* @typedef {string | Renderer} RendererItem
*/
/**
* Renderers are basically a tree of `string | Renderer`s, where each `Renderer` in the tree represents
* work that may or may not have completed. A renderer can be {@link collect}ed to aggregate the
* content from itself and all of its children, but this will throw if any of the children are
* performing asynchronous work. To asynchronously collect a renderer, just `await` it.
*
* The `string` values within a renderer are always associated with the {@link type} of that renderer. To switch types,
* call {@link child} with a different `type` argument.
*/
var Renderer = class Renderer {
	/**
	* The contents of the renderer.
	* @type {RendererItem[]}
	*/
	#out = [];
	/**
	* Any `onDestroy` callbacks registered during execution of this renderer.
	* @type {(() => void)[] | undefined}
	*/
	#on_destroy = void 0;
	/**
	* Whether this renderer is a component body.
	* @type {boolean}
	*/
	#is_component_body = false;
	/**
	* If set, this renderer is an error boundary. When async collection
	* of the children fails, the failed snippet is rendered instead.
	* @type {{
	* 	failed: (renderer: Renderer, error: unknown, reset: () => void) => void;
	* 	transformError: (error: unknown) => unknown;
	* 	context: SSRContext | null;
	* } | null}
	*/
	#boundary = null;
	/**
	* The type of string content that this renderer is accumulating.
	* @type {RendererType}
	*/
	type;
	/** @type {Renderer | undefined} */
	#parent;
	/**
	* Asynchronous work associated with this renderer
	* @type {Promise<void> | undefined}
	*/
	promise = void 0;
	/**
	* State which is associated with the content tree as a whole.
	* It will be re-exposed, uncopied, on all children.
	* @type {SSRState}
	* @readonly
	*/
	global;
	/**
	* State that is local to the branch it is declared in.
	* It will be shallow-copied to all children.
	*
	* @type {{ select_value: string | undefined }}
	*/
	local;
	/**
	* @param {SSRState} global
	* @param {Renderer | undefined} [parent]
	*/
	constructor(global, parent) {
		this.#parent = parent;
		this.global = global;
		this.local = parent ? { ...parent.local } : { select_value: void 0 };
		this.type = parent ? parent.type : "body";
	}
	/**
	* @param {(renderer: Renderer) => void} fn
	*/
	head(fn) {
		const head = new Renderer(this.global, this);
		head.type = "head";
		this.#out.push(head);
		head.child(fn);
	}
	/**
	* @param {Array<Promise<void>>} blockers
	* @param {(renderer: Renderer) => void} fn
	*/
	async_block(blockers, fn) {
		this.#out.push(BLOCK_OPEN);
		this.async(blockers, fn);
		this.#out.push(BLOCK_CLOSE);
	}
	/**
	* @param {Array<Promise<void>>} blockers
	* @param {(renderer: Renderer) => void} fn
	*/
	async(blockers, fn) {
		let callback = fn;
		if (blockers.length > 0) {
			const context = ssr_context;
			callback = (renderer) => {
				return Promise.all(blockers).then(() => {
					const previous_context = ssr_context;
					try {
						set_ssr_context(context);
						return fn(renderer);
					} finally {
						set_ssr_context(previous_context);
					}
				});
			};
		}
		this.child(callback);
	}
	/**
	* @param {Array<() => void>} thunks
	*/
	run(thunks) {
		const context = ssr_context;
		let promise = Promise.resolve(thunks[0]());
		const promises = [promise];
		for (const fn of thunks.slice(1)) {
			promise = promise.then(() => {
				const previous_context = ssr_context;
				set_ssr_context(context);
				try {
					return fn();
				} finally {
					set_ssr_context(previous_context);
				}
			});
			promises.push(promise);
		}
		promise.catch(noop);
		this.promise = promise;
		return promises;
	}
	/**
	* @param {(renderer: Renderer) => MaybePromise<void>} fn
	*/
	child_block(fn) {
		this.#out.push(BLOCK_OPEN);
		this.child(fn);
		this.#out.push(BLOCK_CLOSE);
	}
	/**
	* Create a child renderer. The child renderer inherits the state from the parent,
	* but has its own content.
	* @param {(renderer: Renderer) => MaybePromise<void>} fn
	*/
	child(fn) {
		const child = new Renderer(this.global, this);
		this.#out.push(child);
		const parent = ssr_context;
		set_ssr_context({
			...ssr_context,
			p: parent,
			c: null,
			r: child
		});
		const result = fn(child);
		set_ssr_context(parent);
		if (result instanceof Promise) {
			result.catch(noop);
			result.finally(() => set_ssr_context(null)).catch(noop);
			if (child.global.mode === "sync") await_invalid();
			child.promise = result;
		}
		return child;
	}
	/**
	* Render children inside an error boundary. If the children throw and the API-level
	* `transformError` transform handles the error (doesn't re-throw), the `failed` snippet is
	* rendered instead. Otherwise the error propagates.
	*
	* @param {{ failed?: (renderer: Renderer, error: unknown, reset: () => void) => void }} props
	* @param {(renderer: Renderer) => MaybePromise<void>} children_fn
	*/
	boundary(props, children_fn) {
		const child = new Renderer(this.global, this);
		this.#out.push(child);
		const parent_context = ssr_context;
		if (props.failed) child.#boundary = {
			failed: props.failed,
			transformError: this.global.transformError,
			context: parent_context
		};
		set_ssr_context({
			...ssr_context,
			p: parent_context,
			c: null,
			r: child
		});
		try {
			const result = children_fn(child);
			set_ssr_context(parent_context);
			if (result instanceof Promise) {
				if (child.global.mode === "sync") await_invalid();
				result.catch(noop);
				child.promise = result;
			}
		} catch (error) {
			set_ssr_context(parent_context);
			const failed_snippet = props.failed;
			if (!failed_snippet) throw error;
			const result = this.global.transformError(error);
			child.#out.length = 0;
			child.#boundary = null;
			if (result instanceof Promise) {
				if (this.global.mode === "sync") await_invalid();
				child.promise = result.then((transformed) => {
					set_ssr_context(parent_context);
					child.#out.push(Renderer.#serialize_failed_boundary(transformed));
					failed_snippet(child, transformed, noop);
					child.#out.push(BLOCK_CLOSE);
				});
				child.promise.catch(noop);
			} else {
				child.#out.push(Renderer.#serialize_failed_boundary(result));
				failed_snippet(child, result, noop);
				child.#out.push(BLOCK_CLOSE);
			}
		}
	}
	/**
	* Create a component renderer. The component renderer inherits the state from the parent,
	* but has its own content. It is treated as an ordering boundary for ondestroy callbacks.
	* @param {(renderer: Renderer) => MaybePromise<void>} fn
	* @param {Function} [component_fn]
	* @returns {void}
	*/
	component(fn, component_fn) {
		push(component_fn);
		const child = this.child(fn);
		child.#is_component_body = true;
		pop();
	}
	/**
	* @param {Record<string, any>} attrs
	* @param {(renderer: Renderer) => void} fn
	* @param {string | undefined} [css_hash]
	* @param {Record<string, boolean> | undefined} [classes]
	* @param {Record<string, string> | undefined} [styles]
	* @param {number | undefined} [flags]
	* @param {boolean | undefined} [is_rich]
	* @returns {void}
	*/
	select(attrs, fn, css_hash, classes, styles, flags, is_rich) {
		const { value, ...select_attrs } = attrs;
		this.push(`<select${attributes(select_attrs, css_hash, classes, styles, flags)}>`);
		this.child((renderer) => {
			renderer.local.select_value = value;
			fn(renderer);
		});
		this.push(`${is_rich ? "<!>" : ""}</select>`);
	}
	/**
	* @param {Record<string, any>} attrs
	* @param {string | number | boolean | ((renderer: Renderer) => void)} body
	* @param {string | undefined} [css_hash]
	* @param {Record<string, boolean> | undefined} [classes]
	* @param {Record<string, string> | undefined} [styles]
	* @param {number | undefined} [flags]
	* @param {boolean | undefined} [is_rich]
	*/
	option(attrs, body, css_hash, classes, styles, flags, is_rich) {
		this.#out.push(`<option${attributes(attrs, css_hash, classes, styles, flags)}`);
		/**
		* @param {Renderer} renderer
		* @param {any} value
		* @param {{ head?: string, body: any }} content
		*/
		const close = (renderer, value, { head, body }) => {
			if (has_own_property.call(attrs, "value")) value = attrs.value;
			if (value === this.local.select_value) renderer.#out.push(" selected=\"\"");
			renderer.#out.push(`>${body}${is_rich ? "<!>" : ""}</option>`);
			if (head) renderer.head((child) => child.push(head));
		};
		if (typeof body === "function") this.child((renderer) => {
			const r = new Renderer(this.global, this);
			body(r);
			if (this.global.mode === "async") return r.#collect_content_async().then((content) => {
				close(renderer, content.body.replaceAll("<!---->", ""), content);
			});
			else {
				const content = r.#collect_content();
				close(renderer, content.body.replaceAll("<!---->", ""), content);
			}
		});
		else close(this, body, { body: escape_html(body) });
	}
	/**
	* @param {(renderer: Renderer) => void} fn
	*/
	title(fn) {
		const path = this.get_path();
		/** @param {string} head */
		const close = (head) => {
			this.global.set_title(head, path);
		};
		this.child((renderer) => {
			const r = new Renderer(renderer.global, renderer);
			fn(r);
			if (renderer.global.mode === "async") return r.#collect_content_async().then((content) => {
				close(content.head);
			});
			else close(r.#collect_content().head);
		});
	}
	/**
	* @param {string | (() => Promise<string>)} content
	*/
	push(content) {
		if (typeof content === "function") this.child(async (renderer) => renderer.push(await content()));
		else this.#out.push(content);
	}
	/**
	* @param {() => void} fn
	*/
	on_destroy(fn) {
		(this.#on_destroy ??= []).push(fn);
	}
	/**
	* @returns {number[]}
	*/
	get_path() {
		return this.#parent ? [...this.#parent.get_path(), this.#parent.#out.indexOf(this)] : [];
	}
	/**
	* @deprecated this is needed for legacy component bindings
	*/
	copy() {
		const copy = new Renderer(this.global, this.#parent);
		copy.#out = this.#out.map((item) => item instanceof Renderer ? item.copy() : item);
		copy.promise = this.promise;
		return copy;
	}
	/**
	* @param {Renderer} other
	* @deprecated this is needed for legacy component bindings
	*/
	subsume(other) {
		if (this.global.mode !== other.global.mode) throw new Error("invariant: A renderer cannot switch modes. If you're seeing this, there's a compiler bug. File an issue!");
		this.local = other.local;
		this.#out = other.#out.map((item, i) => {
			const current = this.#out[i];
			if (current instanceof Renderer && item instanceof Renderer) {
				current.subsume(item);
				return current;
			}
			return item;
		});
		this.promise = other.promise;
		this.type = other.type;
	}
	get length() {
		return this.#out.length;
	}
	/**
	* Creates the hydration comment that marks the start of a failed boundary.
	* The error is JSON-serialized and embedded inside an HTML comment for the client
	* to parse during hydration. The JSON is escaped to prevent `-->` or `<!--` sequences
	* from breaking out of the comment (XSS). Uses unicode escapes which `JSON.parse()`
	* handles transparently.
	* @param {unknown} error
	* @returns {string}
	*/
	static #serialize_failed_boundary(error) {
		return `<!--[?${JSON.stringify(error).replace(/>/g, "\\u003e").replace(/</g, "\\u003c")}-->`;
	}
	/**
	* Only available on the server and when compiling with the `server` option.
	* Takes a component and returns an object with `body` and `head` properties on it, which you can use to populate the HTML when server-rendering your app.
	* @template {Record<string, any>} Props
	* @param {Component<Props>} component
	* @param {{ props?: Omit<Props, '$$slots' | '$$events'>; context?: Map<any, any>; idPrefix?: string; csp?: Csp }} [options]
	* @returns {RenderOutput}
	*/
	static render(component, options = {}) {
		/** @type {AccumulatedContent | undefined} */
		let sync;
		/** @type {Promise<AccumulatedContent & { hashes: { script: Sha256Source[] } }> | undefined} */
		let async;
		const result = {};
		Object.defineProperties(result, {
			html: { get: () => {
				return (sync ??= Renderer.#render(component, options)).body;
			} },
			head: { get: () => {
				return (sync ??= Renderer.#render(component, options)).head;
			} },
			body: { get: () => {
				return (sync ??= Renderer.#render(component, options)).body;
			} },
			hashes: { value: { script: "" } },
			then: { value: (onfulfilled, onrejected) => {
				if (!async_mode_flag) {
					const result = sync ??= Renderer.#render(component, options);
					const user_result = onfulfilled({
						head: result.head,
						body: result.body,
						html: result.body,
						hashes: { script: [] }
					});
					return Promise.resolve(user_result);
				}
				async ??= init_render_context().then(() => with_render_context(() => Renderer.#render_async(component, options)));
				return async.then((result) => {
					Object.defineProperty(result, "html", { get: () => {
						html_deprecated();
					} });
					return onfulfilled(result);
				}, onrejected);
			} }
		});
		return result;
	}
	/**
	* Collect all of the `onDestroy` callbacks registered during rendering. In an async context, this is only safe to call
	* after awaiting `collect_async`.
	*
	* Child renderers are "porous" and don't affect execution order, but component body renderers
	* create ordering boundaries. Within a renderer, callbacks run in order until hitting a component boundary.
	* @returns {Iterable<() => void>}
	*/
	*#collect_on_destroy() {
		for (const component of this.#traverse_components()) yield* component.#collect_ondestroy();
	}
	/**
	* Performs a depth-first search of renderers, yielding the deepest components first, then additional components as we backtrack up the tree.
	* @returns {Iterable<Renderer>}
	*/
	*#traverse_components() {
		for (const child of this.#out) if (typeof child !== "string") yield* child.#traverse_components();
		if (this.#is_component_body) yield this;
	}
	/**
	* @returns {Iterable<() => void>}
	*/
	*#collect_ondestroy() {
		if (this.#on_destroy) for (const fn of this.#on_destroy) yield fn;
		for (const child of this.#out) if (child instanceof Renderer && !child.#is_component_body) yield* child.#collect_ondestroy();
	}
	/**
	* Render a component. Throws if any of the children are performing asynchronous work.
	*
	* @template {Record<string, any>} Props
	* @param {Component<Props>} component
	* @param {{ props?: Omit<Props, '$$slots' | '$$events'>; context?: Map<any, any>; idPrefix?: string }} options
	* @returns {AccumulatedContent}
	*/
	static #render(component, options) {
		var previous_context = ssr_context;
		try {
			const renderer = Renderer.#open_render("sync", component, options);
			const content = renderer.#collect_content();
			return Renderer.#close_render(content, renderer);
		} finally {
			abort();
			set_ssr_context(previous_context);
		}
	}
	/**
	* Render a component.
	*
	* @template {Record<string, any>} Props
	* @param {Component<Props>} component
	* @param {{ props?: Omit<Props, '$$slots' | '$$events'>; context?: Map<any, any>; idPrefix?: string; csp?: Csp }} options
	* @returns {Promise<AccumulatedContent & { hashes: { script: Sha256Source[] } }>}
	*/
	static async #render_async(component, options) {
		const previous_context = ssr_context;
		try {
			const renderer = Renderer.#open_render("async", component, options);
			const content = await renderer.#collect_content_async();
			const hydratables = await renderer.#collect_hydratables();
			if (hydratables !== null) content.head = hydratables + content.head;
			return Renderer.#close_render(content, renderer);
		} finally {
			set_ssr_context(previous_context);
			abort();
		}
	}
	/**
	* Collect all of the code from the `out` array and return it as a string, or a promise resolving to a string.
	* @param {AccumulatedContent} content
	* @returns {AccumulatedContent}
	*/
	#collect_content(content = {
		head: "",
		body: ""
	}) {
		for (const item of this.#out) if (typeof item === "string") content[this.type] += item;
		else if (item instanceof Renderer) item.#collect_content(content);
		return content;
	}
	/**
	* Collect all of the code from the `out` array and return it as a string.
	* @param {AccumulatedContent} content
	* @returns {Promise<AccumulatedContent>}
	*/
	async #collect_content_async(content = {
		head: "",
		body: ""
	}) {
		await this.promise;
		for (const item of this.#out) if (typeof item === "string") content[this.type] += item;
		else if (item instanceof Renderer) if (item.#boundary) {
			/** @type {AccumulatedContent} */
			const boundary_content = {
				head: "",
				body: ""
			};
			try {
				await item.#collect_content_async(boundary_content);
				content.head += boundary_content.head;
				content.body += boundary_content.body;
			} catch (error) {
				const { context, failed, transformError } = item.#boundary;
				set_ssr_context(context);
				let promise = transformError(error);
				set_ssr_context(null);
				let transformed = await promise;
				set_ssr_context(context);
				const failed_renderer = new Renderer(item.global, item);
				failed_renderer.type = item.type;
				failed_renderer.#out.push(Renderer.#serialize_failed_boundary(transformed));
				failed(failed_renderer, transformed, noop);
				failed_renderer.#out.push(BLOCK_CLOSE);
				await failed_renderer.#collect_content_async(content);
			}
		} else await item.#collect_content_async(content);
		return content;
	}
	async #collect_hydratables() {
		const ctx = get_render_context().hydratable;
		for (const [_, key] of ctx.unresolved_promises) unresolved_hydratable(key, ctx.lookup.get(key)?.stack ?? "<missing stack trace>");
		for (const comparison of ctx.comparisons) await comparison;
		return await this.#hydratable_block(ctx);
	}
	/**
	* @template {Record<string, any>} Props
	* @param {'sync' | 'async'} mode
	* @param {import('svelte').Component<Props>} component
	* @param {{ props?: Omit<Props, '$$slots' | '$$events'>; context?: Map<any, any>; idPrefix?: string; csp?: Csp; transformError?: (error: unknown) => unknown }} options
	* @returns {Renderer}
	*/
	static #open_render(mode, component, options) {
		if (options.idPrefix?.includes("--")) invalid_id_prefix();
		var previous_context = ssr_context;
		try {
			const renderer = new Renderer(new SSRState(mode, options.idPrefix ? options.idPrefix + "-" : "", options.csp, options.transformError));
			set_ssr_context({
				p: null,
				c: options.context ?? null,
				r: renderer
			});
			renderer.push(BLOCK_OPEN);
			component(renderer, options.props ?? {});
			renderer.push(BLOCK_CLOSE);
			return renderer;
		} finally {
			set_ssr_context(previous_context);
		}
	}
	/**
	* @param {AccumulatedContent} content
	* @param {Renderer} renderer
	* @returns {AccumulatedContent & { hashes: { script: Sha256Source[] } }}
	*/
	static #close_render(content, renderer) {
		for (const cleanup of renderer.#collect_on_destroy()) cleanup();
		let head = content.head + renderer.global.get_title();
		let body = content.body;
		for (const { hash, code } of renderer.global.css) head += `<style id="${hash}">${code}</style>`;
		return {
			head,
			body,
			hashes: { script: renderer.global.csp.script_hashes }
		};
	}
	/**
	* @param {HydratableContext} ctx
	*/
	async #hydratable_block(ctx) {
		if (ctx.lookup.size === 0) return null;
		let entries = [];
		let has_promises = false;
		for (const [k, v] of ctx.lookup) {
			if (v.promises) {
				has_promises = true;
				for (const p of v.promises) await p;
			}
			entries.push(`[${uneval(k)},${v.serialized}]`);
		}
		let prelude = `const h = (window.__svelte ??= {}).h ??= new Map();`;
		if (has_promises) prelude = `const r = (v) => Promise.resolve(v);
				${prelude}`;
		const body = `
			{
				${prelude}

				for (const [k, v] of [
					${entries.join(",\n					")}
				]) {
					h.set(k, v);
				}
			}
		`;
		let csp_attr = "";
		if (this.global.csp.nonce) csp_attr = ` nonce="${this.global.csp.nonce}"`;
		else if (this.global.csp.hash) {
			const hash = await sha256(body);
			this.global.csp.script_hashes.push(`sha256-${hash}`);
		}
		return `\n\t\t<script${csp_attr}>${body}<\/script>`;
	}
};
var SSRState = class {
	/** @readonly @type {Csp & { script_hashes: Sha256Source[] }} */
	csp;
	/** @readonly @type {'sync' | 'async'} */
	mode;
	/** @readonly @type {() => string} */
	uid;
	/** @readonly @type {Set<{ hash: string; code: string }>} */
	css = /* @__PURE__ */ new Set();
	/**
	* `transformError` passed to `render`. Called when an error boundary catches an error.
	* Throws by default if unset in `render`.
	* @type {(error: unknown) => unknown}
	*/
	transformError;
	/** @type {{ path: number[], value: string }} */
	#title = {
		path: [],
		value: ""
	};
	/**
	* @param {'sync' | 'async'} mode
	* @param {string} id_prefix
	* @param {Csp} csp
	* @param {((error: unknown) => unknown) | undefined} [transformError]
	*/
	constructor(mode, id_prefix = "", csp = { hash: false }, transformError) {
		this.mode = mode;
		this.csp = {
			...csp,
			script_hashes: []
		};
		this.transformError = transformError ?? ((error) => {
			throw error;
		});
		let uid = 1;
		this.uid = () => `${id_prefix}s${uid++}`;
	}
	get_title() {
		return this.#title.value;
	}
	/**
	* Performs a depth-first (lexicographic) comparison using the path. Rejects sets
	* from earlier than or equal to the current value.
	* @param {string} value
	* @param {number[]} path
	*/
	set_title(value, path) {
		const current = this.#title.path;
		let i = 0;
		let l = Math.min(path.length, current.length);
		while (i < l && path[i] === current[i]) i += 1;
		if (path[i] === void 0) return;
		if (current[i] === void 0 || path[i] > current[i]) {
			this.#title.path = path;
			this.#title.value = value;
		}
	}
};
//#endregion
//#region ../node_modules/svelte/src/internal/server/blocks/html.js
/**
* @param {string} value
*/
function html(value) {
	return "<!---->" + String(value ?? "") + "<!---->";
}
//#endregion
//#region ../node_modules/svelte/src/internal/server/index.js
var INVALID_ATTR_NAME_CHAR_REGEX = /[\s'">/=\u{FDD0}-\u{FDEF}\u{FFFE}\u{FFFF}\u{1FFFE}\u{1FFFF}\u{2FFFE}\u{2FFFF}\u{3FFFE}\u{3FFFF}\u{4FFFE}\u{4FFFF}\u{5FFFE}\u{5FFFF}\u{6FFFE}\u{6FFFF}\u{7FFFE}\u{7FFFF}\u{8FFFE}\u{8FFFF}\u{9FFFE}\u{9FFFF}\u{AFFFE}\u{AFFFF}\u{BFFFE}\u{BFFFF}\u{CFFFE}\u{CFFFF}\u{DFFFE}\u{DFFFF}\u{EFFFE}\u{EFFFF}\u{FFFFE}\u{FFFFF}\u{10FFFE}\u{10FFFF}]/u;
/**
* Only available on the server and when compiling with the `server` option.
* Takes a component and returns an object with `body` and `head` properties on it, which you can use to populate the HTML when server-rendering your app.
* @template {Record<string, any>} Props
* @param {Component<Props> | ComponentType<SvelteComponent<Props>>} component
* @param {{ props?: Omit<Props, '$$slots' | '$$events'>; context?: Map<any, any>; idPrefix?: string; csp?: Csp; transformError?: (error: unknown) => unknown }} [options]
* @returns {RenderOutput}
*/
function render$1(component, options = {}) {
	if (options.csp?.hash && options.csp.nonce) invalid_csp();
	return Renderer.render(component, options);
}
/**
* @param {Record<string, unknown>} attrs
* @param {string} [css_hash]
* @param {Record<string, boolean>} [classes]
* @param {Record<string, string>} [styles]
* @param {number} [flags]
* @returns {string}
*/
function attributes(attrs, css_hash, classes, styles, flags = 0) {
	if (styles) attrs.style = to_style(attrs.style, styles);
	if (attrs.class) attrs.class = clsx(attrs.class);
	if (css_hash || classes) attrs.class = to_class(attrs.class, css_hash, classes);
	let attr_str = "";
	let name;
	const is_html = (flags & 1) === 0;
	const lowercase = (flags & 2) === 0;
	const is_input = (flags & 4) !== 0;
	for (name of Object.keys(attrs)) {
		if (typeof attrs[name] === "function") continue;
		if (name[0] === "$" && name[1] === "$") continue;
		if (name === "" || INVALID_ATTR_NAME_CHAR_REGEX.test(name)) continue;
		var value = attrs[name];
		var lower = name.toLowerCase();
		if (lowercase) name = lower;
		if (lower.length > 2 && lower.startsWith("on")) continue;
		if (is_input) {
			if (name === "defaultvalue" || name === "defaultchecked") {
				name = name === "defaultvalue" ? "value" : "checked";
				if (attrs[name]) continue;
			}
		}
		attr_str += attr(name, value, is_html && is_boolean_attribute(name));
	}
	return attr_str;
}
/**
* @param {any} value
* @param {string | undefined} [hash]
* @param {Record<string, boolean>} [directives]
*/
function attr_class(value, hash, directives) {
	var result = to_class(value, hash, directives);
	return result ? ` class="${escape_html(result, true)}"` : "";
}
/** @param {any} array_like_or_iterator */
function ensure_array_like(array_like_or_iterator) {
	if (array_like_or_iterator) return array_like_or_iterator.length !== void 0 ? array_like_or_iterator : Array.from(array_like_or_iterator);
	return [];
}
/**
* @template V
* @param {() => V} get_value
*/
function once(get_value) {
	let value = UNINITIALIZED;
	return () => {
		if (value === UNINITIALIZED) value = get_value();
		return value;
	};
}
/**
* @template T
* @param {()=>T} fn
* @returns {(new_value?: T) => (T | void)}
*/
function derived(fn) {
	const get_value = ssr_context === null ? fn : once(fn);
	/** @type {T | undefined} */
	let updated_value;
	return function(new_value) {
		if (arguments.length === 0) return updated_value ?? get_value();
		updated_value = new_value;
		return updated_value;
	};
}
//#endregion
//#region ../node_modules/svelte/src/internal/server/blocks/snippet.js
/** @import { Snippet } from 'svelte' */
/** @import { Renderer } from '../renderer' */
/** @import { Getters } from '#shared' */
/**
* Create a snippet programmatically
* @template {unknown[]} Params
* @param {(...params: Getters<Params>) => {
*   render: () => string
*   setup?: (element: Element) => void | (() => void)
* }} fn
* @returns {Snippet<Params>}
*/
function createRawSnippet(fn) {
	return (renderer, ...args) => {
		var getters = args.map((value) => () => value);
		renderer.push(fn(...getters).render().trim());
	};
}
//#endregion
//#region ../deps/live_svelte/assets/js/live_svelte/render.ts
function getRender(components) {
	const normalized = normalizeComponents(components);
	return function r(name, props, slots) {
		const snippets = Object.fromEntries(Object.entries(slots).map(([slotName, v]) => {
			const snippet = createRawSnippet(() => ({ render: () => v }));
			if (slotName === "default") return ["children", snippet];
			return [slotName, snippet];
		}));
		const Component = normalized[name];
		if (!Component) throw new Error(`Unknown component: ${name}`);
		const sync = render$1(Component, { props: {
			...props,
			...snippets
		} });
		return {
			head: sync.head,
			html: sync.html,
			css: {
				code: "",
				map: ""
			}
		};
	};
}
//#endregion
//#region svelte/Home.svelte
function Home($$renderer, $$props) {
	let { app_name = "phoenix app" } = $$props;
	$$renderer.push(`<main class="min-h-screen flex items-center justify-center bg-base-100 text-base-content"><div class="text-center"><h1 class="text-4xl font-bold">${escape_html(app_name)}</h1> <p class="mt-2 opacity-70">Phoenix LiveView + LiveSvelte 0.18</p></div></main>`);
}
//#endregion
//#region svelte/admin/Dashboard.svelte
function Dashboard($$renderer, $$props) {
	let { user_count, store_count } = $$props;
	$$renderer.push(`<div class="min-h-screen bg-gray-50"><div class="mx-auto max-w-5xl px-6 py-10"><div class="mb-10"><h1 class="text-3xl font-bold text-gray-900 tracking-tight">Superuser Dashboard</h1> <p class="mt-1 text-sm text-gray-500">Recruitment platform administration</p></div> <div class="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-10"><div class="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-200"><div class="flex-shrink-0 w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center"><svg class="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></div> <div><p class="text-3xl font-bold text-gray-900">${escape_html(user_count)}</p> <p class="text-sm font-medium text-gray-500 mt-0.5">Total Users</p></div></div> <div class="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-200"><div class="flex-shrink-0 w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center"><svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg></div> <div><p class="text-3xl font-bold text-gray-900">${escape_html(store_count)}</p> <p class="text-sm font-medium text-gray-500 mt-0.5">Total Stores</p></div></div> <div class="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-200"><div class="flex-shrink-0 w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center"><svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg></div> <div><p class="text-3xl font-bold text-gray-400">—</p> <p class="text-sm font-medium text-gray-500 mt-0.5">Applications <span class="text-xs text-gray-400">(coming soon)</span></p></div></div></div> <div class="mb-3"><h2 class="text-xs font-semibold text-gray-400 uppercase tracking-widest">Quick Access</h2></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-3"><a href="/admin/users" class="group bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-violet-300 transition-all duration-200 flex items-center gap-4"><div class="flex-shrink-0 w-10 h-10 bg-violet-50 group-hover:bg-violet-100 rounded-lg flex items-center justify-center transition-colors duration-200"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></div> <div><p class="font-semibold text-gray-900 group-hover:text-violet-700 transition-colors duration-200">Users</p> <p class="text-xs text-gray-400 mt-0.5">Manage store owners</p></div> <svg class="w-4 h-4 text-gray-300 group-hover:text-violet-400 ml-auto transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a> <a href="/admin/stores" class="group bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-200 flex items-center gap-4"><div class="flex-shrink-0 w-10 h-10 bg-emerald-50 group-hover:bg-emerald-100 rounded-lg flex items-center justify-center transition-colors duration-200"><svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg></div> <div><p class="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors duration-200">Stores</p> <p class="text-xs text-gray-400 mt-0.5">Manage store locations</p></div> <svg class="w-4 h-4 text-gray-300 group-hover:text-emerald-400 ml-auto transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a> <a href="/admin/screening-questions" class="group bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200 flex items-center gap-4"><div class="flex-shrink-0 w-10 h-10 bg-blue-50 group-hover:bg-blue-100 rounded-lg flex items-center justify-center transition-colors duration-200"><svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div> <div><p class="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors duration-200">Screening Questions</p> <p class="text-xs text-gray-400 mt-0.5">Manage interview questions</p></div> <svg class="w-4 h-4 text-gray-300 group-hover:text-blue-400 ml-auto transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a></div></div></div>`);
}
//#endregion
//#region svelte/admin/ScreeningQuestionNew.svelte
function ScreeningQuestionNew($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { errors, pushEvent } = $$props;
		let question_text = "";
		let question_type = "yes_no";
		function fieldError(field) {
			const errs = errors[field];
			if (!errs || errs.length === 0) return null;
			return errs[0];
		}
		const answerPreview = derived(() => question_type === "yes_no" ? "Applicants will answer: Yes or No" : "Applicants will type a short written answer");
		$$renderer.push(`<div class="min-h-screen bg-gray-50"><div class="mx-auto max-w-lg px-6 py-10"><nav class="mb-6 flex items-center gap-2 text-sm text-gray-400"><a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <a href="/admin/screening-questions" class="hover:text-gray-600 transition-colors duration-150">Screening Questions</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <span class="text-gray-700 font-medium">New Question</span></nav> <div class="mb-8"><h1 class="text-2xl font-bold text-gray-900 tracking-tight">New Screening Question</h1> <p class="text-sm text-gray-500 mt-1">Add a question to use in job application screenings</p></div> <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6"><div class="space-y-6"><div><p class="text-sm font-medium text-gray-700 mb-3">Question type</p> <div class="grid grid-cols-2 gap-3"><label${attr_class(clsx(["relative flex cursor-pointer flex-col items-start rounded-xl border-2 p-4 transition-all duration-150", question_type === "yes_no" ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"].join(" ")))}><input type="radio" name="question_type" value="yes_no"${attr("checked", question_type === "yes_no", true)} class="sr-only"/> <div${attr_class(clsx(["w-8 h-8 rounded-lg flex items-center justify-center mb-3", question_type === "yes_no" ? "bg-blue-100" : "bg-gray-100"].join(" ")))}><svg${attr_class(`w-4 h-4 ${question_type === "yes_no" ? "text-blue-600" : "text-gray-400"}`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div> <span${attr_class(`text-sm font-semibold ${question_type === "yes_no" ? "text-blue-700" : "text-gray-700"}`)}>Yes / No</span> <span class="text-xs text-gray-400 mt-0.5 leading-snug">Simple boolean answer</span></label> <label${attr_class(clsx(["relative flex cursor-pointer flex-col items-start rounded-xl border-2 p-4 transition-all duration-150", question_type === "short_answer" ? "border-purple-500 bg-purple-50" : "border-gray-200 bg-white hover:border-gray-300"].join(" ")))}><input type="radio" name="question_type" value="short_answer"${attr("checked", question_type === "short_answer", true)} class="sr-only"/> <div${attr_class(clsx(["w-8 h-8 rounded-lg flex items-center justify-center mb-3", question_type === "short_answer" ? "bg-purple-100" : "bg-gray-100"].join(" ")))}><svg${attr_class(`w-4 h-4 ${question_type === "short_answer" ? "text-purple-600" : "text-gray-400"}`)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"></path></svg></div> <span${attr_class(`text-sm font-semibold ${question_type === "short_answer" ? "text-purple-700" : "text-gray-700"}`)}>Short answer</span> <span class="text-xs text-gray-400 mt-0.5 leading-snug">Written text response</span></label></div> <div${attr_class(clsx(["mt-3 rounded-lg px-3.5 py-2.5 text-xs font-medium flex items-center gap-2 transition-colors duration-200", question_type === "yes_no" ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"].join(" ")))}><svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> ${escape_html(answerPreview())}</div></div> <div><label for="question-text" class="block text-sm font-medium text-gray-700 mb-1.5">Question text</label> <textarea id="question-text" rows="3" placeholder="e.g. Do you have previous experience in customer service?"${attr_class(clsx(["w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150 resize-none", fieldError("question_text") ? "border-red-300 focus:ring-red-500" : "border-gray-200 focus:ring-blue-500"].join(" ")))}>`);
		const $$body = escape_html(question_text);
		if ($$body) $$renderer.push(`${$$body}`);
		$$renderer.push(`</textarea> `);
		if (fieldError("question_text")) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<p class="mt-1.5 text-xs text-red-600">${escape_html(fieldError("question_text"))}</p>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<p class="mt-1.5 text-xs text-gray-400">${escape_html(0)}/500 characters</p>`);
		}
		$$renderer.push(`<!--]--></div> <button type="button"${attr("disabled", !question_text.trim(), true)} class="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-150 shadow-sm">${escape_html("Create Question")}</button></div></div> <div class="mt-6"><a href="/admin/screening-questions" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg> Back to Screening Questions</a></div></div></div>`);
	});
}
//#endregion
//#region svelte/admin/ScreeningQuestions.svelte
function ScreeningQuestions($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { questions, pushEvent } = $$props;
		let confirmingId = null;
		function typeLabel(type) {
			return type === "yes_no" ? "Yes / No" : "Short answer";
		}
		function typeBadgeClass(type) {
			return type === "yes_no" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700";
		}
		$$renderer.push(`<div class="min-h-screen bg-gray-50"><div class="mx-auto max-w-3xl px-6 py-10"><nav class="mb-6 flex items-center gap-2 text-sm text-gray-400"><a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <span class="text-gray-700 font-medium">Screening Questions</span></nav> <div class="flex items-center justify-between mb-8"><div><h1 class="text-2xl font-bold text-gray-900 tracking-tight">Screening Questions</h1> <p class="text-sm text-gray-500 mt-0.5">${escape_html(questions.length)} active ${escape_html(questions.length === 1 ? "question" : "questions")}</p></div> <a href="/admin/screening-questions/new" class="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-150 shadow-sm"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> New Question</a></div> <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">`);
		if (questions.length === 0) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div class="py-16 text-center text-gray-400"><svg class="w-8 h-8 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> <p class="text-sm">No active screening questions</p> <a href="/admin/screening-questions/new" class="mt-2 inline-block text-sm text-blue-600 hover:text-blue-800 font-medium">Add the first question →</a></div>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<ul class="divide-y divide-gray-100"><!--[-->`);
			const each_array = ensure_array_like(questions);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let question = each_array[$$index];
				$$renderer.push(`<li class="px-5 py-4"><div class="flex items-start gap-4"><div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-800 leading-snug">${escape_html(question.question_text)}</p> <div class="flex items-center gap-2 mt-2"><span${attr_class(`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${typeBadgeClass(question.question_type)}`)}>${escape_html(typeLabel(question.question_type))}</span></div></div> <div class="flex-shrink-0">`);
				if (confirmingId === question.id) {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<div class="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2"><span class="text-xs text-red-700 font-medium">Deactivate?</span> <button type="button" class="text-xs font-semibold text-red-600 hover:text-red-800 underline transition-colors duration-150">Yes</button> <span class="text-red-300">·</span> <button type="button" class="text-xs text-gray-500 hover:text-gray-700 transition-colors duration-150">Cancel</button></div>`);
				} else {
					$$renderer.push("<!--[-1-->");
					$$renderer.push(`<button type="button" class="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg border border-transparent hover:border-red-200 transition-all duration-150"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg> Deactivate</button>`);
				}
				$$renderer.push(`<!--]--></div></div></li>`);
			}
			$$renderer.push(`<!--]--></ul>`);
		}
		$$renderer.push(`<!--]--></div></div></div>`);
	});
}
//#endregion
//#region svelte/admin/StoreNew.svelte
function StoreNew($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { errors, pushEvent } = $$props;
		let name = "";
		let slug = "";
		let prompt = "";
		function fieldError(field) {
			const errs = errors[field];
			if (!errs || errs.length === 0) return null;
			return errs[0];
		}
		$$renderer.push(`<div class="min-h-screen bg-gray-50"><div class="mx-auto max-w-lg px-6 py-10"><nav class="mb-6 flex items-center gap-2 text-sm text-gray-400"><a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <a href="/admin/stores" class="hover:text-gray-600 transition-colors duration-150">Stores</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <span class="text-gray-700 font-medium">New Store</span></nav> <div class="mb-8"><h1 class="text-2xl font-bold text-gray-900 tracking-tight">New Store</h1> <p class="text-sm text-gray-500 mt-1">Set up a new franchise location</p></div> <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6"><div class="space-y-5"><div><label for="store-name" class="block text-sm font-medium text-gray-700 mb-1.5">Store name</label> <input id="store-name" type="text"${attr("value", name)} placeholder="Boost Juice Westfield"${attr_class(clsx(["w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150", fieldError("name") ? "border-red-300 focus:ring-red-500" : "border-gray-200 focus:ring-emerald-500"].join(" ")))}/> `);
		if (fieldError("name")) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<p class="mt-1.5 text-xs text-red-600">${escape_html(fieldError("name"))}</p>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div><label for="store-slug" class="block text-sm font-medium text-gray-700 mb-1.5">Slug <span class="text-xs font-normal text-gray-400 ml-1">(used in QR code URL)</span></label> <div class="flex items-center"><span class="flex-shrink-0 px-3.5 py-2.5 text-sm text-gray-400 bg-gray-50 border border-r-0 border-gray-200 rounded-l-lg">/apply/</span> <input id="store-slug" type="text"${attr("value", slug)} placeholder="boost-juice-westfield"${attr_class(clsx(["flex-1 px-3.5 py-2.5 text-sm bg-white border rounded-r-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150", fieldError("slug") ? "border-red-300 focus:ring-red-500" : "border-gray-200 focus:ring-emerald-500"].join(" ")))}/></div> `);
		if (fieldError("slug")) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<p class="mt-1.5 text-xs text-red-600">${escape_html(fieldError("slug"))}</p>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<p class="mt-1.5 text-xs text-gray-400">Lowercase letters, numbers, and hyphens only</p>`);
		}
		$$renderer.push(`<!--]--></div> <div><label for="store-prompt" class="block text-sm font-medium text-gray-700 mb-1.5">Communication prompt <span class="text-xs font-normal text-gray-400 ml-1">(optional)</span></label> <textarea id="store-prompt" rows="3" placeholder="Default communication guidelines for this store…" class="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-150 resize-none">`);
		const $$body = escape_html(prompt);
		if ($$body) $$renderer.push(`${$$body}`);
		$$renderer.push(`</textarea></div> <button type="button"${attr("disabled", !name.trim(), true)} class="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-150 shadow-sm">${escape_html("Create Store")}</button></div></div> <div class="mt-6"><a href="/admin/stores" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg> Back to Stores</a></div></div></div>`);
	});
}
//#endregion
//#region svelte/admin/StoreShow.svelte
function StoreShow($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { store, postings, qr_svg, errors, pushEvent } = $$props;
		store.name;
		store.slug;
		store.default_communication_prompt;
		function statusBadge(status) {
			return {
				open: "bg-emerald-100 text-emerald-700",
				paused: "bg-amber-100 text-amber-700",
				closed: "bg-gray-100 text-gray-500"
			}[status] || "bg-gray-100 text-gray-500";
		}
		function employmentLabel(type) {
			return {
				full_time: "Full time",
				part_time: "Part time",
				casual: "Casual"
			}[type] || type;
		}
		function formatDate(iso) {
			if (!iso) return "—";
			return new Date(iso).toLocaleDateString("en-AU", {
				year: "numeric",
				month: "short",
				day: "numeric"
			});
		}
		$$renderer.push(`<div class="min-h-screen bg-gray-50"><div class="mx-auto max-w-3xl px-6 py-10"><nav class="mb-6 flex items-center gap-2 text-sm text-gray-400"><a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <a href="/admin/stores" class="hover:text-gray-600 transition-colors duration-150">Stores</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <span class="text-gray-700 font-medium">${escape_html(store.name)}</span></nav> <div class="flex items-start justify-between mb-8"><div><h1 class="text-2xl font-bold text-gray-900 tracking-tight">${escape_html(store.name)}</h1> <p class="text-sm text-gray-400 mt-1 font-mono">${escape_html(store.slug)}</p></div> `);
		$$renderer.push("<!--[0-->");
		$$renderer.push(`<button type="button" class="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg border border-gray-200 shadow-sm transition-colors duration-150"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg> Edit</button>`);
		$$renderer.push(`<!--]--></div> <div class="grid grid-cols-1 gap-6 lg:grid-cols-5"><div class="lg:col-span-3 space-y-6"><div class="bg-white rounded-xl border border-gray-200 shadow-sm">`);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<div class="p-6 space-y-4"><div class="flex items-center justify-between py-3 border-b border-gray-50"><span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Created</span> <span class="text-sm text-gray-700">${escape_html(formatDate(store.inserted_at))}</span></div> `);
		if (store.default_communication_prompt) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div><span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Communication Prompt</span> <p class="mt-2 text-sm text-gray-600 leading-relaxed">${escape_html(store.default_communication_prompt)}</p></div>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<p class="text-sm text-gray-400 italic">No communication prompt set</p>`);
		}
		$$renderer.push(`<!--]--></div>`);
		$$renderer.push(`<!--]--></div> <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"><div class="px-5 py-4 border-b border-gray-100"><h2 class="text-sm font-semibold text-gray-800">Job Postings</h2> <p class="text-xs text-gray-400 mt-0.5">${escape_html(postings.length)} ${escape_html(postings.length === 1 ? "posting" : "postings")}</p></div> `);
		if (postings.length === 0) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div class="py-10 text-center text-gray-400"><p class="text-sm">No job postings yet</p></div>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<ul class="divide-y divide-gray-50"><!--[-->`);
			const each_array = ensure_array_like(postings);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let posting = each_array[$$index];
				$$renderer.push(`<li class="px-5 py-3.5 flex items-center gap-3"><div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-800 truncate">${escape_html(posting.title)}</p> <p class="text-xs text-gray-400 mt-0.5">${escape_html(employmentLabel(posting.employment_type))}</p></div> <span${attr_class(`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge(posting.status)}`)}>${escape_html(posting.status)}</span></li>`);
			}
			$$renderer.push(`<!--]--></ul>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="lg:col-span-2"><div class="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sticky top-6"><h2 class="text-sm font-semibold text-gray-800 mb-4">QR Code</h2> <div class="bg-gray-50 rounded-lg p-4 flex items-center justify-center border border-gray-100">${html(qr_svg)}</div> <p class="text-xs text-gray-400 mt-3 text-center font-mono break-all">/apply/${escape_html(store.slug)}</p> <a${attr("href", `/stores/${store.id}/qr`)} target="_blank" rel="noopener noreferrer" class="mt-4 w-full inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-700 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors duration-150"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg> Download QR</a></div></div></div> <div class="mt-8"><a href="/admin/stores" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg> Back to Stores</a></div></div></div>`);
	});
}
//#endregion
//#region svelte/admin/Stores.svelte
function Stores($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { stores } = $$props;
		function formatDate(iso) {
			if (!iso) return "—";
			return new Date(iso).toLocaleDateString("en-AU", {
				year: "numeric",
				month: "short",
				day: "numeric"
			});
		}
		$$renderer.push(`<div class="min-h-screen bg-gray-50"><div class="mx-auto max-w-5xl px-6 py-10"><nav class="mb-6 flex items-center gap-2 text-sm text-gray-400"><a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <span class="text-gray-700 font-medium">Stores</span></nav> <div class="flex items-center justify-between mb-8"><div><h1 class="text-2xl font-bold text-gray-900 tracking-tight">Stores</h1> <p class="text-sm text-gray-500 mt-0.5">${escape_html(stores.length)} ${escape_html(stores.length === 1 ? "store" : "stores")}</p></div> <a href="/admin/stores/new" class="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-150 shadow-sm"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> New Store</a></div> <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">`);
		if (stores.length === 0) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div class="py-16 text-center text-gray-400"><svg class="w-8 h-8 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg> <p class="text-sm">No stores yet</p> <a href="/admin/stores/new" class="mt-2 inline-block text-sm text-emerald-600 hover:text-emerald-800 font-medium">Create your first store →</a></div>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<table class="w-full text-sm"><thead><tr class="border-b border-gray-100 bg-gray-50"><th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th><th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Slug</th><th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Job Postings</th><th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Created</th><th class="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">QR</th><th class="px-5 py-3 w-10"></th></tr></thead><tbody><!--[-->`);
			const each_array = ensure_array_like(stores);
			for (let i = 0, $$length = each_array.length; i < $$length; i++) {
				let store = each_array[i];
				$$renderer.push(`<tr${attr_class(clsx(["border-b border-gray-50 last:border-b-0 hover:bg-emerald-50 cursor-pointer transition-colors duration-100", i % 2 === 1 ? "bg-gray-50/40" : "bg-white"].join(" ")))}><td class="px-5 py-3.5 font-medium text-gray-800">${escape_html(store.name)}</td><td class="px-5 py-3.5"><code class="text-xs font-mono bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">${escape_html(store.slug)}</code></td><td class="px-5 py-3.5 text-gray-500">${escape_html(store.posting_count)}</td><td class="px-5 py-3.5 text-gray-400">${escape_html(formatDate(store.inserted_at))}</td><td class="px-5 py-3.5 text-right"><a${attr("href", `/stores/${store.id}/qr`)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center w-7 h-7 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors duration-150" title="Download QR code"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg></a></td><td class="px-5 py-3.5"><a${attr("href", `/admin/stores/${store.id}`)} class="text-gray-300 hover:text-emerald-500 transition-colors duration-150"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a></td></tr>`);
			}
			$$renderer.push(`<!--]--></tbody></table>`);
		}
		$$renderer.push(`<!--]--></div></div></div>`);
	});
}
//#endregion
//#region svelte/admin/UserNew.svelte
function UserNew($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { stores, login_url, errors, pushEvent } = $$props;
		let email = "";
		let store_id = stores.length > 0 ? String(stores[0].id) : "";
		function fieldError(field) {
			const errs = errors[field];
			if (!errs || errs.length === 0) return null;
			return errs[0];
		}
		$$renderer.push(`<div class="min-h-screen bg-gray-50"><div class="mx-auto max-w-lg px-6 py-10"><nav class="mb-6 flex items-center gap-2 text-sm text-gray-400"><a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <a href="/admin/users" class="hover:text-gray-600 transition-colors duration-150">Users</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <span class="text-gray-700 font-medium">New Store Owner</span></nav> <div class="mb-8"><h1 class="text-2xl font-bold text-gray-900 tracking-tight">New Store Owner</h1> <p class="text-sm text-gray-500 mt-1">Create an account and get a magic login link</p></div> `);
		if (!login_url) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6"><div class="space-y-5"><div><label for="owner-email" class="block text-sm font-medium text-gray-700 mb-1.5">Email address</label> <input id="owner-email" type="email"${attr("value", email)} placeholder="owner@example.com"${attr_class(clsx(["w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150", fieldError("email") ? "border-red-300 focus:ring-red-500" : "border-gray-200 focus:ring-violet-500"].join(" ")))}/> `);
			if (fieldError("email")) {
				$$renderer.push("<!--[0-->");
				$$renderer.push(`<p class="mt-1.5 text-xs text-red-600">${escape_html(fieldError("email"))}</p>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> <div><label for="owner-store" class="block text-sm font-medium text-gray-700 mb-1.5">Assign to store</label> `);
			if (stores.length === 0) {
				$$renderer.push("<!--[0-->");
				$$renderer.push(`<div class="text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5">No stores available. <a href="/admin/stores/new" class="underline hover:no-underline">Create a store first.</a></div>`);
			} else {
				$$renderer.push("<!--[-1-->");
				$$renderer.select({
					id: "owner-store",
					value: store_id,
					class: "w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-150"
				}, ($$renderer) => {
					$$renderer.push(`<!--[-->`);
					const each_array = ensure_array_like(stores);
					for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
						let store = each_array[$$index];
						$$renderer.option({ value: String(store.id) }, ($$renderer) => {
							$$renderer.push(`${escape_html(store.name)} <span class="text-gray-400">(${escape_html(store.slug)})</span>`);
						}, void 0, void 0, void 0, void 0, true);
					}
					$$renderer.push(`<!--]-->`);
				});
			}
			$$renderer.push(`<!--]--></div> <button type="button"${attr("disabled", stores.length === 0 || !email.trim(), true)} class="w-full bg-violet-600 hover:bg-violet-700 active:bg-violet-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-150 shadow-sm">${escape_html("Create Store Owner")}</button></div></div>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<div class="bg-white rounded-xl border border-emerald-200 shadow-sm p-6"><div class="flex items-center gap-3 mb-4"><div class="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0"><svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg></div> <div><p class="text-sm font-semibold text-gray-900">Account created successfully</p> <p class="text-xs text-gray-500">Share this one-time login link with the store owner</p></div></div> <div class="flex items-center gap-2"><input type="text" readonly=""${attr("value", login_url)} class="flex-1 text-xs font-mono bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-gray-600 focus:outline-none truncate"/> <button type="button"${attr_class(clsx(["flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2.5 rounded-lg border transition-all duration-150", "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"].join(" ")))}>`);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg> Copy`);
			$$renderer.push(`<!--]--></button></div> <p class="text-xs text-amber-600 mt-3 flex items-center gap-1"><svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> This link expires after one use</p> <div class="mt-5 flex gap-3"><a href="/admin/users" class="text-sm text-gray-500 hover:text-gray-700 transition-colors duration-150">← Back to Users</a> <a href="/admin/users/new" class="text-sm text-violet-600 hover:text-violet-800 font-medium transition-colors duration-150">Create another</a></div></div>`);
		}
		$$renderer.push(`<!--]--> `);
		if (!login_url) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div class="mt-6"><a href="/admin/users" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg> Back to Users</a></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div>`);
	});
}
//#endregion
//#region svelte/admin/UserShow.svelte
function UserShow($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { user, login_url, pushEvent } = $$props;
		function formatDate(iso) {
			if (!iso) return "—";
			return new Date(iso).toLocaleDateString("en-AU", {
				year: "numeric",
				month: "long",
				day: "numeric"
			});
		}
		$$renderer.push(`<div class="min-h-screen bg-gray-50"><div class="mx-auto max-w-2xl px-6 py-10"><nav class="mb-6 flex items-center gap-2 text-sm text-gray-400"><a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <a href="/admin/users" class="hover:text-gray-600 transition-colors duration-150">Users</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <span class="text-gray-700 font-medium truncate max-w-xs">${escape_html(user.email)}</span></nav> <div class="mb-8"><h1 class="text-2xl font-bold text-gray-900 tracking-tight break-all">${escape_html(user.email)}</h1> <p class="text-sm text-gray-400 mt-1">Joined ${escape_html(formatDate(user.inserted_at))}</p></div> <div class="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100 mb-6"><div class="px-6 py-5 flex items-center justify-between"><div><p class="text-sm font-semibold text-gray-800">Superuser</p> <p class="text-xs text-gray-400 mt-0.5">Full admin access to the platform</p></div> <button type="button" role="switch"${attr("aria-checked", user.superuser)}${attr_class(clsx(["relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2", user.superuser ? "bg-violet-600" : "bg-gray-200"].join(" ")))}><span${attr_class(clsx(["pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out", user.superuser ? "translate-x-5" : "translate-x-0"].join(" ")))}></span></button></div> <div class="px-6 py-5 flex items-center justify-between"><div><p class="text-sm font-semibold text-gray-800">Subscription Active</p> <p class="text-xs text-gray-400 mt-0.5">User has an active subscription</p></div> <button type="button" role="switch"${attr("aria-checked", user.subscription_active)}${attr_class(clsx(["relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2", user.subscription_active ? "bg-emerald-500" : "bg-gray-200"].join(" ")))}><span${attr_class(clsx(["pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out", user.subscription_active ? "translate-x-5" : "translate-x-0"].join(" ")))}></span></button></div></div> <div class="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8"><div class="flex items-start justify-between mb-4"><div><p class="text-sm font-semibold text-gray-800">Magic Login Link</p> <p class="text-xs text-gray-400 mt-0.5">Generate a one-time login link to share with this user</p></div> <button type="button" class="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-700 active:bg-black text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors duration-150 shadow-sm"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg> Send Link</button></div> `);
		if (login_url) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div class="mt-3"><div class="flex items-center gap-2"><input type="text" readonly=""${attr("value", login_url)} class="flex-1 text-xs font-mono bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-gray-600 focus:outline-none focus:ring-2 focus:ring-violet-500 truncate"/> <button type="button"${attr_class(clsx(["flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2.5 rounded-lg border transition-all duration-150", "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"].join(" ")))}>`);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg> Copy`);
			$$renderer.push(`<!--]--></button></div> <p class="text-xs text-amber-600 mt-2 flex items-center gap-1"><svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> Share this link with the user — it expires after one use</p></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <a href="/admin/users" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg> Back to Users</a></div></div>`);
	});
}
//#endregion
//#region svelte/admin/Users.svelte
function Users($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { users } = $$props;
		let search = "";
		let filtered = derived(() => search.trim() === "" ? users : users.filter((u) => u.email.toLowerCase().includes(search.trim().toLowerCase())));
		function formatDate(iso) {
			if (!iso) return "—";
			return new Date(iso).toLocaleDateString("en-AU", {
				year: "numeric",
				month: "short",
				day: "numeric"
			});
		}
		$$renderer.push(`<div class="min-h-screen bg-gray-50"><div class="mx-auto max-w-5xl px-6 py-10"><nav class="mb-6 flex items-center gap-2 text-sm text-gray-400"><a href="/admin" class="hover:text-gray-600 transition-colors duration-150">Dashboard</a> <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg> <span class="text-gray-700 font-medium">Users</span></nav> <div class="flex items-center justify-between mb-8"><div><h1 class="text-2xl font-bold text-gray-900 tracking-tight">Users</h1> <p class="text-sm text-gray-500 mt-0.5">${escape_html(users.length)} total ${escape_html(users.length === 1 ? "user" : "users")}</p></div> <a href="/admin/users/new" class="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 active:bg-violet-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-150 shadow-sm"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> New Store Owner</a></div> <div class="mb-5"><div class="relative"><svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg> <input type="text" placeholder="Search by email…"${attr("value", search)} class="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-150"/></div></div> <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">`);
		if (filtered().length === 0) {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<div class="py-16 text-center text-gray-400"><svg class="w-8 h-8 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> <p class="text-sm">No users found</p></div>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<table class="w-full text-sm"><thead><tr class="border-b border-gray-100 bg-gray-50"><th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th><th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Roles</th><th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joined</th><th class="px-5 py-3 w-10"></th></tr></thead><tbody><!--[-->`);
			const each_array = ensure_array_like(filtered());
			for (let i = 0, $$length = each_array.length; i < $$length; i++) {
				let user = each_array[i];
				$$renderer.push(`<tr${attr_class(clsx(["border-b border-gray-50 last:border-b-0 hover:bg-violet-50 cursor-pointer transition-colors duration-100", i % 2 === 1 ? "bg-gray-50/40" : "bg-white"].join(" ")))}><td class="px-5 py-3.5 font-medium text-gray-800">${escape_html(user.email)}</td><td class="px-5 py-3.5"><div class="flex items-center gap-2">`);
				if (user.superuser) {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700">Superuser</span>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> `);
				if (user.subscription_active) {
					$$renderer.push("<!--[0-->");
					$$renderer.push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">Active</span>`);
				} else {
					$$renderer.push("<!--[-1-->");
					$$renderer.push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500">Inactive</span>`);
				}
				$$renderer.push(`<!--]--></div></td><td class="px-5 py-3.5 text-gray-400">${escape_html(formatDate(user.inserted_at))}</td><td class="px-5 py-3.5"><a${attr("href", `/admin/users/${user.id}`)} class="text-gray-300 hover:text-violet-500 transition-colors duration-150"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a></td></tr>`);
			}
			$$renderer.push(`<!--]--></tbody></table>`);
		}
		$$renderer.push(`<!--]--></div></div></div>`);
	});
}
//#endregion
//#region js/server.js
var render = getRender({
	"Home": Home,
	"admin/Dashboard": Dashboard,
	"admin/ScreeningQuestionNew": ScreeningQuestionNew,
	"admin/ScreeningQuestions": ScreeningQuestions,
	"admin/StoreNew": StoreNew,
	"admin/StoreShow": StoreShow,
	"admin/Stores": Stores,
	"admin/UserNew": UserNew,
	"admin/UserShow": UserShow,
	"admin/Users": Users
});
//#endregion
export { render };
