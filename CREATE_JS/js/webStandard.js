// 代码分析 web 标准

// 全局对象：
// console.log(globalThis);

// 无 globalThis 兼容写法
let globalThis = function () {

    return this;
}();
// console.log(globalThis);

// object.keys() 方法会返回一个包含所有给定对象自身可枚举属性名称的数组，不包括继承来的属性。

const props = Object.keys(globalThis)
// Object.getOwnPropertyDescriptors(globalThis, 'console');
const props2 = Reflect.ownKeys(globalThis);

// console.log(props);
// js 中全局对象，首字母大写的里包含 类 和 当命名空间使用的对象，
// js 标准来自于 ECMA-262 标准，和一些浏览器特有的扩展。

const globalThisStatic = [
    "Object",
    "Function",
    "Array",
    "Number",
    "parseFloat",
    "parseInt",
    "Infinity",
    "NaN",
    "undefined",
    "Boolean",
    "String",
    "Symbol",
    "Date",
    "Promise",
    "RegExp",
    "Error",
    "AggregateError",
    "EvalError",
    "RangeError",
    "ReferenceError",
    "SyntaxError",
    "TypeError",
    "URIError",
    // --当命名空间使用的对象 --
    "JSON",
    "Math",
    // -----------
    "Intl", // 国际化，来自于 ecma402 标准,
    // -- 来自于
    "ArrayBuffer",
    "Atomics",
    "Uint8Array",
    "Int8Array",
    "Uint16Array",
    "Int16Array",
    "Uint32Array",
    "Int32Array",
    "Float32Array",
    "Float64Array",
    "Uint8ClampedArray",
    "BigUint64Array",
    "BigInt64Array",
    "DataView",
    // ----- 来自于 khronos 标准 ----
    "Map",
    "BigInt",
    "Set",
    "WeakMap",
    "WeakSet",
    "Proxy",
    "Reflect",
    "FinalizationRegistry",
    "WeakRef",
    "decodeURI",
    "decodeURIComponent",
    "encodeURI",
    "encodeURIComponent",
    "escape",
    "unescape",
    "eval",
    "isFinite",
    "isNaN",
    "process",
    "global",
    "Buffer",
    "clearImmediate",
    "setImmediate",
    "URL",
    "URLSearchParams",
    "AbortController",
    "AbortSignal",
    "Event",
    "EventTarget",
    "TextEncoder",
    "TextDecoder",
    "TransformStream",
    "TransformStreamDefaultController",
    "WritableStream",
    "WritableStreamDefaultController",
    "WritableStreamDefaultWriter",
    "ReadableStream",
    "ReadableStreamDefaultReader",
    "ReadableStreamBYOBReader",
    "ReadableStreamBYOBRequest",
    "ReadableByteStreamController",
    "ReadableStreamDefaultController",
    "ByteLengthQueuingStrategy",
    "CountQueuingStrategy",
    "TextEncoderStream",
    "TextDecoderStream",
    "CompressionStream",
    "DecompressionStream",
    "clearInterval",
    "clearTimeout",
    "setInterval",
    "setTimeout",
    "queueMicrotask",
    "structuredClone",
    "atob",
    "btoa",
    "BroadcastChannel",
    "MessageChannel",
    "MessagePort",
    "MessageEvent",
    "Blob",
    "File",
    "Performance",
    "PerformanceEntry",
    "PerformanceMark",
    "PerformanceMeasure",
    "PerformanceObserver",
    "PerformanceObserverEntryList",
    "PerformanceResourceTiming",
    "FormData",
    "Headers",
    "Request",
    "Response",
    "WebSocket",
    "Iterator",
    "SharedArrayBuffer",
    "WebAssembly",
    "Navigator",
    "navigator",
    "crypto",
    "Crypto",
    "CryptoKey",
    "SubtleCrypto",
    "CustomEvent",
    null
]
// console.log(JSON.stringify(props2, null, 2));

// const objs = [];
// const funcs = [];
// for (let key of globalThisStatic) {
//     if (typeof globalThis[key] === 'function') {
//         funcs.push(key);
//     }
//     if (typeof globalThis[key] === 'object') {
//         objs.push(key);
//         for (let key2 in globalThis[key]) {
//             console.log('--内层对象--', key2, globalThis[key][key2])
//         }
//     }
// }
// console.log('----funcs---', funcs);
// console.log('----objs---', objs);

// 深搜
const stack = []

// 广搜
const queue = [];

// 合计
const pool = globalThisStatic.map(p => {
    return {
        'obj': globalThis[p],
        'path': p
    }
});
const record = new Map();
const node = [];
const edge = [];
while (pool.length > 0) {
    const { obj, path } = pool.pop();

    const flag = typeof obj === 'object' || typeof obj === 'function';
    if (flag) {

        if (!record.has(obj)) {
            // console.log('--path->', path)
            node.push({
                'id': obj,
                'label': path
            })
            const keys = Reflect.ownKeys(obj);
            for (let key of keys) {
                const descriper = Object.getOwnPropertyDescriptor(obj, key);
                if (descriper.value) {
                    pool.push({
                        'obj': obj[key],
                        'path': `${path}.${key.toString()}`
                    })
                } else {
                    pool.push({
                        'obj': descriper.get,
                        'path': `${path}.getter ${key.toString()}`
                    })
                    pool.push({
                        'obj': descriper.set,
                        'path': `${path}.setter ${key.toString()}`
                    })
                }
            }
            record.set(obj, path);
        }

        const keys = Reflect.ownKeys(obj);
        for (let key of keys) {
            const descriper = Object.getOwnPropertyDescriptor(obj, key);
            if (descriper.value) {
                if (descriper.value === Object.prototype || descriper.value === Function.prototype) {
                    continue;
                }
                edge.push({
                    'source': record.get(obj),
                    'target': `${path}.${key.toString()}`
                })
            } else {
                edge.push({
                    'source': record.get(obj),
                    'target': `${path}.getter ${key.toString()}`
                }, {
                    'source': record.get(obj),
                    'target': `${path}.setter ${key.toString()}`
                });
            }
        }
    }

}
// console.log('---node---', node)
// console.log('---edge---', edge)
