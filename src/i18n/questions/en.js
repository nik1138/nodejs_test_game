// Starter Node.js questions 1-30.
export const questions = [
  {
    id: 1,
    type: 'theoretical',
    question: 'What does the expression typeof null evaluate to in JavaScript?',
    options: ['\'null\'', '\'undefined\'', '\'object\'', '\'boolean\''],
    correctIndex: 2,
    explanation: 'This is a long-standing quirk in JavaScript: typeof null returns the string object even though null is a primitive value. It cannot be fixed without breaking existing code.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction',
    topics: ['javascript-fundamentals']
  },
  {
    id: 2,
    type: 'theoretical',
    question: 'In Node.js, which queue is drained before the event loop moves on to the next phase?',
    options: [
      'The microtask queue (process.nextTick and resolved promises)',
      'The incoming connection queue',
      'The check queue',
      'The close callback queue'
    ],
    correctIndex: 0,
    explanation: 'After each phase, and between individual callbacks in modern Node, the nextTick queue and then the promise microtask queue are drained. Microtasks that keep scheduling more work can therefore starve timers.',
    docUrl: 'https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick',
    topics: ['event-loop', 'promises']
  },
  {
    id: 3,
    type: 'theoretical',
    question: 'When setTimeout(fn, 0) and setImmediate(fn) are called from the top level of a Node.js script, which runs first?',
    options: [
      'setImmediate always runs first',
      'setTimeout with 0 ms always runs first',
      'They always execute in registration order',
      'The order is not deterministic at the top level'
    ],
    correctIndex: 3,
    explanation: 'From the main module, a 0 ms timer may fire in the timers phase or be deferred to the next iteration, so the order varies between runs. Inside an I/O callback, however, setImmediate is always called before 0 ms timers.',
    docUrl: 'https://nodejs.org/api/timers.html',
    topics: ['timers', 'event-loop']
  },
  {
    id: 4,
    type: 'theoretical',
    question: 'What is a callback in Node.js?',
    options: [
      'A special keyword for defining asynchronous functions',
      'A function passed to another function to be invoked later',
      'A mechanism that automatically retries failed HTTP requests',
      'A promise that never rejects'
    ],
    correctIndex: 1,
    explanation: 'A callback is a function handed to another function so it can be called when an operation completes. Many Node core APIs, such as fs.readFile, use error-first callbacks whose first argument is an error or null.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Callback_function',
    topics: ['callbacks', 'error-handling']
  },
  {
    id: 5,
    type: 'theoretical',
    question: 'What does Promise.all([p1, p2]) return if p1 rejects while p2 is still pending?',
    options: [
      'An array containing the rejection reason and the eventual value of p2',
      'A promise that resolves to undefined',
      'A promise that rejects immediately with the reason from p1',
      'A promise that waits for p2 and then rejects'
    ],
    correctIndex: 2,
    explanation: 'Promise.all rejects as soon as any input promise rejects, using that reason. The other promises are not cancelled and keep running, but their results are discarded.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise',
    topics: ['promises', 'async-await']
  },
  {
    id: 6,
    type: 'theoretical',
    question: 'What is returned by calling an async function that returns the number 42?',
    options: [
      'A Promise that resolves to 42',
      'The number 42',
      'undefined',
      'A Promise that rejects with 42'
    ],
    correctIndex: 0,
    explanation: 'An async function always returns a Promise, even when its body returns a plain value. That Promise is automatically resolved with the returned value.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function',
    topics: ['async-await', 'promises']
  },
  {
    id: 7,
    type: 'theoretical',
    question: 'Which fs API reads an entire file without blocking the event loop?',
    options: ['fs.readFileSync', 'fs.readFile', 'fs.openSync', 'fs.writeFileSync'],
    correctIndex: 1,
    explanation: 'fs.readFile is asynchronous and uses the libuv thread pool, so the event loop stays free while the disk read happens. The Sync variants block until the operation completes.',
    docUrl: 'https://nodejs.org/api/fs.html',
    topics: ['fs', 'event-loop']
  },
  {
    id: 8,
    type: 'theoretical',
    question: 'On POSIX, what does path.join("/a", "b", "../c") return?',
    options: ['/a/b/../c', '/c', 'a/c', '/a/c'],
    correctIndex: 3,
    explanation: 'path.join concatenates segments and resolves parent-directory references, so the b segment is removed. The result is the normalized absolute path /a/c.',
    docUrl: 'https://nodejs.org/api/path.html',
    topics: ['path']
  },
  {
    id: 9,
    type: 'theoretical',
    question: 'Which Node.js core module provides createServer() for building an HTTP server?',
    options: ['url', 'net', 'http', 'cluster'],
    correctIndex: 2,
    explanation: 'The built-in http module provides http.createServer() for servers and http.request() for client requests. The https module is the TLS-enabled counterpart.',
    docUrl: 'https://nodejs.org/api/http.html',
    topics: ['http']
  },
  {
    id: 10,
    type: 'theoretical',
    question: 'What is true about a Node.js Buffer?',
    options: [
      'It is a fixed-size raw binary structure backed by an ArrayBuffer',
      'It can only hold UTF-8 text',
      'It automatically grows when you write past its end',
      'It is identical to a JavaScript Array of numbers'
    ],
    correctIndex: 0,
    explanation: 'A Buffer is a Uint8Array subclass with a fixed allocated size, used for binary data such as file and network payloads. Writes beyond its length are ignored unless a resizing method is used.',
    docUrl: 'https://nodejs.org/api/buffer.html',
    topics: ['buffers']
  },
  {
    id: 11,
    type: 'theoretical',
    question: 'What does the pipe() method on a readable stream do?',
    options: [
      'Converts the whole stream into one Buffer in memory',
      'Forwards data to a writable stream and handles backpressure',
      'Closes the writable stream immediately',
      'Emits one data event containing all chunks'
    ],
    correctIndex: 1,
    explanation: 'readable.pipe(dest) writes each chunk to the destination and pauses the source when the destination signals backpressure. This keeps memory usage bounded even for very large data.',
    docUrl: 'https://nodejs.org/api/stream.html',
    topics: ['streams', 'buffers']
  },
  {
    id: 12,
    type: 'theoretical',
    question: 'In an ES module, what happens when an imported binding is reassigned in the exporting module?',
    options: [
      'The importer keeps the value captured at import time',
      'A SyntaxError is thrown at load time',
      'The importer sees the updated value because imports are live bindings',
      'The reassignment is silently ignored'
    ],
    correctIndex: 2,
    explanation: 'ES module imports are live read-only views of exported bindings. When the exporter reassigns the variable, importers observe the new value on the next access.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules',
    topics: ['es-modules']
  },
  {
    id: 13,
    type: 'theoretical',
    question: 'What happens when the same CommonJS module is require()d a second time in one process?',
    options: [
      'The module body is executed again with a fresh scope',
      'The cached exports from the first load are returned',
      'Node throws a duplicate module error',
      'The module is reloaded from disk each time'
    ],
    correctIndex: 1,
    explanation: 'CommonJS modules are cached by resolved filename after the first load, so later require() calls return the same exports object without re-running the body. Removing the entry from require.cache forces a reload.',
    docUrl: 'https://nodejs.org/api/modules.html',
    topics: ['commonjs']
  },
  {
    id: 14,
    type: 'theoretical',
    question: 'Which package.json field makes .js files in that package load as ES modules?',
    options: ['"module": true', '"esm": true', '"format": "esm"', '"type": "module"'],
    correctIndex: 3,
    explanation: 'Setting "type": "module" makes .js files in the package load as ES modules; setting it to "commonjs" or omitting it keeps CommonJS semantics. Files ending in .mjs and .cjs always override this field.',
    docUrl: 'https://nodejs.org/api/packages.html',
    topics: ['package-json', 'es-modules']
  },
  {
    id: 15,
    type: 'theoretical',
    question: 'What is the purpose of the package-lock.json file generated by npm?',
    options: [
      'It lists only globally installed packages',
      'It replaces package.json when publishing',
      'It locks the exact dependency tree installed for reproducible installs',
      'It stores npm credentials securely'
    ],
    correctIndex: 2,
    explanation: 'package-lock.json records exact versions and integrity hashes for every installed dependency, so npm ci can reproduce the same tree. Applications should commit it to version control.',
    docUrl: 'https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager',
    topics: ['npm', 'package-json']
  },
  {
    id: 16,
    type: 'theoretical',
    question: 'What does process.argv[1] contain in a Node.js script?',
    options: [
      'The path to the script being executed',
      'The path to the Node.js executable',
      'The first command-line argument after the script name',
      'The current working directory'
    ],
    correctIndex: 0,
    explanation: 'process.argv[0] is the Node executable path, process.argv[1] is the script path, and user arguments start at index 2. This is true for both CommonJS and ES module entry points.',
    docUrl: 'https://nodejs.org/api/process.html',
    topics: ['process']
  },
  {
    id: 17,
    type: 'theoretical',
    question: 'Why can a plain try/catch not reliably catch a rejection from an async function call?',
    options: [
      'Because async functions never reject',
      'Because the rejection is reported asynchronously, outside the synchronous try block',
      'Because try/catch only works inside callbacks',
      'Because Node disables exceptions in async functions'
    ],
    correctIndex: 1,
    explanation: 'Calling an async function returns a rejected Promise instead of throwing synchronously, so the catch block never sees it. Use await inside try/catch or attach a .catch() handler.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling',
    topics: ['error-handling', 'async-await']
  },
  {
    id: 18,
    type: 'theoretical',
    question: 'In Node.js EventEmitter, what is the difference between on() and once()?',
    options: [
      'once() only works for the error event',
      'There is no difference between them',
      'once() registers a listener that is removed after its first invocation',
      'on() is asynchronous while once() is synchronous'
    ],
    correctIndex: 2,
    explanation: 'once() wraps the listener so it is removed automatically after the first emission. Both methods register listeners that are invoked in registration order when the event fires.',
    docUrl: 'https://nodejs.org/api/events.html',
    topics: ['events', 'event-emitter']
  },
  {
    id: 19,
    type: 'practical',
    question: 'What is printed by this script?\nconst nums = [1, 2, 3];\nconst result = nums.map((n) => n * 2);\nconsole.log(result);',
    options: ['undefined', '[1, 2, 3]', '[1, 2, 3, 2, 4, 6]', '[2, 4, 6]'],
    correctIndex: 3,
    explanation: 'map() returns a new array whose elements are the callback results, leaving the original untouched. The logged value is [2, 4, 6].',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction',
    topics: ['javascript-fundamentals']
  },
  {
    id: 20,
    type: 'practical',
    question: 'What is the console output order?\nconsole.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");',
    options: ['A, D, C, B', 'A, B, C, D', 'A, D, B, C', 'A, C, D, B'],
    correctIndex: 0,
    explanation: 'Synchronous logs run first (A, D), then microtasks (the resolved promise, C), and finally timers (B). Promise microtasks are drained before a 0 ms timer callback in Node.',
    docUrl: 'https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick',
    topics: ['event-loop', 'promises', 'timers']
  },
  {
    id: 21,
    type: 'practical',
    question: 'Inside an fs.readFile callback, which line runs first?\nfs.readFile("f.txt", () => {\n  setTimeout(() => console.log("timeout"), 0);\n  setImmediate(() => console.log("immediate"));\n});',
    options: ['"timeout"', 'They always tie', '"immediate"', 'Neither; both callbacks are dropped'],
    correctIndex: 2,
    explanation: 'Inside an I/O callback, setImmediate always runs before setTimeout with a 0 ms delay. The timer is scheduled for a later event loop iteration.',
    docUrl: 'https://nodejs.org/api/timers.html',
    topics: ['timers', 'fs', 'event-loop']
  },
  {
    id: 22,
    type: 'practical',
    question: 'What does this print?\nfunction load(cb) {\n  cb(null, "ok");\n}\nload((err, value) => console.log(err, value));',
    options: ['undefined ok', 'null ok', 'ok', 'Error: ok'],
    correctIndex: 1,
    explanation: 'The error-first callback receives null as its error argument and the string ok as its value argument. console.log prints both separated by a space.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Callback_function',
    topics: ['callbacks', 'error-handling']
  },
  {
    id: 23,
    type: 'practical',
    question: 'What does this print?\nPromise.resolve(1)\n  .then((v) => v + 1)\n  .then((v) => console.log(v));',
    options: ['1', 'undefined', '3', '2'],
    correctIndex: 3,
    explanation: 'Each then() receives the value returned by the previous handler. The first returns 2, which the second handler logs.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise',
    topics: ['promises']
  },
  {
    id: 24,
    type: 'practical',
    question: 'What does this print?\nasync function f() {\n  return 42;\n}\nf().then((v) => console.log(v));',
    options: ['42', 'undefined', 'Promise { 42 }', 'A SyntaxError is thrown'],
    correctIndex: 0,
    explanation: 'An async function resolves its returned value into a Promise, and then() receives that value. The script prints 42.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function',
    topics: ['async-await', 'promises']
  },
  {
    id: 25,
    type: 'practical',
    question: 'What does this print?\nconst path = require("path");\nconsole.log(path.basename("/usr/local/bin/node"));',
    options: ['/usr/local/bin', 'bin', 'node', 'node.js'],
    correctIndex: 2,
    explanation: 'path.basename() returns the last portion of a path, ignoring trailing separators. Here it returns the string node.',
    docUrl: 'https://nodejs.org/api/path.html',
    topics: ['path', 'commonjs']
  },
  {
    id: 26,
    type: 'practical',
    question: 'What does this print?\nconst buf = Buffer.from("abc");\nconsole.log(buf.length);',
    options: ['2', '3', '4', 'undefined'],
    correctIndex: 1,
    explanation: 'Buffer.from() encodes the string as UTF-8 by default. The ASCII characters a, b and c each occupy one byte, so the length is 3.',
    docUrl: 'https://nodejs.org/api/buffer.html',
    topics: ['buffers', 'encoding']
  },
  {
    id: 27,
    type: 'practical',
    question: 'What status code does this server send?\nconst http = require("http");\nhttp.createServer((req, res) => {\n  res.statusCode = 404;\n  res.end("missing");\n}).listen(3000);',
    options: ['200', '201', '500', '404'],
    correctIndex: 3,
    explanation: 'The handler explicitly sets res.statusCode to 404 before ending the response. Node sends that status together with the body missing.',
    docUrl: 'https://nodejs.org/api/http.html',
    topics: ['http']
  },
  {
    id: 28,
    type: 'practical',
    question: 'What does this print?\nconst { Readable } = require("stream");\nconst r = Readable.from(["a", "b"]);\nr.on("data", (chunk) => console.log(chunk.toString()));',
    options: ['a then b on separate lines', 'ab on one line', 'undefined', 'Nothing; data events require resume()'],
    correctIndex: 0,
    explanation: 'Readable.from() emits each iterable item as a chunk, and attaching a data listener switches the stream to flowing mode. Each chunk is printed on its own line.',
    docUrl: 'https://nodejs.org/api/stream.html',
    topics: ['streams', 'events']
  },
  {
    id: 29,
    type: 'practical',
    question: 'What does this print?\nconsole.log(process.argv.length);\n// started as: node script.js alpha beta',
    options: ['2', '3', '4', '5'],
    correctIndex: 2,
    explanation: 'process.argv includes the Node executable, the script path, and both user arguments, so it has four elements. Valid indices are 0 through 3.',
    docUrl: 'https://nodejs.org/api/process.html',
    topics: ['process']
  },
  {
    id: 30,
    type: 'practical',
    question: 'What does this print?\ntry {\n  JSON.parse("not json");\n} catch (err) {\n  console.log(err.name);\n}',
    options: ['TypeError', 'SyntaxError', 'ReferenceError', 'Error: undefined'],
    correctIndex: 1,
    explanation: 'JSON.parse throws a SyntaxError when given invalid JSON. The catch block logs the name property of the error object.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling',
    topics: ['error-handling', 'json']
  }
];
