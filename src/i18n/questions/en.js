// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
export const questions = [
  {
    "id": 31,
    "type": "theoretical",
    "question": "What does a const binding guarantee in JavaScript?",
    "options": [
      "It prevents reassignment of the binding after initialization",
      "It makes the bound value deeply immutable",
      "It guarantees the value is a primitive",
      "It stops the declaration from being hoisted"
    ],
    "correctIndex": 0,
    "explanation": "const creates a binding that cannot be reassigned, but it does not make object values immutable. A const object can still have its properties changed.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "What is the result of typeof null in JavaScript?",
    "options": [
      "undefined",
      "null",
      "object",
      "boolean"
    ],
    "correctIndex": 2,
    "explanation": "typeof null returns object for historical compatibility. Use value === null to test for null.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Which comparison treats null and undefined as equal?",
    "options": [
      "===",
      "==",
      "Object.is",
      "Math.equal"
    ],
    "correctIndex": 1,
    "explanation": "Loose equality treats null and undefined as equal to each other. Strict equality does not.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "What happens when code reads a let or const binding before its declaration in the same scope?",
    "options": [
      "It returns undefined",
      "It returns null",
      "It throws a ReferenceError because of the temporal dead zone",
      "It creates a global variable"
    ],
    "correctIndex": 2,
    "explanation": "let and const bindings exist in the scope before their declaration but cannot be accessed until initialization. Access during that period throws a ReferenceError.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Which syntax correctly takes the remaining arguments of a function into an array?",
    "options": [
      "function f(...args) { return args; }",
      "function f(args...) { return args; }",
      "function f([...args]) { return args; }",
      "function f(args*) { return args; }"
    ],
    "correctIndex": 0,
    "explanation": "Rest syntax uses three dots before the final parameter name and collects remaining arguments into an array. Spread syntax expands iterables in call or literal positions.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "What does Array.prototype.map() return?",
    "options": [
      "The same array after mutation",
      "A new array containing callback results",
      "The first matching element",
      "A boolean indicating success"
    ],
    "correctIndex": 1,
    "explanation": "map calls the callback for each element and builds a new array from the returned values. It does not mutate the original array.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Which expression evaluates to true?",
    "options": [
      "NaN === NaN",
      "Object.is(0, -0)",
      "null instanceof Object",
      "Object.is(NaN, NaN)"
    ],
    "correctIndex": 3,
    "explanation": "Object.is treats NaN as equal to NaN and distinguishes 0 from -0. Strict equality treats NaN as unequal to itself.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What is a closure?",
    "options": [
      "A function that retains access to its lexical environment after the outer function has returned",
      "A special object created only by async functions",
      "A syntax error caused by nested functions",
      "A built-in method that freezes an object"
    ],
    "correctIndex": 0,
    "explanation": "A closure is formed when a function keeps access to variables from its defining scope. The captured bindings remain usable after the outer function returns.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "What is a callback in Node.js and JavaScript?",
    "options": [
      "A function passed to another function to be called later",
      "A type of promise rejection handler",
      "A module export declared with export default",
      "A command-line flag that stops the event loop"
    ],
    "correctIndex": 0,
    "explanation": "A callback is a function supplied as an argument so another function can invoke it when work completes or an event occurs. Node.js uses callbacks in many asynchronous APIs.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "In the Node.js error-first callback convention, what does a null first argument mean?",
    "options": [
      "The operation failed without an error object",
      "The operation succeeded",
      "The callback was never invoked",
      "The callback must be retried"
    ],
    "correctIndex": 1,
    "explanation": "Error-first callbacks place an error object in the first argument and use null when no error occurred. Result values follow in later arguments.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "What problem do promises and async functions primarily address compared with nested callbacks?",
    "options": [
      "They remove all asynchronous behavior",
      "They guarantee synchronous execution order",
      "They disable the event loop",
      "They make asynchronous flows easier to compose and handle errors"
    ],
    "correctIndex": 3,
    "explanation": "Nested callbacks can produce deeply indented code and repeated error checks. Promises and async functions provide clearer composition and centralized error handling.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "When a Node.js API invokes an asynchronous callback, when does that callback run?",
    "options": [
      "Before the current synchronous stack finishes",
      "Immediately at the call site",
      "After the current synchronous code completes and the event loop reaches it",
      "Only when process.exit is called"
    ],
    "correctIndex": 2,
    "explanation": "Asynchronous callbacks are scheduled for a later turn of the event loop. Current synchronous code finishes before those callbacks run.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "A synchronous helper calls a callback but does not catch errors. If the callback throws, what happens?",
    "options": [
      "The exception propagates out of the helper call unless the caller catches it",
      "The exception becomes a resolved promise",
      "The exception is converted into a null error argument",
      "The runtime ignores the exception"
    ],
    "correctIndex": 0,
    "explanation": "A synchronous callback runs on the current call stack. If the helper does not catch the exception, it propagates to the helper caller.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Which set represents the standard states of a promise?",
    "options": [
      "idle, running, stopped",
      "open, closed, cancelled",
      "resolved, rejected, skipped",
      "pending, fulfilled, rejected"
    ],
    "correctIndex": 3,
    "explanation": "A promise starts pending and becomes either fulfilled with a value or rejected with a reason. Once settled, it does not change state again.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "What does Promise.all do when one input promise rejects?",
    "options": [
      "It waits for all promises and returns every rejection",
      "It resolves with the first rejection value",
      "It rejects with that reason immediately while other operations may continue",
      "It converts the rejection into a fulfilled value"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all rejects as soon as one promise rejects, using that rejection reason. Other operations are not cancelled, but their results are not used by Promise.all.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Which promise combinator waits for every input promise to settle and reports both fulfillments and rejections?",
    "options": [
      "Promise.all",
      "Promise.race",
      "Promise.any",
      "Promise.allSettled"
    ],
    "correctIndex": 3,
    "explanation": "Promise.allSettled waits until all input promises settle and returns objects with status plus value or reason. It never rejects because of an input rejection.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "In a promise chain, what happens when a catch handler returns a normal value?",
    "options": [
      "The chain stays rejected",
      "The original promise is cancelled",
      "A SyntaxError is thrown",
      "The chain becomes fulfilled with that value"
    ],
    "correctIndex": 3,
    "explanation": "Returning a normal value from catch recovers from the rejection. The promise returned by catch becomes fulfilled with that value.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Which statement about Promise.prototype.finally is accurate?",
    "options": [
      "It receives the fulfilled value as its argument",
      "It only runs after rejection",
      "It runs on settlement and normally preserves the original result",
      "It always converts the promise to a fulfilled promise"
    ],
    "correctIndex": 2,
    "explanation": "The finally callback runs when the promise settles and receives no value. The returned promise keeps the original settlement unless the callback throws or returns a rejected promise.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Promise reaction jobs such as then and catch are scheduled on which queue?",
    "options": [
      "Microtask queue",
      "Timer queue",
      "I/O polling queue",
      "Immediate queue"
    ],
    "correctIndex": 0,
    "explanation": "Promise reactions run as microtasks. Microtasks drain before the next macrotask such as a timer callback.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "What does an async function return when it reaches a return statement?",
    "options": [
      "The raw returned value synchronously",
      "undefined always",
      "A promise resolved with the returned value",
      "A callback registration object"
    ],
    "correctIndex": 2,
    "explanation": "An async function always returns a promise. A returned value becomes the fulfillment value of that promise.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 51,
    "type": "theoretical",
    "question": "What does the await keyword do inside an async function?",
    "options": [
      "Blocks the entire Node.js process until the promise settles",
      "Converts every value into a rejected promise",
      "Runs the function in a worker thread",
      "Pauses that async function and resumes with the fulfilled value or throws the rejection reason"
    ],
    "correctIndex": 3,
    "explanation": "await suspends only the current async function until the awaited value settles. A fulfilled value is returned to the function and a rejection is thrown at the await expression.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 52,
    "type": "theoretical",
    "question": "Which construct catches a rejected promise awaited inside an async function?",
    "options": [
      "try/catch around the await expression",
      "A finally block without catch",
      "A Promise.resolve wrapper",
      "A setTimeout wrapper"
    ],
    "correctIndex": 0,
    "explanation": "A rejection from await is thrown into the async function. A surrounding try/catch catches it just like a synchronous exception.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 53,
    "type": "theoretical",
    "question": "How should independent promises be awaited to run their asynchronous work concurrently?",
    "options": [
      "Await each promise in separate sequential statements",
      "Call await inside a for loop",
      "Place them in Promise.all and await the combined promise",
      "Wrap each promise in a callback"
    ],
    "correctIndex": 2,
    "explanation": "Create the promises without awaiting each one, pass them to Promise.all, and await the combined promise. The asynchronous work can then be in flight together.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 54,
    "type": "theoretical",
    "question": "Where is top-level await supported in Node.js 20?",
    "options": [
      "In ES modules only",
      "In CommonJS modules only",
      "In every script including classic browser scripts",
      "Only inside class bodies"
    ],
    "correctIndex": 0,
    "explanation": "Node.js supports top-level await in ES modules. CommonJS files cannot use await at the top level.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "es-modules"
    ]
  },
  {
    "id": 55,
    "type": "theoretical",
    "question": "Why use return await promise inside try/catch in an async function?",
    "options": [
      "It makes the function synchronous",
      "It prevents the promise from being adopted",
      "It guarantees a microtask will not run",
      "It allows the catch block to handle a rejection from that promise"
    ],
    "correctIndex": 3,
    "explanation": "With return await, a rejection is thrown inside the try block and can be caught locally. With return promise, the rejection bypasses that catch block.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 56,
    "type": "theoretical",
    "question": "Which block runs after try and catch regardless of whether an error was thrown?",
    "options": [
      "finally",
      "else",
      "switch",
      "default"
    ],
    "correctIndex": 0,
    "explanation": "A finally block executes after try and catch complete. A return or throw in finally can override the earlier completion.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 57,
    "type": "theoretical",
    "question": "Which Error object property usually contains a stack trace in Node.js?",
    "options": [
      "message",
      "code",
      "name",
      "stack"
    ],
    "correctIndex": 3,
    "explanation": "The stack property records where an Error was created. The message property holds the error text and name identifies the error type.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 58,
    "type": "theoretical",
    "question": "What is a common way to define a custom error type in JavaScript?",
    "options": [
      "Create a plain string and throw it",
      "Return an object named error from a function",
      "Extend Error, call super with a message, and set name",
      "Use JSON.stringify on an Error"
    ],
    "correctIndex": 2,
    "explanation": "A custom error usually extends Error, calls the parent constructor with a message, and assigns a meaningful name. This preserves message and stack behavior.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 59,
    "type": "theoretical",
    "question": "What is the default behavior in Node.js 20 when a promise rejection has no handler?",
    "options": [
      "It is silently ignored",
      "It is printed only when the process exits",
      "It raises an unhandled rejection as an uncaught exception",
      "It restarts the event loop"
    ],
    "correctIndex": 2,
    "explanation": "Node.js 20 uses the throw mode for unhandled rejections by default. An unhandled rejection becomes an uncaught exception unless handling is configured.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 60,
    "type": "theoretical",
    "question": "What happens when a synchronous throw occurs inside an async function?",
    "options": [
      "It exits the process immediately",
      "It becomes a SyntaxError",
      "It is reported only by a finally block",
      "It is delivered as a rejected promise from that async function"
    ],
    "correctIndex": 3,
    "explanation": "An async function converts thrown exceptions into a rejected returned promise. Callers handle the failure with catch or try/catch around await.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 61,
    "type": "theoretical",
    "question": "What does the debugger statement do when a debugger is attached?",
    "options": [
      "Logs a stack trace and continues",
      "Throws a SyntaxError in strict mode",
      "Creates a breakpoint pause at that point",
      "Deletes all breakpoints"
    ],
    "correctIndex": 2,
    "explanation": "The debugger statement acts as a breakpoint when debugging tools are active. If no debugger is attached, it has no visible effect.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 62,
    "type": "theoretical",
    "question": "What does node --inspect-brk app.js do?",
    "options": [
      "Runs app.js without debugging support",
      "Compiles app.js into a binary",
      "Prints only syntax errors",
      "Starts the inspector and pauses before user code runs"
    ],
    "correctIndex": 3,
    "explanation": "The --inspect-brk flag enables the Node.js inspector and breaks before the first line of user code. This gives a debugger time to attach before execution continues.",
    "docUrl": "https://nodejs.org/api/cli.html",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 63,
    "type": "theoretical",
    "question": "Which console method prints a stack trace to help locate a call site?",
    "options": [
      "console.log",
      "console.table",
      "console.trace",
      "console.clear"
    ],
    "correctIndex": 2,
    "explanation": "console.trace prints a message together with a stack trace. It helps identify how execution reached a particular line.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 64,
    "type": "theoretical",
    "question": "What does JSON.parse do with invalid JSON text?",
    "options": [
      "Returns undefined",
      "Returns null",
      "Throws a SyntaxError",
      "Creates an empty object"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse validates the text and throws a SyntaxError when it is not valid JSON. Valid JSON text produces the corresponding JavaScript value.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 65,
    "type": "theoretical",
    "question": "How does JSON.stringify treat a property whose value is undefined in an object?",
    "options": [
      "It converts it to null",
      "It emits the string undefined",
      "It omits the property",
      "It throws a TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Object properties with undefined, functions, or symbols are omitted from JSON output. Inside arrays, those values become null.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 66,
    "type": "theoretical",
    "question": "What happens to a Date instance passed to JSON.stringify?",
    "options": [
      "It is serialized as an ISO date string",
      "It is serialized as a numeric timestamp",
      "It is serialized as an empty object",
      "It throws because dates are unsupported"
    ],
    "correctIndex": 0,
    "explanation": "Date provides a toJSON method that returns an ISO formatted string. JSON.stringify therefore emits that string rather than a Date object.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 67,
    "type": "theoretical",
    "question": "Which statement about ES module exports is true?",
    "options": [
      "Named exports are copied once and never update",
      "Every module automatically exports all variables",
      "Exports can only be strings",
      "Exports are live bindings to the declared values"
    ],
    "correctIndex": 3,
    "explanation": "ES module exports are live bindings, so importers observe later updates to the exported binding. Importers cannot reassign a binding owned by the exporting module.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 68,
    "type": "theoretical",
    "question": "How is a default export imported?",
    "options": [
      "It must use the exact exported name",
      "It can only be imported using require",
      "It can be imported with any local name",
      "It must be imported with a namespace object"
    ],
    "correctIndex": 2,
    "explanation": "A default export has no external name, so the importing module chooses the local binding. Named exports require matching names unless they are renamed during import.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 69,
    "type": "theoretical",
    "question": "Which statement about static import declarations is accurate?",
    "options": [
      "They are resolved before module evaluation and cannot be conditional",
      "They can be placed inside if blocks at runtime",
      "They always return promises",
      "They work only in CommonJS files"
    ],
    "correctIndex": 0,
    "explanation": "Static import declarations are part of module structure and are resolved before evaluation. Conditional loading requires dynamic import instead.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 70,
    "type": "theoretical",
    "question": "In Node.js 20, which setup makes a .js file be treated as an ES module?",
    "options": [
      "Adding a module statement at the top",
      "Renaming the file to .cjs",
      "Placing it in node_modules",
      "Setting the type field to module in the nearest package.json"
    ],
    "correctIndex": 3,
    "explanation": "Node.js uses the nearest package.json type field to choose module syntax for .js files. A .mjs file is always an ES module, while .cjs is CommonJS.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "es-modules",
      "package-json"
    ]
  },
  {
    "id": 71,
    "type": "theoretical",
    "question": "What does import.meta.url provide in an ES module?",
    "options": [
      "The package version as a URL",
      "The URL of the npm registry",
      "The file URL of the current module",
      "A promise for the default export"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.url is a file URL for the current module file. Node.js code often converts it to a path with fileURLToPath from node:url.",
    "docUrl": "https://nodejs.org/api/esm.html",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 72,
    "type": "theoretical",
    "question": "What does dynamic import() return?",
    "options": [
      "A promise that resolves to a module namespace object",
      "A synchronous module object",
      "A boolean indicating whether a file exists",
      "A Node.js stream"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic import returns a promise that resolves to the loaded module namespace object. It can be used conditionally and inside functions.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 73,
    "type": "theoretical",
    "question": "What does require() return when loading a CommonJS module?",
    "options": [
      "The module.exports value",
      "Always the default export",
      "A promise for the module",
      "The source code as a string"
    ],
    "correctIndex": 0,
    "explanation": "require is synchronous and returns the value found on module.exports. ES module default exports are not the same mechanism.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 74,
    "type": "theoretical",
    "question": "What is the effect of assigning a new object to exports in CommonJS?",
    "options": [
      "It replaces module.exports automatically",
      "It throws a TypeError",
      "It changes only the local exports variable and not the exported value",
      "It converts the file to an ES module"
    ],
    "correctIndex": 2,
    "explanation": "exports starts as a reference to module.exports, but assigning to exports only rebinds the local variable. To replace the exported value, assign to module.exports.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 75,
    "type": "theoretical",
    "question": "How does Node.js handle repeated require calls for the same resolved CommonJS file?",
    "options": [
      "It re-executes the file every time",
      "It returns undefined after the first call",
      "It creates a fresh copy in a worker thread",
      "It returns the cached module.exports object"
    ],
    "correctIndex": 3,
    "explanation": "CommonJS modules are cached by resolved filename after the first load. Later require calls return the same module.exports value unless the cache is changed.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 76,
    "type": "theoretical",
    "question": "Which package.json field traditionally identifies the primary entry point of a package?",
    "options": [
      "main",
      "start",
      "browser",
      "engines"
    ],
    "correctIndex": 0,
    "explanation": "The main field names the default entry file when exports is not used. Modern packages often use exports to define public entry points.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 77,
    "type": "theoretical",
    "question": "What does the exports field in package.json provide?",
    "options": [
      "A list of dependencies to install",
      "A compiler target setting",
      "A lockfile format",
      "Defined public entry points and restrictions on deep imports"
    ],
    "correctIndex": 3,
    "explanation": "The exports field controls what package consumers can import. Paths not listed may be blocked even when those files exist in the package.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 78,
    "type": "theoretical",
    "question": "For a dependency range of ^1.2.3, which update is allowed by npm semantic versioning?",
    "options": [
      "1.2.2",
      "2.0.0",
      "1.9.0",
      "0.9.0"
    ],
    "correctIndex": 2,
    "explanation": "A caret range with major version 1 allows versions from 1.2.3 up to but not including 2.0.0. It keeps the major version fixed while allowing compatible minor and patch updates.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 79,
    "type": "theoretical",
    "question": "How does Node.js resolve a bare specifier such as require('left-pad')?",
    "options": [
      "It searches ancestor node_modules directories and package entry points",
      "It always reads from the current file only",
      "It downloads the package from npm during runtime",
      "It treats it as a built-in module named left-pad"
    ],
    "correctIndex": 0,
    "explanation": "Bare specifiers are resolved by searching node_modules directories from the importing location upward. Package metadata then determines the entry point or exports target.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 80,
    "type": "theoretical",
    "question": "Which statement about globalThis in Node.js modules is accurate?",
    "options": [
      "It is available only in browsers",
      "It is an alias for require",
      "It contains all top-level variables from every module",
      "It refers to the global object and provides access to globals such as setTimeout"
    ],
    "correctIndex": 3,
    "explanation": "globalThis provides a standard way to access the global object across environments. Top-level declarations in CommonJS and ES modules remain module scoped rather than becoming global properties.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 81,
    "type": "theoretical",
    "question": "In Node.js, which standard identifier refers to the global object and also works in browsers?",
    "options": [
      "globalThis",
      "window",
      "self",
      "root"
    ],
    "correctIndex": 0,
    "explanation": "globalThis is the standard name for the global object and is available in Node.js as well as browsers. Node.js also exposes the legacy alias global, while window and self are browser-specific.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 82,
    "type": "theoretical",
    "question": "Which pair of identifiers is injected into a CommonJS module to expose the module directory and file path?",
    "options": [
      "dirname and filename",
      "process.cwd() and process.argv",
      "__dirname and __filename",
      "module.dir and module.file"
    ],
    "correctIndex": 2,
    "explanation": "CommonJS modules receive __dirname and __filename as local globals holding the directory and full path of the module file. They are not defined in ES modules, where import.meta.url is used instead.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "globals",
      "commonjs"
    ]
  },
  {
    "id": 83,
    "type": "theoretical",
    "question": "When running node app.js --port 3000, what does process.argv[1] contain?",
    "options": [
      "The path to the Node.js executable",
      "The path to app.js",
      "The string --port",
      "The number 3000"
    ],
    "correctIndex": 1,
    "explanation": "process.argv[0] is the path to the Node.js executable and process.argv[1] is the path to the script being run. User-supplied arguments such as --port begin at process.argv[2].",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 84,
    "type": "theoretical",
    "question": "Which process method terminates the current Node.js process immediately with a specified exit code?",
    "options": [
      "process.quit(code)",
      "process.stop(code)",
      "process.kill(code)",
      "process.exit(code)"
    ],
    "correctIndex": 3,
    "explanation": "process.exit(code) ends the process immediately with the given numeric code, defaulting to 0. It can cut off pending asynchronous work, so setting process.exitCode and letting the event loop drain is often safer.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 85,
    "type": "theoretical",
    "question": "Which process event fires when an exception propagates to the event loop without being caught?",
    "options": [
      "uncaughtException",
      "unhandledRejection",
      "beforeExit",
      "warning"
    ],
    "correctIndex": 0,
    "explanation": "The uncaughtException event is emitted when an exception is not caught anywhere in the synchronous call stack. It is a last-resort hook for cleanup and logging, and the process should normally be restarted afterward.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "error-handling"
    ]
  },
  {
    "id": 86,
    "type": "theoretical",
    "question": "How are environment variables read from within a Node.js program?",
    "options": [
      "Through a global env object",
      "Through process.config.env",
      "Through process.env as string properties",
      "By requiring an env module"
    ],
    "correctIndex": 2,
    "explanation": "process.env holds environment variables as key-value pairs, and all values are strings. Reading or setting a property such as process.env.PORT affects the current process and child processes it spawns.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 87,
    "type": "theoretical",
    "question": "What is a common convention for using the NODE_ENV environment variable in Node.js applications?",
    "options": [
      "It sets the Node.js version at runtime",
      "It indicates the execution environment such as development or production",
      "It forces the event loop to stop",
      "It configures the garbage collector directly"
    ],
    "correctIndex": 1,
    "explanation": "NODE_ENV is a convention rather than a built-in Node.js feature, used to signal the runtime environment such as development, test, or production. Libraries and frameworks read it to adjust logging, caching, and other behavior.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 88,
    "type": "theoretical",
    "question": "Which streams do console.log and console.error write to by default in Node.js?",
    "options": [
      "console.log writes to stdout and console.error to stderr",
      "Both write to stdout",
      "console.log writes to stderr and console.error to stdout",
      "Both write to stderr"
    ],
    "correctIndex": 0,
    "explanation": "console.log writes to standard output and console.error writes to standard error. This separation lets shells and logging tools route normal output and diagnostics independently.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 89,
    "type": "theoretical",
    "question": "Which console method pair measures and prints the elapsed time of an operation?",
    "options": [
      "console.start(label) and console.stop(label)",
      "console.begin(label) and console.finish(label)",
      "console.timer(label) and console.timerEnd(label)",
      "console.time(label) and console.timeEnd(label)"
    ],
    "correctIndex": 3,
    "explanation": "console.time(label) starts a named timer and console.timeEnd(label) stops it and prints the elapsed time. The labels must match, and several timers can run concurrently with distinct labels.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "debugging"
    ]
  },
  {
    "id": 90,
    "type": "theoretical",
    "question": "Which statement best describes setTimeout(fn, 0) compared with setImmediate(fn) at the top level of a script?",
    "options": [
      "They always execute in a fixed order",
      "setTimeout is guaranteed to run first",
      "Their relative order is not guaranteed when scheduled from the main module",
      "setImmediate is a synonym of setTimeout with zero delay"
    ],
    "correctIndex": 2,
    "explanation": "At the top level, the order of a zero-delay setTimeout and a setImmediate callback is not deterministic and can vary between runs. Inside an I/O callback, however, setImmediate always runs before a zero-delay timer.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 91,
    "type": "theoretical",
    "question": "Which function cancels a timer previously created with setInterval?",
    "options": [
      "cancelInterval(timer)",
      "clearInterval(timer)",
      "stopInterval(timer)",
      "clearTimeout(timer) only"
    ],
    "correctIndex": 1,
    "explanation": "clearInterval(timer) stops the repeating timer returned by setInterval. Internally clearTimeout and clearInterval are interchangeable, but using the matching function communicates intent clearly.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 92,
    "type": "theoretical",
    "question": "What does the timers/promises module provide in Node.js?",
    "options": [
      "A synchronous sleep function that blocks the thread",
      "A way to pause the event loop",
      "Automatic cancellation of all timers",
      "Promise-based versions of setTimeout, setInterval, and setImmediate"
    ],
    "correctIndex": 3,
    "explanation": "The timers/promises module exports promise-based variants such as setTimeout, setInterval, setImmediate, and setIdle. The returned promises can be awaited and the underlying timers support ref and unref.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 93,
    "type": "theoretical",
    "question": "Which sequence correctly lists the main phases of the Node.js event loop in order?",
    "options": [
      "timers, pending callbacks, poll, check, close callbacks",
      "poll, timers, check, microtasks, close",
      "check, timers, poll, pending callbacks, close",
      "timers, check, poll, pending callbacks, close callbacks"
    ],
    "correctIndex": 0,
    "explanation": "Each event loop iteration runs timers, then pending callbacks, then poll, then check, and finally close callbacks. Microtasks from process.nextTick and resolved promises are drained between phases and callbacks.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 94,
    "type": "theoretical",
    "question": "What is a key difference between process.nextTick and queueMicrotask in Node.js?",
    "options": [
      "nextTick runs after timers while queueMicrotask runs before them",
      "queueMicrotask is synchronous while nextTick is asynchronous",
      "nextTick callbacks run before promise microtasks, and nextTick recursion can starve the event loop",
      "They are exactly the same with different names"
    ],
    "correctIndex": 2,
    "explanation": "The nextTick queue is drained before the promise microtask queue, and recursively scheduling nextTick callbacks can prevent the event loop from progressing. queueMicrotask and promise callbacks share the same microtask queue.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 95,
    "type": "theoretical",
    "question": "What role does the libuv thread pool play in Node.js?",
    "options": [
      "It executes all JavaScript callbacks in parallel",
      "It offloads operations such as file system work and DNS lookups so the event loop stays free",
      "It schedules timers ahead of the event loop",
      "It performs garbage collection on a background thread only"
    ],
    "correctIndex": 1,
    "explanation": "libuv uses a pool of worker threads for operations that cannot be done non-blockingly at the OS level, such as many file system calls and DNS resolution. JavaScript callbacks still run on the single main event loop thread.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv"
    ]
  },
  {
    "id": 96,
    "type": "theoretical",
    "question": "Why can a synchronous CPU-heavy loop block a Node.js server from handling other requests?",
    "options": [
      "Because each request gets its own thread that must wait",
      "Because libuv disables the thread pool during computation",
      "Because timers stop firing when the server is idle",
      "Because Node.js runs JavaScript on a single main thread and cannot switch until the current task finishes"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript callbacks execute on one main thread, so a long synchronous computation occupies that thread and prevents the event loop from draining other callbacks. CPU-bound work is usually moved to worker threads or child processes.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "event-loop"
    ]
  },
  {
    "id": 97,
    "type": "theoretical",
    "question": "Which Node.js API implements the EventTarget interface for dispatching and listening to events?",
    "options": [
      "EventTarget from the global scope",
      "events.EventEmitter only",
      "stream.Readable",
      "util.types"
    ],
    "correctIndex": 0,
    "explanation": "Node.js provides a global EventTarget compatible with the browser API, and core objects such as AbortSignal implement it. EventEmitter is the older Node-specific event API and is a separate interface.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 98,
    "type": "theoretical",
    "question": "When using EventTarget in Node.js, what does passing { once: true } to addEventListener do?",
    "options": [
      "Emits an event immediately",
      "Removes all listeners for an event",
      "Adds a listener that is removed after its first invocation",
      "Converts an emitter into a stream"
    ],
    "correctIndex": 2,
    "explanation": "The once option registers a listener that fires at most one time and is removed automatically afterward. EventEmitter provides the same behavior through its once method.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 99,
    "type": "theoretical",
    "question": "Which EventEmitter method registers a listener that runs every time the named event is emitted?",
    "options": [
      "emitter.listen(fn)",
      "emitter.on(event, fn)",
      "emitter.subscribe(fn)",
      "emitter.add(fn)"
    ],
    "correctIndex": 1,
    "explanation": "emitter.on registers a persistent listener for an event name, and emitter.emit invokes all registered listeners synchronously. The once method registers a listener that is removed after a single call.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 100,
    "type": "theoretical",
    "question": "What does EventEmitter.emit return when called in Node.js?",
    "options": [
      "A promise",
      "The return value of the last listener",
      "Always undefined",
      "A boolean indicating whether the event had listeners"
    ],
    "correctIndex": 3,
    "explanation": "emit returns true if at least one listener was registered for the event and false otherwise. Listener return values are ignored, and listeners themselves are invoked synchronously in registration order.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "What happens when an EventEmitter emits the error event with no error listener registered?",
    "options": [
      "An exception is thrown",
      "It is silently ignored",
      "It is emitted again later",
      "It is written to stdout"
    ],
    "correctIndex": 0,
    "explanation": "The error event is special: emitting it without a registered listener throws an uncaught exception. Registering an error listener is therefore required when an emitter may fail.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "What is the purpose of emitter.setMaxListeners(n) in Node.js?",
    "options": [
      "It limits the number of distinct event names",
      "It caps the number of emits per second",
      "It adjusts the warning threshold for too many listeners on a single event",
      "It removes duplicate listeners"
    ],
    "correctIndex": 2,
    "explanation": "EventEmitter warns by default when more than ten listeners are attached to one event, since that often indicates a leak. setMaxListeners raises or lowers that warning threshold for an emitter.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "What is AsyncLocalStorage mainly used for in Node.js?",
    "options": [
      "Storing data in the file system",
      "Carrying context across asynchronous calls without passing it explicitly",
      "Creating worker threads",
      "Serializing objects to JSON"
    ],
    "correctIndex": 1,
    "explanation": "AsyncLocalStorage stores context that follows an asynchronous execution chain through callbacks and promises. It is commonly used for request identifiers and tracing without threading values through every function.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "What does the async_hooks module allow you to observe in Node.js?",
    "options": [
      "Only timer durations",
      "HTTP status codes",
      "Memory allocations per function",
      "The lifecycle of async resources and their trigger relationships"
    ],
    "correctIndex": 3,
    "explanation": "async_hooks provides hooks such as init, before, after, and destroy that fire during the lifetime of asynchronous resources. Each resource records the asyncId of the resource that triggered it.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "What does vm.runInNewContext do in Node.js?",
    "options": [
      "Compiles and runs code in a newly created V8 context",
      "Runs code in the current global context only",
      "Starts a new Node.js process",
      "Creates a worker thread"
    ],
    "correctIndex": 0,
    "explanation": "vm.runInNewContext compiles a script and executes it inside a fresh V8 context with its own global object. The optional sandbox object supplies the globals visible to that context.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Which statement about Node.js vm contexts is accurate?",
    "options": [
      "They are a strong security boundary for untrusted code",
      "They cannot access any JavaScript builtins",
      "They provide isolation but are not a secure sandbox for untrusted code",
      "They always run in a separate OS process"
    ],
    "correctIndex": 2,
    "explanation": "The vm module isolates execution contexts but is explicitly not a security mechanism for hostile code. Untrusted code should run in a separate process with restricted privileges instead.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "In the Node.js REPL, what does the special variable _ hold?",
    "options": [
      "The current working directory",
      "The result of the last evaluated expression",
      "The process object",
      "An empty string"
    ],
    "correctIndex": 1,
    "explanation": "The REPL assigns the result of the most recent expression to the underscore variable. Assigning to it explicitly disables that special behavior for the session.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Which REPL dot command prints the list of available dot commands?",
    "options": [
      ".exit",
      ".clear",
      ".save",
      ".help"
    ],
    "correctIndex": 3,
    "explanation": "Typing .help in the Node.js REPL lists the available dot commands. Other commands include .exit to leave the REPL and .clear to reset the context.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "What does util.promisify convert in Node.js?",
    "options": [
      "An error-first callback style function into one that returns a promise",
      "A promise into a callback",
      "A stream into a Buffer",
      "A JSON string into an object"
    ],
    "correctIndex": 0,
    "explanation": "util.promisify wraps a function whose last argument is an error-first callback so that it returns a promise instead. Rejections carry the error that would have been passed as the first callback argument.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "What is util.inspect mainly used for in Node.js?",
    "options": [
      "Parsing JSON input",
      "Comparing objects by identity",
      "Creating a readable string representation of an object for debugging",
      "Measuring elapsed time"
    ],
    "correctIndex": 2,
    "explanation": "util.inspect returns a string representation of a value with configurable depth, colors, and circular reference handling. console.log uses it internally when formatting objects.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What does util.format return in Node.js?",
    "options": [
      "A Buffer",
      "A formatted string using printf-like placeholders",
      "A promise",
      "A parsed JSON object"
    ],
    "correctIndex": 1,
    "explanation": "util.format builds a string by replacing placeholders such as %s and %d with the supplied arguments. Extra arguments are appended to the resulting string.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "What does util.debuglog(name) provide?",
    "options": [
      "A function that always logs to stdout",
      "A debugger breakpoint helper",
      "An HTTP debug endpoint",
      "A function that writes to stderr only when NODE_DEBUG includes name"
    ],
    "correctIndex": 3,
    "explanation": "util.debuglog returns a logging function that is active only when the NODE_DEBUG environment variable contains the given section name. Inactive calls become no-ops with minimal overhead.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "What does the util.types module provide in Node.js?",
    "options": [
      "Predicates for internal V8 types such as isDate and isPromise",
      "Helpers that convert values to strings",
      "A JSON schema validator",
      "A TypeScript compiler"
    ],
    "correctIndex": 0,
    "explanation": "util.types exposes predicates that identify internal V8 object types, for example isDate, isPromise, and isMap. They are useful when a value must be checked beyond what instanceof can reliably detect.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "What does Promise.all do when given an array of promises?",
    "options": [
      "It resolves as soon as any promise resolves",
      "It runs the promises sequentially",
      "It resolves with an array of values when all resolve and rejects if any rejects",
      "It ignores rejected promises"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all starts the promises together and fulfills with an array of results in input order once every promise fulfills. If any promise rejects, the combined promise rejects with that reason.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What does an async function always return in JavaScript?",
    "options": [
      "A synchronous value",
      "A promise",
      "A callback function",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "An async function always returns a promise, even when it returns a plain value or nothing at all. The returned promise resolves to the function result or rejects if the function throws.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Which statement about ES module imports is correct?",
    "options": [
      "Imports are copied values evaluated at call time",
      "import works only inside CommonJS files",
      "Modules never hoist declarations",
      "Imported bindings are live and imports are hoisted"
    ],
    "correctIndex": 3,
    "explanation": "ES module imports are hoisted and create live bindings that reflect later changes in the exporting module. This differs from CommonJS, where require reads a snapshot of the exported object at load time.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "What happens when the same module is required multiple times in Node.js?",
    "options": [
      "It is loaded once and the cached exports are returned on later calls",
      "It is re-executed on every call",
      "It throws an error",
      "It creates a separate instance per call"
    ],
    "correctIndex": 0,
    "explanation": "Node.js caches loaded CommonJS modules by resolved filename, so later require calls return the same exports object without rerunning the module body. Deleting the cache entry is required to force re-execution.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Which method converts a JavaScript object into a JSON string?",
    "options": [
      "JSON.parse",
      "Object.toJSON",
      "JSON.stringify",
      "JSON.convert"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify serializes a value to a JSON string and JSON.parse performs the reverse operation. Functions and undefined properties are omitted from the serialized output.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Which clause catches errors thrown inside a try block in JavaScript?",
    "options": [
      "finally",
      "catch",
      "then",
      "except"
    ],
    "correctIndex": 1,
    "explanation": "The catch clause receives the thrown value and runs when an exception occurs in the try block. The finally clause runs afterward regardless of whether an error was thrown.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "What is the conventional argument order for a Node.js error-first callback?",
    "options": [
      "callback(result, error)",
      "callback(error)",
      "callback(success, result)",
      "callback(error, result)"
    ],
    "correctIndex": 3,
    "explanation": "By convention, a callback's first argument is an error or null and later arguments carry the result. This pattern lets core APIs report failures consistently without throwing asynchronously.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Which list names the four main stream types in Node.js?",
    "options": [
      "Readable, Writable, Duplex, Transform",
      "Input, Output, Error, Debug",
      "Sync, Async, Buffered, Unbuffered",
      "File, Network, Memory, Console"
    ],
    "correctIndex": 0,
    "explanation": "Node.js defines Readable streams for reading, Writable streams for writing, Duplex streams for both, and Transform streams that modify data as it passes through.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "What is a Buffer in Node.js?",
    "options": [
      "A JSON parser",
      "A queue of promises",
      "A fixed-size raw binary data buffer allocated outside the V8 heap",
      "A type of HTTP header"
    ],
    "correctIndex": 2,
    "explanation": "Buffer represents a fixed-length sequence of bytes and is backed by memory allocated outside the V8 heap. It is used for binary data such as file contents and network payloads.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What does the fs/promises module provide in Node.js?",
    "options": [
      "Synchronous file APIs only",
      "Promise-based versions of file system methods",
      "A watch-only API",
      "Streams exclusively"
    ],
    "correctIndex": 1,
    "explanation": "The fs/promises module exposes file system methods that return promises instead of taking callbacks. They integrate with async and await and reject on file system errors.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "promises"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Which path method joins path segments while normalizing separators?",
    "options": [
      "path.basename",
      "path.parse",
      "path.resolve",
      "path.join"
    ],
    "correctIndex": 3,
    "explanation": "path.join concatenates path segments and normalizes them into a single path. path.resolve also normalizes but always produces an absolute path based on the current working directory.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Which http module function creates an HTTP server in Node.js?",
    "options": [
      "http.createServer",
      "http.createClient",
      "http.listen",
      "http.newServer"
    ],
    "correctIndex": 0,
    "explanation": "http.createServer accepts a request listener and returns an http.Server instance. The server begins accepting connections once its listen method is called.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Which crypto function generates a cryptographically random RFC 4122 UUID?",
    "options": [
      "crypto.createHash",
      "crypto.randomBytes",
      "crypto.randomUUID",
      "crypto.uuid"
    ],
    "correctIndex": 2,
    "explanation": "crypto.randomUUID returns a random version 4 UUID generated by the cryptographic random number generator. crypto.randomBytes returns raw random bytes and requires manual formatting to form a UUID.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What does the os module provide in Node.js?",
    "options": [
      "HTTP routing helpers",
      "Operating system related utilities and information",
      "DOM manipulation APIs",
      "Image processing functions"
    ],
    "correctIndex": 1,
    "explanation": "The os module exposes information such as platform, architecture, CPU details, free memory, and temporary directory paths. It does not provide web or DOM functionality.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "What is a key difference between child_process.spawn and child_process.exec?",
    "options": [
      "spawn returns buffered output while exec streams it",
      "exec can only run shell builtins",
      "spawn is synchronous while exec is asynchronous",
      "spawn streams output through events while exec buffers output and passes it to a callback"
    ],
    "correctIndex": 3,
    "explanation": "spawn starts a process and exposes its stdout and stderr as streams for incremental processing. exec buffers the entire output and delivers it to a callback once the command finishes.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "How do worker threads communicate with the main thread by default?",
    "options": [
      "Through message passing with postMessage and MessagePort, optionally with SharedArrayBuffer",
      "By sharing all variables directly",
      "Through global variables",
      "They cannot communicate at all"
    ],
    "correctIndex": 0,
    "explanation": "Worker threads have separate V8 isolates and exchange data through MessagePort channels using postMessage. SharedArrayBuffer can be used when both threads need access to the same shared memory.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Which V8 heap space holds newly allocated, short-lived objects?",
    "options": [
      "Old space",
      "Code space",
      "Young generation, also called new space",
      "Large object space"
    ],
    "correctIndex": 2,
    "explanation": "New objects are allocated in the young generation, where frequent minor garbage collections reclaim short-lived values cheaply. Objects that survive enough collections are promoted to old space.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Which statement about a Promise is correct?",
    "options": [
      "A Promise is always resolved immediately after creation.",
      "A Promise can only represent synchronous work.",
      "A Promise must have exactly two then handlers.",
      "A Promise starts pending and can settle once with fulfillment or rejection."
    ],
    "correctIndex": 3,
    "explanation": "A Promise begins in the pending state and moves to fulfilled or rejected only once. After it settles, its state does not change again.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "What happens when any input promise passed to Promise.all rejects?",
    "options": [
      "The returned promise rejects with that rejection reason.",
      "The returned promise waits for all other promises to fulfill.",
      "The returned promise fulfills with an array containing only fulfilled values.",
      "The rejected input promise is automatically retried."
    ],
    "correctIndex": 0,
    "explanation": "Promise.all rejects as soon as one input promise rejects. Other operations may continue, but the aggregated promise does not wait for them.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "What is the main purpose of Promise.prototype.finally?",
    "options": [
      "To replace a rejection with a fulfillment.",
      "To run cleanup only when the promise rejects.",
      "To create a promise that never settles.",
      "To run a callback after the promise settles, without changing the settled value."
    ],
    "correctIndex": 3,
    "explanation": "finally runs when a promise settles either way. Returning a normal value from the callback preserves the original fulfillment value or rejection reason.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "In an async function, what happens when an awaited promise rejects?",
    "options": [
      "The rejection is converted into a resolved undefined value.",
      "The rejection is thrown at the await expression and can be caught with try and catch.",
      "The function continues after the await expression without running later lines.",
      "The event loop stops until the process restarts."
    ],
    "correctIndex": 1,
    "explanation": "await unwraps a fulfilled promise value or throws the rejection reason into the async function. A surrounding try and catch can handle that thrown reason.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "What does an async function return when it throws an exception instead of returning a value?",
    "options": [
      "The exception propagates synchronously to the caller",
      "A promise rejected with the thrown value",
      "undefined, and the error is swallowed",
      "A rejected promise only if the function also awaited something"
    ],
    "correctIndex": 1,
    "explanation": "An async function always returns a promise. Throwing inside it does not propagate synchronously; the returned promise rejects with the thrown value, which callers handle with await inside try/catch or with .catch().",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "What does the Node.js error-first callback convention use the first callback argument for?",
    "options": [
      "The operation result only.",
      "The timeout duration.",
      "The error value, or null when there is no error.",
      "The event loop phase."
    ],
    "correctIndex": 2,
    "explanation": "Node core callbacks commonly pass an error as the first argument. Successful callbacks usually pass null there and provide results in later arguments.",
    "docUrl": "https://nodejs.org/api/errors.html",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Which issue is commonly called callback hell in Node.js code?",
    "options": [
      "Too few callbacks in an asynchronous program.",
      "A callback that is invoked exactly once.",
      "A synchronous function that returns a Promise.",
      "Deeply nested callbacks that make control flow hard to read."
    ],
    "correctIndex": 3,
    "explanation": "Callback hell refers to deeply nested asynchronous callbacks, often with repeated error checks. Promises and async functions can flatten that structure.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Which scheduling method runs its callback after the current operation completes but before timers scheduled with setTimeout?",
    "options": [
      "setImmediate",
      "process.nextTick",
      "setInterval",
      "fs.readFile"
    ],
    "correctIndex": 1,
    "explanation": "process.nextTick callbacks run after the current JavaScript stack unwinds and before the event loop continues to timers. Excessive use can starve I/O.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Which list matches the main phases of the Node.js event loop in order?",
    "options": [
      "Timers, pending callbacks, poll, check, close callbacks.",
      "Poll, timers, microtasks, close callbacks, check.",
      "Check, timers, pending callbacks, poll, microtasks.",
      "Microtasks, timers, check, poll, pending callbacks."
    ],
    "correctIndex": 0,
    "explanation": "A loop iteration processes timers, then pending callbacks, then poll, then check, then close callbacks. Microtasks and nextTick callbacks are drained between individual callbacks.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Inside an I/O callback, which API schedules work for the check phase of the event loop?",
    "options": [
      "setImmediate",
      "setTimeout with delay 0",
      "process.nextTick",
      "Promise.resolve"
    ],
    "correctIndex": 0,
    "explanation": "setImmediate callbacks run in the check phase, after the poll phase. In an I/O callback, it generally runs before a setTimeout delay of zero.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "What does setInterval return in Node.js?",
    "options": [
      "An integer identifier that is always 1.",
      "A Promise that resolves on each tick.",
      "An EventEmitter instance.",
      "A Timeout object that can be passed to clearInterval."
    ],
    "correctIndex": 3,
    "explanation": "setInterval returns a Timeout object. Passing that object to clearInterval cancels future executions of the interval.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Which EventEmitter method adds a listener that is removed after its first invocation?",
    "options": [
      "addListener",
      "once",
      "on",
      "emit"
    ],
    "correctIndex": 1,
    "explanation": "once registers a listener that runs at most once for the event. After it runs, the emitter removes it from the listener array.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "How does EventEmitter.emit invoke listeners by default?",
    "options": [
      "Asynchronously in a new worker thread.",
      "Synchronously in the order listeners were registered.",
      "Only after the next timers phase.",
      "In random order to avoid starvation."
    ],
    "correctIndex": 1,
    "explanation": "emit calls listeners synchronously in registration order. Long-running listeners therefore delay the current call stack and the event loop.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events",
      "event-loop"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "What happens when an EventEmitter emits \"error\" with no registered error listener?",
    "options": [
      "The event is silently ignored.",
      "The emitter retries the event.",
      "An Error is thrown, which can crash the process if unhandled.",
      "The listener array is cleared."
    ],
    "correctIndex": 2,
    "explanation": "The \"error\" event is special in Node.js. If no listener handles it, the error is thrown.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Which statement describes a Readable stream in flowing mode?",
    "options": [
      "Data is available only through read after a pause call.",
      "The stream can never be paused.",
      "The stream writes to a socket automatically.",
      "Data is emitted through data events as soon as a consumer attaches."
    ],
    "correctIndex": 3,
    "explanation": "In flowing mode, a Readable emits data events to consumers. In paused mode, data is read explicitly with read or by an async iterator.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "What should a writable stream consumer do when write returns false?",
    "options": [
      "Pause producing data and wait for the drain event before more writes.",
      "Call write again immediately in a tight loop.",
      "Ignore the value because it only reports formatting.",
      "Destroy the process."
    ],
    "correctIndex": 0,
    "explanation": "write returns false when the internal buffer has reached its highWaterMark. Producers respect backpressure by waiting for drain before continuing.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "event-loop"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Why is stream.pipeline preferred over manually joining several streams?",
    "options": [
      "It forwards errors and cleans up streams when one fails or finishes.",
      "It converts every stream into a Promise object.",
      "It disables backpressure for faster transfers.",
      "It only works with HTTP responses."
    ],
    "correctIndex": 0,
    "explanation": "pipeline connects streams and handles error propagation and cleanup. Manual pipe chains require extra work to avoid leaked or half-closed streams.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "error-handling"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "What is a Node.js Buffer primarily used for?",
    "options": [
      "Representing a fixed-length sequence of bytes.",
      "Storing JSON objects with automatic serialization.",
      "Creating CSS stylesheets.",
      "Scheduling asynchronous callbacks."
    ],
    "correctIndex": 0,
    "explanation": "A Buffer holds raw byte data outside the regular JavaScript string model. It is useful for file, network, and binary protocol data.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "What does Buffer.from(string, encoding) create?",
    "options": [
      "A string containing the bytes as decimal digits.",
      "A Promise that resolves to a writable stream.",
      "A Buffer containing the encoded bytes of the string.",
      "A deep clone of the entire process memory."
    ],
    "correctIndex": 2,
    "explanation": "Buffer.from encodes the given string using the requested character encoding, such as utf8. For strings, it copies the encoded bytes into a new Buffer.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Why can a try and catch block fail to catch an error thrown inside a timer callback?",
    "options": [
      "The callback runs later, after the surrounding synchronous try and catch has finished.",
      "Timers never throw errors.",
      "Node.js disallows exceptions inside callbacks.",
      "try and catch only works with Promises."
    ],
    "correctIndex": 0,
    "explanation": "try and catch catches exceptions thrown while its synchronous block is running. A timer callback executes in a later event loop turn, so it needs its own error handling.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 151,
    "type": "theoretical",
    "question": "Why is a process-level uncaughtException handler not a good substitute for proper error handling?",
    "options": [
      "It can only catch syntax errors.",
      "The process may be left in an inconsistent state after an unexpected exception.",
      "It runs before every callback.",
      "It automatically retries the failed operation."
    ],
    "correctIndex": 1,
    "explanation": "An uncaught exception means normal control flow was interrupted. Continuing after it can leave state partially updated, so the preferred response is logging and a clean restart.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 152,
    "type": "theoretical",
    "question": "What is the main purpose of the Node.js async_hooks module?",
    "options": [
      "To create additional event loop phases.",
      "To track the lifetime of asynchronous resources and connect callbacks to their initiators.",
      "To encrypt all asynchronous calls.",
      "To replace Promises with callbacks."
    ],
    "correctIndex": 1,
    "explanation": "async_hooks provides hooks such as init, before, after, and destroy for async resources. It helps diagnostic tools follow context across asynchronous operations.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "debugging"
    ]
  },
  {
    "id": 153,
    "type": "theoretical",
    "question": "When is the init hook of an AsyncHook called?",
    "options": [
      "Only when the process exits.",
      "When a Promise is garbage collected.",
      "When an asynchronous resource is created.",
      "Only for synchronous function calls."
    ],
    "correctIndex": 2,
    "explanation": "init runs when a new async resource is created, such as a timer or socket operation. Other hooks report callback execution and resource destruction.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "event-loop"
    ]
  },
  {
    "id": 154,
    "type": "theoretical",
    "question": "Which statement describes a Transform stream?",
    "options": [
      "It implements only a readable interface.",
      "It implements only a writable interface.",
      "It is a duplex stream that can modify data as it passes from writable to readable side.",
      "It always stores all input in memory before output."
    ],
    "correctIndex": 2,
    "explanation": "A Transform stream implements both Readable and Writable. Its transform function processes chunks and pushes output to the readable side.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 155,
    "type": "theoretical",
    "question": "What does Promise.race do with multiple promises?",
    "options": [
      "Waits for every promise to fulfill.",
      "Settles with the first promise that settles, whether fulfilled or rejected.",
      "Always resolves to the first fulfilled value and ignores earlier rejections.",
      "Creates new timers for each promise."
    ],
    "correctIndex": 1,
    "explanation": "Promise.race adopts the first settlement among its inputs. If the earliest settlement is a rejection, the returned promise rejects.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers"
    ]
  },
  {
    "id": 156,
    "type": "theoretical",
    "question": "Which pattern starts several independent async operations concurrently?",
    "options": [
      "Creating all promises first, then awaiting Promise.all on them.",
      "Awaiting each promise one at a time inside a loop.",
      "Using only nested setTimeout calls.",
      "Returning before any promise is created."
    ],
    "correctIndex": 0,
    "explanation": "Calling the async functions first starts their work. Awaiting Promise.all then waits for all started operations without serializing them.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 157,
    "type": "theoretical",
    "question": "When are promise callback microtasks run in Node.js?",
    "options": [
      "Only when the process starts.",
      "Exactly once per timers phase.",
      "Only after all sockets close.",
      "After the current JavaScript stack empties and before the next macrotask continues."
    ],
    "correctIndex": 3,
    "explanation": "Promise callbacks run in the microtask queue. Node drains that queue after the current operation completes and before continuing with later event loop work.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 158,
    "type": "theoretical",
    "question": "What does the delay argument of setTimeout guarantee?",
    "options": [
      "The callback runs at exactly that millisecond.",
      "The callback runs in a separate process.",
      "The callback will not run before roughly that delay, but may run later if the event loop is busy.",
      "The callback runs synchronously before setTimeout returns."
    ],
    "correctIndex": 2,
    "explanation": "Timers specify a minimum delay rather than a precise execution time. Blocking JavaScript or other queued work can delay the callback.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 159,
    "type": "theoretical",
    "question": "What is the difference between Buffer.alloc and Buffer.allocUnsafe?",
    "options": [
      "alloc zero-fills the buffer, while allocUnsafe may contain old memory contents.",
      "alloc creates from strings, while allocUnsafe creates from numbers only.",
      "alloc is asynchronous, while allocUnsafe is synchronous.",
      "alloc can grow automatically, while allocUnsafe cannot."
    ],
    "correctIndex": 0,
    "explanation": "Buffer.alloc initializes memory to zero. Buffer.allocUnsafe skips initialization for speed, so callers must overwrite the buffer before using it.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "security"
    ]
  },
  {
    "id": 160,
    "type": "theoretical",
    "question": "What is the usual first argument of the fs.readFile callback?",
    "options": [
      "The file contents.",
      "The number of bytes written.",
      "The file path.",
      "An error value, or null on success."
    ],
    "correctIndex": 3,
    "explanation": "fs.readFile follows the error-first callback pattern. The second argument contains the file data when no error occurred.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 161,
    "type": "theoretical",
    "question": "What does highWaterMark control in a Node.js stream?",
    "options": [
      "The maximum number of listeners on a stream.",
      "The number of event loop phases.",
      "The maximum size of a Buffer object in all cases.",
      "The buffer threshold used to signal backpressure."
    ],
    "correctIndex": 3,
    "explanation": "highWaterMark is the internal buffer target for readable and writable streams. When it is reached, write may return false or readable buffering is limited.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 162,
    "type": "theoretical",
    "question": "What does the unhandledRejection event indicate?",
    "options": [
      "A promise rejected without a rejection handler before the event loop reported it.",
      "A callback was called twice.",
      "A stream reached its highWaterMark.",
      "A timer was cleared before firing."
    ],
    "correctIndex": 0,
    "explanation": "Node emits unhandledRejection when a rejected promise has no handler attached by the end of a turn. Handling it can log or report the failure, but individual promises should still be handled.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "error-handling",
      "promises",
      "process"
    ]
  },
  {
    "id": 163,
    "type": "theoretical",
    "question": "Which promise combinator waits for every input promise and reports each outcome?",
    "options": [
      "Promise.allSettled",
      "Promise.all",
      "Promise.race",
      "Promise.any"
    ],
    "correctIndex": 0,
    "explanation": "Promise.allSettled waits until all inputs settle and returns status and value or reason for each one. It does not short-circuit on rejection.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 164,
    "type": "theoretical",
    "question": "Does await block the Node.js event loop?",
    "options": [
      "Yes, it stops all other JavaScript until the awaited promise settles.",
      "Only when awaiting a rejected promise.",
      "No, it pauses only the current async function and lets other work continue.",
      "Only inside CommonJS modules."
    ],
    "correctIndex": 2,
    "explanation": "await suspends the async function while returning control to the caller. The event loop can run other callbacks while the awaited operation is pending.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 165,
    "type": "theoretical",
    "question": "Which method is an alias for removeListener on EventEmitter?",
    "options": [
      "detach",
      "delete",
      "off",
      "unsubscribe"
    ],
    "correctIndex": 2,
    "explanation": "EventEmitter.off was added as an alias for removeListener. Both remove a previously registered listener for an event.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 166,
    "type": "theoretical",
    "question": "What does an async iterator over a readable stream provide?",
    "options": [
      "A synchronous array of all chunks created before iteration starts.",
      "A promise that never resolves.",
      "Chunks one at a time through await, with backpressure awareness.",
      "A list of event names only."
    ],
    "correctIndex": 2,
    "explanation": "Readable streams implement async iteration so for await loops can consume chunks sequentially. This style integrates stream consumption with backpressure and error propagation.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 167,
    "type": "theoretical",
    "question": "What does Buffer.concat do?",
    "options": [
      "Compares two buffers lexicographically.",
      "Converts a buffer to a JSON string only.",
      "Creates a new buffer by joining a list of buffers.",
      "Frees buffers manually."
    ],
    "correctIndex": 2,
    "explanation": "Buffer.concat joins an array of Buffer objects into one new Buffer. An optional total length can be supplied to avoid repeated sizing work.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 168,
    "type": "theoretical",
    "question": "What is the main consequence of a long synchronous CPU loop in Node.js?",
    "options": [
      "All Promises are automatically cancelled.",
      "The process starts a new event loop thread.",
      "Timers and I/O callbacks are delayed until the loop finishes.",
      "Buffers are converted to strings."
    ],
    "correctIndex": 2,
    "explanation": "JavaScript callbacks run on the event loop thread. Long synchronous work prevents timers, network events, and other callbacks from running until it completes.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "performance"
    ]
  },
  {
    "id": 169,
    "type": "theoretical",
    "question": "What does calling unref on a timer do?",
    "options": [
      "Makes the timer fire immediately.",
      "Prevents that timer from keeping the event loop alive by itself.",
      "Changes the timer into setImmediate.",
      "Removes all other timers."
    ],
    "correctIndex": 1,
    "explanation": "An unrefd timer still fires if the process remains alive for another reason. If nothing else keeps the loop active, Node can exit before the timer fires.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop",
      "process"
    ]
  },
  {
    "id": 170,
    "type": "theoretical",
    "question": "In async_hooks, what does executionAsyncId identify?",
    "options": [
      "The process identifier.",
      "The number of active worker threads.",
      "The file descriptor of the current socket.",
      "The async resource context currently executing."
    ],
    "correctIndex": 3,
    "explanation": "executionAsyncId returns the asyncId of the currently executing resource. Diagnostic code uses it to relate callbacks to the async work that created them.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "debugging"
    ]
  },
  {
    "id": 171,
    "type": "theoretical",
    "question": "What does fs.promises.readFile return?",
    "options": [
      "A synchronous Buffer only.",
      "A promise that resolves with file contents.",
      "An EventEmitter with a data event.",
      "The number of open file descriptors."
    ],
    "correctIndex": 1,
    "explanation": "The fs.promises API provides promise-based filesystem methods. readFile resolves with a Buffer unless an encoding is specified.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "promises",
      "async-await"
    ]
  },
  {
    "id": 172,
    "type": "theoretical",
    "question": "Which event does an http.Server emit for each incoming request?",
    "options": [
      "request",
      "connection",
      "response",
      "close"
    ],
    "correctIndex": 0,
    "explanation": "http.Server emits request when a complete request has been received. The handler receives an IncomingMessage and a ServerResponse object.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 173,
    "type": "theoretical",
    "question": "What happens when the same module is required again later in the same Node.js process?",
    "options": [
      "The module is always re-executed from scratch.",
      "Node starts a child process for the module.",
      "The cached module.exports object is returned.",
      "The module is converted to JSON."
    ],
    "correctIndex": 2,
    "explanation": "CommonJS modules are cached after their first load. Later require calls usually return the same exports object without running the module body again.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 174,
    "type": "theoretical",
    "question": "Which statement about ES modules in Node.js is correct?",
    "options": [
      "Imports are resolved dynamically while the module body runs.",
      "Every ES module shares one global scope with all other modules.",
      "ES modules always use require to load dependencies.",
      "Imports and exports are statically analyzable before execution."
    ],
    "correctIndex": 3,
    "explanation": "ES module import and export declarations are static, which enables linking before evaluation. Modules have their own scope and do not rely on CommonJS require.",
    "docUrl": "https://nodejs.org/api/esm.html",
    "topics": [
      "es-modules",
      "commonjs"
    ]
  },
  {
    "id": 175,
    "type": "theoretical",
    "question": "How do worker threads in Node.js share application state by default?",
    "options": [
      "They directly share all JavaScript objects.",
      "They always use the same EventEmitter instance.",
      "They cannot communicate at all.",
      "They use message passing and shared memory only when explicitly configured."
    ],
    "correctIndex": 3,
    "explanation": "Worker threads have isolated JavaScript heaps. They communicate through messages, and SharedArrayBuffer can be used when shared memory is intentionally needed.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "event-loop"
    ]
  },
  {
    "id": 176,
    "type": "theoretical",
    "question": "What is a key difference between child_process.fork and child_process.spawn?",
    "options": [
      "fork always creates a worker thread instead of a process.",
      "fork creates a child Node process with an IPC channel for messaging.",
      "spawn cannot run Node.js scripts.",
      "fork cannot pass environment variables."
    ],
    "correctIndex": 1,
    "explanation": "fork is a specialized spawn for Node scripts that sets up an IPC channel. spawn is the general API for launching any command.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 177,
    "type": "theoretical",
    "question": "Why can process.exit cut off pending asynchronous work?",
    "options": [
      "It pauses the event loop and resumes it after exit.",
      "It converts asynchronous operations into synchronous ones.",
      "It only affects worker threads.",
      "It terminates the process immediately instead of waiting for pending callbacks and writes."
    ],
    "correctIndex": 3,
    "explanation": "process.exit stops the process without draining pending async operations. Setting process.exitCode lets the event loop finish naturally before termination.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "error-handling"
    ]
  },
  {
    "id": 178,
    "type": "theoretical",
    "question": "What is the built-in node:test module used for?",
    "options": [
      "Starting a production HTTP server.",
      "Writing and running tests with Node.js.",
      "Compiling TypeScript only.",
      "Managing npm packages."
    ],
    "correctIndex": 1,
    "explanation": "node:test provides a built-in test runner and assertion friendly test definitions. It can report results without installing an external test framework.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 179,
    "type": "theoretical",
    "question": "Which crypto API generates a random RFC 4122 version 4 UUID?",
    "options": [
      "crypto.createHash",
      "crypto.randomUUID",
      "crypto.randomBytes with no arguments",
      "crypto.getHashes"
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomUUID returns a randomly generated version 4 UUID string. It is suitable for identifiers that need strong randomness.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 180,
    "type": "theoretical",
    "question": "What does the global URL class provide in Node.js?",
    "options": [
      "A filesystem path normalizer only.",
      "A timer with millisecond precision.",
      "A parser and constructor for web URLs.",
      "An HTTP server factory."
    ],
    "correctIndex": 2,
    "explanation": "URL parses and constructs URLs according to the WHATWG URL standard. Its properties give structured access to protocol, host, pathname, query, and hash.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 181,
    "type": "theoretical",
    "question": "What is the default behavior of fs.writeFile when the target file already exists?",
    "options": [
      "It truncates the existing file before writing the new data.",
      "It throws an EEXIST error unless the flag is wx.",
      "It appends the new data to the existing file.",
      "It writes only when the file has no content."
    ],
    "correctIndex": 0,
    "explanation": "By default, fs.writeFile creates the file when needed and replaces its contents when it exists. Use the append flag when the new data should be added instead.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 182,
    "type": "theoretical",
    "question": "What does path.resolve primarily do with a sequence of path segments?",
    "options": [
      "It joins segments without changing relative paths.",
      "It resolves symbolic links on the file system.",
      "It resolves segments into an absolute path and normalizes the result.",
      "It always returns a path relative to the home directory."
    ],
    "correctIndex": 2,
    "explanation": "path.resolve processes segments from right to left until an absolute path is formed. If no absolute segment is supplied, the current working directory is used.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 183,
    "type": "theoretical",
    "question": "Which file watching API periodically checks file status instead of relying on operating system notifications?",
    "options": [
      "fs.watch",
      "fs.watchFile",
      "fs.readdir",
      "fs.createReadStream"
    ],
    "correctIndex": 1,
    "explanation": "fs.watchFile polls the file status on an interval and calls a callback when changes are detected. fs.watch uses platform notification facilities instead.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 184,
    "type": "theoretical",
    "question": "What does Buffer.from(text, encoding) produce from a JavaScript string?",
    "options": [
      "A new string containing escaped byte values.",
      "A stream that emits one character at a time.",
      "A list of Unicode code points for the string.",
      "A Buffer containing the encoded bytes of the string."
    ],
    "correctIndex": 3,
    "explanation": "Buffer.from encodes the string with the given character encoding and stores the resulting bytes in a fixed length Buffer. It does not store the string as a JavaScript text value.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 185,
    "type": "theoretical",
    "question": "What does Buffer.byteLength report for a string?",
    "options": [
      "The number of bytes required when the string is encoded.",
      "The number of UTF-16 code units in the string.",
      "The maximum number of characters allowed in a Buffer.",
      "The number of lines in the string."
    ],
    "correctIndex": 0,
    "explanation": "Buffer.byteLength returns the encoded byte length, which can differ from string.length. The result depends on the character encoding used.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 186,
    "type": "theoretical",
    "question": "What does crypto.createHash(algorithm).update(data).digest(hex) return?",
    "options": [
      "A Buffer containing the original input data.",
      "A hexadecimal representation of the message digest.",
      "A signed certificate for the input data.",
      "A random key with the same length as the input."
    ],
    "correctIndex": 1,
    "explanation": "A Hash object consumes input with update and produces the final digest with digest. Asking for hex encodes the digest bytes as a hexadecimal string.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "encoding"
    ]
  },
  {
    "id": 187,
    "type": "theoretical",
    "question": "How does JSON.stringify handle a property whose value is undefined in an object?",
    "options": [
      "It writes the string undefined.",
      "It converts the value to null.",
      "It omits the property from the output.",
      "It throws a TypeError."
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify omits object properties whose values are undefined, functions, or symbols. In arrays, undefined values are converted to null instead.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 188,
    "type": "theoretical",
    "question": "What distinguishes assert.deepStrictEqual from assert.deepEqual?",
    "options": [
      "Only deepStrictEqual can compare arrays.",
      "Only deepEqual checks primitive types.",
      "deepStrictEqual uses coercive comparisons for every value.",
      "deepStrictEqual uses strict comparisons and checks details such as prototypes."
    ],
    "correctIndex": 3,
    "explanation": "assert.deepStrictEqual compares values recursively using strict equality rules and checks structural details. The legacy assert.deepEqual uses loose equality in many cases.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 189,
    "type": "theoretical",
    "question": "What does os.totalmem return?",
    "options": [
      "Free system memory in bytes.",
      "Total system memory in bytes.",
      "Memory used by the current process in kilobytes.",
      "The number of logical CPUs."
    ],
    "correctIndex": 1,
    "explanation": "os.totalmem returns the total amount of system memory as an integer number of bytes. os.freemem returns the currently free portion.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 190,
    "type": "theoretical",
    "question": "When does a readline Interface emit the line event?",
    "options": [
      "Each time the input stream provides a complete line of text.",
      "Only after the interface is closed.",
      "Only when the user presses a function key.",
      "Whenever output is written to the terminal."
    ],
    "correctIndex": 0,
    "explanation": "The line event fires for each line received from the input stream. It is the common way to process interactive input one line at a time.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 191,
    "type": "theoretical",
    "question": "What does a true value for process.stdout.isTTY indicate?",
    "options": [
      "Standard output is connected to a file.",
      "Standard output is connected to a terminal.",
      "Standard output has been fully buffered.",
      "Standard output is closed."
    ],
    "correctIndex": 1,
    "explanation": "The isTTY property is true when the stream is connected to a terminal. It is commonly used to decide whether to emit colors or other terminal specific output.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "process"
    ]
  },
  {
    "id": 192,
    "type": "theoretical",
    "question": "In Node streams, what does a writable write method returning false signal?",
    "options": [
      "The stream has been destroyed.",
      "The data was rejected because it was too small.",
      "The stream has ended and cannot accept more chunks.",
      "The internal buffer is above its highWaterMark and the writer should pause."
    ],
    "correctIndex": 3,
    "explanation": "A false return value indicates backpressure, not failure. The producer should wait for the drain event before writing more data.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 193,
    "type": "theoretical",
    "question": "How does EventEmitter.once differ from EventEmitter.on?",
    "options": [
      "once ignores all error events.",
      "once removes its listener after the first matching event.",
      "once can only be used with synchronous emitters.",
      "once runs listeners in reverse order."
    ],
    "correctIndex": 1,
    "explanation": "A listener registered with once is invoked at most one time for the named event. After that invocation, the emitter removes the listener.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 194,
    "type": "theoretical",
    "question": "Why is setting process.exitCode often safer than calling process.exit immediately?",
    "options": [
      "exitCode can only be set to zero.",
      "process.exit does not accept a status code.",
      "Setting exitCode lets pending work and buffered output finish before the process exits naturally.",
      "process.exit is available only in worker threads."
    ],
    "correctIndex": 2,
    "explanation": "process.exit terminates the process immediately and can cut off asynchronous work or buffered writes. Setting process.exitCode tells Node the status to use when the event loop empties.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 195,
    "type": "theoretical",
    "question": "Which ordering statement about process.nextTick, Promise callbacks, and setImmediate is generally correct?",
    "options": [
      "setImmediate callbacks always run before nextTick callbacks.",
      "Promise callbacks always run before nextTick callbacks.",
      "All three use the same queue in Node.",
      "nextTick callbacks run before Promise microtasks, while setImmediate runs in the check phase."
    ],
    "correctIndex": 3,
    "explanation": "Node drains the nextTick queue before the Promise microtask queue. setImmediate is scheduled for the check phase of the event loop.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "event-loop",
      "timers",
      "promises"
    ]
  },
  {
    "id": 196,
    "type": "theoretical",
    "question": "What does fs.mkdir with the recursive option set to true allow?",
    "options": [
      "It creates missing parent directories along the requested path.",
      "It deletes the directory before creating it.",
      "It creates a symbolic link instead of a directory.",
      "It permits writing files without any directory permissions."
    ],
    "correctIndex": 0,
    "explanation": "The recursive option makes fs.mkdir create parent directories as needed. If the final path already exists as a directory, recursive mode does not treat that as an error.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 197,
    "type": "theoretical",
    "question": "What does path.join do with path segments?",
    "options": [
      "It always converts the result to an absolute path.",
      "It joins segments with the platform separator and normalizes the result.",
      "It searches the file system for matching paths.",
      "It removes every dot segment except the final segment."
    ],
    "correctIndex": 1,
    "explanation": "path.join combines segments using the correct separator for the platform and normalizes dot segments. It does not make a relative path absolute.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 198,
    "type": "theoretical",
    "question": "Which statement about fs.watch events is accurate?",
    "options": [
      "Every platform reports identical event types and filenames.",
      "It reports only rename events and never change events.",
      "It relies on platform notifications, so event details can vary by operating system.",
      "It can only watch a single file at a time."
    ],
    "correctIndex": 2,
    "explanation": "fs.watch uses operating system notification mechanisms where available. The event type and the filename argument are not fully consistent across platforms.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 199,
    "type": "theoretical",
    "question": "What is the result of Buffer.concat on a list of Buffers?",
    "options": [
      "A new Buffer containing all input bytes in order.",
      "A single Buffer that mutates the first input Buffer.",
      "An array of strings decoding each Buffer.",
      "A stream that emits the original Buffers later."
    ],
    "correctIndex": 0,
    "explanation": "Buffer.concat returns a newly allocated Buffer with the combined bytes of the supplied Buffers. It does not modify the original Buffers.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 200,
    "type": "theoretical",
    "question": "What happens by default when a TextDecoder encounters invalid byte sequences?",
    "options": [
      "It throws immediately for every invalid byte.",
      "It skips the entire decoded string.",
      "It replaces invalid data with the replacement character.",
      "It converts bytes to hexadecimal text."
    ],
    "correctIndex": 2,
    "explanation": "TextDecoder replaces invalid byte sequences with U+FFFD unless fatal mode is enabled. With fatal set to true, decoding throws instead.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What does crypto.randomBytes size return?",
    "options": [
      "A Promise that resolves to a random number.",
      "A Buffer filled with cryptographically strong random bytes.",
      "A string containing a random hexadecimal hash of the clock.",
      "A key pair object for public key encryption."
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomBytes returns a Buffer of the requested length using the platform random source. It is suitable for tokens, salts, and other values that need strong randomness.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "What is the purpose of the reviver function passed to JSON.parse?",
    "options": [
      "It validates the JSON against a schema.",
      "It transforms each parsed key and value before the final object is returned.",
      "It pretty prints the parsed object.",
      "It converts the JSON text into a stream."
    ],
    "correctIndex": 1,
    "explanation": "The optional reviver is called for each key and value produced by JSON.parse. Returning a different value replaces that property, and the final root call uses an empty string key.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "What does assert.throws verify?",
    "options": [
      "That a function call returns a Promise.",
      "That two objects are structurally equal.",
      "That a function throws an error, optionally matching an expected error type or message.",
      "That no asynchronous operation is pending."
    ],
    "correctIndex": 2,
    "explanation": "assert.throws runs the supplied function and checks that it throws. The optional second argument can constrain the error constructor, message, regular expression, or validator.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "What is os.EOL?",
    "options": [
      "The end of line string for the current operating system.",
      "The environment variable that stores the locale.",
      "The end of a file marker used by fs streams.",
      "The path separator used by path.join."
    ],
    "correctIndex": 0,
    "explanation": "os.EOL is a string containing the platform specific end of line sequence. It is commonly used when generating text files for the current system.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "What does readline.question do after writing its query?",
    "options": [
      "It closes the interface immediately.",
      "It waits for one line of input and then invokes a callback with that line.",
      "It reads the entire input stream as one string.",
      "It writes the query to a file instead of the output stream."
    ],
    "correctIndex": 1,
    "explanation": "readline.question writes the prompt, then resumes input until one line is received. It passes that line to the supplied callback.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "callbacks"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "What does enabling raw mode on a tty.ReadStream change?",
    "options": [
      "It disables all input events.",
      "It redirects input to standard error.",
      "It makes input available character by character instead of line by line.",
      "It converts input bytes into JSON."
    ],
    "correctIndex": 2,
    "explanation": "Raw mode bypasses normal terminal line buffering and processing. It is useful for interactive tools that respond immediately to individual keystrokes.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "readline"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "On an HTTP ServerResponse, what is the difference between statusCode and statusMessage?",
    "options": [
      "statusCode is the numeric code, while statusMessage is its reason phrase.",
      "statusCode is a header object, while statusMessage is the body.",
      "statusMessage is only used for client requests.",
      "They are aliases with identical values."
    ],
    "correctIndex": 0,
    "explanation": "statusCode holds the numeric HTTP status such as 404. statusMessage holds the human readable reason phrase such as Not Found.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Why is URLSearchParams useful for query strings with repeated keys?",
    "options": [
      "It stores only the first value for every key.",
      "It provides getAll to retrieve all values for a key.",
      "It automatically converts query strings into JSON numbers.",
      "It disables percent encoding for safety."
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams parses and serializes query strings while preserving multiple values for the same key. getAll returns every value associated with a key.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What does querystring.parse return from a query string with repeated keys?",
    "options": [
      "A Map with the first value only.",
      "A URL object with a searchParams property.",
      "An object whose repeated keys hold arrays of values.",
      "A JSON string containing one property per key."
    ],
    "correctIndex": 2,
    "explanation": "querystring.parse returns an object with a null prototype. When a key appears more than once, its value is an array of the parsed values.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Which statement about the fs.promises API is correct?",
    "options": [
      "It can only read files, not write them.",
      "It returns Promises instead of accepting completion callbacks.",
      "It must be used inside a worker thread.",
      "It blocks the event loop for every operation."
    ],
    "correctIndex": 1,
    "explanation": "The fs.promises API provides promise returning versions of filesystem methods. It is separate from the callback style methods in the fs module.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "promises",
      "async-await"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "What does the highWaterMark option control for fs.createReadStream?",
    "options": [
      "The maximum number of open files in the process.",
      "The number of times the stream can be read.",
      "The internal buffer size threshold used when reading data.",
      "The character encoding of the file name."
    ],
    "correctIndex": 2,
    "explanation": "highWaterMark sets the stream buffer threshold, which influences the size of reads and when backpressure is signaled. It is expressed in bytes for binary streams.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "streams",
      "buffers"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "What does path.extname return for a path such as archive.tar.gz?",
    "options": [
      "gz",
      ".gz",
      "tar.gz",
      "archive"
    ],
    "correctIndex": 1,
    "explanation": "path.extname returns the extension from the last dot to the end of the basename, including the leading dot. For this path the result is .gz.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What is the effect of using persistent false with fs.watch?",
    "options": [
      "The watcher only reports file creation events.",
      "The watcher stops receiving rename events.",
      "The watcher does not keep the event loop alive by itself.",
      "The watcher is forced to poll every second."
    ],
    "correctIndex": 2,
    "explanation": "The persistent option controls whether the watcher keeps the process alive. With persistent set to false, Node can exit when no other active handles remain.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs",
      "event-loop"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Which Buffer method tests whether two Buffers contain exactly the same bytes?",
    "options": [
      "Buffer.includes",
      "Buffer.equals",
      "Buffer.indexOf",
      "Buffer.allocUnsafe"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.equals returns true when both Buffers have the same byte length and identical byte values. Buffer.indexOf searches for a value rather than comparing whole Buffers.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Why must the same encoding be used when converting a Buffer back to text?",
    "options": [
      "Buffer instances store their original encoding in metadata.",
      "Node only supports decoding Buffers created from strings.",
      "Encoding choices affect how bytes map to characters, so a mismatch can produce incorrect text.",
      "Decoding automatically repairs every byte sequence."
    ],
    "correctIndex": 2,
    "explanation": "A Buffer stores bytes rather than characters. The encoding supplied to toString determines how those bytes are interpreted as text.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "What is the essential difference between crypto.createHash and crypto.createHmac?",
    "options": [
      "createHash is asynchronous while createHmac is synchronous.",
      "createHmac requires a secret key while createHash does not.",
      "createHash only supports SHA-256 while createHmac supports every algorithm.",
      "createHmac always returns JSON while createHash always returns a Buffer."
    ],
    "correctIndex": 1,
    "explanation": "createHash computes a digest of a message alone. createHmac computes a keyed hash based message authentication code and therefore requires a secret key.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "What should be expected when JSON.parse reads a very large integer literal?",
    "options": [
      "It always preserves the exact integer as a BigInt.",
      "It rejects numbers larger than 32 bits.",
      "It may lose precision because the value is represented as a JavaScript Number.",
      "It converts the number into a string automatically."
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse represents numeric values using the JavaScript Number type. Integers beyond the safe integer range can lose precision during parsing.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What does assert.match check?",
    "options": [
      "That two arrays contain the same items in the same order.",
      "That a string matches a regular expression.",
      "That a Promise rejects with a specific error.",
      "That a value is an instance of Object."
    ],
    "correctIndex": 1,
    "explanation": "assert.match tests an input string against a regular expression. It fails when the regular expression does not match the input.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "What does os.freemem measure?",
    "options": [
      "Memory currently free on the system in bytes.",
      "Total memory used by all Node processes.",
      "Available disk space on the primary volume.",
      "Memory used by the event loop only."
    ],
    "correctIndex": 0,
    "explanation": "os.freemem returns the amount of free system memory in bytes. It is a point in time value and can change quickly.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What is required when calling readline.createInterface?",
    "options": [
      "A file descriptor and a callback.",
      "An input stream such as process.stdin.",
      "A prompt string and a timeout value.",
      "A JSON configuration file."
    ],
    "correctIndex": 1,
    "explanation": "readline.createInterface requires an input stream to read from. An output stream is optional but is used when writing prompts or echoes.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "What does tty.isatty(fileDescriptor) report?",
    "options": [
      "Whether the descriptor is associated with a terminal.",
      "Whether the descriptor points to a regular file.",
      "Whether the descriptor has reached end of file.",
      "Whether the descriptor uses raw mode."
    ],
    "correctIndex": 0,
    "explanation": "tty.isatty checks whether the supplied file descriptor refers to a terminal device. It is the underlying check used by related TTY helpers.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Why is SharedArrayBuffer useful with worker threads?",
    "options": [
      "It automatically serializes messages as JSON.",
      "It shares a memory region between the main thread and workers.",
      "It prevents workers from accessing the event loop.",
      "It makes every Array operation atomic by default."
    ],
    "correctIndex": 1,
    "explanation": "SharedArrayBuffer provides shared memory that multiple threads can access. Atomics operations should be used when coordinated access is needed.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "buffers"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "What does the cluster module allow multiple Node processes to do?",
    "options": [
      "Share a single event loop directly.",
      "Share server ports by coordinating connections through the primary process.",
      "Replace worker threads with a single global module cache.",
      "Load CommonJS modules without any isolation."
    ],
    "correctIndex": 1,
    "explanation": "The cluster module lets multiple Node processes handle work together and share server ports. The primary process coordinates connections to spawned workers.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Which statement compares child_process.spawn and child_process.exec?",
    "options": [
      "spawn returns output through streams, while exec buffers output and passes it to a callback.",
      "exec can only launch shell builtins, while spawn cannot launch executables.",
      "spawn always runs through a shell, while exec never does.",
      "exec has no maximum output buffer while spawn does."
    ],
    "correctIndex": 0,
    "explanation": "spawn is stream oriented and suits long running or large output processes. exec buffers the complete output and invokes a callback when the command ends.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "streams"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "What does the node:test module provide?",
    "options": [
      "A built in module cache inspector.",
      "A synchronous filesystem watcher.",
      "A test runner with functions such as test, describe, and it.",
      "A compiler for TypeScript source files."
    ],
    "correctIndex": 2,
    "explanation": "The node:test module supports writing and running tests with Node itself. It includes APIs for individual tests and for grouped test suites.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "What is the purpose of vm.createContext?",
    "options": [
      "It starts a new worker thread.",
      "It creates a contextified object that can serve as a global object for vm scripts.",
      "It converts CommonJS modules into ES modules.",
      "It opens a secure network socket."
    ],
    "correctIndex": 1,
    "explanation": "vm.createContext prepares an object to be used as the global environment for code run by the vm module. Scripts can then execute in that separate context.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Which stream does console.error write to by default?",
    "options": [
      "Standard input.",
      "Standard output.",
      "Standard error.",
      "A temporary file."
    ],
    "correctIndex": 2,
    "explanation": "console.error writes formatted messages to stderr. console.log writes to stdout by default.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "process"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What does performance.now return?",
    "options": [
      "The number of milliseconds since the current process started, with high resolution.",
      "The current Unix timestamp in seconds.",
      "The remaining time before the process exits.",
      "The number of completed event loop iterations."
    ],
    "correctIndex": 0,
    "explanation": "performance.now returns a monotonic high resolution timestamp measured in milliseconds. It is suitable for measuring elapsed time.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "timers"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What does dns.promises.lookup resolve?",
    "options": [
      "A hostname to an address.",
      "A file path to a DNS zone file.",
      "A socket to a promise of raw bytes.",
      "A certificate to its public key."
    ],
    "correctIndex": 0,
    "explanation": "dns.promises.lookup resolves a hostname into an address using the operating system resolver. The result includes the address and its family.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "How can filesystem code reduce the risk of path traversal from user supplied names?",
    "options": [
      "Always concatenate user input directly to a base path.",
      "Resolve the candidate path and verify it remains inside an allowed root before accessing it.",
      "Replace all dots with spaces and skip other checks.",
      "Use path.basename only after writing the file."
    ],
    "correctIndex": 1,
    "explanation": "Path traversal occurs when input can escape the intended directory. Resolve the full path and compare it with the allowed root before performing filesystem operations.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "path",
      "fs"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Which function in the Node.js http module creates a new HTTP server instance?",
    "options": [
      "http.createServer()",
      "http.createClient()",
      "http.connectServer()",
      "http.listenServer()"
    ],
    "correctIndex": 0,
    "explanation": "http.createServer() returns a new http.Server whose \"request\" event fires for each incoming request. Call server.listen() on the returned instance to bind a port and start accepting connections.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "In a Node.js http server, which object represents the HTTP response that a handler sends back to the client?",
    "options": [
      "The first argument passed to the request listener",
      "A global variable named response",
      "The second argument passed to the request listener",
      "The value returned by server.listen()"
    ],
    "correctIndex": 2,
    "explanation": "The request listener receives an http.IncomingMessage as its first argument and an http.ServerResponse as its second. The ServerResponse object is used to set status codes and headers and to write the response body.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "What happens if you call response.setHeader() after response.writeHead() has already been called in a Node.js http server?",
    "options": [
      "The new header silently replaces the earlier value",
      "An ERR_HTTP_HEADERS_SENT error is thrown",
      "Node.js queues the header for the next response",
      "Nothing happens because headers are immutable"
    ],
    "correctIndex": 1,
    "explanation": "Once headers have been sent to the client they can no longer be modified. Calling setHeader() after headers are committed throws an ERR_HTTP_HEADERS_SENT error.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Which of the following is required to create an HTTPS server with the Node.js https module but is not needed for a plain http server?",
    "options": [
      "A listening port number",
      "A request listener callback",
      "A configured DNS resolver",
      "A TLS certificate and private key"
    ],
    "correctIndex": 3,
    "explanation": "https.createServer() accepts an options object containing key and cert (and optionally ca) used to establish the TLS handshake. A plain http server needs none of these credentials.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "What does the rejectUnauthorized option control in Node.js TLS and HTTPS clients?",
    "options": [
      "Whether a server certificate is verified against the CA list",
      "Whether the connection is closed after one request",
      "Whether DNS lookups are cached",
      "Whether HTTP/2 is negotiated"
    ],
    "correctIndex": 0,
    "explanation": "When rejectUnauthorized is true (the default), Node.js verifies the server certificate against the supplied CA certificates and aborts the connection on failure. Setting it to false disables certificate verification and should be avoided in production.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "https",
      "tls",
      "security"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Which header-based mechanism does HTTP/2 use to replace the HTTP/1.1 request line?",
    "options": [
      "A binary request token",
      "The Connection header alone",
      "Pseudo-headers such as :method and :path",
      "Chunked transfer encoding"
    ],
    "correctIndex": 2,
    "explanation": "HTTP/2 removes the textual request line and represents it with pseudo-headers like :method, :scheme, :authority, and :path. In Node.js these appear in the headers object of a compatibility API request with keys prefixed by a colon.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Which HTTP/2 feature allows multiple request and response messages to be in flight concurrently over a single TCP connection?",
    "options": [
      "Pipelining",
      "Header compression only",
      "Connection keep-alive",
      "Multiplexing of streams"
    ],
    "correctIndex": 3,
    "explanation": "HTTP/2 multiplexes many independent bidirectional streams over one connection, so a slow response does not block others. This avoids the head-of-line blocking that HTTP/1.1 pipelining suffered from.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Which statement about the global fetch() API in modern Node.js is correct?",
    "options": [
      "It returns a Node.js stream immediately",
      "It returns a Promise that resolves to a Response object",
      "It only supports HTTP, not HTTPS",
      "It requires importing the experimental http2 module first"
    ],
    "correctIndex": 1,
    "explanation": "Node.js exposes the WHATWG Fetch API as a global function that returns a Promise resolving to a Response. It works with both HTTP and HTTPS and is built on the undici implementation.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Which method obtains the parsed JSON body of a Response returned by fetch()?",
    "options": [
      "response.json()",
      "response.body()",
      "response.data()",
      "response.parse()"
    ],
    "correctIndex": 0,
    "explanation": "The Response object exposes body-reading methods such as json(), text(), and arrayBuffer(), each returning a Promise. Calling response.json() resolves with the parsed JSON value.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Response",
    "topics": [
      "fetch",
      "promises"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Which Node.js dns module function resolves a hostname to IP addresses asynchronously using the system resolver by default?",
    "options": [
      "dns.resolveSync()",
      "dns.getServers()",
      "dns.setServers()",
      "dns.lookup()"
    ],
    "correctIndex": 3,
    "explanation": "dns.lookup() uses the operating system name service, such as /etc/hosts, to resolve a host into an address and family. By contrast dns.resolve*() functions always perform an actual DNS query.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Which function should you use when you specifically need to query a DNS record type such as MX or TXT in Node.js?",
    "options": [
      "dns.lookup()",
      "dns.resolve() with a record type",
      "dns.reverse()",
      "net.getAddresses()"
    ],
    "correctIndex": 1,
    "explanation": "dns.resolve(hostname, rrtype, callback) performs a real DNS query and supports record types like A, MX, TXT, and NS. dns.lookup() only returns addresses and follows OS resolver behavior.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Which Node.js module provides an asynchronous TCP socket API and the net.createServer() function?",
    "options": [
      "dgram",
      "tls",
      "net",
      "http"
    ],
    "correctIndex": 2,
    "explanation": "The net module exposes net.Socket and net.createServer() for raw TCP and local IPC communication. The dgram module is for UDP instead.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Which event does a net.Server emit when a new TCP client connects?",
    "options": [
      "connection",
      "data",
      "message",
      "listening"
    ],
    "correctIndex": 0,
    "explanation": "A net.Server emits \"connection\" with a net.Socket when a client connects, while \"listening\" fires when the server starts accepting connections. The \"data\" event belongs to the individual socket.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "streams"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Which method creates a new TLS server in the Node.js tls module?",
    "options": [
      "tls.connect()",
      "tls.createSecureContext()",
      "tls.createSocket()",
      "tls.createServer()"
    ],
    "correctIndex": 3,
    "explanation": "tls.createServer() creates a server that accepts encrypted connections using the supplied credentials. tls.connect() is the corresponding client-side function.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Which Node.js class provides standards-compliant parsing of absolute and relative URLs with writable properties?",
    "options": [
      "url.parse()",
      "new URL()",
      "querystring.parse()",
      "path.resolve()"
    ],
    "correctIndex": 1,
    "explanation": "The WHATWG URL class available from the url module, and globally, parses and manipulates URLs with mutable properties. The legacy url.parse() returns a plain object and is deprecated for new code.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Which API is recommended for reading and writing the query string of a URL in modern Node.js?",
    "options": [
      "querystring.parse() only",
      "path.query()",
      "URLSearchParams",
      "JSON.parse(location.query)"
    ],
    "correctIndex": 2,
    "explanation": "URLSearchParams provides get, set, append, and iteration methods for query parameters and is available on url.searchParams. The legacy querystring module is kept mainly for backward compatibility.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "What is the return type of querystring.stringify() in the Node.js querystring module?",
    "options": [
      "A query string such as \"a=1&b=2\"",
      "A URL object",
      "A Map of keys to values",
      "A Buffer"
    ],
    "correctIndex": 0,
    "explanation": "querystring.stringify() serializes an object into a URL-encoded query string without a leading question mark. Its counterpart querystring.parse() converts such a string back into an object.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Which HTTP header indicates a client request to upgrade a connection to the WebSocket protocol?",
    "options": [
      "Content-Type: application/json",
      "Transfer-Encoding: chunked",
      "Accept-Encoding: gzip",
      "Upgrade: websocket"
    ],
    "correctIndex": 3,
    "explanation": "A WebSocket handshake begins with an HTTP request carrying Connection: Upgrade and Upgrade: websocket headers plus a Sec-WebSocket-Key. The server responds with a 101 status code to complete the upgrade.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Protocol_upgrade_mechanism",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "In Node.js, which event on an http.Server is emitted when a client requests a protocol upgrade such as WebSocket?",
    "options": [
      "request",
      "upgrade",
      "connect",
      "socket"
    ],
    "correctIndex": 1,
    "explanation": "The \"upgrade\" event fires with the request, socket, and head buffer when an Upgrade header is present. Libraries like ws use this event to establish the WebSocket connection, while \"connect\" is for HTTP CONNECT tunnels.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Which practice best protects a Node.js web application from cross-site scripting (XSS)?",
    "options": [
      "Disabling all HTTP headers",
      "Trusting all user input as HTML",
      "Escaping or sanitizing untrusted output before rendering",
      "Running the app as root"
    ],
    "correctIndex": 2,
    "explanation": "XSS occurs when untrusted data is interpreted as executable script by the browser, so output must be escaped or sanitized. Combining this with a Content Security Policy further reduces risk.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 251,
    "type": "theoretical",
    "question": "Why should passwords be stored using a slow salted hash such as bcrypt or scrypt rather than a single SHA-256 hash?",
    "options": [
      "Because slow salted hashes resist brute-force and rainbow-table attacks",
      "Because SHA-256 produces output that is too long",
      "Because SHA-256 cannot be computed in Node.js",
      "Because salts make hashes shorter"
    ],
    "correctIndex": 0,
    "explanation": "Salts ensure identical passwords produce different hashes and defeat rainbow tables, while a deliberate work factor makes offline guessing expensive. Node.js provides crypto.scrypt() and randomBytes() to implement this.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 252,
    "type": "theoretical",
    "question": "Which environment variable is conventionally used in Node.js to select the runtime mode, such as development versus production?",
    "options": [
      "PORT",
      "NODE_MODE",
      "APP_DEBUG",
      "NODE_ENV"
    ],
    "correctIndex": 3,
    "explanation": "Frameworks and tools check process.env.NODE_ENV to enable or disable behavior such as detailed errors and caching. Setting it to production is a common deployment step.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 253,
    "type": "theoretical",
    "question": "Which Node.js process method terminates the process immediately with a given exit code?",
    "options": [
      "process.abort()",
      "process.exit()",
      "process.kill()",
      "process.stop()"
    ],
    "correctIndex": 1,
    "explanation": "process.exit(code) ends the process at once, with 0 indicating success and nonzero indicating failure. Because it stops immediately, pending asynchronous work may be cut short.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 254,
    "type": "theoretical",
    "question": "Which HTTP status code should a Node.js API return when a request is syntactically valid but the requested resource does not exist?",
    "options": [
      "200",
      "301",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "404 Not Found indicates the server understood the request but could not locate the resource. A 500 would instead signal an unexpected server-side failure.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
    "topics": [
      "http"
    ]
  },
  {
    "id": 255,
    "type": "theoretical",
    "question": "How do you read the body of an incoming HTTP request in a Node.js server?",
    "options": [
      "By listening to \"data\" and \"end\" events on the IncomingMessage",
      "By reading request.body directly",
      "By calling response.read()",
      "By using console.input()"
    ],
    "correctIndex": 0,
    "explanation": "http.IncomingMessage is a readable stream, so you accumulate chunks from its \"data\" event and finalize in the \"end\" event. There is no built-in request.body property.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 256,
    "type": "theoretical",
    "question": "Which stream method writes data to a writable stream and invokes a callback when the chunk is flushed?",
    "options": [
      "stream.push()",
      "stream.read()",
      "stream.end() with no arguments",
      "stream.write()"
    ],
    "correctIndex": 3,
    "explanation": "writable.write(chunk, callback) queues data and calls the optional callback once the chunk is handled. Backpressure is signaled by write() returning false.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 257,
    "type": "theoretical",
    "question": "Which statement about Node.js Buffer is correct?",
    "options": [
      "Buffers are resizable like arrays",
      "Buffer instances are fixed-size raw memory allocated outside the V8 heap",
      "Buffers can only hold UTF-8 text",
      "Buffers are deprecated in favor of strings for binary data"
    ],
    "correctIndex": 1,
    "explanation": "A Buffer is a fixed-length sequence of bytes backed by external memory, ideal for binary data. Its size is set at allocation and cannot be changed.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 258,
    "type": "theoretical",
    "question": "Which fs function reads an entire file into memory asynchronously?",
    "options": [
      "fs.readFileSync()",
      "fs.createReadStream()",
      "fs.readFile()",
      "fs.open()"
    ],
    "correctIndex": 2,
    "explanation": "fs.readFile() reads a whole file asynchronously and delivers the contents to a callback or Promise. For very large files a stream avoids loading everything into memory.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 259,
    "type": "theoretical",
    "question": "Which path module function combines path segments into a normalized path in a cross-platform way?",
    "options": [
      "path.join()",
      "path.basename()",
      "path.extname()",
      "path.relative()"
    ],
    "correctIndex": 0,
    "explanation": "path.join() concatenates segments using the platform separator and resolves \".\" and \"..\" components. path.resolve() is similar but always produces an absolute path.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 260,
    "type": "theoretical",
    "question": "Which EventEmitter method registers a listener that is removed after its first invocation?",
    "options": [
      "emitter.on()",
      "emitter.addListener()",
      "emitter.emit()",
      "emitter.once()"
    ],
    "correctIndex": 3,
    "explanation": "emitter.once() adds a one-time listener that Node.js removes after the event is emitted a single time. emitter.on() keeps the listener registered for every emission.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 261,
    "type": "theoretical",
    "question": "Which phase of the Node.js event loop executes callbacks scheduled by setImmediate()?",
    "options": [
      "Timers phase",
      "Check phase",
      "Poll phase",
      "Close callbacks phase"
    ],
    "correctIndex": 1,
    "explanation": "setImmediate() callbacks run in the check phase, which occurs after the poll phase. Timers callbacks run in the timers phase at the start of each loop iteration.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 262,
    "type": "theoretical",
    "question": "Which timer function schedules a callback to run after at least a specified delay in milliseconds?",
    "options": [
      "setImmediate()",
      "setInterval()",
      "setTimeout()",
      "process.nextTick()"
    ],
    "correctIndex": 2,
    "explanation": "setTimeout() runs a callback once after a minimum delay, not a guaranteed exact time. setImmediate() runs after I/O, and setInterval() repeats.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 263,
    "type": "theoretical",
    "question": "Which property of the Node.js process object contains the command-line arguments passed to the script?",
    "options": [
      "process.argv",
      "process.args",
      "process.params",
      "process.env"
    ],
    "correctIndex": 0,
    "explanation": "process.argv is an array where the first element is the Node.js executable, the second is the script path, and the rest are user-supplied arguments.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 264,
    "type": "theoretical",
    "question": "How do you read an environment variable named API_TOKEN in Node.js?",
    "options": [
      "process.getenv('API_TOKEN')",
      "global.API_TOKEN",
      "process.config.API_TOKEN",
      "process.env.API_TOKEN"
    ],
    "correctIndex": 3,
    "explanation": "process.env exposes the process environment as a string-valued object, so process.env.API_TOKEN returns the value or undefined. Always validate that required variables exist.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 265,
    "type": "theoretical",
    "question": "In CommonJS, which variable refers to the object whose properties are exported from a module?",
    "options": [
      "exports.default",
      "module.exports",
      "this.module",
      "global.exports"
    ],
    "correctIndex": 1,
    "explanation": "module.exports is the object returned by require() for a module. The exports variable is a shorthand reference to the same object until it is reassigned.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 266,
    "type": "theoretical",
    "question": "Which keyword imports a binding from another ES module in Node.js?",
    "options": [
      "require",
      "include",
      "import",
      "load"
    ],
    "correctIndex": 2,
    "explanation": "ES modules use static import declarations, and Node.js enables them via .mjs files or \"type\": \"module\" in package.json. require() belongs to CommonJS.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 267,
    "type": "theoretical",
    "question": "Which package.json field tells Node.js to treat .js files as ES modules by default?",
    "options": [
      "\"type\": \"module\"",
      "\"module\": true",
      "\"esm\": true",
      "\"format\": \"esm\""
    ],
    "correctIndex": 0,
    "explanation": "The \"type\" field set to \"module\" makes .js files in that package load as ES modules; omitting it defaults to CommonJS. The .mjs extension always means ESM regardless of this field.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "es-modules"
    ]
  },
  {
    "id": 268,
    "type": "theoretical",
    "question": "Which npm command installs a package and records it in the dependencies section of package.json?",
    "options": [
      "npm install --save-dev <pkg>",
      "npm link <pkg>",
      "npm uninstall <pkg>",
      "npm install <pkg>"
    ],
    "correctIndex": 3,
    "explanation": "npm install adds a package to dependencies by default; the --save-dev flag places it in devDependencies instead. Installed packages live in node_modules.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 269,
    "type": "theoretical",
    "question": "What does the await keyword do when used inside an async function?",
    "options": [
      "It blocks the entire Node.js process until the promise settles",
      "It pauses that async function until the promise settles without blocking the event loop",
      "It converts a callback into a promise automatically",
      "It cancels the promise if it takes too long"
    ],
    "correctIndex": 1,
    "explanation": "await suspends execution of the enclosing async function until the awaited promise settles, then resumes with its value. Other event-loop work continues while the function is suspended.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 270,
    "type": "theoretical",
    "question": "Which Promise method returns a promise that resolves when all promises in an iterable have resolved?",
    "options": [
      "Promise.race()",
      "Promise.any()",
      "Promise.all()",
      "Promise.resolve()"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all() resolves to an array of results once every input promise fulfills, and rejects as soon as one rejects. Promise.any() instead resolves with the first fulfilled promise.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 271,
    "type": "theoretical",
    "question": "How do you catch an exception thrown synchronously inside a try block in JavaScript?",
    "options": [
      "With a catch clause",
      "With a finally clause only",
      "With a switch statement",
      "With an event listener"
    ],
    "correctIndex": 0,
    "explanation": "A try...catch statement intercepts synchronous errors and executes the catch block with the thrown value. The optional finally block always runs afterward for cleanup.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 272,
    "type": "theoretical",
    "question": "Which Node.js API runs JavaScript in parallel threads while sharing some memory via SharedArrayBuffer?",
    "options": [
      "child_process.fork()",
      "cluster",
      "vm module",
      "worker_threads"
    ],
    "correctIndex": 3,
    "explanation": "The worker_threads module runs code in separate threads within the same process, enabling SharedArrayBuffer and MessageChannel communication. Child processes have separate memory instead.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 273,
    "type": "theoretical",
    "question": "What is the primary purpose of the Node.js cluster module?",
    "options": [
      "To split a single file into multiple modules",
      "To create child processes that share server ports and scale across CPU cores",
      "To compress HTTP responses",
      "To manage npm dependencies"
    ],
    "correctIndex": 1,
    "explanation": "cluster lets multiple Node.js processes share listening ports and distribute incoming connections, typically one worker per CPU core. It uses child_process.fork() under the hood.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 274,
    "type": "theoretical",
    "question": "Which child_process function spawns a new process with a specific command and gives you streams for stdin, stdout, and stderr?",
    "options": [
      "child_process.execFileSync()",
      "child_process.execSync()",
      "child_process.spawn()",
      "child_process.fork() only"
    ],
    "correctIndex": 2,
    "explanation": "spawn() launches a command and returns a ChildProcess whose stdout and stderr are readable streams. The exec() family buffers output and invokes a callback when the process exits.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 275,
    "type": "theoretical",
    "question": "Which built-in Node.js module provides a test runner with the node --test command?",
    "options": [
      "node:test",
      "assert",
      "node:bench",
      "node:check"
    ],
    "correctIndex": 0,
    "explanation": "The node:test module, invoked with node --test, discovers and runs tests and reports results through the TAP protocol. It can be used alongside the assert module.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 276,
    "type": "theoretical",
    "question": "What does the Node.js vm module allow you to do?",
    "options": [
      "Create operating-system virtual machines",
      "Encrypt data at rest",
      "Schedule recurring jobs",
      "Compile and run JavaScript code in isolated V8 contexts"
    ],
    "correctIndex": 3,
    "explanation": "vm creates a V8 context with its own globals so code can be compiled and executed in isolation. It is not a security boundary and should not be used to run untrusted code safely.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 277,
    "type": "theoretical",
    "question": "Which util module function converts an object into a string that is useful for debugging?",
    "options": [
      "util.format() only",
      "util.inspect()",
      "util.promisify()",
      "util.callbackify()"
    ],
    "correctIndex": 1,
    "explanation": "util.inspect() returns a printable representation of an object, honoring custom inspect hooks and depth options. It is the function console.log uses internally for objects.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 278,
    "type": "theoretical",
    "question": "Which crypto module function generates cryptographically strong pseudo-random bytes in Node.js?",
    "options": [
      "crypto.createHash()",
      "crypto.createCipher()",
      "crypto.randomBytes()",
      "crypto.randomInt() only"
    ],
    "correctIndex": 2,
    "explanation": "crypto.randomBytes(size) asynchronously produces a Buffer of secure random bytes, suitable for salts and tokens. Synchronous and callback variants are also available.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 279,
    "type": "theoretical",
    "question": "Which perf_hooks function returns a high-resolution timestamp in milliseconds for measuring elapsed time?",
    "options": [
      "performance.now()",
      "Date.now()",
      "process.uptime()",
      "performance.timeOrigin()"
    ],
    "correctIndex": 0,
    "explanation": "performance.now() returns a monotonically increasing high-resolution timestamp, making it suitable for measuring durations. Date.now() can be affected by system clock adjustments.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 280,
    "type": "theoretical",
    "question": "Which Node.js diagnostic feature captures a snapshot of the JavaScript heap for analyzing memory leaks?",
    "options": [
      "The --heap-prof flag only",
      "node --check",
      "process.memoryUsage() alone",
      "The V8 heap snapshot produced by inspector or heapdump"
    ],
    "correctIndex": 3,
    "explanation": "Heap snapshots record all objects and their references so you can compare snapshots and find retained memory. process.memoryUsage() only reports summary statistics.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "performance"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconsole.log(typeof require);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "It throws a ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "In CommonJS, require is a function injected into each module scope, so typeof returns the string function. In an ES module it would be undefined.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconsole.log(typeof module, typeof exports);\n```",
    "options": [
      "object object",
      "undefined undefined",
      "function object",
      "object function"
    ],
    "correctIndex": 0,
    "explanation": "Every CommonJS module receives a module object and an exports object. Both are plain objects, so typeof reports object for each.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(globalThis === global);\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "It throws a ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "Node.js exposes its global object as global, and globalThis is the standard name for that same object. The strict equality check is therefore true.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst x = 5;\nconsole.log(\"value:\", x, { a: 1 });\n```",
    "options": [
      "value: 5 { a: 1 }",
      "value: undefined { a: 1 }",
      "value: 5 [object Object]",
      "Only value: 5"
    ],
    "correctIndex": 0,
    "explanation": "console.log joins all arguments with spaces and inspects objects with util.inspect. The literal object therefore appears as { a: 1 }, not as [object Object].",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Which stream receives the output of this code?\n\n```\nconsole.error(\"oops\");\n```",
    "options": [
      "stdout",
      "No stream; it returns a Promise",
      "Both stdout and stderr",
      "stderr"
    ],
    "correctIndex": 3,
    "explanation": "console.error writes to process.stderr, while console.log and console.info write to process.stdout. This makes error messages separable from normal program output.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "A script app.js is run with node app.js alpha beta. What does this print?\n\n```\nconsole.log(process.argv.slice(2).join(\",\"));\n```",
    "options": [
      "alpha,beta",
      "node,app.js,alpha,beta",
      "app.js,alpha,beta",
      "(empty string)"
    ],
    "correctIndex": 0,
    "explanation": "process.argv starts with the Node executable and the script path. User arguments begin at index 2, so slicing there leaves alpha and beta.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.version.startsWith(\"v\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "It throws a TypeError"
    ],
    "correctIndex": 2,
    "explanation": "process.version holds a semver version string prefixed with a lowercase v, such as v20.0.0. The startsWith check therefore returns true.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "globals"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "What is the output order?\n\n```\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");\n```",
    "options": [
      "A B C",
      "A C B",
      "B A C",
      "C A B"
    ],
    "correctIndex": 1,
    "explanation": "Synchronous statements run immediately, so A and C print first. The timer callback is queued for a later event loop phase, so B prints last.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "From the main module, which statement about this code is correct?\n\n```\nsetTimeout(() => console.log(\"timeout\"), 0);\nsetImmediate(() => console.log(\"immediate\"));\n```",
    "options": [
      "timeout always prints first",
      "Neither callback ever runs",
      "immediate always prints first",
      "The order can vary between runs"
    ],
    "correctIndex": 3,
    "explanation": "At the top level, a 0 ms timer may fire in the current timers phase or be deferred to the next loop iteration. The relative order of the two callbacks is therefore not deterministic.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "What is the output order?\n\n```\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "sync promise tick",
      "tick promise sync",
      "sync tick promise",
      "promise tick sync"
    ],
    "correctIndex": 2,
    "explanation": "Synchronous code runs first. Afterward the nextTick queue is drained before the promise microtask queue, so tick precedes promise.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "What is the output order?\n\n```\nconsole.log(\"A\");\nnew Promise((resolve) => { console.log(\"B\"); resolve(); }).then(() => console.log(\"C\"));\nconsole.log(\"D\");\n```",
    "options": [
      "A B C D",
      "A D B C",
      "A D C B",
      "A B D C"
    ],
    "correctIndex": 3,
    "explanation": "A promise executor runs synchronously, so B prints during construction. The then callback is a microtask and runs after the synchronous D has printed.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "event-loop"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.all([\n  Promise.reject(new Error(\"bad\")),\n  Promise.resolve(1)\n]).catch((e) => console.log(e.message));\n```",
    "options": [
      "bad",
      "1",
      "undefined",
      "The catch callback is never called"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all rejects as soon as any input promise rejects, using that rejection reason. The catch handler receives the Error and prints its message.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.allSettled([\n  Promise.resolve(1),\n  Promise.reject(\"x\")\n]).then((r) => console.log(r.map((v) => v.status).join(\",\")));\n```",
    "options": [
      "rejected",
      "fulfilled",
      "fulfilled,rejected",
      "The then callback is never called"
    ],
    "correctIndex": 2,
    "explanation": "Promise.allSettled always fulfills with an array of result objects once every input settles. Each object has a status of fulfilled or rejected in input order.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.race([\n  new Promise((r) => setTimeout(() => r(\"slow\"), 50)),\n  Promise.resolve(\"fast\")\n]).then((v) => console.log(v));\n```",
    "options": [
      "slow",
      "undefined",
      "fast",
      "It throws an Error"
    ],
    "correctIndex": 2,
    "explanation": "Promise.race settles with the first input promise to settle. The already resolved promise wins immediately, long before the 50 ms timer fires.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { return 42; }\nconsole.log(f() instanceof Promise);\nf().then((v) => console.log(v));\n```",
    "options": [
      "true then 42",
      "42 then true",
      "false then 42",
      "true then undefined"
    ],
    "correctIndex": 0,
    "explanation": "An async function always returns a Promise, even when it returns a plain value. That Promise fulfills with 42, so the then callback prints 42 afterward.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "What is the output order?\n\n```\nasync function f() {\n  console.log(\"A\");\n  await null;\n  console.log(\"B\");\n}\nf();\nconsole.log(\"C\");\n```",
    "options": [
      "A B C",
      "C A B",
      "B A C",
      "A C B"
    ],
    "correctIndex": 3,
    "explanation": "The async function runs synchronously until await, so A prints first. Awaiting even a non-promise value suspends the rest as a microtask, letting C print before B.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "What is the output order?\n\n```\nasync function a() { console.log(\"a1\"); await Promise.resolve(); console.log(\"a2\"); }\nasync function b() { console.log(\"b\"); }\na();\nb();\n```",
    "options": [
      "a1 a2 b",
      "b a1 a2",
      "a1 then b; a2 never runs",
      "a1 b a2"
    ],
    "correctIndex": 3,
    "explanation": "Calling a runs it up to the await and prints a1. Control returns to the caller so b runs next, and the resumed a2 microtask prints last.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { throw new Error(\"boom\"); }\nf().catch((e) => console.log(e.message));\n```",
    "options": [
      "Uncaught Error: boom",
      "undefined",
      "The catch callback is never called",
      "boom"
    ],
    "correctIndex": 3,
    "explanation": "A throw inside an async function becomes a rejected Promise rather than a synchronous exception. The catch handler receives the Error and prints its message.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "What is the output order?\n\n```\ntry {\n  throw new Error(\"stop\");\n} catch (err) {\n  console.log(err.message);\n} finally {\n  console.log(\"done\");\n}\n```",
    "options": [
      "stop then done",
      "done then stop",
      "stop only",
      "Uncaught Error: stop"
    ],
    "correctIndex": 0,
    "explanation": "The caught Error exposes its message through err.message, so stop prints first. The finally block always runs afterward, printing done.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "What happens when this script runs?\n\n```\ntry {\n  setTimeout(() => { throw new Error(\"late\"); }, 0);\n} catch (err) {\n  console.log(\"caught\");\n}\n```",
    "options": [
      "It prints caught",
      "It prints nothing and exits cleanly",
      "The throw is silently ignored",
      "An uncaught Error: late terminates the process"
    ],
    "correctIndex": 3,
    "explanation": "The try block only covers scheduling the timer, not running its callback. The later throw escapes the call stack and becomes an uncaught exception.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "timers"
    ]
  },
  {
    "id": 301,
    "type": "practical",
    "question": "What does this print?\n\n```\nfunction load(cb) { cb(new Error(\"fail\")); }\nload((err, data) => console.log(err ? err.message : data));\n```",
    "options": [
      "undefined",
      "fail",
      "null",
      "It throws a TypeError"
    ],
    "correctIndex": 1,
    "explanation": "This is the error-first callback convention: the first argument is an Error when something failed. Because err is truthy, the ternary prints err.message.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 302,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst r = [1, 2, 3].forEach((n) => n * 2);\nconsole.log(r);\n```",
    "options": [
      "[ 2, 4, 6 ]",
      "[ 1, 2, 3 ]",
      "undefined",
      "It throws a TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Array.prototype.forEach invokes the callback for each element but deliberately returns undefined. The doubled values are computed and discarded.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 303,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log([1, 2, 3].map((n) => n * 2));\n```",
    "options": [
      "[ 2, 4, 6 ]",
      "[ 1, 2, 3 ]",
      "6",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Array.prototype.map builds a new array from the callback return values. Each element is doubled while the original array stays unchanged.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 304,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log([0, 1, false, 2, \"\", 3].filter(Boolean));\n```",
    "options": [
      "[ 0, 1, false, 2, 3 ]",
      "[ 1, 2, 3 ]",
      "[ 0, false, \"\" ]",
      "[]"
    ],
    "correctIndex": 1,
    "explanation": "filter keeps only elements for which the callback returns a truthy value. Using Boolean as the callback removes 0, false, and the empty string.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 305,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log([1, 2, 3].reduce((sum, n) => sum + n, 10));\n```",
    "options": [
      "6",
      "16",
      "13",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "The second reduce argument is the initial accumulator value. Starting at 10 and adding 1, 2, and 3 produces 16.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 306,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(f());\nfunction f() { return \"ok\"; }\n```",
    "options": [
      "ok",
      "undefined",
      "It throws a ReferenceError",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "Function declarations are hoisted with their implementation, so f is callable before its textual definition. Calling it returns the string ok.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 307,
    "type": "practical",
    "question": "What happens when this script runs?\n\n```\nconsole.log(typeof x);\nlet x = 1;\n```",
    "options": [
      "undefined",
      "number",
      "\"undefined\"",
      "ReferenceError: Cannot access x before initialization"
    ],
    "correctIndex": 3,
    "explanation": "A let binding is hoisted but stays in the temporal dead zone until its declaration executes. Even typeof throws a ReferenceError when it touches such a binding.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "javascript-fundamentals",
      "error-handling"
    ]
  },
  {
    "id": 308,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(x);\nvar x = 1;\n```",
    "options": [
      "1",
      "undefined",
      "null",
      "It throws a ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "var declarations are hoisted and initialized to undefined. The assignment to 1 happens only when that later line executes.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 309,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(\"5\" == 5, \"5\" === 5);\n```",
    "options": [
      "false false",
      "true true",
      "false true",
      "true false"
    ],
    "correctIndex": 3,
    "explanation": "Loose equality converts the string to a number, so the first comparison is true. Strict equality compares types without conversion, so the second is false.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 310,
    "type": "practical",
    "question": "When run with NODE_ENV=test, what does this print?\n\n```\nconsole.log(process.env.NODE_ENV ?? \"unset\");\n```",
    "options": [
      "unset",
      "undefined",
      "It throws a TypeError",
      "test"
    ],
    "correctIndex": 3,
    "explanation": "Environment variables are exposed as string properties on process.env. Because NODE_ENV is set to test, the nullish coalescing operator keeps that value.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 311,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.stringify({ a: 1, b: undefined, c: () => 2 }));\n```",
    "options": [
      "{\"a\":1}",
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify omits object properties whose value is undefined or a function. Only the numeric property a survives into the JSON text.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 312,
    "type": "practical",
    "question": "What does this print?\n\n```\ntry { JSON.parse(\"{bad}\"); } catch (e) { console.log(e.name); }\n```",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "Nothing is printed"
    ],
    "correctIndex": 1,
    "explanation": "Malformed JSON makes JSON.parse throw a SyntaxError. The catch block intercepts it and prints the error name.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "error-handling"
    ]
  },
  {
    "id": 313,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst b = Buffer.from([0xC3, 0xA9]);\nconsole.log(b.length, b.toString(\"utf8\").length);\n```",
    "options": [
      "2 2",
      "1 1",
      "1 2",
      "2 1"
    ],
    "correctIndex": 3,
    "explanation": "Buffer.length counts bytes, so the two-byte buffer has length 2. Decoding it as UTF-8 produces a single character, so the string length is 1.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 314,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.concat([Buffer.from(\"a\"), Buffer.from(\"b\")]).toString());\n```",
    "options": [
      "a b",
      "97,98",
      "ab",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Buffer.concat merges the two one-byte buffers into a two-byte buffer. Calling toString without an encoding uses UTF-8 and yields the text ab.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 315,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst path = require(\"path\");\nconsole.log(path.basename(\"/a/b/c.txt\"));\n```",
    "options": [
      "/a/b/c.txt",
      "c.txt",
      "c",
      "/a/b"
    ],
    "correctIndex": 1,
    "explanation": "path.basename returns the last portion of a path. For this input that is the file name c.txt, including its extension.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path",
      "commonjs"
    ]
  },
  {
    "id": 316,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst path = require(\"path\");\nconsole.log(path.posix.join(\"/a\", \"b\", \"..\", \"c\"));\n```",
    "options": [
      "/a/b/../c",
      "/a/b/c",
      "a/c",
      "/a/c"
    ],
    "correctIndex": 3,
    "explanation": "path.posix.join concatenates segments and resolves dot segments using POSIX rules. The b and .. pair cancels out, leaving /a/c.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 317,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"https://example.com/p?q=1\");\nconsole.log(u.hostname, u.searchParams.get(\"q\"));\n```",
    "options": [
      "example.com 1",
      "example.com/p ?q=1",
      "https://example.com q=1",
      "example.com null"
    ],
    "correctIndex": 0,
    "explanation": "The URL object exposes hostname without the scheme or path. searchParams.get returns the decoded value of the named query parameter.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 318,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst qs = require(\"querystring\");\nconsole.log(qs.parse(\"a=1&b=2\").b);\n```",
    "options": [
      "undefined",
      "1",
      "2",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "querystring.parse turns the query text into an object of string values. The key b maps to the string 2.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 319,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => console.log(\"first\"));\ne.on(\"go\", () => console.log(\"always\"));\ne.emit(\"go\"); e.emit(\"go\");\n```",
    "options": [
      "first always, then always",
      "always, then always",
      "first always, then first always",
      "Nothing is printed"
    ],
    "correctIndex": 0,
    "explanation": "Listeners fire in registration order, so the first emit prints first then always. A once listener is removed after its first call, leaving only always for the second emit.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 320,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.on(\"x\", () => {});\nconsole.log(e.emit(\"x\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "It throws an Error"
    ],
    "correctIndex": 1,
    "explanation": "emit returns true when at least one listener handled the event and false otherwise. Here a listener is registered, so the result is true.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 321,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst os = require(\"os\");\nconsole.log(os.platform().length > 0, typeof os.freemem());\n```",
    "options": [
      "false string",
      "true string",
      "false number",
      "true number"
    ],
    "correctIndex": 3,
    "explanation": "os.platform returns a non-empty platform identifier string on every supported system. os.freemem returns available memory as a number of bytes.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 322,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst util = require(\"util\");\nconsole.log(util.format(\"%s:%d\", \"a\", 5));\n```",
    "options": [
      "%s:%d",
      "a:5",
      "a:%d",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "util.format replaces %s with a string and %d with a number. The resulting formatted string is a:5.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 323,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst assert = require(\"assert\");\ntry { assert.strictEqual(\"1\", 1); console.log(\"ok\"); }\ncatch (e) { console.log(e.code); }\n```",
    "options": [
      "ok",
      "ERR_ASSERTION",
      "TypeError",
      "Nothing is printed"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual compares with Object.is, so the string and number are not equal. The thrown AssertionError carries the code ERR_ASSERTION.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 324,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst crypto = require(\"crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"abc\").digest(\"hex\").length);\n```",
    "options": [
      "32",
      "40",
      "128",
      "64"
    ],
    "correctIndex": 3,
    "explanation": "A SHA-256 digest is 32 bytes, and hexadecimal encoding uses two characters per byte. The resulting string length is therefore 64.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 325,
    "type": "practical",
    "question": "In a CommonJS module, what does this print?\n\n```\nconst fs = require(\"fs\");\nconst data = fs.readFileSync(__filename, \"utf8\");\nconsole.log(typeof data);\n```",
    "options": [
      "object",
      "string",
      "buffer",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "When an encoding is supplied, readFileSync decodes the file contents into a JavaScript string instead of returning a Buffer. The typeof check reports string.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "commonjs"
    ]
  },
  {
    "id": 326,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 10);\nclearTimeout(id);\nconsole.log(\"done\");\n```",
    "options": [
      "never then done",
      "done then never",
      "Nothing is printed",
      "done"
    ],
    "correctIndex": 3,
    "explanation": "clearTimeout cancels the pending timer before it can fire. Only the synchronous console.log runs, printing done.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 327,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet n = 0;\nconst id = setInterval(() => {\n  console.log(++n);\n  if (n === 2) clearInterval(id);\n}, 1);\n```",
    "options": [
      "1 only",
      "1 then 2",
      "1 then 2 then 3",
      "Nothing is printed"
    ],
    "correctIndex": 1,
    "explanation": "Each tick increments and prints n. When the counter reaches 2 the interval is cancelled from inside its own callback, so no third tick occurs.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "callbacks"
    ]
  },
  {
    "id": 328,
    "type": "practical",
    "question": "What is the output order?\n\n```\nsetImmediate(() => console.log(\"immediate\"));\nprocess.nextTick(() => console.log(\"tick\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "sync immediate tick",
      "tick sync immediate",
      "immediate tick sync",
      "sync tick immediate"
    ],
    "correctIndex": 3,
    "explanation": "Synchronous code always finishes first. nextTick callbacks run before the event loop continues, while setImmediate is handled in the later check phase.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "event-loop",
      "process",
      "timers"
    ]
  },
  {
    "id": 329,
    "type": "practical",
    "question": "What exit code does this script produce?\n\n```\nprocess.exitCode = 3;\nconsole.log(\"bye\");\n```",
    "options": [
      "3",
      "0",
      "1",
      "It exits immediately before printing"
    ],
    "correctIndex": 0,
    "explanation": "Setting process.exitCode records the code Node will use when the event loop empties. It does not exit immediately, so bye still prints before the process ends with code 3.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 330,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.count(\"x\");\nconsole.count(\"x\");\n```",
    "options": [
      "x: 1 then x: 2",
      "x: 1 then x: 1",
      "x: 2 then x: 1",
      "Nothing is printed"
    ],
    "correctIndex": 0,
    "explanation": "console.count keeps a per-label counter and prints the current tally on each call. The shared label x therefore produces counts of 1 and then 2.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 331,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"x.txt\", \"Hi\");\nconsole.log(fs.readFileSync(\"x.txt\", \"utf8\"));\n```",
    "options": [
      "Hi",
      "x.txt",
      "<Buffer 48 69>",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "writeFileSync stores the string Hi in x.txt. readFileSync with the utf8 encoding returns a JavaScript string, so console.log prints Hi.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "encoding"
    ]
  },
  {
    "id": 332,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"a.txt\", \"12345\");\nconst s = fs.statSync(\"a.txt\");\nconsole.log(s.isFile(), s.size);\n```",
    "options": [
      "false 5",
      "true 5",
      "true 0",
      "undefined 5"
    ],
    "correctIndex": 1,
    "explanation": "stats.isFile() is true for a regular file. The file contains five one-byte characters, so stats.size is 5.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 333,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst fs = require(\"node:fs\");\nfs.mkdirSync(\"sub\", { recursive: true });\nfs.writeFileSync(\"sub/a.txt\", \"x\");\nconsole.log(fs.readdirSync(\"sub\").includes(\"a.txt\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "sub/a.txt"
    ],
    "correctIndex": 2,
    "explanation": "mkdirSync creates the directory and writeFileSync creates a.txt inside it. readdirSync returns an array of entry names, so includes returns true.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 334,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.join(\"/a\", \"b/\", \"../c\", \"d.txt\"));\n```",
    "options": [
      "/a/b/c/d.txt",
      "/a/b/../c/d.txt",
      "/a/c/../d.txt",
      "/a/c/d.txt"
    ],
    "correctIndex": 3,
    "explanation": "path.posix.join combines the segments and normalizes them. The b/ segment is followed by ../c, which cancels b and leaves /a/c/d.txt.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 335,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst path = require(\"node:path\");\nconst p = \"/data/report.tar.gz\";\nconsole.log(path.posix.basename(p, \".gz\"), path.posix.extname(p));\n```",
    "options": [
      "report.tar .gz",
      "report.gz .tar",
      "report.tar.gz .gz",
      "report .gz"
    ],
    "correctIndex": 0,
    "explanation": "basename with a suffix removes that exact suffix from the final path segment. extname returns the last extension, which is .gz.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 336,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.resolve(\"/a/b\", \"../c\", \"./d\"));\n```",
    "options": [
      "/a/b/c/d",
      "/a/c/d",
      "/a/b/../c/d",
      "c/d"
    ],
    "correctIndex": 1,
    "explanation": "resolve processes the segments from right to left until an absolute path is produced. Starting at /a/b, ../c gives /a/c and ./d gives /a/c/d.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 337,
    "type": "practical",
    "question": "What is printed after the file changes?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"poll.txt\", \"a\");\nfs.watchFile(\"poll.txt\", { interval: 50 }, (curr, prev) => {\n  console.log(curr.size > prev.size);\n  fs.unwatchFile(\"poll.txt\");\n});\nsetTimeout(() => fs.writeFileSync(\"poll.txt\", \"ab\"), 20);\n```",
    "options": [
      "false",
      "undefined",
      "NaN",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "watchFile polls file stats and invokes the listener with current and previous stat objects. The second write makes the size grow from 1 to 2, so the comparison is true.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 338,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst b = Buffer.from(\"A\", \"utf8\");\nconsole.log(b.length, b.toString(\"hex\"), b[0]);\n```",
    "options": [
      "1 41 41",
      "1 65 41",
      "1 41 65",
      "2 41 65"
    ],
    "correctIndex": 2,
    "explanation": "The UTF-8 encoding of A is one byte, hexadecimal 41, decimal 65. Buffer indexing returns the byte value as a number.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 339,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst b = Buffer.alloc(3, 7);\nconsole.log(b.length, b.toString(\"hex\"));\n```",
    "options": [
      "3 070707",
      "3 000000",
      "7 070707",
      "3 777"
    ],
    "correctIndex": 0,
    "explanation": "Buffer.alloc allocates three bytes and fills each with 7. Hexadecimal output shows each byte as 07, giving 070707.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 340,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst a = Buffer.from([1, 2]);\nconst b = Buffer.from([3]);\nconsole.log(Buffer.concat([a, b]).toString(\"hex\"));\n```",
    "options": [
      "0102",
      "010203",
      "030201",
      "10203"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.concat joins the buffers in array order. The resulting bytes are 1, 2, and 3, which are shown as the hex string 010203.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 341,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst b = Buffer.from(\"abcd\");\nconst s = b.subarray(1, 3);\ns[0] = 90;\nconsole.log(b.toString(\"hex\"), s.toString());\n```",
    "options": [
      "61626364 Zc",
      "615a6364 Zd",
      "61626364 Zd",
      "615a6364 Zc"
    ],
    "correctIndex": 3,
    "explanation": "A subarray views the same memory as the original buffer. Writing byte 90 changes b[1] to Z, so the original hex is 615a6364 and the view reads Zc.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 342,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst b = Buffer.from(\"Tg==\", \"base64\");\nconsole.log(b.toString(), b.length);\n```",
    "options": [
      "N 1",
      "Tg== 4",
      "N 2",
      "null 1"
    ],
    "correctIndex": 0,
    "explanation": "The base64 value Tg== decodes to one byte representing N. The buffer length is therefore 1 and utf8 conversion prints N.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 343,
    "type": "practical",
    "question": "What is printed?\n\n```\nconsole.log(Buffer.from(\"a\").compare(Buffer.from(\"b\")));\n```",
    "options": [
      "0",
      "-1",
      "1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.compare returns -1 when the first buffer sorts before the second. The byte for a is less than the byte for b.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 344,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst b = Buffer.from(\"abcabc\");\nconsole.log(b.indexOf(\"bc\"), b.lastIndexOf(\"bc\"));\n```",
    "options": [
      "1 1",
      "0 4",
      "1 4",
      "2 4"
    ],
    "correctIndex": 2,
    "explanation": "indexOf finds the first occurrence of bc at byte offset 1. lastIndexOf finds the final occurrence at byte offset 4.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 345,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst b = Buffer.alloc(4);\nconst n = b.write(\"ABC\", 1, \"utf8\");\nconsole.log(n, b.toString(\"hex\"));\n```",
    "options": [
      "3 41424300",
      "4 01414243",
      "3 414243",
      "3 00414243"
    ],
    "correctIndex": 3,
    "explanation": "write starts at offset 1 and writes three bytes, so it returns 3. The leading byte remains zero, giving 00414243.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 346,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst s = String.fromCharCode(233);\nconst e = new TextEncoder();\nconsole.log(e.encode(s).length);\n```",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "TextEncoder always encodes text as UTF-8. Character 233 needs two UTF-8 bytes, so the encoded array has length 2.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 347,
    "type": "practical",
    "question": "What is printed?\n\n```\nconsole.log(btoa(\"hi\"), atob(\"aGk=\"));\n```",
    "options": [
      "aGk= aGk=",
      "aGk= hi",
      "hi aGk=",
      "hi hi"
    ],
    "correctIndex": 1,
    "explanation": "btoa encodes a binary string as base64, producing aGk= for hi. atob decodes that base64 string back to hi.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 348,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst b = Buffer.from(String.fromCharCode(233), \"utf8\");\nconsole.log(b.length, b.toString(\"hex\"));\n```",
    "options": [
      "1 e9",
      "1 c3a9",
      "2 c3a9",
      "2 e9"
    ],
    "correctIndex": 2,
    "explanation": "UTF-8 encodes character 233 as the two bytes c3 a9. The buffer length is 2 and its hex representation is c3a9.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 349,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst d = new TextDecoder();\nconsole.log(d.decode(new Uint8Array([0xc3, 0xa9])).length);\n```",
    "options": [
      "0",
      "2",
      "c3a9",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "TextDecoder turns the UTF-8 byte pair c3 a9 into one JavaScript character. The resulting string has length 1.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 350,
    "type": "practical",
    "question": "What is printed after the stream ends?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst s = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\ns.on(\"data\", c => out += c);\ns.on(\"end\", () => console.log(out));\n```",
    "options": [
      "ab",
      "a",
      "ba",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Readable.from emits each iterable item in order. The data handler appends both chunks, and the end handler prints ab.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst { Writable } = require(\"node:stream\");\nlet out = \"\";\nconst w = new Writable({ write(c, e, cb) { out += c; cb(); } });\nw.end(\"x\");\nw.on(\"finish\", () => console.log(out));\n```",
    "options": [
      "undefined",
      "x",
      "TypeError",
      "cb"
    ],
    "correctIndex": 1,
    "explanation": "finish fires after end has been called and all writes are flushed. The write implementation appends x to out before that event.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst { Readable, Transform } = require(\"node:stream\");\nconst up = new Transform({ transform(c, e, cb) { cb(null, c.toString().toUpperCase()); } });\nReadable.from([\"hi\"]).pipe(up).on(\"data\", c => console.log(c.toString()));\n```",
    "options": [
      "hi",
      "Hi",
      "undefined",
      "HI"
    ],
    "correctIndex": 3,
    "explanation": "The transform converts each incoming chunk to an uppercase string. Piping the readable through it makes the data event receive HI.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst o = { a: 1, b: undefined, c: () => 2 };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":1}",
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify omits object properties whose values are undefined or functions. Only a remains in the JSON output.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst o = { a: 1, b: 2 };\nconsole.log(JSON.stringify(o, [\"b\"]));\n```",
    "options": [
      "{\"a\":1,\"b\":2}",
      "{\"b\":2}",
      "[\"b\"]",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "An array replacer acts as a whitelist of property names. Only b is included in the serialized JSON.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst j = JSON.stringify({ n: 2, m: 3 });\nconsole.log(JSON.parse(j, (k, v) => k === \"n\" ? v * 10 : v).n);\n```",
    "options": [
      "2",
      "3",
      "20",
      "30"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse calls the reviver for each key. When the key is n, the value 2 is multiplied by 10, so the final property is 20.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst o = { b: 1, a: 2 };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":2,\"b\":1}",
      "{\"b\":1}",
      "undefined",
      "{\"b\":1,\"a\":2}"
    ],
    "correctIndex": 3,
    "explanation": "String keys that are not integer-like are serialized in insertion order. Since b was inserted first, it appears before a.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "What is printed?\n\n```\nconsole.log(JSON.stringify([[1, 2], [3]]));\n```",
    "options": [
      "[[1,2],[3]]",
      "[1,2,3]",
      "[[1, 2], [3]]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify preserves nested arrays and does not add spaces by default. The output is the compact array [[1,2],[3]].",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "What happens?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.strictEqual(1, \"1\");\nconsole.log(\"ok\");\n```",
    "options": [
      "It prints ok",
      "It throws an AssertionError because the values are not strictly equal",
      "It throws a TypeError",
      "It silently converts the string to 1"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual uses Object.is, so the number 1 and the string 1 are different. The assertion fails before console.log runs.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "What happens?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.deepStrictEqual({ a: 1 }, { a: \"1\" });\n```",
    "options": [
      "It passes because both objects have key a",
      "It throws a SyntaxError",
      "It throws an AssertionError because nested values differ in type",
      "It returns false"
    ],
    "correctIndex": 2,
    "explanation": "deepStrictEqual compares enumerable own properties and their types. The values 1 and 1 as a string are not strictly equal, so it throws.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.throws(() => JSON.parse(\"nope\"), SyntaxError);\nconsole.log(\"passed\");\n```",
    "options": [
      "SyntaxError",
      "nope",
      "nothing",
      "passed"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse(\"nope\") throws a SyntaxError. assert.throws verifies that error type, so execution continues and passed is printed.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "json"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.match(\"abc123\", /\\d+$/);\nconsole.log(\"yes\");\n```",
    "options": [
      "yes",
      "abc123",
      "false",
      "no"
    ],
    "correctIndex": 0,
    "explanation": "The regular expression checks that the string ends with digits. It matches 123, so assert.match passes and yes is printed.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.rejects(Promise.reject(new Error(\"x\")), /x/).then(() => console.log(\"done\"));\n```",
    "options": [
      "x",
      "done",
      "Error: x",
      "nothing"
    ],
    "correctIndex": 1,
    "explanation": "assert.rejects returns a promise that fulfills when the supplied promise rejects with a matching error. The then callback then prints done.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "promises"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "What happens?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.ok(0, \"zero\");\nconsole.log(\"end\");\n```",
    "options": [
      "It prints end",
      "It prints zero",
      "It throws an AssertionError with message zero",
      "It returns false"
    ],
    "correctIndex": 2,
    "explanation": "assert.ok throws when its value is falsy. The value 0 is falsy, so an AssertionError with the supplied message is thrown.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "What is printed?\n\n```\nconsole.log(\"%s %d\", \"n\", 5);\n```",
    "options": [
      "n 5",
      "%s %d",
      "n %d",
      "5 n"
    ],
    "correctIndex": 0,
    "explanation": "console.log supports printf-style format specifiers. %s formats the string argument and %d formats the numeric argument.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "What is printed?\n\n```\nprocess.env.NODE_ENV = \"test\";\nconsole.log(process.env.NODE_ENV);\n```",
    "options": [
      "undefined",
      "test",
      "null",
      "NODE_ENV"
    ],
    "correctIndex": 1,
    "explanation": "process.env exposes environment variables as strings and can be assigned new values. The assigned value test is read back and printed.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "What is printed?\n\n```\nconsole.log(process.version[0]);\n```",
    "options": [
      "node",
      "v",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "process.version is a version string such as v20.0.0. Index 0 is therefore the letter v.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "globals"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "What is printed?\n\n```\nlet x = 0;\nconst t = setTimeout(() => x++, 0);\nclearTimeout(t);\nsetTimeout(() => console.log(x), 10);\n```",
    "options": [
      "1",
      "5",
      "undefined",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "clearTimeout prevents the first timer callback from running. The later timer prints the original value 0.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "What is printed?\n\n```\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nprocess.nextTick(() => console.log(\"C\"));\n```",
    "options": [
      "A C B",
      "A B C",
      "C A B",
      "B A C"
    ],
    "correctIndex": 0,
    "explanation": "The synchronous log runs first. Node drains the nextTick queue before the promise microtask queue, so C is printed before B.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "process"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "What is printed?\n\n```\nPromise.resolve(1).then(v => v + 1).then(console.log);\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "Promise"
    ],
    "correctIndex": 1,
    "explanation": "The first then receives 1 and returns 2. The chained then receives that resolved value and logs 2.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "What is printed?\n\n```\nasync function f() { return await Promise.resolve(3); }\nf().then(v => console.log(v));\n```",
    "options": [
      "undefined",
      "Promise",
      "3",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "An async function returns a promise resolved with its return value. Awaiting an already resolved promise yields 3, which the then handler prints.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"go\", v => console.log(v));\ne.emit(\"go\", 7);\n```",
    "options": [
      "undefined",
      "go",
      "0",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "emit calls listeners synchronously and passes extra arguments to them. The listener receives 7 and prints it.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ a: 1 }));\n```",
    "options": [
      "{ a: 1 }",
      "{ \"a\": 1 }",
      "[object Object]",
      "a=1"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect creates a readable string representation of a value. For this object it returns { a: 1 } without JSON quotes around the key.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "console"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0);\n```",
    "options": [
      "false",
      "true",
      "0",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "os.totalmem returns the system memory size in bytes. On a running system that value is greater than zero, so the comparison is true.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"a\").digest(\"hex\").length);\n```",
    "options": [
      "16",
      "32",
      "64",
      "128"
    ],
    "correctIndex": 2,
    "explanation": "A SHA-256 digest is 32 bytes long. Encoding it as hexadecimal uses two characters per byte, so the string length is 64.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "encoding"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst { URL } = require(\"node:url\");\nconst u = new URL(\"https://example.com/a?x=1\");\nconsole.log(u.pathname, u.searchParams.get(\"x\"));\n```",
    "options": [
      "/a?x=1 1",
      "/a x=1",
      "/a null",
      "/a 1"
    ],
    "correctIndex": 3,
    "explanation": "URL.pathname excludes the query string and equals /a. URLSearchParams.get returns the value of x as the string 1.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.parse(\"a=1&b=2\").b);\n```",
    "options": [
      "2",
      "null",
      "undefined",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "querystring.parse returns an object mapping keys to values. The value of b is the string 2, and console.log prints it without quotes.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst readline = require(\"node:readline\");\nconsole.log(typeof readline.createInterface);\n```",
    "options": [
      "object",
      "function",
      "undefined",
      "class"
    ],
    "correctIndex": 1,
    "explanation": "The readline module exports createInterface as a callable function. The typeof operator therefore returns function.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.runInNewContext(\"1 + 2\"));\n```",
    "options": [
      "undefined",
      "1 + 2",
      "3",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "runInNewContext evaluates the source string in a fresh context. The expression evaluates to 3 and that value is returned.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconsole.log(execFileSync(process.execPath, [\"-p\", \"2+3\"], { encoding: \"utf8\" }).trim());\n```",
    "options": [
      "2+3",
      "undefined",
      "0",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "execFileSync runs the current Node executable with -p, which evaluates and prints 2+3. The returned stdout string is trimmed and printed as 5.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "What is printed?\n\n```\nconst test = require(\"node:test\");\nconsole.log(typeof test);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "test"
    ],
    "correctIndex": 0,
    "explanation": "The node:test module exports a callable test function with helper properties. typeof reports function for callable values.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport http from \"node:http\";\nconsole.log(http.STATUS_CODES[404], http.METHODS.includes(\"PATCH\"));\n```",
    "options": [
      "Not Found false",
      "OK true",
      "Not Found true",
      "Moved Permanently true"
    ],
    "correctIndex": 2,
    "explanation": "http.STATUS_CODES maps 404 to Not Found. http.METHODS is the list of supported request methods and includes PATCH.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport http from \"node:http\";\ntry {\n  http.validateHeaderName(\"X Test\");\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_HTTP_TOKEN",
      "ERR_INVALID_CHAR",
      "TypeError",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Header names must be valid HTTP tokens. A space is not allowed, so validateHeaderName throws an error with code ERR_INVALID_HTTP_TOKEN.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport http from \"node:http\";\ntry {\n  http.validateHeaderValue(\"x-test\", \"a\" + String.fromCharCode(10) + \"b\");\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_HTTP_TOKEN",
      "undefined",
      "ERR_INVALID_ARG_TYPE",
      "ERR_INVALID_CHAR"
    ],
    "correctIndex": 3,
    "explanation": "Header values cannot contain control characters such as line feed. validateHeaderValue throws an error with code ERR_INVALID_CHAR, which helps prevent header injection.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport https from \"node:https\";\nconst a = new https.Agent({ keepAlive: true });\nconsole.log(a.options.keepAlive, a.maxSockets);\n```",
    "options": [
      "false Infinity",
      "true Infinity",
      "true 50",
      "false 50"
    ],
    "correctIndex": 1,
    "explanation": "The option passed to the Agent is stored on options, so keepAlive is true. In modern Node.js the default maxSockets is Infinity.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport https from \"node:https\";\nconsole.log(https.globalAgent.keepAlive, new https.Agent().keepAlive);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "https.globalAgent uses keep-alive by default in Node.js 20+. A directly constructed https.Agent still has keepAlive false unless the option is supplied.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport http2 from \"node:http2\";\nconsole.log(http2.constants.HTTP2_HEADER_STATUS, http2.constants.NGHTTP2_NO_ERROR);\n```",
    "options": [
      ":status 0",
      ":status 1",
      ":method 0",
      ":path 8"
    ],
    "correctIndex": 0,
    "explanation": "HTTP2_HEADER_STATUS is the pseudo-header name :status. NGHTTP2_NO_ERROR is the zero nghttp2 error code.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport http2 from \"node:http2\";\nconsole.log(http2.constants.HTTP2_HEADER_METHOD, http2.constants.HTTP2_HEADER_SCHEME);\n```",
    "options": [
      ":scheme :authority",
      ":path :status",
      ":method :path",
      ":method :scheme"
    ],
    "correctIndex": 3,
    "explanation": "The constants expose the HTTP/2 pseudo-header names as strings. HTTP2_HEADER_METHOD is :method and HTTP2_HEADER_SCHEME is :scheme.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconst r = new Response(\"hi\", { status: 201 });\nconsole.log(r.status, r.ok, await r.text());\n```",
    "options": [
      "200 false hi",
      "201 true hi",
      "201 false hi",
      "204 true hi"
    ],
    "correctIndex": 1,
    "explanation": "The Response status is 201. Response.ok is true for 2xx statuses, and text returns the body string hi.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Response",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconst h = new Headers({ \"X-Test\": \"a\" });\nh.append(\"x-test\", \"b\");\nconsole.log(h.get(\"X-TEST\"));\n```",
    "options": [
      "a",
      "b",
      "a, b",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "Header names are case-insensitive, so append adds a second value to the same header. Header.get returns multiple values joined with a comma and space.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Which error does this Node.js 20+ ESM snippet throw?\n\n```\nconst r = new Request(\"https://example.com\", { body: \"x\" });\nconsole.log(r.method, await r.text());\n```",
    "options": [
      "TypeError: Request with GET/HEAD method cannot have body.",
      "TypeError: Body is unusable.",
      "SyntaxError: Unexpected token",
      "No error; it prints POST x"
    ],
    "correctIndex": 0,
    "explanation": "Request defaults to the GET method when method is omitted. The Fetch standard forbids a body on GET and HEAD requests, so construction throws a TypeError.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Request",
    "topics": [
      "fetch",
      "error-handling"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconsole.log(new URL(\"https://Example.COM:443/a/../b?q=1#f\").href);\n```",
    "options": [
      "https://example.com:443/a/../b?q=1#f",
      "https://Example.COM/b?q=1#f",
      "https://example.com/a/b?q=1#f",
      "https://example.com/b?q=1#f"
    ],
    "correctIndex": 3,
    "explanation": "The URL parser lowercases the host, removes the default port 443, and resolves dot segments. The serialized href is therefore https://example.com/b?q=1#f.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconst u = new URL(\"https://x.test/p?a=1&a=2\");\nu.searchParams.set(\"a\", \"3\");\nconsole.log(u.search, u.searchParams.get(\"a\"));\n```",
    "options": [
      "?a=1&a=2 3",
      "?a=3 3",
      "?a=3 null",
      "?a=1&a=2&a=3 3"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams.set replaces all existing values for the named parameter. The serialized query becomes ?a=3 and get returns 3.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams",
    "topics": [
      "url"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(querystring.stringify({ a: \"1 2\", b: [\"x\", \"y\"] }));\n```",
    "options": [
      "a=1+2&b=x&b=y",
      "a=1%202&b=%5Bx%2Cy%5D",
      "a=1%202&b=x&b=y",
      "a=1%202&b=x%2Cy"
    ],
    "correctIndex": 2,
    "explanation": "querystring.stringify encodes spaces as %20. Array values are emitted as repeated keys, one pair per element.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(JSON.stringify(querystring.parse(\"a=1&a=2&b=\")));\n```",
    "options": [
      "{\"a\":[\"1\",\"2\"],\"b\":\"\"}",
      "{\"a\":\"1,2\",\"b\":\"\"}",
      "{\"a\":[\"1\",\"2\"],\"b\":null}",
      "{\"a\":[\"1\",\"2\"]}"
    ],
    "correctIndex": 0,
    "explanation": "Repeated keys become an array of string values. An empty value is parsed as an empty string, so JSON.stringify shows b as \"\".",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "json"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport dns from \"node:dns\";\nconsole.log(dns.ADDRCONFIG, dns.V4MAPPED, dns.ALL);\n```",
    "options": [
      "1 2 4",
      "1024 256 2048",
      "1 2 256",
      "1024 2048 256"
    ],
    "correctIndex": 3,
    "explanation": "The dns module exports numeric flags for lookup options. In Node.js they are ADDRCONFIG 1024, V4MAPPED 2048, and ALL 256.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport dns from \"node:dns\";\ndns.setDefaultResultOrder(\"ipv4first\");\nconsole.log(dns.getDefaultResultOrder());\n```",
    "options": [
      "verbatim",
      "ipv4first",
      "ipv6first",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "setDefaultResultOrder changes how dns.lookup orders results. getDefaultResultOrder returns the newly set value, which is ipv4first here.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport net from \"node:net\";\nconsole.log(net.isIP(\"127.0.0.1\"), net.isIP(\"::1\"), net.isIP(\"999.1.1.1\"));\n```",
    "options": [
      "6 4 0",
      "4 0 6",
      "4 6 0",
      "0 6 4"
    ],
    "correctIndex": 2,
    "explanation": "net.isIP returns 4 for IPv4, 6 for IPv6, and 0 for an invalid address. The third address is invalid because 999 is outside the IPv4 byte range.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport net from \"node:net\";\nconsole.log(net.isIPv4(\"10.0.0.1\"), net.isIPv6(\"fe80::1\"));\n```",
    "options": [
      "true true",
      "false true",
      "true false",
      "4 6"
    ],
    "correctIndex": 0,
    "explanation": "isIPv4 and isIPv6 return booleans rather than family numbers. Both supplied addresses are valid, so the output is true true.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport tls from \"node:tls\";\nconsole.log(tls.DEFAULT_MIN_VERSION, tls.DEFAULT_MAX_VERSION);\n```",
    "options": [
      "TLSv1.0 TLSv1.3",
      "TLSv1.2 TLSv1.3",
      "TLSv1.2 TLSv1.2",
      "TLSv1.3 TLSv1.2"
    ],
    "correctIndex": 1,
    "explanation": "These constants describe the default supported TLS range. In Node.js 20+ the minimum is TLSv1.2 and the maximum is TLSv1.3.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport tls from \"node:tls\";\nconsole.log(typeof tls.createSecureContext().context);\n```",
    "options": [
      "string",
      "undefined",
      "number",
      "object"
    ],
    "correctIndex": 3,
    "explanation": "createSecureContext returns a SecureContext object. Its context property is an internal object, so typeof reports object.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 401,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport crypto from \"node:crypto\";\nconst key = \"dGhlIHNhbXBsZSBub25jZQ==\";\nconst guid = \"258EAFA5-E914-47DA-95CA-C5AB0DC85B11\";\nconsole.log(crypto.createHash(\"sha1\").update(key + guid).digest(\"base64\"));\n```",
    "options": [
      "s3pPLMBiTxaQ9kYGzzhZRbK+xO=",
      "s3pPLMBiTxaQ9kYGzzhZRbK+xOo",
      "s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
      "dGhlIHNhbXBsZSBub25jZQ=="
    ],
    "correctIndex": 2,
    "explanation": "The WebSocket opening handshake concatenates the client key with the fixed GUID, hashes it with SHA-1, and encodes the digest in base64. The expected Sec-WebSocket-Accept value is s3pPLMBiTxaQ9kYGzzhZRbK+xOo=.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 402,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport http from \"node:http\";\nconsole.log(http.STATUS_CODES[101]);\n```",
    "options": [
      "Switching Protocols",
      "Upgrade Required",
      "OK",
      "Not Found"
    ],
    "correctIndex": 0,
    "explanation": "A WebSocket handshake starts as an HTTP upgrade request. The server responds with 101, whose standard reason phrase is Switching Protocols.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 403,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport crypto from \"node:crypto\";\nconsole.log(crypto.timingSafeEqual(Buffer.from(\"abc\"), Buffer.from(\"abc\")));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH"
    ],
    "correctIndex": 1,
    "explanation": "timingSafeEqual compares equal-length buffers in constant time. Identical buffers return true.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 404,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport crypto from \"node:crypto\";\ntry {\n  crypto.timingSafeEqual(Buffer.from(\"a\"), Buffer.from(\"ab\"));\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_ARG_TYPE",
      "ERR_CRYPTO_INVALID_DIGEST",
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "No error; it prints false"
    ],
    "correctIndex": 2,
    "explanation": "timingSafeEqual requires both buffers to have the same byte length. Different lengths throw an error with code ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto",
      "error-handling"
    ]
  },
  {
    "id": 405,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport crypto from \"node:crypto\";\nconst hex = crypto.createHash(\"sha256\").update(\"node\").digest(\"hex\");\nconsole.log(hex.length, hex.slice(0, 8));\n```",
    "options": [
      "32 545ea538",
      "64 545ea539",
      "64 545ea53",
      "64 545ea538"
    ],
    "correctIndex": 3,
    "explanation": "A SHA-256 digest is 32 bytes, which is 64 hexadecimal characters. The first eight hex characters for the input node are 545ea538.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 406,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport path from \"node:path\";\nconsole.log(path.posix.normalize(\"/srv/../etc/./passwd\"));\n```",
    "options": [
      "/etc/passwd",
      "/srv/etc/passwd",
      "/etc/./passwd",
      "/srv/../etc/passwd"
    ],
    "correctIndex": 0,
    "explanation": "posix.normalize resolves dot segments and collapses redundant separators. It turns the path into /etc/passwd.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "security",
      "path"
    ]
  },
  {
    "id": 407,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport { Readable } from \"node:stream\";\nconsole.log(JSON.stringify(await Readable.from([\"a\", \"b\"]).toArray()));\n```",
    "options": [
      "a,b",
      "[\"a\", \"b\"]",
      "[\"a\",\"b\"]",
      "[ \"a\", \"b\" ]"
    ],
    "correctIndex": 2,
    "explanation": "Readable.toArray collects all chunks into an array. JSON.stringify removes spaces, producing [\"a\",\"b\"].",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 408,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconst b = Buffer.from(\"abc\");\nconsole.log(b.length, b.toString(\"hex\"), b.subarray(1).toString());\n```",
    "options": [
      "3 616263 abc",
      "3 616263 bc",
      "3 626361 bc",
      "2 616263 bc"
    ],
    "correctIndex": 1,
    "explanation": "The buffer holds three UTF-8 bytes. Their hexadecimal form is 616263, and subarray starting at index 1 decodes to bc.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 409,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport path from \"node:path\";\nconsole.log(path.posix.extname(\"/a/b.tar.gz\"), path.posix.basename(\"/a/b.txt\", \".txt\"));\n```",
    "options": [
      ".txt b",
      ".gz b.txt",
      ".gz /a/b",
      ".gz b"
    ],
    "correctIndex": 3,
    "explanation": "extname returns the final extension, .gz. basename with a suffix argument removes that suffix, leaving b.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 410,
    "type": "practical",
    "question": "What lines are printed by this Node.js 20+ ESM snippet?\n\n```\nimport { EventEmitter } from \"node:events\";\nconst e = new EventEmitter();\ne.on(\"x\", () => console.log(\"one\"));\ne.once(\"x\", () => console.log(\"two\"));\ne.emit(\"x\");\ne.emit(\"x\");\n```",
    "options": [
      "one, then two, then one",
      "one, then two, then two",
      "two, then one, then one",
      "one, then one, then two"
    ],
    "correctIndex": 0,
    "explanation": "Listeners run in registration order. The once listener fires on the first emit only, while the on listener fires on both emits.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 411,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconsole.log(typeof process.exitCode, Array.isArray(process.argv));\n```",
    "options": [
      "number true",
      "undefined false",
      "undefined true",
      "object true"
    ],
    "correctIndex": 2,
    "explanation": "process.exitCode is undefined until code sets it. process.argv is always an array of strings.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 412,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconsole.log(\"%s=%d\", \"count\", 5);\n```",
    "options": [
      "count %d 5",
      "count=5",
      "%s=5",
      "count=undefined"
    ],
    "correctIndex": 1,
    "explanation": "console.log uses util.format substitution. %s becomes count and %d becomes 5, so the line is count=5.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 413,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nlet x = 0;\nsetTimeout(() => { x += 1; console.log(x); }, 0);\nqueueMicrotask(() => { x += 2; console.log(x); });\n```",
    "options": [
      "0 then 2",
      "2 then 2",
      "3 then 2",
      "2 then 3"
    ],
    "correctIndex": 3,
    "explanation": "Microtasks run before timers in the event loop. queueMicrotask makes x equal 2 first, then the timer makes it 3.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 414,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport util from \"node:util\";\nconsole.log(util.inspect({ a: 1, b: undefined }, { depth: 0 }));\n```",
    "options": [
      "{ a: 1, b: undefined }",
      "{\"a\":1,\"b\":undefined}",
      "{ a: 1 }",
      "{ a: 1, b: null }"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect produces a JavaScript-like representation and keeps undefined properties. This differs from JSON.stringify, which drops undefined values.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "json"
    ]
  },
  {
    "id": 415,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport assert from \"node:assert\";\ntry {\n  assert.strictEqual(1, \"1\");\n} catch (e) {\n  console.log(e.code, e.name);\n}\n```",
    "options": [
      "ERR_ASSERTION Error",
      "ERR_ASSERTION AssertionError",
      "ERR_INVALID_ARG_TYPE AssertionError",
      "No error; it prints undefined"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual uses Object.is and fails for different types. Assertion errors carry code ERR_ASSERTION and name AssertionError.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 416,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport vm from \"node:vm\";\nconsole.log(vm.runInNewContext(\"1 + 2\"));\n```",
    "options": [
      "undefined",
      "NaN",
      "3",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "runInNewContext evaluates the string as JavaScript in a fresh context. The expression evaluates to 3.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 417,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconsole.log(JSON.stringify({ a: undefined, b: 1, c: () => 2 }));\n```",
    "options": [
      "{\"b\":1}",
      "{\"a\":null,\"b\":1,\"c\":null}",
      "{\"a\":undefined,\"b\":1,\"c\":()=>2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify omits object properties whose values are undefined or functions. Only b remains in the serialized object.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 418,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconst ps = [Promise.resolve(1), 2];\nconsole.log(await Promise.all(ps));\n```",
    "options": [
      "[1, 2]",
      "[ 2, 1 ]",
      "Promise { <pending> }",
      "[ 1, 2 ]"
    ],
    "correctIndex": 3,
    "explanation": "Promise.all wraps non-promise values with Promise.resolve and preserves input order. The awaited result is [ 1, 2 ] as printed by console.log.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "async-await"
    ]
  },
  {
    "id": 419,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nasync function f() { throw new Error(\"bad\"); }\ntry {\n  await f();\n} catch (e) {\n  console.log(e.message);\n}\n```",
    "options": [
      "Error: bad",
      "bad",
      "undefined",
      "ERR_BAD"
    ],
    "correctIndex": 1,
    "explanation": "An async function that throws returns a rejected promise. Await transforms the rejection into a thrown exception, so the catch block logs the message bad.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 420,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\ntry {\n  JSON.parse(\"nope\");\n} catch (e) {\n  console.log(e instanceof SyntaxError);\n}\n```",
    "options": [
      "false",
      "TypeError",
      "true",
      "SyntaxError: Unexpected token"
    ],
    "correctIndex": 2,
    "explanation": "Invalid JSON causes JSON.parse to throw a SyntaxError. The instanceof check therefore returns true.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "json"
    ]
  },
  {
    "id": 421,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconst m = await import(\"node:path\");\nconsole.log(typeof m.posix.join);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic import returns a module namespace object. posix.join is a function exported by node:path, so typeof reports function.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 422,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport { createRequire } from \"node:module\";\nconst require = createRequire(import.meta.url);\nconsole.log(typeof require(\"node:path\").join);\n```",
    "options": [
      "object",
      "undefined",
      "TypeError",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "createRequire makes a CommonJS style require available from an ES module. The path module exports join as a function.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 423,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport url from \"node:url\";\nconsole.log(url.domainToASCII(\"b\" + String.fromCharCode(252) + \"cher.example\"));\n```",
    "options": [
      "bcher.example",
      "xn--bcher-kva.example",
      "xn--cher-zra.example",
      "xn--bcher.example"
    ],
    "correctIndex": 1,
    "explanation": "domainToASCII converts a Unicode domain to its punycode form. The domain bucher with umlaut becomes xn--bcher-kva.example.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "encoding"
    ]
  },
  {
    "id": 424,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport http from \"node:http\";\nconsole.log(http.globalAgent.keepAlive, new http.Agent().keepAlive);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "http.globalAgent enables keep-alive by default in modern Node.js. A plain http.Agent instance still has keepAlive false unless configured.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 425,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconst r = new Response(null, { status: 302, headers: { Location: \"/x\" } });\nconsole.log(r.status, r.headers.get(\"location\"), r.ok);\n```",
    "options": [
      "302 /x false",
      "302 /x true",
      "200 /x false",
      "302 null false"
    ],
    "correctIndex": 0,
    "explanation": "The Response keeps status 302 and its Location header. Response.ok is false because the status is outside the 200 to 299 range.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Response",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 426,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport http2 from \"node:http2\";\nconsole.log(typeof http2.createServer, typeof http2.createSecureServer);\n```",
    "options": [
      "function undefined",
      "function function",
      "object function",
      "function object"
    ],
    "correctIndex": 1,
    "explanation": "The http2 module provides two server factories. createServer is for cleartext HTTP/2 and createSecureServer is for TLS protected HTTP/2.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "https"
    ]
  },
  {
    "id": 427,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport tls from \"node:tls\";\nconsole.log(tls.getCiphers().length > 0, tls.getCiphers().every((c) => typeof c === \"string\"));\n```",
    "options": [
      "false true",
      "true false",
      "false false",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "getCiphers returns an array of supported SSL cipher names. The array is non-empty and every entry is a string.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 428,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(querystring.escape(\"<script>&\"));\n```",
    "options": [
      "%3Cscript%3E%26",
      "<script>%26",
      "%3Cscript%3E&",
      "%3Cscript%3E%26%3B"
    ],
    "correctIndex": 0,
    "explanation": "querystring.escape percent-encodes characters outside the unreserved set. Angle brackets and ampersand become %3C, %3E, and %26.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 429,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nconst h = new Headers({ a: \"1\" });\nconsole.log(JSON.stringify([...h.keys()]));\n```",
    "options": [
      "[]",
      "[\"X-TEST\"]",
      "[\"a\"]",
      "[\"a\",\"a\"]"
    ],
    "correctIndex": 2,
    "explanation": "Headers.keys iterates over normalized lowercase header names. JSON.stringify serializes the single name as [\"a\"].",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 430,
    "type": "practical",
    "question": "What does this Node.js 20+ ESM snippet print?\n\n```\nimport http2 from \"node:http2\";\nconst u = new URL(\"https://x.test:8443/p\");\nconsole.log(http2.constants.HTTP2_HEADER_AUTHORITY, u.host);\n```",
    "options": [
      ":authority x.test",
      ":authority x.test:8443",
      ":host x.test:8443",
      ":path x.test:8443"
    ],
    "correctIndex": 1,
    "explanation": "HTTP2_HEADER_AUTHORITY is the :authority pseudo-header. URL.host includes the host and the non-default port, giving x.test:8443.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "url"
    ]
  },
  {
    "id": 431,
    "type": "practical",
    "question": "What does this print?\n\n```\nimport path from \"node:path\";\nconsole.log(path.basename(\"/a/b.txt\"), path.extname(\"b.txt\"));\n```",
    "options": [
      "b .txt",
      "b.txt .txt",
      "/a/b.txt .txt",
      "b.txt txt"
    ],
    "correctIndex": 1,
    "explanation": "path.basename returns the last path segment, and path.extname returns the extension including the dot.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 432,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path === require(\"path\"), typeof path.join);\n```",
    "options": [
      "false function",
      "true string",
      "true function",
      "false string"
    ],
    "correctIndex": 2,
    "explanation": "CommonJS caches modules, and the node: prefix resolves to the same built-in path module as \"path\". typeof path.join is function.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 433,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst p = JSON.parse('{\"name\":\"x\",\"type\":\"module\"}');\nconsole.log(p.type, p.main);\n```",
    "options": [
      "module undefined",
      "module commonjs",
      "undefined module",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "The parsed object has type set to \"module\" and no main property, so reading p.main yields undefined.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "json"
    ]
  },
  {
    "id": 434,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst p = JSON.parse('{\"scripts\":{\"test\":\"node --test\",\"start\":\"node app.js\"}}');\nconsole.log(Object.keys(p.scripts).join(\",\"), p.scripts.start);\n```",
    "options": [
      "start,test node --test",
      "test node --test",
      "start node app.js",
      "test,start node app.js"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys preserves insertion order here, giving test,start, and p.scripts.start is node app.js.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 435,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(require.resolve(\"node:fs\"), require.resolve(\"path\"));\n```",
    "options": [
      "fs path",
      "node:fs path",
      "node:fs /usr/lib/node/path.js",
      "fs /path.js"
    ],
    "correctIndex": 1,
    "explanation": "require.resolve returns the built-in specifier itself for core modules, so the results are node:fs and path.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "commonjs"
    ]
  },
  {
    "id": 436,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconsole.log(execFileSync(process.execPath, [\"-p\", \"2+3\"], { encoding: \"utf8\" }).trim());\n```",
    "options": [
      "5",
      "2+3",
      "undefined",
      "an Error"
    ],
    "correctIndex": 0,
    "explanation": "The child runs node -p 2+3, which evaluates the expression and writes 5 with a trailing newline that trim removes.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 437,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { spawnSync } = require(\"node:child_process\");\nconst r = spawnSync(process.execPath, [\"-e\", \"process.exit(7)\"], { encoding: \"utf8\" });\nconsole.log(r.status, r.error === undefined);\n```",
    "options": [
      "7 false",
      "null true",
      "7 true",
      "error 7"
    ],
    "correctIndex": 2,
    "explanation": "The child exits with code 7 without a spawn failure, so status is 7 and error is undefined.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 438,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst w = new Worker(\"const { parentPort } = require('node:worker_threads'); parentPort.postMessage(21*2);\", { eval: true });\nw.once('message', m => { console.log(m); w.terminate(); });\n```",
    "options": [
      "0",
      "null",
      "84",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "The worker evaluates the string, posts 21 * 2, and the parent receives 42 in its message handler.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 439,
    "type": "practical",
    "question": "What does this print in the primary process?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.isPrimary, typeof cluster.fork, typeof cluster.setupPrimary);\n```",
    "options": [
      "false function function",
      "true function function",
      "true undefined function",
      "true function undefined"
    ],
    "correctIndex": 1,
    "explanation": "The primary process has isPrimary true and exposes both fork and setupPrimary as functions.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 440,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst ah = require(\"node:async_hooks\");\nconst id = ah.executionAsyncId();\nconsole.log(typeof id, id > 0);\n```",
    "options": [
      "number true",
      "number false",
      "string true",
      "undefined true"
    ],
    "correctIndex": 0,
    "explanation": "executionAsyncId returns a numeric async resource id, and active execution contexts have a positive id.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "globals"
    ]
  },
  {
    "id": 441,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({ x: 2 });\nconsole.log(vm.runInContext(\"x + 40\", ctx), typeof ctx.x);\n```",
    "options": [
      "42 string",
      "0 number",
      "42 number",
      "undefined number"
    ],
    "correctIndex": 2,
    "explanation": "runInContext evaluates x + 40 against the sandbox value 2, and the sandbox property remains a number.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 442,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst repl = require(\"node:repl\");\nconsole.log(typeof repl.start, typeof repl.REPLServer);\n```",
    "options": [
      "object function",
      "function object",
      "undefined function",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "The repl module exports the start function and the REPLServer class, both of which are functions.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 443,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.throws(() => { null.x; }, TypeError);\nconsole.log(\"ok\");\n```",
    "options": [
      "nothing",
      "ok",
      "TypeError",
      "ERR_ASSERTION"
    ],
    "correctIndex": 1,
    "explanation": "Reading a property of null throws a TypeError, assert.throws accepts it, and then ok is logged.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 444,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst base = console.log;\nconsole.log = (...args) => base(\"LOG:\", ...args);\nconsole.log(\"hi\");\nconsole.log = base;\n```",
    "options": [
      "LOG: hi",
      "hi",
      "LOG: LOG: hi",
      "nothing"
    ],
    "correctIndex": 0,
    "explanation": "The wrapper forwards one extra prefix argument to the saved log function, so the line is LOG: hi.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 445,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst a = [1, 2, 3];\nconsole.log(a.map(x => x * 2).join(\"-\"), typeof null);\n```",
    "options": [
      "1-2-3 object",
      "2-4-6 null",
      "2-4-6 object",
      "2-4-6 number"
    ],
    "correctIndex": 2,
    "explanation": "map doubles each element and join creates 2-4-6, while typeof null is the legacy value object.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 446,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.resolve(3).then(x => x + 1).then(console.log);\n```",
    "options": [
      "3",
      "undefined",
      "Promise",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "The first then receives 3 and returns 4, which the next then passes to console.log.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 447,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { return await Promise.resolve(5); }\nf().then(v => console.log(v + 1));\n```",
    "options": [
      "5",
      "6",
      "undefined",
      "Promise"
    ],
    "correctIndex": 1,
    "explanation": "The async function resolves to 5, then the fulfillment callback prints 5 + 1.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 448,
    "type": "practical",
    "question": "What does this print?\n\n```\nfunction apply(x, cb) { return cb(x); }\nconsole.log(apply(4, n => n * 3));\n```",
    "options": [
      "12",
      "4",
      "7",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "apply calls the callback with 4, and the callback returns 12, which is logged.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 449,
    "type": "practical",
    "question": "What does this print?\n\n```\ntry { throw new Error(\"bad\"); } catch (e) { console.log(e.name, e.message); }\n```",
    "options": [
      "bad Error",
      "TypeError bad",
      "Error bad",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "The thrown Error has name Error and message bad, and both are passed to console.log.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 450,
    "type": "practical",
    "question": "What does this print when no inspector is attached?\n\n```\nlet x = 1;\ndebugger;\nx += 1;\nconsole.log(x);\n```",
    "options": [
      "1",
      "undefined",
      "debugger",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "The debugger statement is a no-op without a debugger attached, so x becomes 2 before logging.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst s = JSON.stringify({ a: 1, b: undefined, c: [null] });\nconsole.log(s);\n```",
    "options": [
      "{\"a\":1,\"b\":undefined,\"c\":[null]}",
      "{\"a\":1,\"c\":[null]}",
      "{\"a\":1,\"c\":[]}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JSON.stringify omits object properties whose value is undefined but keeps null inside arrays.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof globalThis, globalThis === global, typeof Buffer);\n```",
    "options": [
      "object true function",
      "object false function",
      "undefined true function",
      "object true object"
    ],
    "correctIndex": 0,
    "explanation": "globalThis is an object, it is the same object as global in Node.js, and Buffer is a constructor function.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "What does this print in a normal Node.js process?\n\n```\nconsole.log(process.version.startsWith(\"v\"), typeof process.argv, process.exitCode);\n```",
    "options": [
      "false object undefined",
      "true array undefined",
      "true object undefined",
      "true object 0"
    ],
    "correctIndex": 2,
    "explanation": "Node versions start with v, process.argv is an array but typeof arrays is object, and exitCode is undefined until set.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.env.QUIZ = \"7\";\nconsole.log(typeof process.env.QUIZ, Number(process.env.QUIZ) + 1);\n```",
    "options": [
      "number 8",
      "string 7",
      "undefined 8",
      "string 8"
    ],
    "correctIndex": 3,
    "explanation": "Environment variable values are strings, and Number converts \"7\" to 7 before adding 1.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(\"%s=%d\", \"x\", 5);\n```",
    "options": [
      "%s=%d",
      "x=5",
      "x 5",
      "x=NaN"
    ],
    "correctIndex": 1,
    "explanation": "console.log uses format placeholders, replacing %s with x and %d with 5.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "What does this print immediately?\n\n```\nlet n = 0;\nconst t = setTimeout(() => n++, 0);\nconsole.log(n, typeof t);\n```",
    "options": [
      "0 object",
      "1 object",
      "0 number",
      "0 undefined"
    ],
    "correctIndex": 0,
    "explanation": "The timer callback runs after the current code, so n is still 0, and setTimeout returns a Timeout object in Node.js.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "What is the output order?\n\n```\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nsetImmediate(() => console.log(\"C\"));\nconsole.log(\"D\");\n```",
    "options": [
      "A B C D",
      "A C B D",
      "A D B C",
      "A D C B"
    ],
    "correctIndex": 2,
    "explanation": "Synchronous logs come first, then microtasks, then the check phase callback from setImmediate.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.cpus, os.availableParallelism() > 0);\n```",
    "options": [
      "object true",
      "function false",
      "object false",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "os.cpus is a function and availableParallelism returns a positive estimate of available parallelism.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "os"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst EventEmitter = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"x\", v => console.log(v * 2));\ne.emit(\"x\", 4);\n```",
    "options": [
      "4",
      "8",
      "undefined",
      "error"
    ],
    "correctIndex": 1,
    "explanation": "emit calls the listener with 4, and the listener logs 4 * 2.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst EventEmitter = require(\"node:events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => console.log(\"once\"));\ne.emit(\"go\"); e.emit(\"go\");\n```",
    "options": [
      "once",
      "once once",
      "nothing",
      "error"
    ],
    "correctIndex": 0,
    "explanation": "A once listener runs only on the first emit, so only one line is printed.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"a:%s n:%d\", \"x\", 3), typeof util.promisify);\n```",
    "options": [
      "a:x n:3 object",
      "a:%s n:%d function",
      "a:x n:3 function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "util.format applies string and number placeholders, and util.promisify is a function.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "logging"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\nr.on(\"data\", c => out += c);\nr.on(\"end\", () => console.log(out));\n```",
    "options": [
      "a",
      "b",
      "ba",
      "ab"
    ],
    "correctIndex": 3,
    "explanation": "Readable.from emits the strings in order, and the data handler concatenates them into ab.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "events"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst b = Buffer.from(\"héllo\");\nconsole.log(b.length, b.toString(\"utf8\"));\n```",
    "options": [
      "5 héllo",
      "6 héllo",
      "6 h?llo",
      "7 héllo"
    ],
    "correctIndex": 1,
    "explanation": "The buffer length is byte length, and é uses two UTF-8 bytes, making six bytes total.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(typeof fs.readFileSync, typeof fs.promises.readFile);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "Both the callback-style module method and the promise-based method are functions.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.join(\"/a\", \"b\", \"../c\"), path.posix.basename(\"/x/y.txt\"));\n```",
    "options": [
      "/a/b/c y.txt",
      "/a/c x.txt",
      "/a/c y.txt",
      "/b/c y.txt"
    ],
    "correctIndex": 2,
    "explanation": "posix.join normalizes the parent segment to /a/c, and basename returns y.txt.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconst cb = () => {};\nfs.watchFile(\"x.txt\", cb);\nconsole.log(typeof cb, typeof fs.unwatchFile);\nfs.unwatchFile(\"x.txt\");\n```",
    "options": [
      "object function",
      "function undefined",
      "undefined function",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "cb is an arrow function and fs.unwatchFile is exported as a function that removes the watch.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http = require(\"node:http\");\nconsole.log(http.STATUS_CODES[200], http.STATUS_CODES[404]);\n```",
    "options": [
      "OK 404",
      "OK Not Found",
      "200 Not Found",
      "undefined undefined"
    ],
    "correctIndex": 1,
    "explanation": "http.STATUS_CODES maps numeric status codes to their standard reason phrases.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst https = require(\"node:https\");\nconsole.log(typeof https.createServer, typeof https.request);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "The https module exports both createServer and request as functions.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(typeof http2.createServer, typeof http2.constants);\n```",
    "options": [
      "function function",
      "object object",
      "function object",
      "undefined object"
    ],
    "correctIndex": 2,
    "explanation": "http2.createServer is a function, while http2.constants is an object of protocol constants.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"https://example.com/a?x=1\");\nconsole.log(u.pathname, u.searchParams.get(\"x\"));\n```",
    "options": [
      "/a?x=1 1",
      "/a null",
      "/a?x=1 null",
      "/a 1"
    ],
    "correctIndex": 3,
    "explanation": "URL pathname excludes the query string, and searchParams.get returns the value of x as a string.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "url"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.lookup, typeof dns.promises.resolve4);\n```",
    "options": [
      "function object",
      "function function",
      "object function",
      "undefined function"
    ],
    "correctIndex": 1,
    "explanation": "dns.lookup and dns.promises.resolve4 are both callable functions.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconsole.log(typeof net.createServer, typeof net.Socket);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "net.createServer is a factory function and net.Socket is a constructor function.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.createServer, typeof tls.connect);\n```",
    "options": [
      "function object",
      "object function",
      "function function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "The tls module exposes createServer and connect as functions.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { URL } = require(\"node:url\");\nconst u = new URL(\"../b\", \"https://x.test/a/c\");\nconsole.log(u.pathname);\n```",
    "options": [
      "/a/b",
      "/a/c/b",
      "https://x.test/b",
      "/b"
    ],
    "correctIndex": 3,
    "explanation": "Resolving ../b against /a/c moves up from /a/c to /a and then to /b.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.stringify({ a: 1, b: \"x y\" }));\n```",
    "options": [
      "a=1&b=x+y",
      "a=1&b=x%20y",
      "a=1&b=x%2520y",
      "a=1,b=x y"
    ],
    "correctIndex": 1,
    "explanation": "querystring.stringify joins pairs with ampersands and percent-encodes the space as %20.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"ws://example.com/chat\");\nconsole.log(u.protocol, u.hostname);\n```",
    "options": [
      "ws: example.com",
      "ws example.com",
      "http: example.com",
      "ws: chat"
    ],
    "correctIndex": 0,
    "explanation": "URL keeps the scheme with its trailing colon in protocol and stores only the host in hostname.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"a\").digest(\"hex\").length);\n```",
    "options": [
      "32",
      "128",
      "64",
      "sha256"
    ],
    "correctIndex": 2,
    "explanation": "A SHA-256 digest is 32 bytes, which becomes 64 hexadecimal characters.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.from(\"A\").toString(\"base64\"), Buffer.from(\"QQ==\", \"base64\").toString());\n```",
    "options": [
      "QQ A",
      "QQ== QQ==",
      "A A",
      "QQ== A"
    ],
    "correctIndex": 3,
    "explanation": "Byte 65 encodes to QQ== in base64, and decoding QQ== produces A as UTF-8 text.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.equal(1, \"1\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "AssertionError",
      "ERR_ASSERTION",
      "ERR_ASSERT",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Strict assert.equal rejects different types and throws an AssertionError with code ERR_ASSERTION.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "testing"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(typeof performance.now(), typeof performance.mark);\n```",
    "options": [
      "number function",
      "number number",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "performance.now returns a numeric high-resolution timestamp, and performance.mark is a function.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { createHash } = require(\"node:crypto\");\nconsole.log(createHash(\"sha256\").update(\"abc\").digest(\"hex\").slice(0, 4));\n```",
    "options": [
      "ba78",
      "9001",
      "a999",
      "e3b0"
    ],
    "correctIndex": 0,
    "explanation": "createHash(\"sha256\").update(\"abc\").digest(\"hex\") returns the full SHA-256 hexadecimal digest of \"abc\", which starts with ba7816bf. Slicing the first four characters gives \"ba78\".",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "What is the length printed by this Node.js 20+ script?\n\n```\nconst { randomUUID } = require(\"node:crypto\");\nconsole.log(randomUUID().length);\n```",
    "options": [
      "32",
      "36",
      "40",
      "16"
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomUUID() returns an RFC 4122 version 4 UUID as a string in the canonical 8-4-4-4-12 format. That format is exactly 36 characters long including the hyphens.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(Array.isArray(os.cpus()), typeof os.hostname());\n```",
    "options": [
      "false string",
      "true number",
      "true string",
      "true object"
    ],
    "correctIndex": 2,
    "explanation": "os.cpus() returns an array of objects describing each logical CPU core. os.hostname() returns the operating system hostname as a string.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.homedir() === os.tmpdir(), typeof os.userInfo().username);\n```",
    "options": [
      "true string",
      "false number",
      "false string",
      "false undefined"
    ],
    "correctIndex": 2,
    "explanation": "os.homedir() and os.tmpdir() point to different directories, so the strict equality is false. os.userInfo().username is always a string on supported platforms.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst readline = require(\"node:readline\");\nconst rl = readline.createInterface({ input: process.stdin });\nconsole.log(typeof rl.question, typeof rl.on);\nrl.close();\n```",
    "options": [
      "undefined function",
      "function function",
      "function object",
      "object function"
    ],
    "correctIndex": 1,
    "explanation": "readline.createInterface() returns an Interface instance with a question() method for prompting the user. It is also an EventEmitter, so it inherits the on() method.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "process"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst readline = require(\"node:readline\");\nconst rl = readline.createInterface({ input: process.stdin });\nlet seen = 0;\nrl.on(\"line\", () => seen++);\nrl.emit(\"line\", \"x\");\nconsole.log(seen);\nrl.close();\n```",
    "options": [
      "0",
      "2",
      "1",
      "It throws an error"
    ],
    "correctIndex": 2,
    "explanation": "Interface is an EventEmitter, so manually emitting \"line\" invokes the registered listener synchronously. The counter increments once and prints 1.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "event-loop"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(99), tty.isatty(-1));\n```",
    "options": [
      "false false",
      "true false",
      "false true",
      "It throws a RangeError"
    ],
    "correctIndex": 0,
    "explanation": "tty.isatty(fd) returns true only when the given file descriptor is connected to a terminal. Invalid descriptors such as 99 and -1 simply return false rather than throwing.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst t = performance.now();\nconsole.log(typeof t, performance.now() >= t, typeof performance.timeOrigin);\n```",
    "options": [
      "string true number",
      "number false number",
      "number true string",
      "number true number"
    ],
    "correctIndex": 3,
    "explanation": "performance.now() returns a floating-point number of milliseconds; a later call cannot be smaller. performance.timeOrigin is also a numeric timestamp in milliseconds.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.mark(\"a\");\nperformance.mark(\"b\");\nperformance.measure(\"m\", \"a\", \"b\");\nconsole.log(performance.getEntriesByName(\"m\")[0].name, performance.getEntriesByType(\"mark\").length);\n```",
    "options": [
      "a 2",
      "m 2",
      "m 1",
      "b 3"
    ],
    "correctIndex": 1,
    "explanation": "performance.measure() creates a PerformanceMeasure entry named \"m\" between the two marks. getEntriesByType(\"mark\") returns the two marks created earlier.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst m = process.memoryUsage();\nconsole.log(Object.keys(m).includes(\"rss\"), m.heapTotal >= m.heapUsed);\n```",
    "options": [
      "false true",
      "true false",
      "true true",
      "It throws a TypeError"
    ],
    "correctIndex": 2,
    "explanation": "process.memoryUsage() always includes an rss field reporting resident set size. The total V8 heap is always at least as large as the heap currently in use.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Assuming the script is launched with plain node (no flags), what does this Node.js 20+ script print?\n\n```\nconsole.log(typeof global.gc, typeof globalThis.gc);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "function undefined",
      "object object"
    ],
    "correctIndex": 0,
    "explanation": "The garbage collector helper global.gc is only exposed when Node is started with --expose-gc. Without that flag neither global.gc nor globalThis.gc exists.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Assuming NODE_DEBUG is not set, what does this Node.js 20+ script print?\n\n```\nconst util = require(\"node:util\");\nconst debug = util.debuglog(\"MYAPP\");\nconsole.log(typeof debug, debug(\"hello\"));\n```",
    "options": [
      "object undefined",
      "function string",
      "undefined undefined",
      "function undefined"
    ],
    "correctIndex": 3,
    "explanation": "util.debuglog() always returns a function, but it only writes to stderr when NODE_DEBUG includes the given section name. Calling that function returns undefined.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "debugging",
      "util"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst e = {};\nError.captureStackTrace(e);\nconsole.log(e.stack.startsWith(\"Error\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "It throws a TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Error.captureStackTrace() attaches a formatted stack string to the target object. The stack begins with the Error name and message line, so it starts with \"Error\".",
    "docUrl": "https://nodejs.org/api/errors.html",
    "topics": [
      "debugging",
      "error-handling"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\ntry {\n  JSON.parse(\"nope\");\n} catch (e) {\n  console.log(e instanceof SyntaxError, e.name);\n}\n```",
    "options": [
      "false SyntaxError",
      "true TypeError",
      "true SyntaxError",
      "Nothing is printed"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse() throws a SyntaxError when its input is not valid JSON. The caught error is an instance of SyntaxError whose name property is \"SyntaxError\".",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "What does this Node.js 20+ script print for err instanceof Error and data === undefined?\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(\"/no/such/file/xyz\", (err, data) => {\n  console.log(err instanceof Error, data === undefined);\n});\n```",
    "options": [
      "true undefined",
      "false undefined",
      "true true",
      "It throws synchronously"
    ],
    "correctIndex": 2,
    "explanation": "fs.readFile() reports a missing path through its error-first callback: err is an Error and data is undefined. A bad path does not throw synchronously from the call itself.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "error-handling",
      "fs"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\nr.on(\"data\", c => out += c);\nr.on(\"end\", () => console.log(out));\n```",
    "options": [
      "a",
      "b",
      "ab undefined",
      "ab"
    ],
    "correctIndex": 3,
    "explanation": "In flowing mode the readable emits each string chunk, so the accumulator becomes \"ab\" before the end event fires. Readable.from() iterates the array in order.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { Readable, Writable } = require(\"node:stream\");\nconst { pipeline } = require(\"node:stream/promises\");\nconst chunks = [];\nconst w = new Writable({ write(c, e, cb) { chunks.push(c.toString()); cb(); } });\npipeline(Readable.from([\"x\", \"y\"]), w).then(() => console.log(chunks.join(\"\")));\n```",
    "options": [
      "x",
      "xy",
      "yx",
      "Nothing is printed"
    ],
    "correctIndex": 1,
    "explanation": "stream.promises.pipeline() connects the readable to the writable and resolves once all chunks have been flushed. The writable receives \"x\" then \"y\", which join to \"xy\".",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "What is the exact output order of this Node.js 20+ script?\n\n```\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "tick, promise, sync",
      "sync, promise, tick",
      "sync, tick, promise",
      "promise, tick, sync"
    ],
    "correctIndex": 2,
    "explanation": "Synchronous code runs first, then the nextTick queue is drained before the promise microtask queue. Therefore \"sync\" appears before \"tick\" and \"promise\".",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "What is the exact output order of this Node.js 20+ script?\n\n```\nsetImmediate(() => console.log(\"immediate\"));\nprocess.nextTick(() => console.log(\"tick\"));\nqueueMicrotask(() => console.log(\"micro\"));\n```",
    "options": [
      "tick, micro, immediate",
      "micro, tick, immediate",
      "immediate, tick, micro",
      "tick, immediate, micro"
    ],
    "correctIndex": 0,
    "explanation": "process.nextTick callbacks run before the microtask queue, and both are drained before the event loop reaches the check phase where setImmediate callbacks run.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Which line is guaranteed to be logged first by this Node.js 20+ script?\n\n```\nsetTimeout(() => console.log(\"a\"), 0);\nsetImmediate(() => console.log(\"b\"));\nconsole.log(\"c\");\n```",
    "options": [
      "a",
      "b",
      "a and b tie",
      "Only c is guaranteed to be logged first"
    ],
    "correctIndex": 3,
    "explanation": "The synchronous console.log(\"c\") always runs before any callback. At the top level the relative order of a 0 ms timer and setImmediate is not deterministic.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 501,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 10);\nclearTimeout(id);\nconsole.log(typeof id, id.hasRef());\n```",
    "options": [
      "number true",
      "object true",
      "object false",
      "undefined false"
    ],
    "correctIndex": 1,
    "explanation": "setTimeout() returns a Timeout object, so typeof is \"object\". clearTimeout() cancels the timer but does not unreference the object, so hasRef() remains true.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 502,
    "type": "practical",
    "question": "When saved and run as a script file, what does this Node.js 20+ script print?\n\n```\nconsole.log(process.argv.length >= 2, typeof process.argv[0], typeof process.argv[1]);\n```",
    "options": [
      "true string undefined",
      "false string string",
      "true number string",
      "true string string"
    ],
    "correctIndex": 3,
    "explanation": "process.argv always contains at least the Node executable path and the script path. Both entries are strings when the code is run as a file.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 503,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nprocess.exitCode = 3;\nconsole.log(process.exitCode, typeof process.exitCode);\n```",
    "options": [
      "3 number",
      "3 string",
      "undefined number",
      "0 number"
    ],
    "correctIndex": 0,
    "explanation": "Assigning process.exitCode stores the numeric code the process will use when it exits naturally. Reading it immediately returns the number 3.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 504,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"%s-%d\", \"a\", 5));\n```",
    "options": [
      "%s-%d",
      "a-%d",
      "a-5.0",
      "a-5"
    ],
    "correctIndex": 3,
    "explanation": "util.format() replaces %s with a string and %d with a number using Node formatting rules. The resulting string is \"a-5\".",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 505,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ a: 1 }, { colors: false, depth: 0 }));\n```",
    "options": [
      "{ a: 1 }",
      "[object Object]",
      "\"{ a: 1 }\"",
      "{ a: undefined }"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect() produces a readable representation of the object. With a single primitive property and colors disabled, the output is { a: 1 }.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 506,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst util = require(\"node:util\");\nconst f = util.promisify(cb => cb(null, 42));\nf().then(v => console.log(v));\n```",
    "options": [
      "null",
      "undefined",
      "42",
      "It rejects with an error"
    ],
    "correctIndex": 2,
    "explanation": "util.promisify() wraps a Node-style callback function into one returning a promise. The original callback receives (null, 42), so the promise resolves with 42.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 507,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { createHmac } = require(\"node:crypto\");\nconsole.log(createHmac(\"sha256\", \"key\").update(\"msg\").digest(\"hex\").length);\n```",
    "options": [
      "64",
      "32",
      "40",
      "128"
    ],
    "correctIndex": 0,
    "explanation": "An HMAC-SHA256 digest is 32 bytes, and hexadecimal encoding uses two characters per byte. The printed length is therefore 64.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 508,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { timingSafeEqual } = require(\"node:crypto\");\nconst a = Buffer.from(\"aa\");\nconst b = Buffer.from(\"ab\");\ntry {\n  console.log(timingSafeEqual(a, b));\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "true",
      "undefined",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "timingSafeEqual() throws only when the buffers have different byte lengths. Here both are two bytes, so it compares them and returns false without throwing.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 509,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst os = require(\"node:os\");\nconst n = os.networkInterfaces();\nconsole.log(typeof n, Object.values(n).every(Array.isArray));\n```",
    "options": [
      "object false",
      "object true",
      "array true",
      "string true"
    ],
    "correctIndex": 1,
    "explanation": "os.networkInterfaces() returns an object mapping interface names to arrays of address records. Every value in that object is therefore an array.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 510,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.uptime(), os.uptime() >= 0, os.constants.signals.SIGHUP > 0);\n```",
    "options": [
      "number false true",
      "string true true",
      "number true true",
      "number true false"
    ],
    "correctIndex": 2,
    "explanation": "os.uptime() returns a non-negative number of seconds. Signal numbers live under os.constants.signals, where SIGHUP is a positive integer.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "process"
    ]
  },
  {
    "id": 511,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.on(\"line\", l => console.log(l.toUpperCase()));\ninput.write(\"hi\\n\");\n```",
    "options": [
      "HI",
      "hi",
      "undefined",
      "Nothing is printed"
    ],
    "correctIndex": 0,
    "explanation": "Writing a newline-terminated string into the input stream makes readline emit a \"line\" event with \"hi\". The listener uppercases it and prints HI.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 512,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst tty = require(\"node:tty\");\nconst { Readable } = require(\"node:stream\");\nconst r = new Readable({ read() {} });\nconsole.log(tty.isatty(r), r.isTTY === undefined);\n```",
    "options": [
      "true false",
      "false false",
      "true true",
      "false true"
    ],
    "correctIndex": 3,
    "explanation": "A plain Readable is not a terminal, so tty.isatty() returns false. Unlike a tty.ReadStream, it has no isTTY property, so the strict equality with undefined holds.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "streams"
    ]
  },
  {
    "id": 513,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst f = performance.timerify(function add(a, b) { return a + b; });\nconsole.log(f(2, 3), typeof f);\n```",
    "options": [
      "5 object",
      "5 function",
      "NaN function",
      "undefined function"
    ],
    "correctIndex": 1,
    "explanation": "performance.timerify() returns a wrapped function that records timing while preserving the original return value. Calling it with 2 and 3 returns 5, and typeof is \"function\".",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 514,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nlet obj = { x: 1 };\nconst ref = new WeakRef(obj);\nconsole.log(ref.deref() === obj, typeof FinalizationRegistry);\n```",
    "options": [
      "false function",
      "true object",
      "true function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "While obj is still strongly referenced, WeakRef.prototype.deref() returns that same object. FinalizationRegistry is a built-in constructor, so typeof is \"function\".",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 515,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst util = require(\"node:util\");\nconst o = { [util.inspect.custom]() { return \"SECRET\"; } };\nconsole.log(util.inspect(o));\n```",
    "options": [
      "SECRET",
      "{ [Symbol(nodejs.util.inspect.custom)]: [Function] }",
      "undefined",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect() honours a custom inspection function stored under the util.inspect.custom symbol. Its return value is used verbatim as the inspection string.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 516,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nfunction f() {\n  try { return \"try\"; }\n  finally { return \"finally\"; }\n}\nconsole.log(f());\n```",
    "options": [
      "try",
      "undefined",
      "try finally",
      "finally"
    ],
    "correctIndex": 3,
    "explanation": "A return statement in a finally block overrides a pending return from the try block. Therefore f() returns \"finally\".",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 517,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { Readable } = require(\"node:stream\");\nconsole.log(new Readable({ read() {} }).readableHighWaterMark);\n```",
    "options": [
      "8192",
      "16384",
      "65536",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "For a byte-mode Readable the default highWaterMark is 16 KiB, or 16384 bytes. The readableHighWaterMark property exposes that configured threshold.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 518,
    "type": "practical",
    "question": "What is the exact output order of this Node.js 20+ script?\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(__filename, () => {\n  setTimeout(() => console.log(\"timeout\"), 0);\n  setImmediate(() => console.log(\"immediate\"));\n});\n```",
    "options": [
      "timeout, immediate",
      "Registration order is preserved",
      "immediate, timeout",
      "Only timeout is logged"
    ],
    "correctIndex": 2,
    "explanation": "Inside an I/O callback, setImmediate is scheduled in the check phase of the current loop iteration while a 0 ms timer is only eligible in the next iteration. \"immediate\" therefore prints first.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "event-loop",
      "fs"
    ]
  },
  {
    "id": 519,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst id = setInterval(() => {}, 1000);\nid.unref();\nconsole.log(id.hasRef());\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "It throws a TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Timeout.prototype.unref() removes the timer from the active handle set so it no longer keeps the event loop alive. hasRef() consequently returns false.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 520,
    "type": "practical",
    "question": "What is the exact output order of this Node.js 20+ script?\n\n```\nprocess.on(\"exit\", () => console.log(\"exit\"));\nconsole.log(\"main\");\n```",
    "options": [
      "exit, main",
      "main, exit",
      "Only main",
      "Only exit"
    ],
    "correctIndex": 1,
    "explanation": "The \"exit\" event is emitted only after all synchronous script code has finished. Synchronous logging of \"main\" therefore always happens first.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "event-loop"
    ]
  },
  {
    "id": 521,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.types.isDate(new Date()), util.types.isDate({}));\n```",
    "options": [
      "false true",
      "true undefined",
      "true false",
      "false false"
    ],
    "correctIndex": 2,
    "explanation": "util.types provides type checks that survive cross-realm objects. isDate() returns true for a Date instance and false for a plain object.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 522,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { randomBytes } = require(\"node:crypto\");\nconsole.log(randomBytes(4).length, randomBytes(4).toString(\"hex\").length);\n```",
    "options": [
      "4 4",
      "8 8",
      "4 8",
      "8 16"
    ],
    "correctIndex": 2,
    "explanation": "randomBytes(4) creates a Buffer of four bytes. Hexadecimal encoding uses two characters per byte, producing an eight-character string.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 523,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0, os.freemem() <= os.totalmem());\n```",
    "options": [
      "true true",
      "true false",
      "false true",
      "false false"
    ],
    "correctIndex": 0,
    "explanation": "os.totalmem() reports the total system RAM in bytes and is positive. os.freemem() reports unused RAM, which cannot exceed the total.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 524,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nlet n = 0;\nrequire(\"node:readline\").createInterface({ input, terminal: false }).on(\"line\", () => n++);\ninput.end(\"a\\nb\\nc\\n\");\nsetImmediate(() => console.log(n));\n```",
    "options": [
      "0",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Readline emits one \"line\" event per newline-terminated input line. The input contains three lines, and the queued data has been processed by the time setImmediate runs.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 525,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(-1), typeof tty.ReadStream.prototype.setRawMode);\n```",
    "options": [
      "true function",
      "false function",
      "false undefined",
      "true undefined"
    ],
    "correctIndex": 1,
    "explanation": "An invalid file descriptor such as -1 is not a terminal, so isatty() returns false. tty.ReadStream.prototype defines setRawMode as a function.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 526,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { monitorEventLoopDelay } = require(\"node:perf_hooks\");\nconst h = monitorEventLoopDelay({ resolution: 10 });\nh.enable();\nconsole.log(typeof h.mean, typeof h.disable);\nh.disable();\n```",
    "options": [
      "number false",
      "string function",
      "number function",
      "object function"
    ],
    "correctIndex": 2,
    "explanation": "monitorEventLoopDelay() returns an IntervalHistogram whose mean is a numeric estimate of delay. The histogram exposes enable() and disable() as methods, so typeof h.disable is \"function\".",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 527,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconsole.log(typeof process.memoryUsage.rss(), process.memoryUsage.rss() > 0);\n```",
    "options": [
      "number true",
      "number false",
      "string true",
      "object true"
    ],
    "correctIndex": 0,
    "explanation": "process.memoryUsage.rss() is a lightweight accessor returning the resident set size as a number of bytes. A running process always occupies some memory.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 528,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconsole.log(typeof process.report.getReport, Object.keys(process.report.getReport().header).length > 0);\n```",
    "options": [
      "object true",
      "function false",
      "undefined true",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "process.report.getReport() is a function that produces a structured diagnostic report synchronously. Its header section contains metadata fields such as reportVersion and nodeVersion.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 529,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nprocess.on(\"uncaughtException\", e => console.log(\"caught\", e.message));\nthrow new Error(\"boom\");\nconsole.log(\"after\");\n```",
    "options": [
      "caught boom, then after",
      "caught boom only",
      "after only",
      "An unhandled error always terminates the process"
    ],
    "correctIndex": 1,
    "explanation": "The uncaughtException listener handles the thrown error and logs \"caught boom\". Execution of the current script does not resume after the throw, so \"after\" is never printed.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 530,
    "type": "practical",
    "question": "What does this Node.js 20+ script print?\n\n```\nconst { Transform } = require(\"node:stream\");\nconst t = new Transform({\n  transform(c, e, cb) { cb(null, c.toString().toUpperCase()); }\n});\nt.on(\"data\", d => console.log(d.toString()));\nt.end(\"hi\");\n```",
    "options": [
      "hi",
      "Hi",
      "HI",
      "Nothing is printed"
    ],
    "correctIndex": 2,
    "explanation": "The Transform stream converts each incoming chunk to an uppercase string and pushes it to the readable side. The \"data\" listener therefore receives \"HI\".",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Which statement correctly distinguishes var from let in JavaScript scope?",
    "options": [
      "var is function-scoped and let is block-scoped",
      "var is block-scoped and let is function-scoped",
      "Both are block-scoped in modules",
      "let declarations are hoisted and initialized, var are not"
    ],
    "correctIndex": 0,
    "explanation": "var declarations belong to the enclosing function or module scope, whereas let and const belong to the enclosing block, which limits accidental leakage outside loops and conditionals.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "What does the nullish coalescing operator (??) do differently from logical OR (||)?",
    "options": [
      "?? converts null to an empty string before returning it",
      "?? falls through only for null or undefined, while || falls through for any falsy value such as 0 or an empty string",
      "|| only falls through for null, ?? works for every falsy value",
      "They are identical except for operator precedence"
    ],
    "correctIndex": 1,
    "explanation": "Using ?? preserves legitimate falsy defaults like 0 or \"\" while || would replace them, so ?? is safer for numeric and string defaults.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "When does optional chaining with ?. stop evaluating a chain?",
    "options": [
      "When a value is 0 or false",
      "When a property is not writable",
      "When the value before ?. is null or undefined",
      "Only at the end of an expression statement"
    ],
    "correctIndex": 2,
    "explanation": "Optional chaining short-circuits the rest of the chain to undefined when the base value is null or undefined, preventing a TypeError on deep property access.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals",
      "error-handling"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "What does object destructuring with a default value do when the source property is missing?",
    "options": [
      "It throws a TypeError immediately",
      "It assigns undefined and ignores the default",
      "It creates a property on the source object",
      "It assigns the default value to the new binding"
    ],
    "correctIndex": 3,
    "explanation": "A default in destructuring is used when the extracted value is undefined, letting callers supply fallbacks without extra conditional code.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Which copy made with spread syntax remains shallow?",
    "options": [
      "Spread creates a new outer object but nested objects are still shared references",
      "A nested object inside the copied object gets a deep duplicate",
      "Spread freezes the copied object",
      "Spread converts nested objects to primitives"
    ],
    "correctIndex": 0,
    "explanation": "Spread copies own enumerable properties one level deep, so mutating a nested object through the copy also affects the original nested object.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Which values are falsy in JavaScript besides false and undefined?",
    "options": [
      "Empty arrays and empty objects",
      "0, NaN, an empty string, null, and 0n",
      "The string \"false\" and NaN",
      "Only null and undefined"
    ],
    "correctIndex": 1,
    "explanation": "The falsy set is false, 0, 0n, \"\", null, undefined and NaN; empty arrays and objects are truthy even though they look empty.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "What is the key difference between a Map and a plain object for arbitrary keys?",
    "options": [
      "Objects are faster for symbol keys in every case",
      "Maps cannot store objects as values",
      "Maps can use any value as a key and preserve insertion order without prototype-key collisions",
      "Plain objects preserve insertion order for all string keys, Maps do not"
    ],
    "correctIndex": 2,
    "explanation": "Map keys can be objects, functions or primitives and iteration follows insertion order, while plain objects coerce keys to strings and inherit prototype names such as \"toString\".",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "How do default parameters behave when a caller passes undefined explicitly?",
    "options": [
      "The argument stays undefined and the default is ignored",
      "A TypeError is thrown for the missing value",
      "The default applies only when no argument is passed at all",
      "The default value is used, because undefined triggers it"
    ],
    "correctIndex": 3,
    "explanation": "Default parameters are evaluated when the argument is undefined, whether it was omitted or passed explicitly, which makes defaults a reliable fallback mechanism.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "What does block scoping mean for a let variable declared inside an if block?",
    "options": [
      "It is visible only inside that block and its nested blocks",
      "It is visible throughout the enclosing function",
      "It is hoisted to the top of the module with a value of undefined",
      "It becomes a property of the global object in scripts"
    ],
    "correctIndex": 0,
    "explanation": "let and const are confined to their block, so after the block ends the binding is gone and later references raise a ReferenceError.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Why do arrow functions not have their own this binding?",
    "options": [
      "They always bind this to the global object",
      "They capture this lexically from the surrounding scope instead of receiving a call-site binding",
      "They reject any use of this inside their body",
      "They copy this at all times like Object.freeze"
    ],
    "correctIndex": 1,
    "explanation": "Arrow functions inherit this from the enclosing context, which is why they are convenient in callbacks where the call-site this would otherwise change.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals",
      "callbacks"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "What does Promise.any resolve with when several input promises are given?",
    "options": [
      "It rejects unless every input fulfills",
      "An array of all fulfilled values in input order",
      "The first fulfilled value, rejecting only if every input rejects",
      "The value of the last input to settle"
    ],
    "correctIndex": 2,
    "explanation": "Promise.any succeeds as soon as one input fulfills, which suits fallback strategies across mirrors or sources; it rejects with an AggregateError only when all inputs reject.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "What type of error does Promise.any produce when every input promise rejects?",
    "options": [
      "A TypeError about the iterable",
      "The first rejection reason unchanged",
      "A SyntaxError",
      "AggregateError containing the individual reasons"
    ],
    "correctIndex": 3,
    "explanation": "On total failure Promise.any rejects with an AggregateError whose errors property lists every rejection reason, preserving all failure information.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Can a settled promise change its fulfillment value later?",
    "options": [
      "No, settlement is irreversible and later resolve calls are ignored",
      "Yes, if resolve is called again with a new value",
      "Only rejection can be overwritten",
      "Yes, by calling then with a transforming callback"
    ],
    "correctIndex": 0,
    "explanation": "A promise settles exactly once; subsequent resolve or reject calls have no effect, which makes promises safe to share between consumers.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "What happens if a then handler returns another promise?",
    "options": [
      "The chain rejects with a TypeError",
      "The derived promise adopts that promise and waits for it to settle",
      "The following handlers run immediately with the promise object as the value",
      "The returned promise is discarded and the chain fulfills with undefined"
    ],
    "correctIndex": 1,
    "explanation": "Returning a promise from a handler makes the derived promise follow it, which is what allows sequential asynchronous steps to be chained.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Which statement about unhandled rejections is accurate?",
    "options": [
      "Attaching then without a rejection handler never counts",
      "Rejections can never be considered handled after creation",
      "A rejection is treated as handled only if a rejection handler is attached before the rejection is reported",
      "Only catch blocks inside async functions count as handlers"
    ],
    "correctIndex": 2,
    "explanation": "Any attached rejection handler, such as .catch or a second then argument, marks the rejection handled; without one Node reports an unhandledRejection.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "What does Promise.resolve(x) return when x is already a promise?",
    "options": [
      "It always wraps x in a new promise that fulfills with x itself",
      "It throws a TypeError",
      "It rejects with x as the reason",
      "It returns a promise that follows x rather than fulfilling with the promise object"
    ],
    "correctIndex": 3,
    "explanation": "Promise.resolve adopts thenables, so passing an existing promise yields an equivalent promise following its settlement instead of nesting it.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Why should the executor function of a promise not perform long synchronous work?",
    "options": [
      "It blocks the event loop just like any synchronous code and delays all other work",
      "Executors flush their work to a worker thread automatically",
      "The executor may run only in strict mode",
      "Long executor work loses the resolve function"
    ],
    "correctIndex": 0,
    "explanation": "The executor runs synchronously during construction, so heavy computation there blocks the main thread and stalls timers and I/O regardless of the promise machinery.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "event-loop"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "What does the finally callback receive as its argument?",
    "options": [
      "The fulfillment value",
      "No argument at all",
      "The rejection reason",
      "An event object"
    ],
    "correctIndex": 1,
    "explanation": "finally callbacks take no argument; they run for cleanup and, unless they throw or return a rejected promise, the original settlement passes through unchanged.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "How do multiple then handlers attached to the same promise behave?",
    "options": [
      "Only the first handler runs",
      "Handlers overwrite each other on the same promise",
      "Each handler runs independently as a separate reaction job",
      "Fulfilling twice is required to run both"
    ],
    "correctIndex": 2,
    "explanation": "Attaching then multiple times registers independent reactions, so several consumers can observe one shared promise without consuming it.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "What happens at the end of a chain whose handlers keep returning values?",
    "options": [
      "The original resolved value is delivered unchanged to the last handler",
      "Every step receives undefined after the first",
      "Values are merged into an array automatically",
      "Each step receives the previous fulfillment value and the final value is the last returned value"
    ],
    "correctIndex": 3,
    "explanation": "Promise chaining passes each returned value to the next fulfillment handler, forming a pipeline where the final handler sees the accumulated result.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "What does awaiting a non-promise value inside an async function do?",
    "options": [
      "It wraps the value and resumes on a microtask with that value",
      "It throws a TypeError because only promises can be awaited",
      "It blocks the thread until the value changes",
      "It returns the value synchronously without pausing"
    ],
    "correctIndex": 0,
    "explanation": "await accepts arbitrary values by wrapping them with Promise.resolve, so awaiting a plain value still yields to the microtask queue before resuming.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Why does sequential await in a loop often become a performance bottleneck?",
    "options": [
      "await inside loops is forbidden in modules",
      "Each iteration waits for the previous operation instead of overlapping independent work",
      "Loops disable the microtask queue",
      "Sequential awaits force garbage collection after each step"
    ],
    "correctIndex": 1,
    "explanation": "Awaiting one item at a time serializes work that could overlap; collecting the promises and awaiting them together restores concurrency.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "performance"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "What happens to the caller when an async function awaits a promise that never settles?",
    "options": [
      "The caller is blocked in a busy wait",
      "The async function is garbage collected mid-flight",
      "The returned promise simply stays pending and the function remains suspended",
      "Node force-rejects it after one event loop turn"
    ],
    "correctIndex": 2,
    "explanation": "The async function pauses without holding the thread, and its returned promise pending forever simply never notifies its consumers.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Where can an await expression appear outside an async function in Node.js?",
    "options": [
      "In any CommonJS file at the top level",
      "Only inside a generator function",
      "Inside a classic script element",
      "In an ES module at the top level"
    ],
    "correctIndex": 3,
    "explanation": "Top-level await is permitted in ES modules, letting module initialization await asynchronous setup before the module finishes evaluating.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "es-modules"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "What is the difference between an async arrow function and a regular function returning a promise?",
    "options": [
      "There is none in the type of the returned value or rejection behavior",
      "Async arrows always resolve synchronously",
      "Regular functions cannot return promises",
      "Async arrows cannot throw"
    ],
    "correctIndex": 0,
    "explanation": "Both produce a promise for the returned value and convert synchronous throws into rejections; async merely makes that contract syntactic.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Why is return await sometimes still useful despite warnings against it?",
    "options": [
      "It makes plain values into promises faster",
      "It lets a surrounding try/catch observe rejections from the returned promise",
      "It is required for the function to be async",
      "It prevents the promise from settling"
    ],
    "correctIndex": 1,
    "explanation": "Inside try/catch, return await routes a rejection into the catch block of the same function instead of propagating it to the caller.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "What restricts parallel execution when awaiting inside for...of over an array?",
    "options": [
      "The loop body cannot contain await",
      "for...of automatically parallelizes iterations",
      "Each iteration completes before the next begins, so operations run one after another",
      "Array iterators yield promises only in parallel"
    ],
    "correctIndex": 2,
    "explanation": "A plain for...of loop with await is inherently sequential; using Promise.all over mapped promises is needed for concurrency.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "What does an abandoned awaited rejection do if nobody catches it?",
    "options": [
      "Node silently discards all rejections",
      "It is converted to a fulfilled undefined",
      "It pauses the event loop",
      "It becomes an unhandledRejection on the returned promise"
    ],
    "correctIndex": 3,
    "explanation": "A rejection thrown at an await rejects the async function promise, and if the caller never handles it Node reports an unhandledRejection.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "How does await interact with a thenable that is not a native Promise?",
    "options": [
      "It adopts the thenable by calling its then method",
      "It rejects with a TypeError unless the object is a Promise instance",
      "It ignores thenables entirely",
      "It requires the thenable to also be iterable"
    ],
    "correctIndex": 0,
    "explanation": "await assimilates any thenable through Promise.resolve semantics, so foreign promise-like objects interoperate with async functions.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "What does it mean that an async function runs synchronously up to its first await?",
    "options": [
      "The whole function always completes before returning to the caller",
      "Code before the first await executes immediately when the function is called",
      "await expressions are compiled away entirely",
      "The function cannot be called from a callback"
    ],
    "correctIndex": 1,
    "explanation": "An async function starts executing synchronously and only suspends at the first await, which matters for ordering side effects relative to the caller.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Why is invoking a callback exactly once important in Node.js APIs?",
    "options": [
      "Callbacks may only be invoked from strict mode",
      "Node freezes callbacks after the first call automatically",
      "A second invocation can trigger duplicate writes, double responses or corrupted state",
      "Multiple invocations are harmless because results are cached"
    ],
    "correctIndex": 2,
    "explanation": "Consumers assume a single completion signal, so a guarded once-wrapper prevents rare error paths from completing an operation twice.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "What does it mean for a callback to be a higher-order function argument in asynchronous code?",
    "options": [
      "It receives the error object as its this value",
      "It must be declared with the async keyword",
      "It is stored forever in a global registry",
      "It is called with the operation result instead of being returned"
    ],
    "correctIndex": 3,
    "explanation": "An asynchronous API accepts a function and later invokes it with the outcome, inverting control compared with a blocking return value.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "How does deferring a callback with setImmediate differ from calling it synchronously?",
    "options": [
      "Deferring avoids stack growth and reordering surprises by running after the current phase",
      "Deferred callbacks cannot receive errors",
      "Synchronous callbacks are forbidden by the runtime",
      "Deferring makes the callback run on a worker thread"
    ],
    "correctIndex": 0,
    "explanation": "Scheduling completion asynchronously keeps control flow predictable and prevents deep recursion when callers retry or chain operations.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "What is the zalgo problem in callback-based APIs?",
    "options": [
      "A callback registered twice for the same event",
      "Callbacks that sometimes fire synchronously and sometimes asynchronously, breaking caller assumptions",
      "An error-first callback whose error is a string",
      "A callback that leaks its closure forever"
    ],
    "correctIndex": 1,
    "explanation": "If completion timing is inconsistent, caller code that assumes a callback is async can misbehave, so APIs should consistently defer callbacks.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Why should an error-first callback check the error before using the result?",
    "options": [
      "The result argument may be undefined when an error is present",
      "Error objects block the event loop",
      "Node populates the result only after two callbacks",
      "Results are always strings when an error occurs"
    ],
    "correctIndex": 2,
    "explanation": "On failure the operation yields no meaningful result, so using it unchecked can crash with a secondary TypeError that hides the real error.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "What does promisification change about a callback API for its consumers?",
    "options": [
      "The API must still accept a callback as the last argument",
      "Errors must be thrown synchronously instead of rejected",
      "Multiple callbacks are invoked for batch results",
      "Consumers receive a promise instead of supplying a callback, while errors become rejections"
    ],
    "correctIndex": 3,
    "explanation": "Promisified wrappers translate the error-first callback into promise settlement, enabling await and try/catch instead of nested callbacks.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "promises"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Why is passing an anonymous callback to forEach a poor fit for asynchronous iteration?",
    "options": [
      "Its callback return values are ignored, so async work is not awaited",
      "forEach returns a promise that must be awaited",
      "forEach cannot accept arrow functions",
      "forEach forces synchronous completion of callbacks"
    ],
    "correctIndex": 0,
    "explanation": "Array iteration helpers like forEach ignore returned promises, so async callbacks run fire-and-forget unless the loop is restructured with for...of or Promise.all.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "What does a callback that throws inside an asynchronous API usually become?",
    "options": [
      "A rejected promise returned by the API",
      "An exception propagated by the event loop, not caught by the API caller directly",
      "A value passed to the error argument of the same callback",
      "Silent termination of the callback registry"
    ],
    "correctIndex": 1,
    "explanation": "When Node invokes your callback from its internals, a throw escapes to the event loop as an uncaught exception rather than returning to your call site.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "How can callback naming conventions help readers of Node.js code?",
    "options": [
      "Names signal whether the function is a constructor",
      "Names are purely decorative in callbacks",
      "Error-first parameters named err make the convention visible at a glance",
      "Only functions named callback may receive errors"
    ],
    "correctIndex": 2,
    "explanation": "A conventional (err, result) signature lets readers spot error handling instantly, which matters in deeply nested legacy callback code.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "What is a continuation in callback-style programming?",
    "options": [
      "A loop that repeats until a callback returns",
      "The stack frame kept after a throw",
      "A promise that has already settled",
      "The function invoked to continue the flow once an asynchronous step completes"
    ],
    "correctIndex": 3,
    "explanation": "Each step hands the next step to the current operation as a continuation, which is the mechanism that sequences asynchronous work without a return value.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "What is the purpose of the cause option when constructing an Error in modern Node.js?",
    "options": [
      "It preserves an underlying error that triggered this one",
      "It suppresses the stack trace",
      "It converts the error into a string",
      "It marks the error as a warning"
    ],
    "correctIndex": 0,
    "explanation": "Passing { cause } chains errors so callers can inspect the original failure while catching a higher-level error with context.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Why should errors be handled at the boundary where they can be acted on, rather than swallowed?",
    "options": [
      "Empty catch blocks still log automatically",
      "Silently ignoring failures hides bugs and leaves state inconsistent",
      "Swallowed errors cannot be rethrown later",
      "Node disables empty catch blocks in strict mode"
    ],
    "correctIndex": 1,
    "explanation": "Catching and ignoring an error discards diagnostic information and may leave partial state, whereas handling or rethrowing preserves the failure signal.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "What does Error.captureStackTrace do that a plain throw does not?",
    "options": [
      "It removes the stack from the error",
      "It converts the error to a promise rejection",
      "It captures a stack trace on an arbitrary object without throwing",
      "It delays the throw until the next tick"
    ],
    "correctIndex": 2,
    "explanation": "captureStackTrace attaches a formatted stack to any object, useful for custom error types that want V8-quality traces without value semantics.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "When should a finally block rethrow or return?",
    "options": [
      "Always, to guarantee cleanup runs",
      "Only in async functions",
      "Never, because finally cannot contain return statements",
      "Rarely, because a return in finally overrides any pending return or exception from try"
    ],
    "correctIndex": 3,
    "explanation": "A return or throw inside finally replaces the original outcome, which can silently swallow errors, so finally should usually only clean up.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "What distinguishes a RangeError from a TypeError in JavaScript?",
    "options": [
      "RangeError is for values outside an allowed range, TypeError for invalid types or operations",
      "RangeError only occurs in loops",
      "TypeError is thrown exclusively by the engine",
      "They are identical names for the same class"
    ],
    "correctIndex": 0,
    "explanation": "RangeError signals numeric bounds problems such as invalid array lengths, while TypeError signals operations applied to unsuitable types.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Why is checking err.code preferable to matching err.message text?",
    "options": [
      "Codes are shorter to type",
      "Messages are localized and can change between versions, codes are stable identifiers",
      "Messages are not available on Error objects",
      "Only codes survive serialization in JSON"
    ],
    "correctIndex": 1,
    "explanation": "System errors expose stable codes like ENOENT for programmatic handling, while human-readable messages may be reworded in any release.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "fs"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "What is the risk of a process.on(\"uncaughtException\") handler that simply logs and continues?",
    "options": [
      "None, the process restarts automatically",
      "The handler can only run once",
      "Execution resumes mid-operation with possibly corrupted in-memory state",
      "Node converts the exception into a rejected promise"
    ],
    "correctIndex": 2,
    "explanation": "Docs recommend treating uncaughtException as a last resort: log, clean up and exit, because invariants may already be violated when the handler runs.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "How does throwing a non-Error value affect catch blocks?",
    "options": [
      "JavaScript automatically wraps it in an Error",
      "Throws of primitives are ignored",
      "Only Error instances can be caught",
      "Catch receives the thrown value as-is, so handlers cannot assume .message or .stack exist"
    ],
    "correctIndex": 3,
    "explanation": "Any value can be thrown, so defensive handlers check instanceof Error before reading properties that a string or number throw would not have.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "What should an API do with an error it cannot meaningfully handle locally?",
    "options": [
      "Propagate it to the caller with added context if appropriate",
      "Swallow it and return a default value",
      "Log it and return undefined silently",
      "Convert it to a resolved promise"
    ],
    "correctIndex": 0,
    "explanation": "Propagating errors to a layer that knows how to recover, report or abort keeps failures visible and avoids pretending a failed operation succeeded.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Why can stack traces be expensive in hot error paths?",
    "options": [
      "Errors always trigger a garbage-collection pause",
      "Stack formatting is lazy until accessed in V8, but capturing deep stacks still costs time and memory",
      "Stack traces are copied to disk on every throw",
      "Catching an error disables the event loop"
    ],
    "correctIndex": 1,
    "explanation": "V8 captures stack frames at throw time, so throwing frequently in tight loops adds overhead; using codes or sentinel returns can be cheaper for expected failures.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "performance"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "What does adding --inspect to the node command enable?",
    "options": [
      "It turns on strict mode for all modules",
      "It prints the AST of the entry file",
      "It opens the V8 Inspector protocol so a debugger can attach over WebSocket",
      "It enables the built-in test runner watch mode"
    ],
    "correctIndex": 2,
    "explanation": "--inspect starts the inspector on 127.0.0.1:9229 without pausing, allowing DevTools or an IDE to set breakpoints in running code.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "How does node --trace-warnings help when debugging?",
    "options": [
      "It suppresses all deprecation output",
      "It converts warnings into thrown exceptions automatically",
      "It records warnings into a heap snapshot",
      "It prints a stack trace whenever a process warning is emitted"
    ],
    "correctIndex": 3,
    "explanation": "Warnings such as deprecations or max-listener notices gain stack traces with --trace-warnings, revealing which call site produced them.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "What does the NODE_DEBUG environment variable do?",
    "options": [
      "It enables debug output from Node internals for listed modules, written to stderr",
      "It forces every module into strict mode",
      "It starts a remote debugger automatically",
      "It disables console.log globally"
    ],
    "correctIndex": 0,
    "explanation": "Setting NODE_DEBUG=http,fs surfaces internal libuv and core diagnostics for those subsystems, which is invaluable when isolating runtime-level faults.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "environment-variables"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Why inspect the network or GC logs before assuming application logic is at fault for a slow server?",
    "options": [
      "Application code is never the bottleneck in Node.js",
      "External factors such as event-loop lag and GC pauses mimic logic bugs yet need different fixes",
      "Heap snapshots cannot be opened without a browser",
      "Logs always point to the first line of the entry file"
    ],
    "correctIndex": 1,
    "explanation": "Event-loop delay histograms and heap profiles distinguish CPU saturation, memory pressure and I/O waits, guiding whether to optimize code, add workers or scale processes.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "What is a breakpoint condition useful for?",
    "options": [
      "It deletes the breakpoint after the first hit",
      "It forces the process to exit on hit",
      "It pauses only when a watched expression evaluates truthy at that location",
      "It converts the breakpoint into a logpoint automatically"
    ],
    "correctIndex": 2,
    "explanation": "Conditional breakpoints avoid pausing thousands of times in a loop, firing only for the iteration where internal state actually matches the bug.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "What does stepping over a function call do in a debugger?",
    "options": [
      "It pauses inside the callee at its first line",
      "It removes the function from the call stack",
      "It restarts the process",
      "It executes the call to completion without entering its body"
    ],
    "correctIndex": 3,
    "explanation": "Step-over runs the called function without stopping inside it, which is ideal when the bug is in the caller rather than the callee.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Why is inspecting closure variables in a debugger sometimes necessary?",
    "options": [
      "Lexical variables captured by callbacks cannot be read from source text alone",
      "Closures are invisible to all debuggers by design",
      "Debugger scopes only show global variables",
      "Closure state is stored in a separate heap snapshot file"
    ],
    "correctIndex": 0,
    "explanation": "When a callback misbehaves, its captured variables explain the failure, and the debugger scope view exposes them even though they are not source-accessible.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "What does node --cpu-prof produce?",
    "options": [
      "A heap snapshot of retained objects",
      "A .cpuprofile JSON file describing sampled stack activity",
      "A text log of every function call",
      "A trace of native libuv requests only"
    ],
    "correctIndex": 1,
    "explanation": "The built-in CPU profiler samples stacks periodically, letting you find hot functions in DevTools without external tooling.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "What is the first useful step when a Node.js process starts consuming ever-growing memory?",
    "options": [
      "Increase the heap limit immediately",
      "Restart the process blindly every minute",
      "Capture heap snapshots over time and compare retained objects",
      "Disable garbage collection with a flag"
    ],
    "correctIndex": 2,
    "explanation": "Comparing snapshots reveals which objects accumulate and who retains them, turning a vague leak symptom into a concrete retention path.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "memory-management"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "How does a logpoint differ from a breakpoint?",
    "options": [
      "Logpoints pause execution, breakpoints only log",
      "Logpoints cannot evaluate expressions",
      "Logpoints are only available in browsers",
      "Logpoints print a message without pausing execution"
    ],
    "correctIndex": 3,
    "explanation": "Logpoints emit formatted values at a location without stopping the program, preserving timing while still tracing state.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "logging"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "What does the replacer array form of JSON.stringify control?",
    "options": [
      "Which property names are included, in the listed order",
      "The indentation width of nested objects",
      "Whether keys are sorted alphabetically",
      "The numeric precision of serialized numbers"
    ],
    "correctIndex": 0,
    "explanation": "Passing an array of property names whitelists those properties (applies recursively) and orders them as listed, a handy way to trim payloads.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "What does JSON.stringify do with a BigInt value?",
    "options": [
      "It converts it to a string automatically",
      "It throws a TypeError",
      "It serializes it as a JSON number",
      "It omits it like undefined in objects"
    ],
    "correctIndex": 1,
    "explanation": "JSON has no BigInt representation, so stringify raises a TypeError; APIs must convert BigInts to strings or numbers explicitly.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "How does JSON.stringify treat toJSON methods on objects?",
    "options": [
      "It ignores them and enumerates own properties",
      "It throws unless toJSON is absent",
      "It calls toJSON(key) and serializes the returned value",
      "It treats toJSON as a regular property to include"
    ],
    "correctIndex": 2,
    "explanation": "If an object defines toJSON, stringify delegates serialization to it, which is how Date produces its ISO string.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Which JSON.parse reviver behavior is often used to revive ISO date strings?",
    "options": [
      "Revivers cannot change a value type",
      "Deleting keys that look like dates",
      "Wrapping numbers in strings",
      "Returning new Date(value) for keys whose value matches an ISO pattern"
    ],
    "correctIndex": 3,
    "explanation": "Because JSON has no date type, a reviver that converts matching strings back to Date objects restores rich types after parsing.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "What happens to NaN and Infinity when passed to JSON.stringify?",
    "options": [
      "They serialize as null",
      "They become the strings \"NaN\" and \"Infinity\"",
      "They cause a TypeError",
      "They are omitted from objects and become null in arrays"
    ],
    "correctIndex": 0,
    "explanation": "JSON numbers must be finite, so stringify maps NaN and infinities to null, which can surprise APIs that expect numeric round-trips.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Why does JSON.parse reject trailing commas and single-quoted strings?",
    "options": [
      "They are valid only in strict mode",
      "JSON grammar allows only double-quoted strings and no trailing commas",
      "Node adds them automatically when parsing",
      "Only the reviver can permit them"
    ],
    "correctIndex": 1,
    "explanation": "JSON is a strict subset of JavaScript literal syntax; deviating produces a SyntaxError, unlike lenient JavaScript object literals.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "What does the space argument of JSON.stringify affect?",
    "options": [
      "It trims whitespace from string values",
      "It replaces spaces inside keys",
      "It is indentation (a number of spaces or a string) for pretty-printing",
      "It adds a trailing newline to every line"
    ],
    "correctIndex": 2,
    "explanation": "The third argument indents nested levels for human-readable output; it does not alter the encoded string values themselves.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "How does JSON.stringify handle a circular object graph by default?",
    "options": [
      "It replaces cycles with null",
      "It serializes the cycle once and stops",
      "It ignores properties that close a cycle",
      "It throws a TypeError about circular structure"
    ],
    "correctIndex": 3,
    "explanation": "JSON is a tree format, so a self-referencing object cannot be represented and stringify throws instead of looping forever.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Which statement about duplicate keys in JSON text is true?",
    "options": [
      "The last occurrence wins when parsed into an object",
      "JSON.parse throws on duplicates",
      "All duplicates are merged into an array",
      "Duplicates are preserved as separate properties"
    ],
    "correctIndex": 0,
    "explanation": "Parsing builds a plain object, so a repeated key simply overwrites the earlier value, silently discarding the first.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "What does a reviver returning undefined achieve during JSON.parse?",
    "options": [
      "It replaces the value with null",
      "It deletes that property from the resulting object",
      "It aborts parsing with an exception",
      "It restarts parsing from the root"
    ],
    "correctIndex": 1,
    "explanation": "Returning undefined from a reviver drops the key (or makes every array slot conceptually absent), a way to prune parsed structures.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "How does a named ES module export differ from a default export when importing?",
    "options": [
      "Named imports must match the exported name exactly, default import can use any local name",
      "Named exports are loaded lazily, defaults eagerly",
      "Named imports require curly braces in syntax, defaults do not",
      "Default exports cannot be re-exported"
    ],
    "correctIndex": 2,
    "explanation": "The declaration style signals intent: many named values use braces, while the single default export attaches without matching a name.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "What does re-exporting with export ... from another module achieve?",
    "options": [
      "It copies the module file",
      "It evaluates the target module twice",
      "It hides the original module from the loader",
      "It makes the current module expose bindings originating elsewhere"
    ],
    "correctIndex": 3,
    "explanation": "Barrel modules re-export selected bindings so consumers import from one public surface while implementations stay organized internally.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Why can assigning to an imported binding in an ES module fail in strict module code?",
    "options": [
      "Imported bindings are read-only views of the exporter live values",
      "Modules forbid all assignments",
      "The loader snapshots imports at parse time into constants",
      "Assignments are allowed only inside functions"
    ],
    "correctIndex": 0,
    "explanation": "Imports are live but immutable from the importer side; only the exporting module can reassign its own bindings.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "What happens when two ES modules import each other?",
    "options": [
      "The loader rejects all circular imports",
      "Bindings may be in the temporal dead zone if accessed during initial evaluation",
      "Evaluation order is alphabetical by filename",
      "Each module gets a separate copy of the other exports"
    ],
    "correctIndex": 1,
    "explanation": "Cycles are allowed in ESM, but code that runs during module initialization can touch not-yet-initialized bindings and throw.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "What does import.meta.dirname provide in recent Node.js ESM code?",
    "options": [
      "The protocol of the module URL",
      "A promise resolving to the __dirname equivalent",
      "The directory path of the current module file",
      "The name of the nearest package.json"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.dirname is the modern replacement for deriving paths from import.meta.url with fileURLToPath plus dirname.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Why must Node.js ESM imports of relative files usually include the .js extension?",
    "options": [
      "Extensions are only required on Windows",
      "The loader strips extensions for caching",
      "Bundlers would reject extensionless imports in browsers only",
      "ESM resolution is exact and does not add extensions automatically"
    ],
    "correctIndex": 3,
    "explanation": "Unlike CommonJS probing, ESM treats the specifier as the full path, so a util.js relative file or a directory index target must be spelled out.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "node-modules"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "What does a namespace import (import * as ns) bind?",
    "options": [
      "An immutable module namespace object exposing the module bindings",
      "A mutable plain object copy of all exports",
      "The default export under a generated name",
      "A function that loads the module on demand"
    ],
    "correctIndex": 0,
    "explanation": "Namespace imports group every named export (and default as .default) into one object whose properties reflect the live bindings.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "How does dynamic import() differ from a static import declaration?",
    "options": [
      "Dynamic import is synchronous and returns the namespace directly",
      "Dynamic import can use a computed specifier and returns a promise",
      "Static imports can also be conditional expressions",
      "Dynamic import is only allowed in browsers"
    ],
    "correctIndex": 1,
    "explanation": "Because import() is an expression, specifiers can be built at runtime and loading can be deferred, unlike hoisted static declarations.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "What does the live-binding nature of ESM exports allow an importer to observe?",
    "options": [
      "Only the initial value at import time, frozen forever",
      "Exporter locals that were never exported",
      "A reassignment in the exporter is visible through the imported name",
      "Mutations to a closed-over counter variable that is not exported"
    ],
    "correctIndex": 2,
    "explanation": "Importers reference the exporter binding itself, so exported let updates propagate, in contrast to CommonJS value copies for primitives.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Why is evaluating a module more than once avoided by the ESM loader?",
    "options": [
      "Evaluation is cached in package.json",
      "Only the entry module may contain state",
      "Static imports copy module state per importer",
      "Modules are keyed by resolved URL so re-imports reuse the same instance and state"
    ],
    "correctIndex": 3,
    "explanation": "Singleton-per-URL semantics mean all importers share module state, which is why a module-level counter increments globally across importers.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "What wrapper arguments does Node.js place around every CommonJS module file?",
    "options": [
      "(exports, require, module, __filename, __dirname)",
      "(global, process, Buffer)",
      "(import.meta, exports, require)",
      "(module, dirname, filename)"
    ],
    "correctIndex": 0,
    "explanation": "CommonJS files run inside a function wrapper supplying those five locals, which explains why require, module and __dirname appear without imports.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Why does mutating exports work while reassigning it does not?",
    "options": [
      "require clones the exports object on every call",
      "exports starts as a reference to module.exports, so property changes are seen by importers but rebinding the local is not",
      "Object.freeze is applied to module.exports after loading",
      "The wrapper reassigns module.exports from exports every tick"
    ],
    "correctIndex": 1,
    "explanation": "module.exports is the authoritative value returned by require; exports is merely an alias until someone rebinds it, breaking the alias.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "What does require.cache allow a program to do?",
    "options": [
      "Disable the module cache for security",
      "Store HTTP responses between processes",
      "Inspect or evict loaded modules keyed by resolved filename",
      "Persist modules to disk automatically"
    ],
    "correctIndex": 2,
    "explanation": "Deleting a require.cache entry forces the next require to re-evaluate the file, a trick used in tests and hot-reload tooling.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "How does CommonJS handle a circular require between two modules?",
    "options": [
      "It throws ERR_MODULE_NOT_FOUND",
      "It loads both files twice in parallel",
      "It reorders files alphabetically to break the cycle",
      "It returns the partially populated module.exports of the in-progress module"
    ],
    "correctIndex": 3,
    "explanation": "The cache entry is created before evaluation finishes, so a cycle receives incomplete exports, which is why load order matters in cyclic CommonJS graphs.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "What does module.filename contain in a CommonJS module?",
    "options": [
      "The fully resolved absolute filename of the module",
      "Only the basename without directories",
      "The entry point chosen by package.json main",
      "A file URL string"
    ],
    "correctIndex": 0,
    "explanation": "module.filename is the resolved path used as the cache key, while __filename in the wrapper carries the same value as a local.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Why can a CommonJS module export a function directly?",
    "options": [
      "Exports can only be plain objects",
      "Because module.exports may be any value, including a function or a class",
      "require converts objects into callable values automatically",
      "Only arrow functions can be exported that way"
    ],
    "correctIndex": 1,
    "explanation": "Assigning module.exports = fn replaces the whole exported value, so require returns the callable itself rather than a property bag.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "What happens to module.exports identity when exports.foo is set before module.exports is replaced?",
    "options": [
      "The replacement inherits foo automatically",
      "foo is carried over because both reference one object forever",
      "Replacing module.exports discards the earlier exports properties",
      "Node merges them at require time"
    ],
    "correctIndex": 2,
    "explanation": "Once module.exports points to a new object, the previous exports object (with foo) is orphaned and importers see only the replacement.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "How does the \"exports\" field interplay with require of a package subpath not listed there?",
    "options": [
      "Node falls back to searching node_modules upward",
      "Subpaths load only files ending in .cjs",
      "The main field silently takes over",
      "It is blocked for encapsulated packages, deep imports throw ERR_PACKAGE_PATH_NOT_EXPORTED"
    ],
    "correctIndex": 3,
    "explanation": "An exports map is an allow-list for public subpaths; unlisted deep paths are encapsulation violations rather than resolution failures to probe.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "package-json"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Why is __dirname unavailable in a pure ES module?",
    "options": [
      "The ESM wrapper does not inject CommonJS locals like __dirname and require",
      "ES modules run in browsers where directories do not exist",
      "Node removed __dirname in version 20",
      "__dirname is reserved for TypeScript files"
    ],
    "correctIndex": 0,
    "explanation": "ESM scope has no wrapper locals, so paths are derived from import.meta.url, and require needs createRequire if interoperability is desired.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "What does require.resolve return compared with require?",
    "options": [
      "The module.exports value",
      "The resolved filename string without executing the module",
      "A promise for the filename",
      "The nearest package.json contents"
    ],
    "correctIndex": 1,
    "explanation": "require.resolve performs resolution only, which is useful for locating files that an API needs as paths rather than values.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "What does the \"private\": true field in package.json prevent?",
    "options": [
      "Installation of the package as a dependency",
      "Reading the file by npm scripts",
      "Accidental publishing of the package to a registry",
      "Use of the package name as a scoped name"
    ],
    "correctIndex": 2,
    "explanation": "Marking a package private makes npm publish refuse to upload it, protecting internal applications from accidental release.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "What does the \"engines\" field in package.json communicate?",
    "options": [
      "The bundler configuration for production builds",
      "The test framework to run",
      "The entry points for each environment",
      "Supported Node.js and npm version ranges for the package"
    ],
    "correctIndex": 3,
    "explanation": "engines declares runtime compatibility so tools and CI can warn when the installed Node.js version falls outside the supported range.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "What do conditional exports in package.json allow?",
    "options": [
      "Different entry points depending on conditions like import, require or node",
      "Exports that expire after a time limit",
      "Lazy loading only in development",
      "Exports gated by environment variables"
    ],
    "correctIndex": 0,
    "explanation": "Conditions let one package serve ESM importers, CommonJS require callers and browser builds from the same exports map.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "es-modules"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "What do the \"types\" condition or \"types\" field usually point to?",
    "options": [
      "The compiled JavaScript entry file",
      "TypeScript declaration files describing the public API",
      "The CSS bundle for isomorphic packages",
      "A list of test files"
    ],
    "correctIndex": 1,
    "explanation": "Declaration entry points let TypeScript consumers type-check against a package without reading its implementation files.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "What happens when \"type\": \"commonjs\" is set explicitly?",
    "options": [
      "All files including .mjs become CommonJS",
      "The package cannot be required from ESM",
      ".js files default to CommonJS and .mjs remains ESM",
      "Node ignores the nearest package.json entirely"
    ],
    "correctIndex": 2,
    "explanation": "The type field sets the default interpretation for .js files in that package scope, while explicit .mjs and .cjs extensions always win.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "commonjs"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "What do npm scripts entries like \"prestart\" do when running npm start?",
    "options": [
      "They run only in CI environments",
      "They replace the start script entirely",
      "They are executed in parallel with start",
      "They run automatically before the named script"
    ],
    "correctIndex": 3,
    "explanation": "npm lifecycle pre/post hooks wrap matching commands, so prestart can build assets before the application itself launches.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Why should an application pin exact versions in package-lock.json rather than hand-editing ranges?",
    "options": [
      "Ranges are ignored by npm ci, locked resolved versions guarantee reproducible installs",
      "Lockfiles store source code for offline builds",
      "Hand edits make installs faster",
      "Lockfiles replace package.json at runtime"
    ],
    "correctIndex": 0,
    "explanation": "The lockfile records the exact resolved tree, so npm ci installs identical bits everywhere instead of re-resolving ranges each time.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "What does the \"bin\" field define?",
    "options": [
      "Binary assets bundled into the tarball",
      "Executable files exposed as commands when the package is installed",
      "The default port for servers",
      "A list of native addons to compile"
    ],
    "correctIndex": 1,
    "explanation": "Entries in bin are linked into node_modules/.bin (or globally) as runnable commands pointing at the declared files.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "What is the purpose of the \"files\" allow-list in package.json?",
    "options": [
      "It lists files the test runner may open",
      "It restricts require to those files at runtime",
      "It determines which files npm pack includes in the published tarball",
      "It defines the module resolution search path"
    ],
    "correctIndex": 2,
    "explanation": "A files allow-list keeps published tarballs lean and excludes tests, sources and local scratch from what consumers download.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "What does a \"sideEffects\": false declaration signal to bundlers?",
    "options": [
      "The package has no runtime dependencies",
      "The package is safe to run in a browser",
      "Functions in the package are pure only",
      "Importing it can be tree-shaken because evaluation has no observable side effects"
    ],
    "correctIndex": 3,
    "explanation": "Declaring side-effect-free modules lets bundlers drop unused imports safely, shrinking applications without changing behavior.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "What does npm ci guarantee that npm install does not?",
    "options": [
      "It deletes node_modules and installs exactly from package-lock.json without updating it",
      "It skips devDependencies automatically",
      "It publishes the package after installing",
      "It ignores the lockfile when it is out of sync"
    ],
    "correctIndex": 0,
    "explanation": "npm ci is for clean continuous-integration installs: it fails loudly on lockfile drift instead of silently rewriting it.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "What does installing a package with --save-dev change?",
    "options": [
      "It downloads a development build instead of the release",
      "It records the dependency under devDependencies for development-only tooling",
      "It prevents the package from being required at runtime",
      "It installs globally for the current user"
    ],
    "correctIndex": 1,
    "explanation": "Dev dependencies support tests, bundlers and linters; production installs with --omit=dev skip them, keeping runtime images lean.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "For a caret range ^0.2.3, which version stays within semver caret rules?",
    "options": [
      "0.9.0",
      "1.2.3",
      "0.2.9",
      "0.3.0"
    ],
    "correctIndex": 2,
    "explanation": "Before 1.0.0, caret pins the leftmost non-zero component, so ^0.2.3 allows patch changes only and rejects minor bumps like 0.3.0.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "What does npm audit primarily report?",
    "options": [
      "Unused dependencies in node_modules",
      "Outdated formatting of package.json",
      "Duplicate licenses across packages",
      "Known vulnerabilities in the installed dependency tree with fix guidance"
    ],
    "correctIndex": 3,
    "explanation": "Audit checks installed versions against advisory databases, distinguishing runtime fixes from dev-only findings so teams can prioritize.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "security"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Why does npm prune remove extraneous packages?",
    "options": [
      "It deletes packages not listed in package.json so the tree matches declared dependencies",
      "It removes files older than a month",
      "It compresses node_modules into a tarball",
      "It uninstalls every devDependency"
    ],
    "correctIndex": 0,
    "explanation": "Pruning reconciles the physical tree with the manifest after manual installs or branch switches, preventing phantom dependencies.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "What does an exact version pin like \"1.2.3\" (no operator) prevent?",
    "options": [
      "Using the package on other platforms",
      "Installing any other patch version than 1.2.3",
      "Lockfile generation",
      "Updates from the registry during ci"
    ],
    "correctIndex": 1,
    "explanation": "Bare versions are exact requirements, useful for reproducible deploys of applications though restrictive for libraries.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "What does npm pack do?",
    "options": [
      "It compresses node_modules for caching",
      "It validates the package against the registry",
      "It bundles the project into a tarball respecting the files field, without publishing",
      "It installs the package globally from source"
    ],
    "correctIndex": 2,
    "explanation": "Pack previews exactly what publish would upload, letting maintainers verify tarball contents before release.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Why do libraries prefer caret ranges while applications often prefer lockfile-pinned installs?",
    "options": [
      "Libraries must avoid lockfiles by spec",
      "Applications ignore ranges entirely at runtime",
      "Lockfiles cannot be committed to version control",
      "Ranges float for consumers of libraries, while lockfiles freeze the exact tested tree for apps"
    ],
    "correctIndex": 3,
    "explanation": "A library ships a range and each consumer resolves it, whereas a deployed application should reproduce the exact tree it was tested with.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "deployment"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "What does a tilde range ~1.2.3 allow?",
    "options": [
      "Only 1.2.x patch-level changes",
      "1.3.0 and later minor versions",
      "Any version below 1.2.3",
      "Exactly 1.2.3 with no variation"
    ],
    "correctIndex": 0,
    "explanation": "Tilde permits patch-level updates within the specified minor, a middle ground between exact pins and caret flexibility.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "What is the role of lifecycle scripts like preinstall in npm installs?",
    "options": [
      "They are purely informational and never execute",
      "They run arbitrary commands supplied by dependencies during installation",
      "They run only when publishing",
      "They replace the package.json fields"
    ],
    "correctIndex": 1,
    "explanation": "Dependency lifecycle scripts execute during install, which is why installs should come from trusted sources and why --ignore-scripts exists.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "security"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "How does Node.js resolve a package name that is both a core module alias and installed in node_modules?",
    "options": [
      "node_modules always wins over core modules",
      "Resolution fails with an ambiguity error",
      "Core modules take precedence for names like fs or path, including node: prefixed forms",
      "The nearest package.json type field decides"
    ],
    "correctIndex": 2,
    "explanation": "Built-ins are checked before filesystem lookup, while the node: prefix unambiguously targets a core module even in mixed graphs.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "globals"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "What does a symlinked dependency under node_modules mean for resolution?",
    "options": [
      "It is copied byte-for-byte at install time",
      "Linking disables the exports encapsulation",
      "Symlinks resolve only in ESM",
      "Realpaths are typically preserved by default, deduplication follows the real location"
    ],
    "correctIndex": 3,
    "explanation": "With --preserve-symlinks off (the default), Node resolves realpaths, so linked workspace packages share resolved files like installed ones.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Why can publishing Node API modules benefit from the node: protocol in specifiers?",
    "options": [
      "It guarantees a core module is chosen over a similarly named user package",
      "It shortens URLs in stack traces",
      "It marks imports as external for bundlers",
      "It forces the module to load lazily"
    ],
    "correctIndex": 0,
    "explanation": "The node: prefix removes ambiguity between a built-in and a third-party package of the same name in downstream resolution.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "What is the purpose of a stable public API surface when publishing a Node module?",
    "options": [
      "Internal files are deleted from the tarball",
      "Consumers import through documented entry points rather than internal file paths",
      "Exports maps become unnecessary",
      "Version ranges stop mattering"
    ],
    "correctIndex": 1,
    "explanation": "A curated surface (often via exports) lets maintainers refactor internals without breaking consumers who avoided deep imports.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "package-json"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "How does Node find the nearest package.json type for a .js file?",
    "options": [
      "It uses only the project-root package.json",
      "It checks the entry file directory exclusively",
      "It reads package.json files upward from the file directory until one is found",
      "It requires an explicit .mjs extension on every ESM file"
    ],
    "correctIndex": 2,
    "explanation": "Package scope is determined by walking up directories, so nested packages can even mix module systems inside one repository.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "package-json"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "What does evaluating a module through a symlinked path risk without --preserve-symlinks?",
    "options": [
      "The symlink target is copied into the cache as a second instance",
      "Resolution throws ERR_PACKAGE_PATH_NOT_EXPORTED",
      "Only the entry module can be symlinked",
      "Node resolves the realpath so the module identity follows the target file"
    ],
    "correctIndex": 3,
    "explanation": "Realpath resolution unifies identity of linked files, avoiding duplicate singletons from the same physical module.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Why do monorepo tools link workspace packages into node_modules?",
    "options": [
      "To reuse one resolved copy and update linked sources without reinstalling",
      "To publish packages without a registry",
      "To bypass exports encapsulation rules",
      "To compile native addons automatically"
    ],
    "correctIndex": 0,
    "explanation": "Linked workspaces make cross-package edits live immediately while still exercising normal package resolution and entry points.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "npm"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "What happens when a bare specifier matches a scoped package like @scope/pkg?",
    "options": [
      "The @ is stripped before lookup",
      "Node looks for a directory literally named @scope/pkg under node_modules",
      "Scoped packages resolve only from the global folder",
      "Resolution requires a custom loader"
    ],
    "correctIndex": 1,
    "explanation": "Scoped names map to node_modules/@scope/pkg, where the exports or main entry of that package is then selected.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Why should published modules avoid relying on files outside their exports map?",
    "options": [
      "Node deletes unlisted files at install time",
      "Exports maps are only documentation",
      "Deep paths may be blocked for consumers, breaking undocumented imports after updates",
      "Unlisted files load slower"
    ],
    "correctIndex": 2,
    "explanation": "Encapsulation is a contract: anything not exported can change or disappear, so consumers should use documented entry points only.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "package-json"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "What does the NODE_PATH environment variable historically offer?",
    "options": [
      "The default entry point for the entry script",
      "A faster replacement for package.json exports",
      "A way to disable core modules",
      "An extra list of directories searched for modules after node_modules lookup"
    ],
    "correctIndex": 3,
    "explanation": "NODE_PATH adds fallback search directories for legacy deployments; modern code prefers explicit dependencies and node_modules layout.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "environment-variables"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Which global is specific to a CommonJS module wrapper rather than a true global?",
    "options": [
      "__filename",
      "globalThis",
      "Buffer",
      "setTimeout"
    ],
    "correctIndex": 0,
    "explanation": "__filename and __dirname are wrapper locals per module, whereas globalThis, Buffer and timer functions are reachable from any scope.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "commonjs"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "What distinguishes globalThis from the older global identifier?",
    "options": [
      "globalThis is undefined in modules",
      "globalThis is the standard cross-environment name for the global object",
      "global only exists in browsers",
      "They are entirely unrelated objects"
    ],
    "correctIndex": 1,
    "explanation": "globalThis is the ECMAScript-standard property holding the global object, while global is the Node-specific alias for the same object.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Which value does the global clearInterval function accept?",
    "options": [
      "Only a numeric millisecond delay",
      "A string interval identifier",
      "A Timeout object returned by setInterval",
      "An array of timers"
    ],
    "correctIndex": 2,
    "explanation": "Node timer functions return opaque Timeout objects that the matching clear functions consume, unlike browsers where numbers are returned.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "timers"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "What does assigning a property to globalThis achieve?",
    "options": [
      "It declares a module-scoped variable",
      "It freezes the global object",
      "It is silently ignored in strict mode at top level",
      "It creates a true global binding readable from any module"
    ],
    "correctIndex": 3,
    "explanation": "Properties on the global object are visible everywhere, which is convenient for polyfills but discouraged for application state.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Which global provides byte-oriented data handling without an import in Node.js?",
    "options": [
      "Buffer",
      "URL",
      "TextEncoder",
      "queueMicrotask"
    ],
    "correctIndex": 0,
    "explanation": "Buffer is a Node global subclass of Uint8Array for raw bytes, while URL and TextEncoder are ECMAScript or web-standard globals also present.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "buffers"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Why is relying on implicit globals dangerous in modules?",
    "options": [
      "Implicit globals are always frozen after creation",
      "Assigning undeclared names in strict module code throws a ReferenceError",
      "Globals cannot hold functions",
      "Implicit globals are copied per module"
    ],
    "correctIndex": 1,
    "explanation": "ES modules are strict by default, so creating globals by accident fails loudly instead of silently polluting shared state.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "es-modules"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "What does the global queueMicrotask function schedule?",
    "options": [
      "A macrotask in the timers phase",
      "An I/O completion callback",
      "A microtask that runs after the current synchronous code, before the next macrotask",
      "A worker thread message"
    ],
    "correctIndex": 2,
    "explanation": "queueMicrotask enqueues onto the same microtask queue promises use, making ordering relative to .then callbacks deterministic.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "event-loop"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Which pair correctly identifies the current module file in CommonJS and ESM?",
    "options": [
      "module.filename in both systems",
      "__dirname in ESM; import.meta.dirname in CommonJS",
      "process.argv[1] in both systems",
      "__filename in CommonJS; import.meta.url in ESM"
    ],
    "correctIndex": 3,
    "explanation": "CommonJS exposes __filename directly, while ESM derives the file location from import.meta.url, reflecting the different wrapper models.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "What does typeof globalThis.setTimeout evaluate to in Node.js?",
    "options": [
      "function",
      "undefined",
      "object",
      "number"
    ],
    "correctIndex": 0,
    "explanation": "Timer functions are globals copied onto the global object, so they are ordinary function values reachable through globalThis.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "timers"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Why should libraries avoid mutating globalThis with their own state?",
    "options": [
      "Assignment to globalThis is prohibited by the loader",
      "Globals are per-process shared, collisions between libraries become likely",
      "The global object cannot hold objects",
      "State on globalThis is stored on disk automatically"
    ],
    "correctIndex": 1,
    "explanation": "The global object is shared by every module in the process, so namespaced module state avoids cross-library interference.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "What does process.pid identify?",
    "options": [
      "The parent process identifier",
      "The value of the last exit code",
      "The identifier of the current process assigned by the operating system",
      "The number of loaded modules"
    ],
    "correctIndex": 2,
    "explanation": "pid is the OS process id useful in logs, lock files and signalling the same process from tooling.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "What does process.ppid provide on supported platforms?",
    "options": [
      "A second copy of process.pid",
      "The priority of the process",
      "The port the process listens on",
      "The parent process identifier, or undefined where unsupported"
    ],
    "correctIndex": 3,
    "explanation": "ppid reports the spawning parent process, and is undefined on platforms that do not expose it.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "What is process.execPath?",
    "options": [
      "The absolute path of the Node.js executable running this process",
      "The first user argument",
      "The directory containing the entry script",
      "The current working directory"
    ],
    "correctIndex": 0,
    "explanation": "execPath points at the node binary itself, which lets a process reliably re-spawn the same runtime via child_process.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "child-process"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "What does process.cwd() return?",
    "options": [
      "The directory the script file lives in",
      "The current working directory from which the process was launched relative paths resolve",
      "The home directory of the user",
      "The directory of the nearest package.json"
    ],
    "correctIndex": 1,
    "explanation": "Relative filesystem operations resolve against cwd, not the script location, so servers should not assume files sit beside the code.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "path"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "What does the process \"beforeExit\" event signal?",
    "options": [
      "A signal arrived from the terminal",
      "An unhandled rejection occurred",
      "The event loop has no more scheduled work and the process is about to exit naturally",
      "process.exit was called explicitly"
    ],
    "correctIndex": 2,
    "explanation": "beforeExit fires when the loop drains; handlers may schedule more work to keep the process alive a little longer.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "event-loop"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Which process property contains the operating system platform of the running process?",
    "options": [
      "process.title",
      "process.arch",
      "process.release",
      "process.platform"
    ],
    "correctIndex": 3,
    "explanation": "process.platform reports values like linux, win32 or darwin, distinct from arch (cpu architecture) and title (command name).",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "os"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "What does process.title control?",
    "options": [
      "The name shown for the process in process listings",
      "The HTML title served by http servers",
      "The first line of console output",
      "The package name in error stacks"
    ],
    "correctIndex": 0,
    "explanation": "Assigning process.title changes how the process appears in ps output, handy for distinguishing workers of the same app.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "What does process.hrtime.bigint() provide that Date.now() does not?",
    "options": [
      "Wall-clock calendar time for logs",
      "A monotonic high-resolution duration suitable for precise elapsed measurements",
      "Random identifiers for requests",
      "A promise-based timer"
    ],
    "correctIndex": 1,
    "explanation": "hrtime measures elapsed time with nanosecond bigint precision unaffected by clock adjustments, ideal for benchmarking intervals.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "performance"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "How should a server react to SIGTERM for graceful shutdown?",
    "options": [
      "Ignore it and keep accepting requests",
      "Call process.exit(0) instantly before flushing",
      "Stop accepting work, finish in-flight requests, close resources, then exit",
      "Restart itself automatically"
    ],
    "correctIndex": 2,
    "explanation": "Graceful shutdown drains connections so clients do not see resets, then closes databases and listeners before exiting.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "deployment"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "What does process.memoryUsage().rss represent?",
    "options": [
      "Heap reserved but unused by V8",
      "External buffers only",
      "Array buffers allocated on the web path",
      "Resident set size: memory physically resident for the process"
    ],
    "correctIndex": 3,
    "explanation": "rss approximates the working set in OS terms, complementing heapUsed/heapTotal which describe V8-managed memory.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "memory-management"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "What is true of values stored in process.env?",
    "options": [
      "They are always strings, numbers are coerced on assignment",
      "They can hold Buffers natively",
      "They keep their original JavaScript types per process",
      "Nested objects are serialized automatically as JSON"
    ],
    "correctIndex": 0,
    "explanation": "The OS environment is a string map, so assigning a number stores its string form and secrets or ports must be parsed explicitly.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Why load .env files before application modules read configuration?",
    "options": [
      ".env files are read by the engine automatically on startup",
      "Module top-level reads happen at import time, so dotenv must populate process.env earlier",
      "Environment values are cached by the loader",
      "Configuration files cannot be required after import"
    ],
    "correctIndex": 1,
    "explanation": "Because modules evaluate in import order, configuration libraries are imported first so later modules observe populated variables.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "What does deleting a key from process.env do?",
    "options": [
      "It resets it to an empty string",
      "It restarts the process environment",
      "It removes the variable so reads yield undefined",
      "It is forbidden in strict mode"
    ],
    "correctIndex": 2,
    "explanation": "delete process.env.KEY removes the underlying entry, distinct from assigning undefined which stores the string \"undefined\".",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Why validate environment variables at startup instead of first use?",
    "options": [
      "Validation changes the variable types automatically",
      "Deep code cannot read process.env",
      "Startup validation makes variables immutable",
      "Invalid config then fails fast with a clear error rather than deep in a request handler"
    ],
    "correctIndex": 3,
    "explanation": "Failing fast on missing required settings prevents half-initialized servers and gives operators an actionable error at deploy time.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "What convention do twelve-factor apps use for configuration?",
    "options": [
      "Configuration comes from the environment, code stays identical across deploys",
      "Configuration lives in code constants per environment",
      "Configuration is stored in package.json scripts",
      "Secrets are committed in a default .env template"
    ],
    "correctIndex": 0,
    "explanation": "Reading config from the environment lets one build move between dev, staging and production solely by changing variables.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "What does assigning undefined to a process.env key store?",
    "options": [
      "Nothing, the key is removed",
      "The string \"undefined\"",
      "An empty string",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "Environment values are coerced with String(value), so undefined becomes literal text unless the key is deleted explicitly.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Why should secrets read from the environment never be logged at startup?",
    "options": [
      "process.env values cannot be printed",
      "Logging freezes environment variables",
      "Logs escape to aggregators and persist, leaking credentials beyond the process",
      "Secrets are automatically masked by console"
    ],
    "correctIndex": 2,
    "explanation": "Startup dumps of configuration routinely end up in CI logs and error reports, so only non-sensitive keys should be echoed, if any.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "security",
      "logging"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "How are boolean-like environment flags usually parsed safely?",
    "options": [
      "process.env converts \"true\" to boolean true automatically",
      "Comparing with == true is sufficient",
      "Empty strings mean true by convention",
      "Any non-empty string, including \"false\", is truthy, so parse explicitly against expected values"
    ],
    "correctIndex": 3,
    "explanation": "Because every value is a string, code must compare against literal strings such as \"true\" instead of relying on truthiness.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "What does the PORT convention provide to hosted Node.js apps?",
    "options": [
      "A platform-supplied port the server must listen on instead of a hardcoded one",
      "The internal database port",
      "A random free port chosen by the OS",
      "The port of the admin debugger"
    ],
    "correctIndex": 0,
    "explanation": "Hosting platforms inject PORT so a single artifact can bind wherever the platform routes traffic, defaulting locally as a fallback.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Why might process.env.NODE_ENV=production enable optimizations in libraries?",
    "options": [
      "Node refuses to load devDependencies in production mode",
      "Libraries branch on it to skip development-only checks and verbosity",
      "It switches the module system to ESM",
      "It disables the event loop optimizations"
    ],
    "correctIndex": 1,
    "explanation": "Many frameworks read NODE_ENV to choose minified builds and quieter logging, so deploys set it explicitly rather than relying on defaults.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "What does console.assert(condition, message) do when the condition is false?",
    "options": [
      "It throws an AssertionError and stops execution",
      "It exits the process with code 1",
      "It writes an assertion message to stderr without throwing",
      "It returns false to the caller"
    ],
    "correctIndex": 2,
    "explanation": "console.assert is a diagnostic aid: failures are logged but execution continues, unlike node:assert which throws.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "assert"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "What does console.dir print that console.log may differ on?",
    "options": [
      "Only object keys without values",
      "The object serialized as JSON",
      "Nothing, dir is an alias writing to a file",
      "A formatted inspection honoring util.inspect options such as depth"
    ],
    "correctIndex": 3,
    "explanation": "console.dir delegates to util.inspect with configurable depth and colors, useful for deeply nested state that log truncates.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "util"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "What does console.countReset(label) do for a label never counted?",
    "options": [
      "It warns that the label does not exist in Node.js",
      "It starts the counter at zero silently",
      "It throws a ReferenceError",
      "It creates a counter set to one"
    ],
    "correctIndex": 0,
    "explanation": "Resetting an unknown label emits a warning, helping catch mismatched labels between count and countReset calls.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Which console method writes objects readable by a human with full depth inspection?",
    "options": [
      "console.table",
      "console.dir",
      "console.info",
      "console.debug"
    ],
    "correctIndex": 1,
    "explanation": "console.dir is the explicit inspection entry point, complementing log output formatting for nested structures.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "util"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "What does console.timeLog(label, ...data) emit?",
    "options": [
      "Only the label name to a file",
      "An error if the label exists",
      "A timestamp record for the label plus any extra values, without ending the timer",
      "The measured duration as a number return value"
    ],
    "correctIndex": 2,
    "explanation": "timeLog reports elapsed time so far with optional context while leaving the timer running for a later timeEnd.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "performance"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Why should groups created with console.group be closed with groupEnd?",
    "options": [
      "Groups hold the event loop open while open",
      "The process warns after one group",
      "groupEnd resets all counters",
      "Unclosed groups keep indenting all subsequent output and can mislead log readers"
    ],
    "correctIndex": 3,
    "explanation": "Indentation is cumulative state on the console object, so balancing group and groupEnd keeps unrelated log lines aligned.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "What happens when console.time is called twice with the same label?",
    "options": [
      "It warns that the label already exists and keeps the original start",
      "The second call overwrites the first start time silently",
      "It throws an error",
      "Timers stack and both report at timeEnd"
    ],
    "correctIndex": 0,
    "explanation": "Duplicate labels are warned about so measurements are not silently restarted, and timeEnd still measures from the first call.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Which console methods map to stdout versus stderr for informational versus diagnostic output?",
    "options": [
      "All methods write to stdout in Node.js",
      "log and info to stdout; warn and error to stderr",
      "error to stdout, warn to stderr",
      "debug to a file, others to stdout"
    ],
    "correctIndex": 1,
    "explanation": "Separating streams lets shells redirect normal output while retaining diagnostics, a convention inherited from Unix tools.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "What does console.table render well?",
    "options": [
      "Binary buffers as hex dumps",
      "Stack traces with line numbers",
      "Arrays of objects as aligned columns for quick scanning",
      "Promises and their pending continuations"
    ],
    "correctIndex": 2,
    "explanation": "console.table formats tabular data with headers, making collections of records easier to eyeball than raw inspect output.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Why is console.log formatting with %j useful for debugging objects?",
    "options": [
      "It measures the object size in bytes",
      "It converts the object to a promise",
      "It strips functions and prototypes silently",
      "It prints the object as JSON inlined in the message"
    ],
    "correctIndex": 3,
    "explanation": "The %j placeholder uses JSON.stringify, giving a compact single-line view, though circular structures will throw.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "json"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "What does timer.refresh() do on a Timeout object?",
    "options": [
      "It restarts the timer with its original delay from now",
      "It pauses the timer until refreshed again",
      "It converts a timeout into an interval",
      "It reports milliseconds remaining"
    ],
    "correctIndex": 0,
    "explanation": "refresh re-arms a pending timer, a pattern for idle timeouts that reset whenever activity occurs.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "What does Timeout.ref() do after unref() was called?",
    "options": [
      "Throws because the timer is destroyed",
      "Re-enables the timer to keep the event loop alive by itself",
      "Converts it to an immediate",
      "Clears all other timers"
    ],
    "correctIndex": 1,
    "explanation": "ref marks the timer as loop-keeping again, the inverse of unref, so handles can be toggled as work becomes important.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "What does timers/promises setTimeout resolve with when no value argument is supplied?",
    "options": [
      "The delay in milliseconds",
      "The Timeout object",
      "undefined",
      "A rejected promise"
    ],
    "correctIndex": 2,
    "explanation": "The promise variants resolve after the delay with an optional supplied value, defaulting to undefined.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "What does setInterval do when its callback takes longer than the interval?",
    "options": [
      "It overlaps executions concurrently like worker threads",
      "It throws a RangeError",
      "It switches to a worker thread automatically",
      "It defers later invocations until previous callbacks finish, never overlapping on the main thread"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript callbacks cannot overlap on one thread, so overdue interval ticks bunch up or are effectively delayed until the loop is free.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "What is the maximum delay honored by setTimeout before clamping occurs?",
    "options": [
      "About 2^31 - 1 milliseconds, larger values are clamped to 1",
      "Exactly one hour",
      "There is no maximum in Node.js",
      "1000 milliseconds per spec cap"
    ],
    "correctIndex": 0,
    "explanation": "Delays beyond the 32-bit signed range overflow and are clamped with a warning, so long waits need chained timers.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "How does setImmediate differ from process.nextTick in phase placement?",
    "options": [
      "Both run in the timers phase",
      "nextTick runs immediately after the current operation, setImmediate runs in the check phase",
      "setImmediate runs before microtasks, nextTick after timers",
      "They schedule identical callbacks"
    ],
    "correctIndex": 1,
    "explanation": "The nextTick queue drains between phases, while immediates wait for the check phase, giving different starvation and ordering properties.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "What does the AbortSignal option of timers/promises setTimeout provide?",
    "options": [
      "A way to pause the underlying timer thread",
      "The remaining milliseconds as a number",
      "Automatic cancellation that rejects the promise with an abort error",
      "Conversion of the timeout into an interval"
    ],
    "correctIndex": 2,
    "explanation": "Passing a signal to the promise timer lets AbortController cancel the wait cleanly, rejecting rather than resolving later.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Why can recursive setTimeout be preferred over setInterval for periodic work?",
    "options": [
      "It runs callbacks in parallel",
      "It ignores event-loop blocking",
      "It cannot throw errors",
      "It guarantees no drift accumulation and easy stopping between runs"
    ],
    "correctIndex": 3,
    "explanation": "Scheduling the next run after the previous completes keeps spacing based on completion time and avoids pile-ups under load.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "What does Timeout.hasRef() report?",
    "options": [
      "Whether the timer is currently keeping the event loop alive",
      "Whether the timer callback has run at least once",
      "The number of times refresh was called",
      "Whether the timer was created with setInterval"
    ],
    "correctIndex": 0,
    "explanation": "hasRef reflects the ref/unref state, letting code inspect whether a handle alone keeps the process resident.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "What happens if additional arguments are passed to setTimeout?",
    "options": [
      "They are ignored silently",
      "They are forwarded to the callback when it runs",
      "They must be numbers or it throws",
      "They become timer options"
    ],
    "correctIndex": 1,
    "explanation": "Extra arguments after the delay are passed through to the callback, a legacy convenience avoiding closure creation in simple cases.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "callbacks"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "In which event-loop phase do I/O completion callbacks primarily run?",
    "options": [
      "The check phase",
      "The timers phase",
      "The poll phase",
      "The close callbacks phase"
    ],
    "correctIndex": 2,
    "explanation": "Poll waits for and dispatches I/O completions, so distinguishing poll from check explains why setImmediate inside I/O callbacks wins over a 0ms timeout.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "What happens between each event-loop phase regarding microtasks?",
    "options": [
      "Microtasks accumulate until process exit",
      "Only nextTick callbacks run, promises wait for exit",
      "Microtasks run only in the poll phase",
      "Both promise and nextTick queues drain between phases (nextTick first)"
    ],
    "correctIndex": 3,
    "explanation": "After each callback the runtime exhausts the nextTick queue then the promise queue, keeping async reactions timely between phases.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Why can a self-rescheduling process.nextTick loop starve timers and I/O?",
    "options": [
      "nextTick callbacks monopolize the queue so the loop never advances to later phases",
      "nextTick disables the timers phase permanently",
      "I/O callbacks are converted into microtasks",
      "The process exits when recursion is detected"
    ],
    "correctIndex": 0,
    "explanation": "Because the nextTick queue drains fully before advancing, endless nextTick recursion prevents timers and poll callbacks from ever running.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "What does the event loop do when no handles keep it alive?",
    "options": [
      "It spins forever busy-waiting",
      "It exits the process once all queues drain",
      "It switches to a realtime mode",
      "It forces garbage collection and continues"
    ],
    "correctIndex": 1,
    "explanation": "Node processes run while referenced handles, timers or pending work exist; when none remain the loop stops and the process exits.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "process"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "Where do close callbacks such as socket close handlers execute?",
    "options": [
      "The timers phase",
      "The poll phase",
      "The close callbacks phase",
      "The check phase"
    ],
    "correctIndex": 2,
    "explanation": "The close phase runs teardown callbacks for handles closed earlier, keeping resource cleanup in its own deterministic slot.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "How does a long synchronous computation affect pending timers?",
    "options": [
      "Timers fire concurrently on another thread",
      "Timers are cancelled automatically",
      "The loop preempts the computation at phase boundaries",
      "Expired timers queue up and run late once the stack empties"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript runs cooperatively on one thread, so timers cannot preempt a busy stack and instead fire after it returns.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "What is the pending callbacks phase responsible for?",
    "options": [
      "Executing system-level callbacks deferred from the previous poll",
      "Running user setTimeout callbacks",
      "Dispatching HTTP requests",
      "Collecting garbage"
    ],
    "correctIndex": 0,
    "explanation": "Callbacks postponed by the OS layer run here before poll resumes, preserving an orderly transition between iterations.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "Why does setImmediate inside an I/O callback beat setTimeout(fn, 0)?",
    "options": [
      "Immediates are converted to timers by libuv",
      "The loop is already in poll, so check (immediates) comes before the next timers pass",
      "Timeouts are disabled during I/O",
      "setImmediate callbacks run on worker threads"
    ],
    "correctIndex": 1,
    "explanation": "Phase position explains the ordering: from poll, the next stop is check, whereas a 0ms timer must wait for the next loop iteration timers phase.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "What does blocking the event loop with JSON.stringify of a huge object cause?",
    "options": [
      "Serialization moves to the thread pool automatically",
      "The loop pauses accepting timers but I/O continues",
      "Other requests wait because the main thread is occupied serializing",
      "The object is streamed in chunks by default"
    ],
    "correctIndex": 2,
    "explanation": "CPU-bound synchronous frameworks work, including large stringify calls, stalls every handler sharing the thread until they return.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "json"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "How does queueMicrotask ordering compare with process.nextTick?",
    "options": [
      "queueMicrotask runs before nextTick always",
      "They are the same queue with different names",
      "queueMicrotask runs in the check phase",
      "nextTick callbacks run before promise microtasks, queueMicrotask joins the promise microtask queue"
    ],
    "correctIndex": 3,
    "explanation": "Node prioritizes its nextTick queue ahead of the standard microtask queue, making nextTick earlier but potentially starving.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "What kind of work does libuv move off the main thread?",
    "options": [
      "File system, DNS and other OS operations via its thread pool",
      "JavaScript function execution",
      "Promise reaction callbacks",
      "Garbage collection pauses"
    ],
    "correctIndex": 0,
    "explanation": "libuv dispatches blocking OS calls to a pool so the JavaScript thread stays responsive, then posts completions back to the loop.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "What does the UV_THREADPOOL_SIZE environment variable control?",
    "options": [
      "The number of libuv worker threads, defaulting to 4",
      "The maximum size of the V8 heap",
      "How many promises may be pending",
      "The number of HTTP keep-alive sockets"
    ],
    "correctIndex": 0,
    "explanation": "Thread-pool size bounds concurrent file and DNS operations; raising it helps I/O-bound loads but cannot fix CPU-bound JavaScript.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "environment-variables"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "Which crypto operations may use the libuv thread pool?",
    "options": [
      "None, crypto is always synchronous on the main thread",
      "All hash updates regardless of API style",
      "Asynchronous key generation, signing and hashing variants",
      "Only TLS handshakes"
    ],
    "correctIndex": 2,
    "explanation": "Async crypto APIs offload expensive derivations such as scrypt and PBKDF2 to the pool, while sync variants block intentionally.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "crypto"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Why does a purely CPU-heavy loop not benefit from a larger libuv thread pool?",
    "options": [
      "libuv rejects CPU work explicitly",
      "CPU work automatically moves to workers in libuv",
      "Thread pools are only for DNS",
      "The loop never yields to hand work off, so pool threads stay idle"
    ],
    "correctIndex": 3,
    "explanation": "Synchronous JavaScript occupies the main thread continuously; worker threads or child processes are required to parallelize it.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "worker-threads",
      "performance"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "Which Node operations are performed natively by libuv without the thread pool?",
    "options": [
      "Socket I/O through the OS event mechanism (epoll, kqueue, IOCP)",
      "JSON parsing",
      "Regexp matching",
      "Template literal evaluation"
    ],
    "correctIndex": 0,
    "explanation": "Networking uses OS readiness notifications directly in libuv, whereas filesystem and DNS calls block and therefore need pool threads.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "net"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "What happens when many concurrent fs operations exceed the thread pool?",
    "options": [
      "They fail with EMFILE immediately",
      "Extra operations queue inside libuv until a pool thread frees",
      "They fall back to synchronous execution",
      "Node spawns worker threads automatically"
    ],
    "correctIndex": 1,
    "explanation": "Excess work waits in the libuv queue, which is why throughput saturates and latency grows under heavy parallel file access.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "fs"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "How does libuv notify JavaScript of completed asynchronous work?",
    "options": [
      "Through a signal emitted to the terminal",
      "Via a worker thread message port",
      "By posting completion callbacks back to the event loop poll phase",
      "Through a rejected promise automatically"
    ],
    "correctIndex": 2,
    "explanation": "Completions are delivered as loop callbacks, preserving single-threaded JavaScript semantics while the blocking work ran elsewhere.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "event-loop"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Which symptom suggests thread-pool saturation rather than CPU saturation?",
    "options": [
      "High user CPU on the main thread with low pool utilization",
      "Heap growth without I/O",
      "Timers firing late during a sync loop",
      "Many pending fs or DNS callbacks while the main thread is mostly idle"
    ],
    "correctIndex": 3,
    "explanation": "If fs.readFile calls queue behind a small pool the main thread idles waiting, a pattern distinct from a pegged JavaScript thread.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "debugging"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "What abstraction does libuv provide above epoll, kqueue and IOCP?",
    "options": [
      "A cross-platform event loop and async I/O layer used by Node.js",
      "A replacement for the V8 garbage collector",
      "A bundler for native addons",
      "A memory allocator for Buffers"
    ],
    "correctIndex": 0,
    "explanation": "libuv normalizes operating-system async mechanisms behind one loop API, which Node builds its streams and handles upon.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "Why are dns.resolve calls candidates for thread-pool queuing while dns.lookup may use the OS resolver differently?",
    "options": [
      "lookup never touches the network",
      "resolve performs full DNS protocol queries off-thread, lookup uses getaddrinfo which may also block",
      "resolve is synchronous in the promises API",
      "Both bypass libuv entirely"
    ],
    "correctIndex": 1,
    "explanation": "Classic dns.resolve parses DNS responses itself, whereas lookup delegates to the system resolver, but both can involve blocking work queued by libuv.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "dns"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "What does events.once(emitter, name) return?",
    "options": [
      "A boolean like emit()",
      "The emitter itself for chaining",
      "A promise resolving with the event arguments, or rejecting on an error event",
      "An array of listener counts"
    ],
    "correctIndex": 2,
    "explanation": "events.once bridges event emitters to async/await, rejecting if the emitter raises error first, which simplifies one-shot waits.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "promises"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "What does EventTarget abort via AbortSignal do to listeners?",
    "options": [
      "It pauses all listeners until signaled again",
      "It converts them to once listeners",
      "It replays missed events",
      "It removes listeners registered with that signal when aborted"
    ],
    "correctIndex": 3,
    "explanation": "Passing { signal } to addEventListener ties listener lifetime to an AbortController, a standard cleanup mechanism in web-style APIs.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "How does dispatchEvent differ from EventEmitter.emit?",
    "options": [
      "dispatchEvent takes an Event object and returns whether default was prevented, emit takes a name and arguments",
      "dispatchEvent is asynchronous, emit is synchronous only",
      "emit creates Event objects automatically",
      "They are exact aliases"
    ],
    "correctIndex": 0,
    "explanation": "EventTarget follows the DOM model of typed event objects, whereas Node EventEmitter invokes listeners with arbitrary payload arguments.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "What does listenerCount help diagnose?",
    "options": [
      "The number of promises pending on the emitter",
      "Memory leaks caused by listeners accumulating on long-lived emitters",
      "Whether an event has fired this tick",
      "The size of the event payload queue"
    ],
    "correctIndex": 1,
    "explanation": "Counting listeners per event reveals accidental re-subscription in loops, a common source of duplicate handlers and memory growth.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "memory-management"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "What does passing { once: true } to addEventListener on an EventTarget guarantee?",
    "options": [
      "It runs exactly once per process lifetime",
      "It fires only if dispatched synchronously",
      "The listener is removed after its first invocation",
      "It becomes a promise based handler"
    ],
    "correctIndex": 2,
    "explanation": "The once option auto-removes the handler after first delivery, complementing AbortSignal cleanup for one-shot reactions.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "What does the static EventEmitter.defaultMaxListeners control?",
    "options": [
      "The maximum events per tick",
      "How many emitters a process may create",
      "The payload size allowed per emit",
      "The warning threshold applied to newly created emitters"
    ],
    "correctIndex": 3,
    "explanation": "The default is a process-wide starting threshold (10) for MaxListenersExceeded warnings, adjustable per emitter with setMaxListeners.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "When is the DOM-style EventTarget preferable in Node.js APIs?",
    "options": [
      "When APIs follow web standards, such as streams and fetch signals",
      "For every internal emitter without exception",
      "Only inside worker threads",
      "When arbitrary payload arguments are needed"
    ],
    "correctIndex": 0,
    "explanation": "EventTarget aligns Node APIs with web platform patterns (AbortSignal, streams), while EventEmitter suits arbitrary Node payloads.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "streams"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "What does removing all listeners with removeAllListeners(event) affect?",
    "options": [
      "Listeners on every emitter in the process",
      "Only listeners for that named event on that emitter",
      "Future emit calls permanently for all events",
      "Pending promises derived from the emitter"
    ],
    "correctIndex": 1,
    "explanation": "Scoping removal to one emitter and event prevents teardown of one component from silencing unrelated subscribers.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Why does events.once reject when the emitter emits error before the awaited event?",
    "options": [
      "once converts all events to errors",
      "The emitter is destroyed on error events",
      "Error events are treated as failures of the wait rather than data",
      "Promises cannot resolve with event payloads"
    ],
    "correctIndex": 2,
    "explanation": "Rejecting on error lets await try/catch handle emitter failures uniformly, mirroring how the error event throws without listeners.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "error-handling"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "What is a benefit of EventTarget listener { capture } semantics in Node servers?",
    "options": [
      "It orders listeners by registration timestamp",
      "Capture listeners run on the capture phase of HTTP handling",
      "It deduplicates identical listeners automatically",
      "There is no capture benefit in Node, listeners run in registration order regardless"
    ],
    "correctIndex": 3,
    "explanation": "Node EventTarget largely mirrors DOM registration, but event propagation phases do not apply to server emitters, so capture is mostly inert.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "Why does EventEmitter copy the listener array during emit?",
    "options": [
      "So listeners added or removed during dispatch do not corrupt the in-progress iteration",
      "To sort listeners alphabetically before calling",
      "To convert listeners into promises",
      "Because emit must be asynchronous"
    ],
    "correctIndex": 0,
    "explanation": "SNAPSHOT semantics mean a listener that registers another mid-emit will not see the current event, and removals do not skip neighbours.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "What does the \"newListener\" event announce?",
    "options": [
      "The emitter was constructed",
      "A listener is about to be added for an event, with the event name",
      "A listener was removed",
      "An error listener registered itself"
    ],
    "correctIndex": 1,
    "explanation": "newListener fires before registration (except for itself), letting instrumentation observe subscriptions as they appear.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "What does prependListener change about invocation order?",
    "options": [
      "It runs the listener after all async work",
      "It registers the listener only once globally",
      "It adds the listener at the front so it runs before previously registered ones",
      "It removes existing listeners first"
    ],
    "correctIndex": 2,
    "explanation": "Prepending is for interceptors that must observe events before normal handlers, reversing the default registration order locally.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "When should an emitter listen for its own \"error\" event internally?",
    "options": [
      "Never, error events are reserved for consumers",
      "Only in worker threads",
      "To suppress MaxListeners warnings",
      "When the emitter represents a resource whose failures consumers must handle explicitly"
    ],
    "correctIndex": 3,
    "explanation": "Streams and servers add internal error handling so failures surface to consumers through their APIs rather than crashing on unhandled error events.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "What does emitter.listeners(event) return?",
    "options": [
      "A copy of the registered listener functions for that event",
      "A promise for the listener array",
      "The number of listeners as a string",
      "The event payloads seen so far"
    ],
    "correctIndex": 0,
    "explanation": "listeners() exposes a snapshot array for inspection and counting, though mutating the returned array does not alter registration.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "Why are arrow-function listeners still removable via off() in EventEmitter?",
    "options": [
      "Arrow functions are converted to named functions on registration",
      "Node stores the listener reference, so passing the same function value removes it",
      "off removes by source text matching",
      "Only named functions can be removed with off"
    ],
    "correctIndex": 1,
    "explanation": "Removal is by identity: keeping a reference to the exact function lets off() unregister it, whether it is an arrow or declaration.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "What does specifying setMaxListeners(0) on an emitter do?",
    "options": [
      "Removes all listeners immediately",
      "Sets the limit to one listener",
      "Disables the max-listener warning for that emitter",
      "Rejects further on() calls"
    ],
    "correctIndex": 2,
    "explanation": "Zero means unlimited in Node EventEmitter, useful for emitters designed to fan out widely after auditing the design.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "How do once listeners behave if their event is emitted re-entrantly during their own call?",
    "options": [
      "They run until the emit stack unwinds",
      "They throw a recursion error",
      "They convert to regular listeners",
      "They are removed before invocation, so re-entrant emits do not call them again"
    ],
    "correctIndex": 3,
    "explanation": "once wrappers unregister before calling your function, preventing self-triggered loops when a handler emits the same event again.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "What is a common cause of MaxListenersExceededWarning?",
    "options": [
      "Registering a listener inside a request handler on a shared long-lived emitter",
      "Emitting events too quickly",
      "Using once listeners",
      "Setting a large payload"
    ],
    "correctIndex": 0,
    "explanation": "Per-request subscriptions to a process-wide emitter accumulate handlers, leaking memory and duplicating work for every new request.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "memory-management"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "How can subclassing EventEmitter improve a domain object?",
    "options": [
      "It makes all methods asynchronous automatically",
      "It lets the object publish lifecycle events (ready, saved) that decoupled listeners can observe",
      "It serializes the object to JSON",
      "It replaces the need for callbacks entirely in every case"
    ],
    "correctIndex": 1,
    "explanation": "Extending EventEmitter turns state transitions into observable events, separating producers of changes from consumers reacting to them.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "What is AsyncLocalStorage.getStore() outside any run() context?",
    "options": [
      "The global object",
      "An empty object",
      "undefined",
      "The root async id"
    ],
    "correctIndex": 2,
    "explanation": "Without an active context run, getStore returns undefined, so code must handle the no-context case explicitly.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "How does AsyncLocalStorage propagate context through timers?",
    "options": [
      "Context is lost as soon as a timer fires",
      "Timers share one global store",
      "Context must be re-entered manually after timers",
      "Timers copy the store active when they were created"
    ],
    "correctIndex": 3,
    "explanation": "Async resources capture the context of their creator, so callbacks scheduled inside run() observe the same store when they execute.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "timers"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "What does AsyncHook.enable() do after disable() was called?",
    "options": [
      "It resumes receiving init, before, after and destroy callbacks",
      "It replays missed lifecycle events",
      "It clears all stored contexts",
      "It switches to synchronous hooks only"
    ],
    "correctIndex": 0,
    "explanation": "Hooks are gated by enable/disable; re-enabling resumes notifications for subsequently created async resources.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "What does triggerAsyncId identify in an async hook init callback?",
    "options": [
      "The resource being destroyed",
      "The async resource that caused the new resource to be created",
      "The current timer handle",
      "The worker thread id"
    ],
    "correctIndex": 1,
    "explanation": "The trigger id links parent and child async resources, forming the causal graph diagnostics and context propagation rely on.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "Why is AsyncLocalStorage preferred over a module-level variable for request context?",
    "options": [
      "Module variables cannot hold objects",
      "ALS stores context on disk",
      "Module variables are shared across concurrent requests and race, ALS isolates each async flow",
      "Globals are cleared between timers"
    ],
    "correctIndex": 2,
    "explanation": "Concurrent requests interleave on one thread, so a single global would be overwritten; ALS keeps each logical flow separate.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "http"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "What does the destroy hook signal for an async resource?",
    "options": [
      "The resource will never be GC eligible",
      "A new resource is about to be created with the same id",
      "The execution context switched threads",
      "The resource has been destroyed and its slot is being released"
    ],
    "correctIndex": 3,
    "explanation": "destroy is the final lifecycle notification, letting profilers release per-resource bookkeeping instead of leaking it.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "memory-management"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "What does AsyncResource.runInAsyncScope guarantee?",
    "options": [
      "The callback executes with this resource as the current execution context",
      "The callback runs on a worker thread",
      "The resource is destroyed before the callback returns",
      "Async context is frozen for the process"
    ],
    "correctIndex": 0,
    "explanation": "runInAsyncScope binds the current executionAsyncId to the resource during the callback, which is how custom async primitives restore context.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Why can enabling async hooks for every resource hurt performance?",
    "options": [
      "Hooks disable the thread pool",
      "Hooks add callbacks on resource lifecycles throughout the runtime, adding overhead",
      "Hooks force synchronous I/O",
      "Hooks serialize all promises"
    ],
    "correctIndex": 1,
    "explanation": "Fine-grained lifecycle callbacks for millions of resources cost measurable CPU, so production tracing enables them selectively.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "performance"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "How does AsyncLocalStorage.enterWith differ from run()?",
    "options": [
      "enterWith is synchronous-only and ignores timers",
      "run() modifies global state permanently",
      "enterWith changes context for the remainder of the current async flow without a callback scope",
      "They are identical in every respect"
    ],
    "correctIndex": 2,
    "explanation": "enterWith mutates the current context from that point onward, handy in middleware but riskier than the scoped run() form.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "What does asyncIdSymbol identify in hook callbacks?",
    "options": [
      "A symbol returned to user code for manual tracking",
      "The type string of the resource",
      "The promise rejection reason",
      "The global symbol used by diagnostic channels to tag async ids"
    ],
    "correctIndex": 3,
    "explanation": "asyncHooks symbols tag objects with their async resource identity for internal tooling and diagnostics channels.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "What does vm.compileFunction provide compared with runInContext?",
    "options": [
      "A reusable function compiled from source with explicit parameters and a context",
      "Automatic sandboxing against untrusted code",
      "A promise that resolves when the script finishes",
      "Translation of source into TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "compileFunction parses source once into a callable, avoiding repeated script creation and letting hosts bind microtask or globals behavior.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "What does vm.Script timeout option protect against?",
    "options": [
      "Network calls made by the script",
      "Infinite or very long synchronous execution inside the vm",
      "Asynchronous callbacks scheduled by the script",
      "Memory usage of the host process"
    ],
    "correctIndex": 1,
    "explanation": "A timeout aborts runaway synchronous code in the context, although it does not make vm a security boundary for untrusted code.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "What can a script inside a vm context access by default?",
    "options": [
      "The full host global object including process",
      "Files through an automatic fs global",
      "Only globals explicitly placed on the contextified object, plus language intrinsics",
      "The host require function"
    ],
    "correctIndex": 2,
    "explanation": "A new context gets its own global seeded from the sandbox object, so host powers like require are absent unless deliberately injected.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "Why are vm contexts documented as not a security sandbox?",
    "options": [
      "vm runs code on worker threads",
      "Contexts share the host heap fully",
      "Scripts can always call process.exit",
      "Object intrinsics can be reached through constructor chains to escape the context"
    ],
    "correctIndex": 3,
    "explanation": "Prototype chains connect contexts to host intrinsics, so determined code can escape; vm is for isolation of globals, not untrusted code.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "What does vm.runInThisContext execute?",
    "options": [
      "Code in the current V8 context of the host process",
      "Code in a freshly created empty context",
      "Code inside a worker thread",
      "Code compiled to a native addon"
    ],
    "correctIndex": 0,
    "explanation": "runInThisContext shares the caller context, useful for compiling with vm caching while still operating on host globals.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "What does passing codeGeneration options to a context control?",
    "options": [
      "The optimization level of compiled scripts",
      "Whether eval and new Function are allowed inside the context",
      "Whether scripts may use imports",
      "The size of the context heap"
    ],
    "correctIndex": 1,
    "explanation": "codeGeneration can deny dynamic code generation inside a context or restrict it to strings-only wasm, tightening accidental eval surfaces.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "What does constructing a vm.Script without running it achieve?",
    "options": [
      "It executes the source in a worker",
      "It type-checks the source against the context",
      "It compiles the source for later runInContext calls with cached bytecode",
      "It registers the script as a module"
    ],
    "correctIndex": 2,
    "explanation": "Precompiling a Script separates parse cost from execution, letting hosts reuse compiled code across many context runs.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "performance"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "What does vm.isContext(obj) report?",
    "options": [
      "Whether obj is a promise context",
      "Whether the object is frozen",
      "Whether a script finished running",
      "Whether obj has been contextified as a vm global sandbox"
    ],
    "correctIndex": 3,
    "explanation": "isContext distinguishes plain objects from contextified globals, preventing accidental reuse of non-context objects as sandboxes.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "How do microtaskMode options affect vm contexts?",
    "options": [
      "They select whether promise microtasks run automatically with context changes or manually",
      "They change the number of worker threads",
      "They disable timers inside the context",
      "They encrypt compiled scripts"
    ],
    "correctIndex": 0,
    "explanation": "microtaskMode \"afterEvaluate\" runs queued microtasks when a script finishes, mirroring normal execution more closely than manual modes.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "event-loop"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "What is a legitimate use of vm in Node.js applications?",
    "options": [
      "Executing arbitrary user uploads with guaranteed containment",
      "Running templating or plugin code with separated globals and controlled intrinsics",
      "Replacing child processes for untrusted code",
      "Offloading CPU work to parallel threads"
    ],
    "correctIndex": 1,
    "explanation": "vm suits trusted or semi-trusted code that needs global isolation, such as bundlers and template engines, not hostile code containment.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "What does starting the REPL with node --interactive mainly provide?",
    "options": [
      "A local web server for debugging",
      "Automatic reloading on file changes",
      "An interactive prompt for evaluating expressions in a persistent context",
      "A built-in test watcher"
    ],
    "correctIndex": 2,
    "explanation": "The REPL evaluates statements interactively, preserving bindings between lines, which makes it a quick probe for runtime state.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl",
      "debugging"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "What does the .load filename REPL command do?",
    "options": [
      "It downloads a module from the registry",
      "It saves the session history to a file",
      "It restarts Node with that entry file",
      "It evaluates the contents of a file in the REPL context"
    ],
    "correctIndex": 3,
    "explanation": ".load runs a script file line-oriented in the shared context, useful for reproducing setup steps interactively.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "What does the .save filename REPL command do?",
    "options": [
      "It writes the entered session history to a file",
      "It snapshots the heap to disk",
      "It saves all module variables permanently",
      "It persists the REPL to a background process"
    ],
    "correctIndex": 0,
    "explanation": ".save captures the lines evaluated so far, letting an exploratory session become a reusable script.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "How can repl.start options customize an embedded REPL?",
    "options": [
      "Only the prompt string can be changed",
      "Via prompt, input, output, terminal and evaluator options",
      "Via package.json repl fields exclusively",
      "Options are ignored in Node 20"
    ],
    "correctIndex": 1,
    "explanation": "repl.start accepts streams and formatting options, so tools can embed a console over sockets or pipes.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "What does defining a custom dot command with replServer.defineCommand achieve?",
    "options": [
      "It registers a new npm script",
      "It creates a shell alias on the host",
      "It adds a new .command handled by your function inside the REPL",
      "It adds a global function to every module"
    ],
    "correctIndex": 2,
    "explanation": "defineCommand extends the interactive vocabulary, for example .inspect to dump application state on demand.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Why does the REPL underscore variable _ update after each evaluation?",
    "options": [
      "It is the name of the current file",
      "It counts evaluated statements",
      "It stores the last error thrown",
      "It always holds the result of the last evaluated expression"
    ],
    "correctIndex": 3,
    "explanation": "_ is a convenience binding updated per evaluation, echoing shell history variables for quick follow-up expressions.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "What does repl.setBuiltinModules or context additions in a custom REPL allow?",
    "options": [
      "Predefined variables are placed in the REPL context for immediate use",
      "Builtin modules are removed from the binary",
      "All future requires return the context object",
      "The prompt becomes a function"
    ],
    "correctIndex": 0,
    "explanation": "Seeding the context (for example with an app object) makes interactive debugging of a live system practical.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl",
      "debugging"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "What does the .exit command do in the REPL?",
    "options": [
      "It throws an exception into the session",
      "It exits the REPL, and the process if it is the main loop",
      "It clears the evaluation context",
      "It saves history and restarts"
    ],
    "correctIndex": 1,
    "explanation": ".exit closes the server; for the default terminal REPL that also ends the Node process.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "How does tab completion in the REPL help exploratory debugging?",
    "options": [
      "It completes npm package names automatically",
      "It downloads documentation for symbols",
      "It offers property names based on evaluated objects",
      "It executes the first suggested expression"
    ],
    "correctIndex": 2,
    "explanation": "Completion inspects live objects to suggest properties, speeding up probing unknown shapes without a reference.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Why are REPL-defined let bindings not always reassignable across inputs?",
    "options": [
      "The REPL freezes all bindings after creation",
      "REPL variables are stored on disk and locked",
      "let is converted to const in the REPL",
      "Each REPL input evaluates in a shared context but lexical redeclaration rules still apply per evaluation unit"
    ],
    "correctIndex": 3,
    "explanation": "Redeclaring a let name in a later REPL line can throw because the context retains the earlier lexical declaration, mimicking module scope rules.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "What does util.callbackify do?",
    "options": [
      "It converts a promise-returning function into an error-first callback function",
      "It wraps callbacks into promises",
      "It memoizes callback results",
      "It converts synchronous functions to async"
    ],
    "correctIndex": 0,
    "explanation": "callbackify is the inverse of promisify, letting promise-based implementations serve legacy callback consumers.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "callbacks"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "What does util.deprecate(fn, message) produce?",
    "options": [
      "A removed function that throws LegacyError",
      "A wrapped function that emits a deprecation warning on first use",
      "Documentation comments for the function",
      "A promise rejecting with the message"
    ],
    "correctIndex": 1,
    "explanation": "deprecate wraps APIs so callers learn they are obsolete while the old behavior still works during a transition period.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "What does util.isDeepStrictEqual improve over assert.deepStrictEqual for comparisons?",
    "options": [
      "It compares functions by source text",
      "It ignores prototypes completely",
      "It returns a boolean instead of throwing on mismatch",
      "It serializes objects to JSON first"
    ],
    "correctIndex": 2,
    "explanation": "isDeepStrictEqual powers assert internally but reports boolean outcomes, handy for predicates and custom diagnostics.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "assert"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "What does the util.types.isProxy predicate detect?",
    "options": [
      "Whether a value is a network proxy configuration",
      "Whether an object has a prototype chain",
      "Whether a function was wrapped by util.promisify",
      "Whether a value is a Proxy created with the Proxy constructor"
    ],
    "correctIndex": 3,
    "explanation": "types predicates introspect internal classes reliably, including detecting Proxy wrappers that typeof cannot identify.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "What does util.inspect with { depth: null } request?",
    "options": [
      "Unlimited depth inspection of nested objects",
      "No properties at all",
      "Depth measured in promise ticks",
      "A JSON representation instead"
    ],
    "correctIndex": 0,
    "explanation": "depth null removes the default truncation so fully nested structures print, at the cost of potentially huge output.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "console"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "What does util.getSystemErrorName(code) map?",
    "options": [
      "HTTP status codes to reason phrases",
      "Numeric errno values to their symbolic names like ENOENT",
      "Module names to file paths",
      "Signal numbers to handler functions"
    ],
    "correctIndex": 1,
    "explanation": "System error names translate raw errno codes from libuv into the string codes JavaScript code branches on.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "error-handling"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "Why is util.format preferred over manual concatenation for debug strings?",
    "options": [
      "It encrypts the output string",
      "It always writes to stderr",
      "It handles placeholders, extra arguments and object inspection consistently",
      "It returns a Buffer instead of a string"
    ],
    "correctIndex": 2,
    "explanation": "format applies printf-style substitution and appends surplus arguments inspected, reducing ad-hoc string bugs in logging code.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "logging"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "What does util.types.isAnyArrayBuffer distinguish that instanceof might miss?",
    "options": [
      "Typed arrays from regular arrays",
      "Primitive strings from String objects",
      "Functions from arrow functions",
      "SharedArrayBuffer from ArrayBuffer across contexts"
    ],
    "correctIndex": 3,
    "explanation": "Internal type predicates recognize built-in objects even when created in another realm, where instanceof checks can fail.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "worker-threads"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "What does util.promisify do with a custom promisify symbol on a function?",
    "options": [
      "It prefers the implementation provided under util.promisify.custom",
      "It throws because custom hooks are forbidden",
      "It ignores callbacks and rejects",
      "It calls the function twice"
    ],
    "correctIndex": 0,
    "explanation": "Libraries can expose a native promise version via the custom symbol so promisify uses it directly instead of wrapping callbacks.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "callbacks"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "What does util.log provide in modern Node.js?",
    "options": [
      "Structured JSON log shipping",
      "A timestamped line written to stdout, inherited from legacy debugging helpers",
      "A replacement for console.error",
      "File rotation for log archives"
    ],
    "correctIndex": 1,
    "explanation": "util.log prefixes messages with a timestamp and writes to stdout; most modern code still prefers console or a logging library.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "logging"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "What does stream.pipeline do when one stream in the chain errors?",
    "options": [
      "It pauses forever waiting for more data",
      "It retries the failed stream automatically",
      "It destroys all streams in the pipeline and reports the error to its callback or promise",
      "It logs the error and continues with other streams"
    ],
    "correctIndex": 2,
    "explanation": "pipeline wires error propagation and cleanup, replacing manual pipe chains that leak half-open streams on failure.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "error-handling"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "What does readable.push(null) signal in a custom Readable?",
    "options": [
      "An empty chunk that should be delivered downstream",
      "A pause request to the consumer",
      "Destruction of the stream",
      "End of data, no more chunks will be produced"
    ],
    "correctIndex": 3,
    "explanation": "Pushing null marks EOF, triggering end events downstream after buffered chunks flush.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "What does a Duplex stream allow that a Transform does not emphasize?",
    "options": [
      "Reading and writing simultaneously on one socket-like handle",
      "Independent readable and writable sides that are not required to transform data in lockstep",
      "Automatic backpressure without a writable side",
      "Sync-only operation"
    ],
    "correctIndex": 0,
    "explanation": "Duplex models sockets where both directions flow independently, whereas Transform ties output chunks to input transformation.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "net"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "What does readable.pipe(destination, { end: false }) change?",
    "options": [
      "Data bypasses destination transform logic",
      "Destination is not ended automatically when the source ends",
      "The source is destroyed on completion",
      "Backpressure is disabled entirely"
    ],
    "correctIndex": 1,
    "explanation": "The end:false option lets a readable feed a destination that should stay open for more sources or manual closure.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "What does stream.finished(stream, callback) report?",
    "options": [
      "Only successful completion, never errors",
      "The number of chunks processed",
      "When a stream is no longer readable, writable or has errored, invoking the callback once",
      "Whether the stream was paused"
    ],
    "correctIndex": 2,
    "explanation": "finished normalizes end, finish, close and error into a single completion signal for arbitrary stream-like objects.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "How does paused mode differ from flowing mode on a Readable?",
    "options": [
      "Paused mode disables buffering",
      "Flowing mode requires a pipe destination",
      "Paused streams cannot be awaited",
      "Paused mode pulls data via read() on demand, flowing mode emits data events as available"
    ],
    "correctIndex": 3,
    "explanation": "Attaching a data listener switches to flowing; without one, consumers explicitly read chunks and control pace.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "What does writable.cork() temporarily do?",
    "options": [
      "It buffers writes without flushing until uncork() is called",
      "It destroys the writable",
      "It converts the stream to a readable",
      "It pauses the readable side of a duplex"
    ],
    "correctIndex": 0,
    "explanation": "Corking batches many small writes into fewer underlying operations, a Nagle-like optimization for bursts of synchronous writes.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "What does the objectMode option change for a stream?",
    "options": [
      "The stream encodes everything as JSON automatically",
      "Chunks are arbitrary JavaScript values instead of Buffers or strings",
      "Backpressure is disabled",
      "Chunks are streamed over a worker port"
    ],
    "correctIndex": 1,
    "explanation": "Object-mode streams pass whole objects between stages, suitable for record pipelines rather than byte processing.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "Why should error listeners be attached to every stream in a pipeline built with pipe?",
    "options": [
      "Error listeners slow the pipeline measurably",
      "Only Transform streams emit errors",
      "pipe does not forward errors, an unhandled error on any stage can crash the process",
      "Errors are duplicated to all stages automatically"
    ],
    "correctIndex": 2,
    "explanation": "Manual pipe leaves each stream responsible for its own errors, which is why pipeline() exists to centralize propagation and cleanup.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "error-handling"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "What does readable.readableFlowing report?",
    "options": [
      "The number of buffered bytes",
      "Whether the stream is object mode",
      "The highWaterMark value",
      "null when paused by explicit read calls, true when flowing, false when paused by backpressure"
    ],
    "correctIndex": 3,
    "explanation": "readableFlowing distinguishes explicit pausing from consumer-ready flowing and backpressure-paused states.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "What does Buffer.poolSize control?",
    "options": [
      "The size of the shared allocation pool for small Buffers (8 KiB by default)",
      "The maximum number of connected sockets",
      "How many Buffers may exist at once",
      "The HTTP agent pool size"
    ],
    "correctIndex": 0,
    "explanation": "Small allocations are sliced from a pooled slab for efficiency, so poolSize tunes that slab without affecting semantics.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "Why is Buffer.allocUnsafe(Slow?) avoided unless the whole buffer is overwritten?",
    "options": [
      "It runs slower than alloc in all cases",
      "It may expose stale memory from previous data if any bytes are left uninitialized",
      "It cannot be used with subarray",
      "It disables UTF-8 decoding"
    ],
    "correctIndex": 1,
    "explanation": "Uninitialized memory is a security and correctness hazard; allocUnsafe is a performance tool only when every byte is immediately written.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "security"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "What does buf.includes(value) test?",
    "options": [
      "Whether a key exists in a plain object",
      "Whether the buffer is a subarray of its pool",
      "Whether the buffer contains the given bytes, string, number or another Buffer",
      "Whether the buffer length exceeds a limit"
    ],
    "correctIndex": 2,
    "explanation": "includes performs subsequence search over byte contents, with an optional encoding and byte offset.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "What does Buffer.compare return for lexicographically greater bytes?",
    "options": [
      "0",
      "-1",
      "undefined",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "compare returns -1, 0 or 1 mirroring lexicographic byte order, making it usable as an Array.sort comparator.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "How does buf.swap16() differ from typical Buffer reads?",
    "options": [
      "It swaps byte order of each 16-bit integer in place for endianness conversion",
      "It reverses the entire buffer",
      "It sorts bytes ascending",
      "It converts hex encoding to bytes"
    ],
    "correctIndex": 0,
    "explanation": "swap16/32/64 perform in-place endianness transforms, essential when interpreting network-order binary protocols.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "What does Buffer.from(arrayBuffer, byteOffset, length) create?",
    "options": [
      "A deep copy of the ArrayBuffer bytes",
      "A view sharing memory with the supplied ArrayBuffer",
      "A pool allocation unrelated to the input",
      "A string encoded buffer"
    ],
    "correctIndex": 1,
    "explanation": "Wrapping an ArrayBuffer creates a shared view, so mutations are visible through both the Buffer and the underlying buffer.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "What does buf.copy(target, targetStart) return?",
    "options": [
      "The leftover bytes in the source",
      "A promise for the copy completion",
      "The number of bytes copied",
      "The target buffer itself"
    ],
    "correctIndex": 2,
    "explanation": "copy performs a bounded memcpy into the target and reports how many bytes fit, respecting both lengths and offsets.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "Why can Buffer.prototype.fill throw a RangeError?",
    "options": [
      "When filling with a multi-byte string without encoding",
      "When the buffer is pooled",
      "When value is a number above 255 after coercion",
      "When start or end offsets fall outside the buffer bounds"
    ],
    "correctIndex": 3,
    "explanation": "fill respects bounds checking like other indexed writes; out-of-range offsets signal programmer error rather than silent truncation.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "What does buf.equals(other) require to return true?",
    "options": [
      "Identical bytes and identical length, compared safely",
      "The same underlying ArrayBuffer object",
      "Equal string coercions",
      "Both buffers to be pool allocations"
    ],
    "correctIndex": 0,
    "explanation": "equals compares content byte-for-byte, so distinct allocations with the same bytes compare equal.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "What is the purpose of slowBuffer in legacy contexts?",
    "options": [
      "A faster encoding path than Buffer.from",
      "An unpooled allocation for buffers larger than Buffer.poolSize or slices needing dedicated slabs",
      "A shared cache for decoded strings",
      "A deprecated alias for allocUnsafe strictly"
    ],
    "correctIndex": 1,
    "explanation": "Large or long-lived buffers skip the pool to avoid pinning the whole slab, trading allocation cost for memory efficiency.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "performance"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "What does fs.createReadStream do when the file does not exist?",
    "options": [
      "It throws synchronously at creation time",
      "It silently produces an empty stream",
      "It emits an error event asynchronously when opened",
      "It retries until the file appears"
    ],
    "correctIndex": 2,
    "explanation": "Stream creation is lazy, so ENOENT surfaces as an error event once the open is attempted, which pipeline users must handle.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "streams"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "What does fs.appendFile do differently from writeFile with flag \"a\"?",
    "options": [
      "writeFile with \"a\" truncates before appending",
      "appendFile requires the file to exist",
      "appendFile always writes at offset zero",
      "appendFile creates the file if missing and appends without truncating, similar in effect"
    ],
    "correctIndex": 3,
    "explanation": "Both append safely for typical use; appendFile is the dedicated async convenience that encodes data and closes after writing.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "What does fs.opendir return that readdir does not emphasize?",
    "options": [
      "A Dir handle for incremental reading with async iteration",
      "File contents as a string",
      "Watch events for the directory",
      "Hard links to contained files"
    ],
    "correctIndex": 0,
    "explanation": "opendir exposes a cursor over entries for large directories, avoiding loading every name into memory at once.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "What do fs flags like \"wx\" guarantee?",
    "options": [
      "The file is truncated and made writable-only",
      "The file must not exist, and creation fails if it does",
      "Reads succeed even on write-only handles",
      "The file is opened in append mode with exclusivity"
    ],
    "correctIndex": 1,
    "explanation": "The x modifier makes open exclusive, a race-free way to claim a filename such as a lock or output artifact.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "What does fs.promises.cp offer over manual recursive copying?",
    "options": [
      "Automatic compression of copied files",
      "Rollback on partial failures by default",
      "Built-in recursive copy with options for dereferencing symlinks and preserving timestamps",
      "Network transfer between hosts"
    ],
    "correctIndex": 2,
    "explanation": "cp handles directory trees and metadata options in one call, replacing error-prone hand-rolled recursion.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "Why use atomic writes (write temp file, then rename) for important files?",
    "options": [
      "Temp files compress better",
      "Rename preserves file permissions automatically",
      "It avoids fsync entirely",
      "Rename is atomic on the same filesystem, so readers never see a half-written file"
    ],
    "correctIndex": 3,
    "explanation": "Write-to-temp plus rename gives all-or-nothing visibility, protecting against crashes mid-write corrupting the target.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "security"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "What does fs.statSync().isDirectory() allow callers to branch on?",
    "options": [
      "Whether the path refers to a directory rather than a file or other type",
      "Whether permissions allow reading",
      "How many entries the directory contains",
      "Whether the path is a symlink"
    ],
    "correctIndex": 0,
    "explanation": "Stats predicates classify filesystem objects, letting code choose recursion, streaming or error paths appropriately.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "What does the encoding option change for fs.readFile?",
    "options": [
      "It changes the on-disk encoding of the file",
      "It resolves with a decoded string instead of a Buffer",
      "It enables streaming instead of loading fully",
      "It compresses the returned data"
    ],
    "correctIndex": 1,
    "explanation": "Passing an encoding triggers decoding after reading, a convenience when callers want text directly.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "encoding"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "What does fs.mkdtemp create?",
    "options": [
      "A deleted-on-close in-memory directory",
      "A symlink to the system temp folder",
      "A uniquely named temporary directory with a supplied prefix",
      "A file handle for the temp directory"
    ],
    "correctIndex": 2,
    "explanation": "mkdtemp generates collision-free temp directories, safer than guessing names for concurrent jobs.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "What is the purpose of fs.fsync so-called durability guarantees?",
    "options": [
      "It encrypts the file at rest",
      "It locks the file against other processes",
      "It compresses writes into one syscall",
      "It flushes file data to storage before returning, surviving OS crashes better"
    ],
    "correctIndex": 3,
    "explanation": "fsync asks the OS to persist dirty pages, narrowing the window where a crash loses recently acknowledged data.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "deployment"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "What does path.normalize do to redundant separators and dot segments?",
    "options": [
      "It collapses them while preserving a relative or absolute nature",
      "It makes the path absolute using cwd",
      "It resolves symlinks to real paths",
      "It strips the extension"
    ],
    "correctIndex": 0,
    "explanation": "normalize cleans lexical redundancies like // and ./ without touching the filesystem or anchoring the path.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "What does path.relative(from, to) compute?",
    "options": [
      "The absolute form of both arguments",
      "A relative path from the first directory to the second target",
      "Whether the two paths are equal",
      "The common prefix directory"
    ],
    "correctIndex": 1,
    "explanation": "relative derives the ../ steps needed to travel from one location to another, useful for generating links between files.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "What does path.isAbsolute check?",
    "options": [
      "Whether the file exists on disk",
      "Whether the path contains no dot segments",
      "Whether the path begins with a root separator for the platform",
      "Whether all parents are readable"
    ],
    "correctIndex": 2,
    "explanation": "isAbsolute is a lexical test of rootedness, deciding whether resolve should anchor at cwd or keep the path as given.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "How does path.parse decompose a file path?",
    "options": [
      "Into drive, volume and mount points per OS",
      "Into segments plus permission bits",
      "Into URL protocol, host and pathname",
      "Into root, dir, base, ext and name components"
    ],
    "correctIndex": 3,
    "explanation": "parse splits a path into structured fields, making extensions and directory handling explicit instead of string slicing.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "Why prefer path.join over manual string concatenation with separators?",
    "options": [
      "join uses the platform separator and normalizes segments, removing OS-specific bugs",
      "join guarantees absolute results",
      "join preserves trailing slashes exactly",
      "join resolves symlinks while concatenating"
    ],
    "correctIndex": 0,
    "explanation": "Manual \"/\" concatenation breaks on Windows and misses normalization, whereas join and resolve handle cross-platform rules.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path",
      "fs"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "What does the path.win32 namespace provide on POSIX systems?",
    "options": [
      "A replacement for the fs module",
      "Windows-style path parsing regardless of host platform",
      "Automatic conversion of POSIX paths for writing",
      "Access to Windows drives metadata"
    ],
    "correctIndex": 1,
    "explanation": "Explicit posix and win32 namespaces let tools process foreign paths deterministically in tests and protocol code.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "What does path.sep contain?",
    "options": [
      "A list of supported extensions",
      "The current working directory",
      "The platform path separator character",
      "The delimiter for PATH environment entries on some docs"
    ],
    "correctIndex": 2,
    "explanation": "sep is \"/\" on POSIX and \"\\\" on Windows, while delimiter (colon or semicolon) separates PATH entries.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "What does path.format do with a parsed object?",
    "options": [
      "It validates that the path exists",
      "It converts the path to a URL",
      "It normalizes case for Windows",
      "It reassembles root, dir, base and ext into a path string"
    ],
    "correctIndex": 3,
    "explanation": "format is the inverse of parse, rebuilding a path from components a caller may have modified.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "What happens in path.resolve when a later segment is absolute?",
    "options": [
      "Earlier segments are discarded and resolution restarts from that absolute segment",
      "An error is thrown for mixed paths",
      "The absolute segment is appended as a child",
      "cwd is prepended regardless"
    ],
    "correctIndex": 0,
    "explanation": "Rightmost absolute segments reset resolution, mirroring URL behavior and explaining surprising resolve outcomes with user input.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path",
      "url"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "What does path.dirname return?",
    "options": [
      "Only the file extension",
      "All but the last component of the path",
      "The root directory alone",
      "The fully resolved real path"
    ],
    "correctIndex": 1,
    "explanation": "dirname strips the final segment, the standard way to locate a file parent directory from its full path.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "What does fs.watch return that callers must eventually invoke?",
    "options": [
      "A promise resolving on the first change",
      "The watching filename string",
      "An FSWatcher with close() to stop watching",
      "A readable stream of file contents"
    ],
    "correctIndex": 2,
    "explanation": "The watcher handle owns OS resources; closing it releases them and lets the process exit if nothing else is pending.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "What does the recursive option to fs.watch enable on supported platforms?",
    "options": [
      "Following symlinks recursively forever",
      "Watching parent directories automatically",
      "Polling every subdirectory manually",
      "Watching a directory tree and reporting nested changes"
    ],
    "correctIndex": 3,
    "explanation": "Recursive watching (platform dependent) reports changes throughout a tree, though Linux support arrived later than macOS and Windows.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Why do editors sometimes trigger multiple change events for one save?",
    "options": [
      "Atomic save patterns rename or rewrite files, generating several filesystem notifications",
      "fs.watch duplicates every event by specification",
      "Only one event may ever fire per process",
      "Polling intervals batch events deliberately"
    ],
    "correctIndex": 0,
    "explanation": "Debouncing change events in user code absorbs the burst from rename-based saves and partial writes.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "What does fs.watchFile polling interval option trade off?",
    "options": [
      "Interval has no effect on detection at all",
      "Lower intervals detect changes sooner at higher CPU cost; higher intervals are cheaper but laggier",
      "Polling disables rename detection",
      "Intervals above one second are rejected"
    ],
    "correctIndex": 1,
    "explanation": "watchFile stats the file periodically, so interval tuning balances responsiveness against busy polling on production hosts.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "performance"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "What filesystem event types can fs.watch report?",
    "options": [
      "Only errors, never successful changes",
      "HTTP-like GET and POST tokens",
      "\"rename\" and \"change\" event names with an optional filename",
      "Promise settlement states"
    ],
    "correctIndex": 2,
    "explanation": "The listener receives an eventType of rename or change, which code uses to decide whether to re-read or re-watch the path.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "Why must watchers handle the filename argument being null?",
    "options": [
      "Null means the file was deleted permanently",
      "Filenames are always provided when events are real",
      "Null indicates a permission error",
      "Some platforms cannot identify which file changed in a directory watch"
    ],
    "correctIndex": 3,
    "explanation": "Portability requires treating a null filename as unknown change and re-scanning the directory when needed.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "What does watcher.unref() accomplish?",
    "options": [
      "It lets the process exit even while the watcher is still active",
      "It removes all listeners from the watcher",
      "It converts the watcher to polling mode",
      "It pauses event delivery until ref is called"
    ],
    "correctIndex": 0,
    "explanation": "Unreffed watchers do not keep Node alive by themselves, useful for background monitors in otherwise finishing scripts.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "timers"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "When is fs.watchFile preferable to fs.watch?",
    "options": [
      "When consistent cross-platform polling semantics matter more than immediacy",
      "When recursive directory watching is required",
      "When no interval tuning is desired",
      "When watching network filesystems that lack notifications"
    ],
    "correctIndex": 1,
    "explanation": "Polling watchFile works anywhere stat works, including network mounts, albeit with latency set by the interval.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "What should code do after a rename event on a watched file?",
    "options": [
      "Ignore it, watches follow inodes automatically everywhere",
      "Exit the process immediately",
      "Assume the original path may be gone and consider re-establishing the watch",
      "Delete the watcher listeners"
    ],
    "correctIndex": 2,
    "explanation": "Rename-based saves replace the file, so the old watch may point at a stale inode and needs re-arming on the path.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "Why do dev servers often combine watching with debounced restarts?",
    "options": [
      "Watchers emit events before files are written",
      "Restarts are guaranteed by fs.watch itself",
      "Polling cannot detect changes fast enough",
      "Bundled saves produce bursts of events and partial files, debouncing waits for a quiet moment"
    ],
    "correctIndex": 3,
    "explanation": "A short quiet-period debounce avoids restarting mid-save on truncated or intermediate file states.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "deployment"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "What does request.httpVersion expose on an IncomingMessage?",
    "options": [
      "The HTTP version negotiated by the client, such as 1.1",
      "The server header banner",
      "The number of keep-alive connections",
      "The TLS protocol version"
    ],
    "correctIndex": 0,
    "explanation": "httpVersion reports the wire protocol of the request line, distinct from TLS versions available through the socket.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "What is the role of the server \"connection\" event versus \"request\"?",
    "options": [
      "request fires per TCP socket, connection per message",
      "connection fires per TCP socket, request per HTTP message on a socket",
      "Both fire once at startup only",
      "connection is for TLS sockets only"
    ],
    "correctIndex": 1,
    "explanation": "Keep-alive reuses sockets across requests, so per-socket and per-request hooks serve different instrumentation needs.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "net"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "What does response.writeHead(201, headers) do about later setHeader calls?",
    "options": [
      "Headers merge silently into the sent block",
      "writeHead only stores status until end",
      "It sends headers immediately, later setHeader throws ERR_HTTP_HEADERS_SENT",
      "Later headers become trailers automatically"
    ],
    "correctIndex": 2,
    "explanation": "writeHead flushes status line and headers, after which the header block is immutable on the wire.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "What does response.flushHeaders() accomplish?",
    "options": [
      "It compresses the response with gzip",
      "It awaits the client request body",
      "It forces a persistent connection",
      "It sends status and headers before the first body chunk, enabling streamed responses"
    ],
    "correctIndex": 3,
    "explanation": "Flushing headers early lets servers emit Server-Sent Events or progress streams without waiting for buffered data.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "What does server.maxHeadersCount limit?",
    "options": [
      "The maximum number of request headers accepted, protecting against header floods",
      "How many routes a server may define",
      "Response body chunks per request",
      "Concurrent keep-alive sockets"
    ],
    "correctIndex": 0,
    "explanation": "Bounding header counts prevents memory exhaustion from abusive clients sending unbounded header blocks.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "What is the purpose of request.destroy() during body handling?",
    "options": [
      "It gracefully finishes the response",
      "It aborts the incoming message stream, for example when a body limit is exceeded",
      "It registers a route handler",
      "It upgrades the connection to HTTP/2"
    ],
    "correctIndex": 1,
    "explanation": "Destroying the request stops reading a too-large or unwanted body instead of buffering it fully in memory.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Which status codes are informational (1xx) in HTTP used for in Node servers?",
    "options": [
      "Client errors requiring retries",
      "Redirects to another origin",
      "Interim responses like 100 Continue or 103 Early Hints before the final response",
      "Successful resource creation"
    ],
    "correctIndex": 2,
    "explanation": "Informational responses occur before the final status, letting servers signal readiness or preload hints mid-request.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "What does server.keepAliveTimeout control?",
    "options": [
      "The timeout for DNS lookups",
      "How long handlers may run",
      "TLS session ticket lifetime",
      "How long an idle keep-alive socket waits for the next request before closing"
    ],
    "correctIndex": 3,
    "explanation": "Keep-alive timeouts reap idle sockets, balancing connection reuse against holding file descriptors open.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "Why stream request bodies instead of buffering them entirely?",
    "options": [
      "Streaming bounds memory and enables processing large uploads incrementally",
      "Buffering is forbidden by the HTTP spec",
      "Streams compress bodies automatically",
      "Buffering prevents keep-alive reuse"
    ],
    "correctIndex": 0,
    "explanation": "Incremental body handling caps memory at chunk sizes, whereas read-to-end accumulates the entire payload before acting.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "What does the http Agent pool manage for client requests?",
    "options": [
      "Server routing rules",
      "Reuse of sockets per origin, with queuing when maxSockets is reached",
      "Cookie storage across requests",
      "TLS certificate validation"
    ],
    "correctIndex": 1,
    "explanation": "Agents keep sockets warm for keep-alive origins and bound concurrency, avoiding a fresh TCP handshake for every request.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "fetch"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "What must https.createServer receive that http.createServer does not require?",
    "options": [
      "A prior http server instance to upgrade",
      "An explicit port object",
      "TLS key and certificate options to authenticate the server and encrypt traffic",
      "A pre-shared session ticket secret"
    ],
    "correctIndex": 2,
    "explanation": "HTTPS layers TLS over HTTP, so the server proves identity with a certificate and decrypts with the matching private key.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "What does the https.Agent ca option control for client requests?",
    "options": [
      "The number of sockets per host",
      "Compression algorithms for responses",
      "The default HTTP version",
      "Trusted certificate authorities used to verify server certificates"
    ],
    "correctIndex": 3,
    "explanation": "Custom CA lists let clients trust private PKI roots while still verifying chain, hostname and expiry.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "What does SNICallback on an HTTPS server enable?",
    "options": [
      "Selecting certificates per hostname from the TLS handshake SNI extension",
      "Encrypting responses twice for extra safety",
      "Falling back to plain HTTP for old clients",
      "Automatic redirect to HTTP/2"
    ],
    "correctIndex": 0,
    "explanation": "Server Name Indication arrives during the handshake, letting one endpoint present different certificates per virtual host.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "Why is an expired certificate rejected by default clients?",
    "options": [
      "Node caches certificate expiry at install time",
      "Validity dates are part of trust verification, expired certs no longer prove current identity",
      "Expired certs encrypt with incompatible algorithms",
      "Browsers only, Node clients accept them"
    ],
    "correctIndex": 1,
    "explanation": "Clients verify notBefore/notAfter alongside chain and hostname, so expired credentials fail even if the key matches.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "What does rejectUnauthorized:false on an HTTPS client do?",
    "options": [
      "It rejects every connection unconditionally",
      "It disables TLS encryption",
      "It skips certificate verification, allowing any server certificate including self-signed",
      "It ignores hostname mismatch only in tests environment"
    ],
    "correctIndex": 2,
    "explanation": "Disabling verification trades confidentiality/integrity guarantees for convenience, acceptable only when the peer is otherwise authenticated out of band.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "security"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "What is the role of a certificate chain file (ca bundle) at a server?",
    "options": [
      "It stores client passwords for mTLS",
      "It encrypts traffic with a shared secret",
      "It compresses the key exchange",
      "It presents intermediate certificates so clients can build a path to a trusted root"
    ],
    "correctIndex": 3,
    "explanation": "Servers send leaf plus intermediates; clients verify the chain against their trust store to establish identity.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "How does https.globalAgent differ from a custom Agent?",
    "options": [
      "The global agent is shared by default requests with keepAlive enabled in modern Node",
      "Custom agents cannot use TLS",
      "The global agent forces HTTP/1.0",
      "Global agent disables certificate checks"
    ],
    "correctIndex": 0,
    "explanation": "Default requests reuse the global agent pool; custom agents tune socket limits, CA trust or proxying per client.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "http"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "What does the servername option for TLS clients set?",
    "options": [
      "The local hostname bound by the client socket",
      "The SNI hostname sent to the server for certificate selection and verification",
      "The HTTP Host header value",
      "A cosmetic label in stack traces"
    ],
    "correctIndex": 1,
    "explanation": "servername drives SNI routing and hostname verification, normally derived from the URL host when omitted.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Why terminate TLS in Node rather than a reverse proxy in some deployments?",
    "options": [
      "Node TLS is always faster than proxies",
      "Proxies cannot forward WebSocket upgrades",
      "Application code receives plain HTTP request streams without extra proxy protocols",
      "Certificates cannot be loaded outside Node"
    ],
    "correctIndex": 2,
    "explanation": "Native termination simplifies local development and header handling, while proxies centralize certificates and HTTP/2 at the edge.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "deployment"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "What does a TLS handshake failure most often indicate operationally?",
    "options": [
      "Application JSON parsing bugs",
      "Event loop saturation",
      "Incorrect HTTP status mapping",
      "Mismatched certificates, unsupported protocol versions or untrusted chains between peers"
    ],
    "correctIndex": 3,
    "explanation": "Handshake errors happen before HTTP begins, pointing at cryptographic configuration rather than request handlers.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "debugging"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "What does http2 server push (within limits) allow?",
    "options": [
      "The server to proactively send resources the client will likely need",
      "The client to upload files without requests",
      "Bypassing TLS handshake on secure servers",
      "Automatic rejection of slow streams"
    ],
    "correctIndex": 0,
    "explanation": "Server push sends anticipatory streams for assets referenced by a page, though modern browsers often ignore or deprecate it.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "What does an HTTP/2 flow-control WINDOW_UPDATE do?",
    "options": [
      "It closes idle streams",
      "It grants the peer credit to send more data on a stream or the connection",
      "It renegotiates TLS parameters",
      "It compresses headers with HPACK"
    ],
    "correctIndex": 1,
    "explanation": "Flow control windows bound buffered data per stream and connection, preventing a fast sender from overwhelming a slow receiver.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "streams"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "What does HPACK compress in HTTP/2?",
    "options": [
      "Response bodies with gzip",
      "TLS session keys",
      "Header fields using a dynamic indexed table shared per connection",
      "Stream identifiers"
    ],
    "correctIndex": 2,
    "explanation": "HPACK encodes repeated headers efficiently, a key bandwidth saving over HTTP/1.1 plaintext header repetition.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "How does http2.createSecureServer differ from createServer in Node?",
    "options": [
      "The plain variant supports server push and secure does not",
      "CreateServer negotiates HTTP/2 over cleartext only",
      "They are aliases with identical options",
      "The secure variant expects TLS credentials and defaults to ALPN h2"
    ],
    "correctIndex": 3,
    "explanation": "createSecureServer layers HTTP/2 over TLS with key/cert options, matching production deployments where h2c cleartext is rare.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "https"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "What is a stream identifier in HTTP/2?",
    "options": [
      "An odd/even numbered id distinguishing concurrent streams on one connection",
      "A cookie value set by the server",
      "The TLS session id",
      "A hash of the request URL"
    ],
    "correctIndex": 0,
    "explanation": "Client-initiated streams use odd ids (server-initiated even), framing interleaves frames by id on a single connection.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "What does a compatibility API Http2ServerRequest provide?",
    "options": [
      "A raw TCP socket wrapper",
      "An http-like request abstraction over HTTP/2 streams for existing handlers",
      "Automatic conversion of HTTP/2 to HTTP/1.1 on the wire",
      "A promise-based fetch client"
    ],
    "correctIndex": 1,
    "explanation": "The compat API maps streams to familiar req/res objects, easing migration while the native stream API exposes full h2 semantics.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "http"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "What does setting stream priority influence in HTTP/2?",
    "options": [
      "The order of TLS handshakes",
      "Whether headers are HPACK compressed",
      "How frames are scheduled when the connection bandwidth is contested",
      "The maximum frame size silently"
    ],
    "correctIndex": 2,
    "explanation": "Priorities and dependencies tell schedulers which streams deserve bandwidth first under congestion, though implementations vary.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "performance"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "Why can HTTP/2 reduce latency versus many HTTP/1.1 connections?",
    "options": [
      "It eliminates TLS entirely",
      "It removes the need for flow control",
      "It compresses bodies by default",
      "One multiplexed connection avoids repeated handshakes and head-of-line blocking at the TCP layer for streams"
    ],
    "correctIndex": 3,
    "explanation": "Multiplexing many streams over one connection reuses congestion state and avoids per-request connection setup costs.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "performance"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "What does a GOAWAY frame signal in HTTP/2?",
    "options": [
      "The peer is gracefully shutting down the connection after the last processed stream",
      "A stream exceeded its flow-control window",
      "Headers failed HPACK decoding",
      "The client requested server push"
    ],
    "correctIndex": 0,
    "explanation": "GOAWAY lets a peer drain in-flight streams before closing, unlike an abrupt RST_STREAM or socket teardown.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "What does http2.constants.NGHTTP2_CANCEL (0x8) represent?",
    "options": [
      "The maximum header block size",
      "A stream error code for cancelled streams",
      "A settings identifier for initial window size",
      "The default frame length"
    ],
    "correctIndex": 1,
    "explanation": "nghttp2 error codes travel in RST_STREAM and GOAWAY frames, with CANCEL signalling a peer-aborted stream.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "What can be passed as the second argument to fetch(url, options)?",
    "options": [
      "A callback invoked with the response",
      "A URLSearchParams instance only",
      "An init object with method, headers, body and signal",
      "A timeout in milliseconds as a number"
    ],
    "correctIndex": 2,
    "explanation": "The init dictionary configures the Request, including method and AbortSignal cancellation supported by Node fetch.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "When does fetch reject its promise?",
    "options": [
      "For every non-2xx status automatically",
      "Only when the body is invalid JSON",
      "Fetch never rejects",
      "On network failures or aborts, not on HTTP error statuses like 404 which resolve normally"
    ],
    "correctIndex": 3,
    "explanation": "Fetch resolves with Response objects for HTTP errors, so callers check response.ok instead of assuming rejection means an HTTP failure.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "error-handling"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "What does response.body provide in Node fetch?",
    "options": [
      "A web ReadableStream of the response bytes",
      "The fully buffered string always",
      "A Node http IncomingMessage",
      "A promise for the parsed JSON"
    ],
    "correctIndex": 0,
    "explanation": "Node fetch exposes standard web streams, letting callers pipe or iterate response chunks with backpressure.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "streams"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "Can a fetch Response body be consumed twice?",
    "options": [
      "Yes, text() can be called repeatedly on any response",
      "No, body consumption is one-shot unless the body is cloned first",
      "Only json() bodies cannot be reused",
      "Cloning is automatic inside fetch"
    ],
    "correctIndex": 1,
    "explanation": "Bodies are streams with a disturbed flag; call response.clone() before reading to tee the data for two consumers.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "streams"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "What does passing an AbortSignal to fetch enable?",
    "options": [
      "Retrying automatically on HTTP 500",
      "Setting a per-request timeout header",
      "Cancelling the request and rejecting its promise with an AbortError",
      "Prioritizing the request on the connection"
    ],
    "correctIndex": 2,
    "explanation": "AbortController signals wire cancellation into the underlying HTTP client, freeing sockets when callers give up.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "What does new Headers({ \"Content-Type\": \"application/json\" }) normalize?",
    "options": [
      "Values are automatically JSON-encoded",
      "Duplicate headers throw",
      "Headers become immutable",
      "Header names are case-insensitive and stored lowercased"
    ],
    "correctIndex": 3,
    "explanation": "Headers follows web semantics: names fold to lowercase, get is case-insensitive, and append combines repeated values.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "http"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "How is a JSON request body normally sent with fetch?",
    "options": [
      "JSON.stringify(data) with a JSON content type",
      "By passing the object directly as body",
      "fetch auto-serializes objects to JSON",
      "Via URLSearchParams only"
    ],
    "correctIndex": 0,
    "explanation": "fetch bodies accept strings, FormData, URLSearchParams and streams; plain objects must be stringified by the caller.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "json"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "What does response.ok indicate?",
    "options": [
      "The request reached the server at all",
      "Status in the 200-299 range",
      "The body parsed as valid JSON",
      "No redirects were followed"
    ],
    "correctIndex": 1,
    "explanation": "ok mirrors the 2xx success range; any other settled status still resolves fetch but fails the ok test.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "What does redirect: \"manual\" fetch option do?",
    "options": [
      "Disables all network redirects at TCP level",
      "Follows redirects only for GET requests",
      "Requests return 3xx responses to the caller instead of following Location headers",
      "Converts redirects into rejected promises"
    ],
    "correctIndex": 2,
    "explanation": "Manual redirect mode hands control to the caller, useful for APIs that need to inspect or rewrite redirect targets.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "http"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Why does fetch in Node not expose response.headers as a plain object?",
    "options": [
      "Plain objects cannot hold header values",
      "Node strips headers before returning responses",
      "Headers are only available after body consumption",
      "Headers is a web-standard iterable map-like class with case-insensitive accessors"
    ],
    "correctIndex": 3,
    "explanation": "Using the Headers class guarantees standard get/has/entries behavior across runtimes instead of ad-hoc object shapes.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "What does dns.lookup do with the { all: true } option?",
    "options": [
      "It resolves with every matching address instead of a single preferred one",
      "It queries all record types at once",
      "It bypasses the system resolver cache entirely",
      "It returns addresses sorted by TTL"
    ],
    "correctIndex": 0,
    "explanation": "all:true returns the full address list (IPv4 and IPv6 per family options), for callers that implement their own selection.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "What record type does dns.resolve4 query?",
    "options": [
      "IPv6 AAAA records",
      "IPv4 A records for the hostname",
      "Canonical name CNAME records",
      "Mail exchange MX records"
    ],
    "correctIndex": 1,
    "explanation": "resolve4 is the typed shortcut for A records, paralleling resolve6 for AAAA and resolveTxt for text records.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "What does dns.reverse(ptr) do with an IP address?",
    "options": [
      "It reverses the byte order of the address string",
      "It returns the zone authoritative server",
      "It resolves PTR records producing hostnames for that IP",
      "It checks whether the IP is routable"
    ],
    "correctIndex": 2,
    "explanation": "reverse performs reverse DNS lookups via in-addr.arpa or ip6.arpa names, the inverse of forward resolution.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "What does dns.promises.Resolver allow that the singleton does not emphasise?",
    "options": [
      "Synchronous DNS resolution",
      "Automatic HTTP connection pooling",
      "Skipping TTL enforcement",
      "Per-instance servers, cache settings and cancellation"
    ],
    "correctIndex": 3,
    "explanation": "A dedicated Resolver carries custom nameservers and timeouts for specialized queries, isolated from process-wide defaults.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "Why can dns.lookup results differ from dns.resolve results for the same host?",
    "options": [
      "lookup uses the OS resolver and hosts file rules, resolve queries DNS servers directly",
      "They are required to be identical by the spec",
      "resolve never returns IPv6",
      "lookup bypasses DNS completely"
    ],
    "correctIndex": 0,
    "explanation": "System resolution honors /etc/hosts and mDNS, while resolve speaks DNS protocol to configured servers, so answers can legitimately diverge.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "What does the verbatim option to dns.lookup control (when present)?",
    "options": [
      "Whether queries are logged to stderr",
      "Whether addresses are returned in resolver order rather than re-sorted IPv6-first",
      "Whether TTL values are included in results",
      "Whether IPv4-mapped IPv6 addresses are stripped"
    ],
    "correctIndex": 1,
    "explanation": "verbatim:true preserves OS ordering instead of Node reordering results, relevant to Happy Eyeballs-style connection racing.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "What does getServers() on the dns module report?",
    "options": [
      "All authoritative nameservers for this host",
      "Currently connected HTTP origins",
      "The configured DNS server IP addresses used by resolve calls",
      "The addresses in the OS hosts file"
    ],
    "correctIndex": 2,
    "explanation": "getServers exposes configured resolvers (defaulting from system settings), while setServers overrides them for resolve operations.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "What TTL information do resolve results typically omit?",
    "options": [
      "TTL is returned as a second callback argument",
      "TTLs are encoded in the address strings",
      "Resolvers always return TTL 300",
      "Individual record TTLs are not returned by the promises resolve APIs"
    ],
    "correctIndex": 3,
    "explanation": "Node resolve APIs return addresses or record values, leaving caching and TTL policy to resolvers rather than exposing per-record lifetimes.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "What error code signals a DNS name that does not exist in resolve calls?",
    "options": [
      "ENOTFOUND",
      "ECONNREFUSED",
      "EAI_AGAIN",
      "ETIMEOUT"
    ],
    "correctIndex": 0,
    "explanation": "ENOTFOUND indicates NXDOMAIN-style absence of the name, distinct from temporary failures (EAI_AGAIN) that may succeed on retry.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "error-handling"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "Why prefer promises DNS APIs in async server code?",
    "options": [
      "Callback DNS APIs cannot query TXT records",
      "They integrate with await and try/catch, avoiding nested callbacks at call sites",
      "Promises bypass the thread pool",
      "They return synchronous results"
    ],
    "correctIndex": 1,
    "explanation": "dns.promises mirrors the callback API with resolver defaults, fitting modern async flows and centralized error handling.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "What does net.createConnection return?",
    "options": [
      "An HTTP client request object",
      "A promise for the remote address",
      "A Socket connected (or connecting) to the requested host and port",
      "A listening server handle"
    ],
    "correctIndex": 2,
    "explanation": "createConnection establishes a TCP client socket, the counterpart of createServer accepting connections.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "What does socket.setNoDelay(true) disable?",
    "options": [
      "TCP keep-alive probing entirely",
      "IPv6 fallback racing",
      "TLS session resumption",
      "The Nagle algorithm, so small writes are sent immediately"
    ],
    "correctIndex": 3,
    "explanation": "Disabling Nagle trades possible packet overhead for lower latency on interactive protocols.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "performance"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "What does socket.setKeepAlive(enable, initialDelay) configure?",
    "options": [
      "Periodic TCP keep-alive probes detecting dead peers after initialDelay ms",
      "HTTP keep-alive header values",
      "A heartbeat written by the application protocol",
      "How long sockets stay in TIME_WAIT"
    ],
    "correctIndex": 0,
    "explanation": "TCP keep-alive is an OS feature Node toggles, complemented by application heartbeats where faster failure detection matters.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "What does net.connect with a path option instead of host/port target?",
    "options": [
      "An HTTP unix-socket proxy",
      "A Unix domain socket or named pipe path",
      "A TLS endpoint by SNI name",
      "A file to stream over TCP"
    ],
    "correctIndex": 1,
    "explanation": "Local IPC uses filesystem sockets or Windows pipes addressed by path, avoiding TCP ports for same-host communication.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "fs"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "What does server.maxConnections limit?",
    "options": [
      "Bytes per connection per second",
      "HTTP requests per socket",
      "The maximum number of simultaneous accepted connections, excess are dropped or queued per OS",
      "TLS handshakes per minute"
    ],
    "correctIndex": 2,
    "explanation": "Capping connections protects file descriptors under load, complementing application-level rate limiting.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "security"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "What does socket.address() return for a connected TCP socket?",
    "options": [
      "The DNS hostname of the peer",
      "A URL string for the connection",
      "The TLS certificate fingerprint",
      "Local and remote address/port/family information"
    ],
    "correctIndex": 3,
    "explanation": "address() exposes endpoint tuples for logging and peer filtering, with family indicating IPv4 or IPv6.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "What does socket.setTimeout(ms) on a net Socket do?",
    "options": [
      "Emits a timeout event after inactivity, without automatically destroying the socket",
      "Closes the socket after ms no matter what",
      "Sets the TCP retransmission timeout",
      "Limits total connection lifetime hard"
    ],
    "correctIndex": 0,
    "explanation": "Socket timeout is an idle notification; handlers decide whether to write, destroy or continue the connection.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "timers"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "Why also set socket.setEncoding(\"utf8\") before data handlers for text protocols?",
    "options": [
      "It compresses the stream automatically",
      "Multi-byte characters split across chunks are decoded correctly using string decoder",
      "It converts the socket to object mode",
      "It prevents backpressure pauses"
    ],
    "correctIndex": 1,
    "explanation": "Chunk boundaries need not align with character boundaries, so encoding-aware reads reassemble split code points safely.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "encoding",
      "streams"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "What does net.isIP return?",
    "options": [
      "true or false",
      "A normalized address string",
      "4, 6 or 0 for IPv4, IPv6 or neither",
      "The address family name"
    ],
    "correctIndex": 2,
    "explanation": "isIP distinguishes the families and invalid input with a numeric code, used in validation and branching.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "What is half-open connection handling in net servers concerned with?",
    "options": [
      "TLS handshakes that stall midway",
      "UDP packets without listeners",
      "HTTP requests missing Host headers",
      "Peers that vanish without FIN/RST; allowHalfOpen and timeouts decide when to end our side"
    ],
    "correctIndex": 3,
    "explanation": "allowHalfOpen permits writable continuation after the peer ends its side, while defaults and timeouts clean up abandoned sockets.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "What does tls.connect return for a client socket?",
    "options": [
      "A TLSSocket wrapping the encrypted connection",
      "A plain net.Socket with encryption flags",
      "An HTTPS server handle",
      "A promise for the certificate chain"
    ],
    "correctIndex": 0,
    "explanation": "TLSSocket extends net.Socket with encrypted I/O and accessors like getPeerCertificate for the established session.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "What does TLSSocket.getPeerCertificate() expose when authorized?",
    "options": [
      "The peer private key",
      "Parsed fields of the peer certificate such as subject and issuer",
      "Session ticket plaintext",
      "Encrypted handshake transcript"
    ],
    "correctIndex": 1,
    "explanation": "Servers performing mTLS inspect client certificates through this accessor to authenticate peers beyond the handshake.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "security"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "What does the tls.createServer requestCert option enable?",
    "options": [
      "Issuing certificates to clients automatically",
      "Encrypting server responses twice",
      "Requesting a client certificate during the handshake for mutual TLS",
      "Bypassing SNI routing"
    ],
    "correctIndex": 2,
    "explanation": "requestCert asks clients to present certificates, which servers can then verify against a configured CA.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "What does tls.getCiphers() list?",
    "options": [
      "Currently negotiated ciphers per socket",
      "Untrusted certificate authorities",
      "TLS extensions enabled by default",
      "Cipher suite names supported by the linked OpenSSL build"
    ],
    "correctIndex": 3,
    "explanation": "The list reflects compiled OpenSSL capabilities, distinct from the single cipher negotiated per connection.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "What does the servername option do in tls.connect?",
    "options": [
      "It sets SNI and certificate hostname verification target",
      "It names the local server for logging",
      "It selects the listening port",
      "It forces HTTP/2 ALPN"
    ],
    "correctIndex": 0,
    "explanation": "Clients send servername in the ClientHello so multi-host servers choose the right certificate before HTTP starts.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "What does TLSSocket.authorized indicate?",
    "options": [
      "Whether the user is logged into the application",
      "Whether the peer certificate chain was verified successfully",
      "That the socket may write plaintext",
      "That renegotiation completed"
    ],
    "correctIndex": 1,
    "explanation": "authorized reflects handshake verification (with authorizationError giving details), separate from application authentication.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "security"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "Why set a minimum TLS version on servers handling sensitive traffic?",
    "options": [
      "To speed up handshakes measurably",
      "To disable HTTP/2 headers compression",
      "To exclude obsolete protocol versions vulnerable to downgrade and known attacks",
      "To force client certificates"
    ],
    "correctIndex": 2,
    "explanation": "Restricting minVersion (default TLS 1.2 in modern Node) rejects legacy handshakes that weaken confidentiality guarantees.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "security"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "What does tls.createSecureContext return?",
    "options": [
      "An encrypted connection already established",
      "A promise for key generation",
      "The parsed certificate authority bundle",
      "A reusable context encapsulating keys, certs and cipher preferences for many sockets"
    ],
    "correctIndex": 3,
    "explanation": "Secure contexts amortize credential setup across connections and can be swapped in with server.setSecureContext.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "What does the ALPNProtocols option negotiate?",
    "options": [
      "Application-layer protocol selection such as h2 or http/1.1 inside the TLS handshake",
      "Alternative names in certificates",
      "Allowed login providers",
      "Compression for application data"
    ],
    "correctIndex": 0,
    "explanation": "ALPN lets client and server agree on HTTP/2 versus HTTP/1.1 during TLS, avoiding a second upgrade round trip.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "http2"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "What does socket.getProtocol() report on a TLSSocket?",
    "options": [
      "The HTTP version of the next request",
      "The negotiated TLS protocol version string, for example TLSv1.3",
      "The selected cipher suite name",
      "The peer certificate subject"
    ],
    "correctIndex": 1,
    "explanation": "getProtocol reflects the handshake outcome, useful for auditing deprecated protocol usage across a fleet.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "What does url.canParse(url, base) test?",
    "options": [
      "Whether the URL host resolves in DNS",
      "Whether the URL uses HTTPS",
      "Whether the input can be parsed as a URL, optionally against a base",
      "Whether query parameters are valid JSON"
    ],
    "correctIndex": 2,
    "explanation": "canParse safely probes parseability without throwing, a guard before constructing URLs from untrusted strings.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "What does URL.fileURLToPath convert?",
    "options": [
      "An HTTP URL into a Unix socket path",
      "A path into a query string",
      "A URL into its hostname",
      "A file: URL into a platform filesystem path"
    ],
    "correctIndex": 3,
    "explanation": "fileURLToPath handles percent-decoding and Windows drive forms so ESM code can derive __dirname-equivalent paths.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "es-modules",
      "path"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "What does pathToFileURL do in reverse?",
    "options": [
      "It converts a filesystem path into a proper file: URL with encoding",
      "It makes any string parse as a URL",
      "It resolves symlinks for the path",
      "It strips the protocol from a URL"
    ],
    "correctIndex": 0,
    "explanation": "pathToFileURL percent-encodes special characters and adds the drive letter form on Windows, safer than manual concatenation.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "path"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "What do URL properties origin and host include respectively?",
    "options": [
      "origin is just the port, host is the full URL",
      "origin is scheme://host:port, host is hostname plus optional port",
      "Both are identical strings",
      "origin excludes scheme, host includes pathname"
    ],
    "correctIndex": 1,
    "explanation": "Distinguishing origin, host, hostname and port prevents common bugs when comparing same-origin policies or building redirects.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "What does assigning u.pathname on a URL object do?",
    "options": [
      "It is read-only and throws in strict mode",
      "It changes only a cached copy not used by href",
      "It updates the serialized href, percent-encoding as needed",
      "It requires re-parsing the whole URL"
    ],
    "correctIndex": 2,
    "explanation": "URL objects are mutable; setters keep components and href consistent, normalizing the new value.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "What does URLSearchParams.getAll(name) return?",
    "options": [
      "Only the first value like get()",
      "A map from names to arrays",
      "The raw query string segment",
      "Every value for repeated keys as an array"
    ],
    "correctIndex": 3,
    "explanation": "getAll retrieves all occurrences, essential for repeated parameters that get() would silently collapse to the first.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "What does url.domainToUnicode do?",
    "options": [
      "It converts a punycode domain back to Unicode text",
      "It translates a domain into an IP address",
      "It lowercase-normalizes hostnames",
      "It validates TLS certificates for a domain"
    ],
    "correctIndex": 0,
    "explanation": "domainToUnicode presents internationalized labels readably, pairing with domainToASCII for wire-safe forms.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "What is legacy url.parse retained for?",
    "options": [
      "Faster parsing than the URL class in all cases",
      "Compatibility; new code should prefer the WHATWG URL class",
      "Automatic DNS validation of hosts",
      "Encoding query strings as objects only"
    ],
    "correctIndex": 1,
    "explanation": "url.parse is deprecated for new code because its object shape differs subtly from WHATWG URL semantics.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "What does a URL with a base resolve for a fragment-only reference like \"#top\"?",
    "options": [
      "A path of just #top",
      "An error requiring absolute URLs",
      "The base path and query retained, fragment replaced",
      "The root path of the host"
    ],
    "correctIndex": 2,
    "explanation": "Relative resolution follows RFC rules: fragment-only references keep the base document, changing just the fragment.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "What does URLSearchParams.sort() do?",
    "options": [
      "It removes duplicate keys",
      "It alphabetizes values for each key only",
      "It returns a new sorted URL",
      "It sorts key-value pairs by name in place, reflected in toString()"
    ],
    "correctIndex": 3,
    "explanation": "sort gives deterministic query serialization for cache keys and signatures, without deduplicating repeated names.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 911,
    "type": "theoretical",
    "question": "What does querystring.unescape do to percent-encoded sequences?",
    "options": [
      "It decodes %XX sequences back to characters",
      "It encodes spaces as plus signs",
      "It strips the leading question mark",
      "It converts plus signs to spaces exclusively"
    ],
    "correctIndex": 0,
    "explanation": "unescape reverses escape encoding so parsed values match the original text, handling multi-byte sequences.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "encoding"
    ]
  },
  {
    "id": 912,
    "type": "theoretical",
    "question": "How does querystring.parse treat a key without \"=\" sign?",
    "options": [
      "The key is dropped entirely",
      "Its value is an empty string",
      "An error is thrown",
      "Its value becomes null"
    ],
    "correctIndex": 1,
    "explanation": "Pairs without \"=\" parse as key with empty value, matching how browsers expose bare flags in query strings.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 913,
    "type": "theoretical",
    "question": "What does the sep and eq options of querystring.parse customize?",
    "options": [
      "The maximum number of keys parsed",
      "Whether duplicated keys become arrays",
      "The pair separator (& default) and key-value separator (= default)",
      "The encoding used for values"
    ],
    "correctIndex": 2,
    "explanation": "Custom separators support semicolon-delimited or nonstandard query formats without hand-rolled splitting.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 914,
    "type": "theoretical",
    "question": "What does the maxKeys option to querystring.parse limit?",
    "options": [
      "String length of each value",
      "How deeply nested objects parse",
      "The number of redirects followed",
      "How many distinct keys are retained, 0 means unlimited"
    ],
    "correctIndex": 3,
    "explanation": "maxKeys bounds memory when parsing hostile query strings, dropping excess keys beyond the cap.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 915,
    "type": "theoretical",
    "question": "Why is querystring.parse of \"__proto__=x\" a deployment concern?",
    "options": [
      "Assigning such keys naively into objects can pollute prototypes when merged carelessly",
      "Double underscores are invalid in identifiers",
      "Query strings cannot contain equals signs",
      "Node rejects all dunder keys automatically"
    ],
    "correctIndex": 0,
    "explanation": "Prototype pollution arises when parsed keys are copied into plain objects by reference; null-prototype objects or validation mitigate it.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 916,
    "type": "theoretical",
    "question": "What does querystring.stringify do with null-prototype objects?",
    "options": [
      "It throws because prototypes are required",
      "It encodes their enumerable own properties like plain objects",
      "It only encodes keys on Object.prototype",
      "It returns an empty string always"
    ],
    "correctIndex": 1,
    "explanation": "stringify enumerates own keys regardless of prototype, so safe parsed objects serialize normally.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 917,
    "type": "theoretical",
    "question": "How do URLSearchParams and querystring differ in encoding spaces?",
    "options": [
      "Both always use %20 for spaces",
      "URLSearchParams leaves spaces literal",
      "URLSearchParams serializes space as +, querystring.escape uses %20",
      "querystring never encodes spaces"
    ],
    "correctIndex": 2,
    "explanation": "application/x-www-form-urlencoded uses + for spaces; querystring is RFC 3986 oriented and emits %20, a subtle interoperability point.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 918,
    "type": "theoretical",
    "question": "What does parse do with a leading \"?\" in the input string?",
    "options": [
      "It treats the question mark as part of the first key",
      "It throws a SyntaxError",
      "It converts the string to a URL first",
      "It strips it automatically"
    ],
    "correctIndex": 3,
    "explanation": "querystring.parse is strict about separators; callers pass url.search.slice(1) or use URLSearchParams which tolerates the leading ?.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 919,
    "type": "theoretical",
    "question": "What happens to non-string values in querystring.stringify?",
    "options": [
      "Numbers and booleans are coerced to strings, objects become empty-ish representations per encoding",
      "A TypeError is always thrown",
      "Objects are JSON encoded automatically",
      "Values are dropped unless strings"
    ],
    "correctIndex": 0,
    "explanation": "stringify stringifies primitives and uses its encoder for everything else, so callers normally pass strings or arrays thereof.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 920,
    "type": "theoretical",
    "question": "When is querystring still preferable to URLSearchParams in Node code?",
    "options": [
      "It is always faster in every benchmark",
      "When matching legacy Node-specific parse semantics or custom separators",
      "URLSearchParams cannot be used on servers",
      "Querystring decodes JSON bodies automatically"
    ],
    "correctIndex": 1,
    "explanation": "Migration to URLSearchParams is the modern default, but legacy formats and utility expectations keep querystring relevant.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 921,
    "type": "theoretical",
    "question": "What does a WebSocket client send in Sec-WebSocket-Key during the opening handshake?",
    "options": [
      "The TLS private key fingerprint",
      "A static password chosen by the developer",
      "A random base64 nonce the server must hash with the protocol GUID",
      "The session cookie value"
    ],
    "correctIndex": 2,
    "explanation": "The server replies with Sec-WebSocket-Accept computed from key plus GUID, proving it understands the WebSocket protocol.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 922,
    "type": "theoretical",
    "question": "Why do Node servers typically need a library for WebSocket support?",
    "options": [
      "WebSockets are banned in browsers",
      "Upgrades require native addons always",
      "TCP sockets cannot carry WebSocket frames",
      "Core Node handles the HTTP upgrade but not WebSocket framing semantics itself"
    ],
    "correctIndex": 3,
    "explanation": "The upgrade event exposes the raw socket; framing, ping/pong and masking are implemented by ws or similar packages.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 923,
    "type": "theoretical",
    "question": "What does client-to-server masking prevent in WebSockets?",
    "options": [
      "Cache poisoning of intermediate proxies by crafted payloads",
      "TLS interception by servers",
      "HTTP header injection",
      "DNS rebinding attacks"
    ],
    "correctIndex": 0,
    "explanation": "Browsers mask client frames with a random key, so attacker javascript cannot forge predictable bytes in shared proxy caches.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "security"
    ]
  },
  {
    "id": 924,
    "type": "theoretical",
    "question": "What is a WebSocket ping control frame used for?",
    "options": [
      "Encrypting application messages",
      "Detecting dead connections, expecting a pong response",
      "Requesting a new TLS certificate",
      "Upgrading to HTTP/2"
    ],
    "correctIndex": 1,
    "explanation": "Periodic pings surface half-open connections, with pong replies confirming peer liveness at the protocol layer.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 925,
    "type": "theoretical",
    "question": "How does wss:// differ from ws://?",
    "options": [
      "wss is server-only, ws client-only",
      "wss uses UDP, ws uses TCP",
      "wss runs WebSocket over TLS, ws is plaintext",
      "They differ only in default ports and guarantee delivery"
    ],
    "correctIndex": 2,
    "explanation": "The secure scheme implies TLS like https, encrypting frames and authenticating the server with a certificate.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "tls"
    ]
  },
  {
    "id": 926,
    "type": "theoretical",
    "question": "What does the global WebSocket client in Node expose for received messages?",
    "options": [
      "An HTTP response object",
      "A callback-only API like fs",
      "A readable stream of frames directly",
      "A message event with data as string, Blob, ArrayBuffer or Buffer depending on binaryType"
    ],
    "correctIndex": 3,
    "explanation": "The standards-based WebSocket client mirrors browsers, delivering message events configurable for text or binary payloads.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 927,
    "type": "theoretical",
    "question": "What is the purpose of subprotocols in the WebSocket handshake?",
    "options": [
      "Negotiating an application protocol (for example graphql-ws) atop the transport",
      "Selecting TLS cipher suites",
      "Authenticating users with passwords",
      "Compressing frames with permessage-deflate"
    ],
    "correctIndex": 0,
    "explanation": "Subprotocol negotiation labels the semantics carried over the socket, letting servers route by application protocol.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 928,
    "type": "theoretical",
    "question": "Why authenticate during the WebSocket HTTP upgrade rather than after?",
    "options": [
      "Cookies cannot be read after upgrade by spec",
      "Upgrade creates a long-lived connection; later messages lack per-request auth context",
      "TCP sockets reject authorization headers",
      "Authentication must precede TLS handshakes"
    ],
    "correctIndex": 1,
    "explanation": "The handshake is the last HTTP request, so session validation and origin checks there gate the entire socket lifetime.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "security",
      "http"
    ]
  },
  {
    "id": 929,
    "type": "theoretical",
    "question": "What does a close code 1000 on a WebSocket signify?",
    "options": [
      "Endpoint going away purposefully coded by application",
      "TLS handshake failure",
      "Normal closure",
      "Message too large"
    ],
    "correctIndex": 2,
    "explanation": "Well-known codes like 1000 (normal) and 1001 (going away) let peers distinguish intentional shutdowns from aborts.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 930,
    "type": "theoretical",
    "question": "How do WebSockets differ from Server-Sent Events?",
    "options": [
      "SSE supports binary frames, WebSockets cannot",
      "WebSockets require polling",
      "SSE connections are initiated by the server",
      "WebSockets are bidirectional after upgrade, SSE is server-to-client over HTTP"
    ],
    "correctIndex": 3,
    "explanation": "Full-duplex messaging suits interactive apps, while SSE simplicity suits one-way feeds with HTTP caching.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 931,
    "type": "theoretical",
    "question": "What does crypto.scrypt provide over a single fast hash for passwords?",
    "options": [
      "Memory-hard key derivation that makes mass GPU guessing expensive",
      "Reversible encryption of passwords",
      "Guaranteed collision resistance for signatures",
      "Random salt generation automatically per call"
    ],
    "correctIndex": 0,
    "explanation": "scrypt (and bcrypt/argon2) deliberately cost CPU and memory per guess, while callers must still supply unique salts and store parameters.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 932,
    "type": "theoretical",
    "question": "What does crypto.randomInt provide that Math.random-based int generation lacks?",
    "options": [
      "Faster generation for games",
      "Cryptographically secure uniform integers in a range without modulo bias",
      "Deterministic seeded sequences",
      "Floating point values in [0,1)"
    ],
    "correctIndex": 1,
    "explanation": "randomInt draws from CSPRNG bytes with rejection sampling, suitable for tokens and sampling where predictability or bias matters.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 933,
    "type": "theoretical",
    "question": "What does crypto.createCipheriv require that createCipher (legacy) mishandles?",
    "options": [
      "Automatic password salting from a string",
      "A network connection to a key server",
      "An explicit algorithm, key and IV supplied by the caller",
      "A promise based interface"
    ],
    "correctIndex": 2,
    "explanation": "Modern cipher APIs force explicit key/IV management because password-derived legacy encryption used weak EVP derivation.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 934,
    "type": "theoretical",
    "question": "What does generating an ECDH key pair with crypto.createECDH enable?",
    "options": [
      "Signing JWTs directly",
      "Hashing passwords with memory hardness",
      "Verifying TLS certificates",
      "Agreeing a shared secret over an insecure channel using elliptic curve Diffie-Hellman"
    ],
    "correctIndex": 3,
    "explanation": "ECDH peers exchange public keys and derive the same secret, which then seeds symmetric encryption for transport.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 935,
    "type": "theoretical",
    "question": "What does crypto.timingSafeEqual require about its two buffers?",
    "options": [
      "Exactly equal byte lengths, otherwise it throws",
      "Both must be hex strings",
      "They must be independently allocated pools",
      "Lengths may differ, missing bytes compare as zero"
    ],
    "correctIndex": 0,
    "explanation": "Constant-time comparison needs fixed lengths, so callers usually hash inputs first or check length before comparing secrets.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 936,
    "type": "theoretical",
    "question": "What does a secure random salt prevent in password storage?",
    "options": [
      "Brute force entirely on its own",
      "Rainbow table reuse across users and identical password in bulk",
      "GPU acceleration of hashes",
      "Timing attacks on comparisons"
    ],
    "correctIndex": 1,
    "explanation": "Unique salts force attacker work per password and defeat precomputed tables, complementing a slow KDF.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 937,
    "type": "theoretical",
    "question": "What does crypto.subtle expose in Node.js beyond the classic crypto object?",
    "options": [
      "Synchronous ciphers with automatic IVs",
      "Operating-system keychain storage",
      "WebCrypto promise-based APIs for digests, signing and key management",
      "Network TLS sockets"
    ],
    "correctIndex": 2,
    "explanation": "crypto.subtle mirrors browser WebCrypto in Node 20+, enabling portable async cryptographic code.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 938,
    "type": "theoretical",
    "question": "What does crypto.createSign(\"RSA-SHA256\") produce when signed and verified?",
    "options": [
      "Encrypted data only the private key can read",
      "A hash equal to SHA-256 of the input",
      "A certificate signing request automatically",
      "A signature verifiable with the matching public key over the same data and algorithm"
    ],
    "correctIndex": 3,
    "explanation": "Sign/verify pairs prove possession of the private key and message integrity, the basis of JWT and package signatures.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 939,
    "type": "theoretical",
    "question": "Why must an IV for stream cipher modes like GCM be unique per encryption under one key?",
    "options": [
      "Reused nonces leak plaintext XOR patterns and can forge GCM tags",
      "IVs are required to be secret passwords",
      "Reuse only wastes entropy marginally",
      "Uniqueness is purely cosmetic"
    ],
    "correctIndex": 0,
    "explanation": "Nonce misuse in CTR/GCM modes destroys confidentiality and authenticity, so random 96-bit IVs per message are standard.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 940,
    "type": "theoretical",
    "question": "What does crypto.getHashes() report?",
    "options": [
      "Currently running hash computations",
      "Hash algorithm names available in the linked OpenSSL",
      "Hash values of the process executable",
      "Supported TLS cipher suites"
    ],
    "correctIndex": 1,
    "explanation": "Listing algorithms helps portable code feature-detect digests instead of hardcoding unsupported names.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 941,
    "type": "theoretical",
    "question": "What does TextDecoder with { fatal: true } change for invalid byte sequences?",
    "options": [
      "It silently drops invalid bytes",
      "It falls back to latin1 decoding",
      "It throws a TypeError instead of substituting replacement characters",
      "It treats invalid input as empty"
    ],
    "correctIndex": 2,
    "explanation": "Fatal mode surfaces corruption as errors, appropriate when integrity of decoded text matters more than lossy recovery.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 942,
    "type": "theoretical",
    "question": "What does a streaming TextDecoder.decode(chunk, { stream: true }) preserve?",
    "options": [
      "The encoding label for the next independent message",
      "A copy of all previously decoded text",
      "Bom handling for every chunk separately",
      "Incomplete multi-byte sequences across chunk boundaries"
    ],
    "correctIndex": 3,
    "explanation": "Stream mode holds trailing partial characters internally, preventing replacement-character corruption when network chunks split code points.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "streams"
    ]
  },
  {
    "id": 943,
    "type": "theoretical",
    "question": "What does Buffer.toString(\"base64url\") change versus base64?",
    "options": [
      "It omits padding and uses - and _ instead of + and / for URL safety",
      "It encodes with UTF-16 code units",
      "It compresses before encoding",
      "It decodes instead of encodes"
    ],
    "correctIndex": 0,
    "explanation": "Base64url avoids characters that clash with URLs and filenames, standard for JWT segments and tokens.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 944,
    "type": "theoretical",
    "question": "What does the \"latin1\" (binary) Buffer encoding preserve on round-trip?",
    "options": [
      "UTF-8 validity for all sequences",
      "One byte per code unit 0-255, lossless for arbitrary bytes",
      "Only ASCII printable characters",
      "Reversed byte order for network use"
    ],
    "correctIndex": 1,
    "explanation": "latin1 maps bytes directly to code points, letting binary data ride in strings without UTF-8 mangling.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 945,
    "type": "theoretical",
    "question": "What does String.prototype.normalize(\"NFC\") accomplish for identifiers?",
    "options": [
      "It lowercases the string",
      "It strips all non-ASCII characters",
      "It composes combining sequences into canonical equivalent code points",
      "It converts UTF-8 bytes to code units"
    ],
    "correctIndex": 2,
    "explanation": "Normalization ensures visually identical text (e.g. composed vs decomposed accented letters) compares equal and hashes stably.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 946,
    "type": "theoretical",
    "question": "Why can Buffer.byteLength(str, \"utf8\") exceed str.length?",
    "options": [
      "byteLength adds a per-string overhead byte",
      "length counts grapheme clusters instead",
      "byteLength counts hex digits",
      "length counts UTF-16 code units, while non-ASCII characters need multiple UTF-8 bytes"
    ],
    "correctIndex": 3,
    "explanation": "Characters above U+007F expand in UTF-8, so byte counts for storage and wire formats must use byteLength, not .length.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 947,
    "type": "theoretical",
    "question": "What does the hex encoding of a Buffer produce?",
    "options": [
      "Two lowercase hex digits per byte",
      "Base64 text with padding",
      "UTF-8 decoded characters",
      "Decimal byte values separated by commas"
    ],
    "correctIndex": 0,
    "explanation": "Hex doubles size but is safe for logs and debugging, each byte rendered as a pair of hex digits.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 948,
    "type": "theoretical",
    "question": "What does TextEncoder always encode as?",
    "options": [
      "UTF-16LE code units",
      "UTF-8 bytes, the only output encoding it supports",
      "Latin1 bytes for code points below 256",
      "Base64url text"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder is spec-fixed to UTF-8, matching how browsers serialize strings for the network.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 949,
    "type": "theoretical",
    "question": "What is a BOM in UTF-8 text and how do decoders treat it?",
    "options": [
      "An error sequence replacements are generated for",
      "A required prefix for all UTF-8 files",
      "A U+FEFF marker that decoders consume so it does not appear as content",
      "Three bytes appended by encoders automatically"
    ],
    "correctIndex": 2,
    "explanation": "The byte order mark signals encoding to legacy readers; modern UTF-8 decoders strip it rather than emitting U+FEFF.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 950,
    "type": "theoretical",
    "question": "Why must multi-byte characters not be sliced by byte offsets taken from string indexes?",
    "options": [
      "Byte offsets are always larger numbers",
      "Slicing strings changes their encoding permanently",
      "UTF-8 has no multi-byte sequences",
      "String indexes count UTF-16 code units, UTF-8 byte offsets differ for non-ASCII text"
    ],
    "correctIndex": 3,
    "explanation": "Cutting encoded bytes at string-index offsets can split code points, producing replacement characters and corrupt substrings.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 951,
    "type": "theoretical",
    "question": "What does assert.partialDeepStrictEqual verify in newer Node assert APIs?",
    "options": [
      "That specified properties of the actual object deeply equal the expected subset",
      "That arrays have equal lengths only",
      "That functions throw matching errors",
      "That strings match a regular expression"
    ],
    "correctIndex": 0,
    "explanation": "Partial deep equality checks only listed fields, handy when asserting selected fields of large response objects.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 952,
    "type": "theoretical",
    "question": "What does assert.ifError(value) assert?",
    "options": [
      "That value is an Error instance",
      "That value is falsy, typically null from an error-first callback",
      "That a promise rejects",
      "That a function throws synchronously"
    ],
    "correctIndex": 1,
    "explanation": "ifError is the callback-era idiom assert.ifError(err), failing when an error was actually supplied.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "callbacks"
    ]
  },
  {
    "id": 953,
    "type": "theoretical",
    "question": "What does assert.doesNotThrow(fn) verify?",
    "options": [
      "That fn returns a resolved promise",
      "That fn is not the global name of a constructor",
      "That invoking fn completes without throwing",
      "That fn produces no console output"
    ],
    "correctIndex": 2,
    "explanation": "doesNotThrow inverts throws for regression tests that expect previously fixed code paths to stay exception-free.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 954,
    "type": "theoretical",
    "question": "What does assert.rejects(promise, matcher) await internally?",
    "options": [
      "The promise resolves, then the matcher runs on its value",
      "The function must throw inside the matcher",
      "Nothing, rejects only records expectations",
      "The promise must reject with a matching error, otherwise the assertion fails"
    ],
    "correctIndex": 3,
    "explanation": "assert.rejects is awaited in tests for async failures, optionally matching by constructor, regex, object or validation function.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "promises"
    ]
  },
  {
    "id": 955,
    "type": "theoretical",
    "question": "How does assert.match differ from a boolean RegExp.test check in failures?",
    "options": [
      "It throws an AssertionError with actual/expected details when the string does not match",
      "It returns false instead of throwing",
      "It anchors the pattern automatically",
      "It only matches against numbers converted to strings"
    ],
    "correctIndex": 0,
    "explanation": "match throws detailed assertions with the operator and input, making test failures more informative than a bare false.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 956,
    "type": "theoretical",
    "question": "What does assert.strictEqual use that loose equal does not?",
    "options": [
      "Deep object traversal",
      "Object.is semantics for primitives, including NaN equality and -0 distinction",
      "String coercion before comparing",
      "Prototype chain walking"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual follows SameValueZero-ish strict rules via Object.is, so \"1\" never matches 1 and NaN matches NaN.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 957,
    "type": "theoretical",
    "question": "Why is assert/strict preferred in modern test suites?",
    "options": [
      "It runs tests in parallel automatically",
      "It disables error stacks for speed",
      "Its equality methods all use strict comparisons, avoiding accidental loose matches",
      "It converts assertions to console logs"
    ],
    "correctIndex": 2,
    "explanation": "node:assert/strict makes equal behave as strictEqual, removing a long-standing source of vacuous tests.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "testing"
    ]
  },
  {
    "id": 958,
    "type": "theoretical",
    "question": "What does passing a message string as the second argument to assert functions do?",
    "options": [
      "It is printed only on success",
      "It must match the error code",
      "It replaces the actual test value",
      "It becomes the AssertionError message when the assertion fails"
    ],
    "correctIndex": 3,
    "explanation": "Custom messages explain intent in failures, turning a terse AssertionError into an actionable diagnostic.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 959,
    "type": "theoretical",
    "question": "What does assert.throws accept as expected-error forms?",
    "options": [
      "An error class, regex against message, object properties, string substring, or validation function",
      "Only exact thrown strings",
      "Only SyntaxError results from JSON.parse",
      "A promise that must reject"
    ],
    "correctIndex": 0,
    "explanation": "Flexible matchers let tests assert precisely as much as relevant, from error type down to message fragments.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 960,
    "type": "theoretical",
    "question": "What does an AssertionError carry beyond message?",
    "options": [
      "A resolved promise for the test",
      "actual, expected and operator properties describing the failed comparison",
      "The passing test count",
      "A snapshot file path"
    ],
    "correctIndex": 1,
    "explanation": "Structured fields enable custom reporters to render diffs and locations for failures programmatically.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 961,
    "type": "theoretical",
    "question": "What does os.arch() return?",
    "options": [
      "The kernel version",
      "The number of logical cores",
      "The operating system CPU architecture string such as x64 or arm64",
      "The hostname architecture"
    ],
    "correctIndex": 2,
    "explanation": "arch reports the compiled-in CPU architecture of the Node binary, selecting correct native addon builds.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 962,
    "type": "theoretical",
    "question": "What does os.loadavg() return on POSIX systems?",
    "options": [
      "Memory pressure percentages",
      "Per-process CPU times",
      "Network throughput averages",
      "The 1, 5 and 15 minute system load averages"
    ],
    "correctIndex": 3,
    "explanation": "loadavg exposes Unix load averages (empty on Windows), useful for admission control under CPU saturation.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 963,
    "type": "theoretical",
    "question": "What does os.availableParallelism() return?",
    "options": [
      "The number of logical cores available to the process considering cgroup limits",
      "Total system RAM-core ratio",
      "The thread pool default size",
      "The count of worker threads currently idle"
    ],
    "correctIndex": 0,
    "explanation": "availableParallelism respects container CPU quotas better than cpus().length, guiding cluster and worker counts.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "cluster",
      "deployment"
    ]
  },
  {
    "id": 964,
    "type": "theoretical",
    "question": "What do os.networkInterfaces() entries contain per interface?",
    "options": [
      "Routing tables for the interface",
      "Arrays of address descriptors with address, family, internal and mac fields",
      "Only IPv4 addresses as strings",
      "Current throughput counters"
    ],
    "correctIndex": 1,
    "explanation": "Interface descriptors enumerate addresses per device, letting servers bind or advertise the right local IP.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "net"
    ]
  },
  {
    "id": 965,
    "type": "theoretical",
    "question": "What does os.userInfo() provide?",
    "options": [
      "All system user accounts",
      "Authentication tokens for the session",
      "Current user username, uid, gid, shell and homedir fields",
      "Environment variables of the user"
    ],
    "correctIndex": 2,
    "explanation": "userInfo describes the effective user, useful for default paths and permission-aware behavior.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 966,
    "type": "theoretical",
    "question": "What does os.release() return?",
    "options": [
      "The Node.js version",
      "The application version from package.json",
      "The CPU model name",
      "The operating system kernel release string"
    ],
    "correctIndex": 3,
    "explanation": "release exposes kernel detail (uname -r equivalent), distinct from platform traces like darwin or win32.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 967,
    "type": "theoretical",
    "question": "Why is os.cpus() model information useful in diagnostics?",
    "options": [
      "It identifies processor type and speed alongside logical core counts",
      "It lists running processes on each core",
      "It measures per-core temperatures reliably",
      "It replaces loadavg calculations"
    ],
    "correctIndex": 0,
    "explanation": "cpu descriptors include model and times, helping correlate performance anomalies with heterogeneous hardware.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "performance"
    ]
  },
  {
    "id": 968,
    "type": "theoretical",
    "question": "What does os.devNull return?",
    "options": [
      "A writable stream discarding all data",
      "The platform path to the null device such as /dev/null",
      "The directory for temporary files",
      "An environment variable name constant"
    ],
    "correctIndex": 1,
    "explanation": "devNull gives the correct discard path per platform for child process stdio configuration.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "child-process"
    ]
  },
  {
    "id": 969,
    "type": "theoretical",
    "question": "What does os.hostname() return that differs from os.userInfo().username?",
    "options": [
      "The domain of the corporate email",
      "The name of the primary DNS server",
      "The network hostname of the machine, not the logged-in user",
      "The current shell prompt string"
    ],
    "correctIndex": 2,
    "explanation": "hostname identifies the machine itself for logs and clustering, while username identifies the account.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 970,
    "type": "theoretical",
    "question": "What does os.uptime() measure?",
    "options": [
      "Time since the Node process started",
      "Total CPU time consumed by all processes",
      "Duration of the longest socket connection",
      "Seconds the operating system has been up since boot"
    ],
    "correctIndex": 3,
    "explanation": "System uptime complements process.uptime() by tracking host lifetime across application restarts.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "process"
    ]
  },
  {
    "id": 971,
    "type": "theoretical",
    "question": "What does the readline \"close\" event on an Interface signal?",
    "options": [
      "Input ended or close() was called, with no further lines forthcoming",
      "The first line was received",
      "Raw mode was enabled",
      "An error occurred reading stdin"
    ],
    "correctIndex": 0,
    "explanation": "close is the terminal lifecycle event, the point where cleanup and summaries happen in line-based tools.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 972,
    "type": "theoretical",
    "question": "What does rl.pause() do to input flowing?",
    "options": [
      "It clears all buffered lines permanently",
      "It pauses the underlying input stream consumption until resume() is called",
      "It emits a pause event only",
      "It converts the interface to object mode"
    ],
    "correctIndex": 1,
    "explanation": "pause applies backpressure from the application, letting handlers process accumulated lines before more input is read.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 973,
    "type": "theoretical",
    "question": "What does the completer option of createInterface provide?",
    "options": [
      "Automatic syntax highlighting for input lines",
      "Validation that rejects malformed lines",
      "A function returning [ completions, prefix ] for tab completion",
      "A promise resolved at close"
    ],
    "correctIndex": 2,
    "explanation": "Custom completers power application-specific tab completion inside interactive CLIs built on readline.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 974,
    "type": "theoretical",
    "question": "How does terminal:false affect a readline interface?",
    "options": [
      "It prevents reading from pipes",
      "It forces raw mode on stdin",
      "It buffers all output indefinitely",
      "It disables TTY-specific handling like echoing and line editing"
    ],
    "correctIndex": 3,
    "explanation": "Non-terminal mode suits pipes and tests where keypress semantics and ANSI handling would corrupt scripted input.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "tty"
    ]
  },
  {
    "id": 975,
    "type": "theoretical",
    "question": "What does rl.setPrompt() change?",
    "options": [
      "The text written before subsequent question() calls",
      "The return type of line events",
      "The input stream encoding permanently",
      "Completion candidates for the next line"
    ],
    "correctIndex": 0,
    "explanation": "setPrompt updates the displayed prompt; prompt() redisplays it when the interface resumes interactive input.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 976,
    "type": "theoretical",
    "question": "What does readline.createInterface do if input is omitted in older usage?",
    "options": [
      "It throws immediately",
      "It defaults input to process.stdin",
      "It reads from the first imported file",
      "It simulates lines from argv"
    ],
    "correctIndex": 1,
    "explanation": "The conversational default is stdin, though explicit input is clearer and testable with PassThrough streams.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 977,
    "type": "theoretical",
    "question": "What is the purpose of crlfDelay Infinity in readline options?",
    "options": [
      "It delays output lines by one second",
      "It treats \r alone as two line breaks",
      "It waits indefinitely for a possible \r in a \r\n split across chunks before emitting the line",
      "It disables handling of \r\n entirely"
    ],
    "correctIndex": 2,
    "explanation": "crlfDelay guards against splitting a CRLF terminator that arrives in separate chunks, avoiding a spurious empty line.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 978,
    "type": "theoretical",
    "question": "What does the async iterator of a readline Interface yield?",
    "options": [
      "Raw keypress events",
      "Chunks of undecoded bytes",
      "Question prompts and answers pairs",
      "Each input line as a string in order"
    ],
    "correctIndex": 3,
    "explanation": "Interfaces are async iterable, enabling for await (const line of rl) control flow over interactive input.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "async-await"
    ]
  },
  {
    "id": 979,
    "type": "theoretical",
    "question": "Why close a readline interface explicitly in scripts?",
    "options": [
      "It releases stdin listeners so the process can exit naturally",
      "Closing flushes buffered output to a file automatically",
      "Interfaces leak file descriptors per line otherwise",
      "Node warns after ten open interfaces"
    ],
    "correctIndex": 0,
    "explanation": "An open interface keeps stdin flowing and the loop alive; close() signals completion for deterministic shutdown.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "process"
    ]
  },
  {
    "id": 980,
    "type": "theoretical",
    "question": "What does writing to the output option of createInterface do?",
    "options": [
      "It saves all lines to the given file automatically",
      "It directs prompts and echoed input there instead of process.stdout",
      "It replaces console.log globally",
      "It is ignored when terminal is false"
    ],
    "correctIndex": 1,
    "explanation": "Separating input and output streams lets embedded interfaces converse over sockets with prompts and history intact.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 981,
    "type": "theoretical",
    "question": "What does tty.WriteStream add over a plain socket?",
    "options": [
      "TLS encryption for output",
      "Automatic compression of long lines",
      "Terminal sizing methods like getColorDepth and cursor helpers",
      "Promise based write completion only"
    ],
    "correctIndex": 2,
    "explanation": "WriteStream wraps fd-backed streams with terminal capabilities, while ordinary pipes use generic stream interfaces.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 982,
    "type": "theoretical",
    "question": "What does rs.getWindowSize() return on a tty.ReadStream?",
    "options": [
      "The number of buffered keystrokes",
      "The color depth as a string",
      "Input bytes per second estimate",
      "[ columns, rows ] dimensions of the terminal window"
    ],
    "correctIndex": 3,
    "explanation": "Window size drives responsive CLI layouts, updated via the resize event when the terminal changes dimensions.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 983,
    "type": "theoretical",
    "question": "What does the ReadStream \"keypress\" interaction require raw mode for?",
    "options": [
      "Delivering individual key events without line buffering or echo",
      "Enabling mouse reporting",
      "Sending SIGINT to the process group",
      "Reading from redirected files"
    ],
    "correctIndex": 0,
    "explanation": "Raw mode passes keystrokes immediately, the prerequisite for games, editors and prompt libraries.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "readline"
    ]
  },
  {
    "id": 984,
    "type": "theoretical",
    "question": "What does process.stdout.getColorDepth() depend on?",
    "options": [
      "The number of CPU cores",
      "TERM, COLORTERM and related environment variables plus isTTY",
      "Package type in package.json",
      "The locale file selected"
    ],
    "correctIndex": 1,
    "explanation": "Color capability detection reads environment conventions so CLIs only emit ANSI sequences terminals can render.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "environment-variables"
    ]
  },
  {
    "id": 985,
    "type": "theoretical",
    "question": "Why do CLIs disable colors when stdout is piped?",
    "options": [
      "Pipes cannot transmit escape bytes",
      "Color detection removes itself automatically on pipes always",
      "ANSI escapes corrupt files and confuse downstream text processors",
      "Piped output is encrypted in transit"
    ],
    "correctIndex": 2,
    "explanation": "isTTY false means output is likely consumed by tools rather than eyes, so decoration should be suppressed.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "console"
    ]
  },
  {
    "id": 986,
    "type": "theoretical",
    "question": "What does tty.ReadStream.prototype.isRaw indicate after setRawMode(true)?",
    "options": [
      "Input came from a redirected file",
      "The terminal supports 24-bit color",
      "Resize events are being delivered",
      "The stream is currently in raw terminal mode"
    ],
    "correctIndex": 3,
    "explanation": "isRaw reflects the mode flag so shutdown code can reliably restore cooked mode and echo behavior.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 987,
    "type": "theoretical",
    "question": "What is the consequence of leaving a terminal in raw mode after a crash?",
    "options": [
      "The shell loses echo and line editing until reset",
      "The terminal window permanently closes",
      "Node processes can no longer start",
      "Colors are inverted for the session only"
    ],
    "correctIndex": 0,
    "explanation": "Cleanup handlers must restore cooked mode on exit paths, otherwise the user terminal misbehaves afterward.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "error-handling"
    ]
  },
  {
    "id": 988,
    "type": "theoretical",
    "question": "What columns/rows data arrives with the tty \"resize\" event source?",
    "options": [
      "An object { width, height } is passed as the event argument",
      "The stream emits resize; handlers query getWindowSize() for fresh dimensions",
      "Only rows are provided, columns never change",
      "Resize events carry the full screen buffer"
    ],
    "correctIndex": 1,
    "explanation": "Listening for resize and re-querying dimensions keeps full-screen TUIs aligned after terminal reflows.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 989,
    "type": "theoretical",
    "question": "How does tty.isatty behave for process.stdout when redirected to a file?",
    "options": [
      "It reports true based on the global isTTY flag only",
      "It throws an error on files",
      "It reports false because the fd is not a terminal device",
      "It returns the file size instead"
    ],
    "correctIndex": 2,
    "explanation": "isatty interrogates the descriptor itself, correlating with isTTY on standard streams.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 990,
    "type": "theoretical",
    "question": "What extra methods does a tty.WriteStream expose for cursor movement in CLIs like prompts?",
    "options": [
      "spawn and exec helpers",
      "TLS handshake controls",
      "HTTP header manipulation",
      "cursorTo, moveCursor and clearLine helpers building on terminal control"
    ],
    "correctIndex": 3,
    "explanation": "These helpers emit standard ANSI sequences, letting prompt libraries redraw input without manual escape bookkeeping.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "console"
    ]
  },
  {
    "id": 991,
    "type": "theoretical",
    "question": "What does child_process.exec buffer that spawn does not inherently?",
    "options": [
      "Complete stdout and stderr, delivered together to its callback",
      "The child environment variables",
      "Exit signals as promises",
      "Stdin chunks for replay"
    ],
    "correctIndex": 0,
    "explanation": "exec collects output in memory (with a maxBuffer cap), convenient for short commands but risky for voluminous output.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 992,
    "type": "theoretical",
    "question": "What does the shell option to exec/spawn change about command parsing?",
    "options": [
      "It hides the child from process listings",
      "It runs the command through a shell, enabling pipes, redirects and glob expansion",
      "It forces the command to run as administrator",
      "It converts output to JSON automatically"
    ],
    "correctIndex": 1,
    "explanation": "Shell execution interprets metacharacters, which is powerful but injection-prone when arguments come from users.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "security"
    ]
  },
  {
    "id": 993,
    "type": "theoretical",
    "question": "What does child.kill(signal) deliver by default?",
    "options": [
      "SIGKILL unconditionally",
      "SIGHUP only on Windows",
      "SIGTERM to terminate the child",
      "A polite stdin EOF"
    ],
    "correctIndex": 2,
    "explanation": "SIGTERM asks the child to shut down gracefully; SIGKILL is the uncatchable escalation when it refuses.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 994,
    "type": "theoretical",
    "question": "What do the \"exit\" and \"close\" events on a ChildProcess distinguish?",
    "options": [
      "They are identical aliases",
      "close fires first always",
      "exit is only for shell children",
      "exit fires when the process ends; close fires after its stdio streams have closed"
    ],
    "correctIndex": 3,
    "explanation": "Listening for close ensures piped output is fully drained before treating the child result as complete.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "streams"
    ]
  },
  {
    "id": 995,
    "type": "theoretical",
    "question": "What does execFile avoid versus exec when invoking a binary with arguments?",
    "options": [
      "Shell interpretation of the command line, taking an argument array directly",
      "Buffering of command output",
      "The need for an executable path",
      "Callback-based error reporting"
    ],
    "correctIndex": 0,
    "explanation": "execFile avoids shell quoting pitfalls, making user supplied arguments safer when passed as discrete entries.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "security"
    ]
  },
  {
    "id": 996,
    "type": "theoretical",
    "question": "What does fork() add over spawn(process.execPath, [script])?",
    "options": [
      "Automatic load balancing across cores",
      "An IPC channel by default for message passing between parent and child",
      "Shared memory arrays by default",
      "A built-in HTTP server in the child"
    ],
    "correctIndex": 1,
    "explanation": "fork wires serialization messages (and optionally handles) so Node children coordinate without manual stdio protocols.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "worker-threads"
    ]
  },
  {
    "id": 997,
    "type": "theoretical",
    "question": "What does spawnSync return that async spawn streams instead?",
    "options": [
      "A promise for the exit code",
      "A live ChildProcess handle mid-run",
      "A result object with status, stdout, stderr and error after blocking completion",
      "Nothing, output is discarded"
    ],
    "correctIndex": 2,
    "explanation": "Sync variants block the parent until the child finishes, convenient for build scripts, terrible for servers.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 998,
    "type": "theoretical",
    "question": "What does the detached option to spawn achieve?",
    "options": [
      "The child is hidden from the OS process table",
      "Parent and child share memory directly",
      "The child inherits the parent event loop",
      "The child runs independent of the parent, surviving parent exit when stdio is unbound"
    ],
    "correctIndex": 3,
    "explanation": "Detached children with unref let daemons outlive their spawner, used for background workers after CLI exit.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "deployment"
    ]
  },
  {
    "id": 999,
    "type": "theoretical",
    "question": "What does child.unref() do?",
    "options": [
      "It lets the parent exit even if the child is still running",
      "It kills the child immediately",
      "It detaches stdio pipes automatically",
      "It converts the child to a worker thread"
    ],
    "correctIndex": 0,
    "explanation": "Unref removes the child handle from loop-keeping handles, the standard pairing with detached process spawning.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "event-loop"
    ]
  },
  {
    "id": 1000,
    "type": "theoretical",
    "question": "Why validate arguments before passing them to child_process APIs?",
    "options": [
      "Child processes reject unknown arguments automatically",
      "Argument injection and shell metacharacters can execute unintended commands",
      "Validation improves child stdout buffering",
      "Arguments are limited to eight by the OS"
    ],
    "correctIndex": 1,
    "explanation": "Trust boundaries apply at process creation too: allowlists and execFile argument arrays prevent command injection.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "security"
    ]
  },
  {
    "id": 1001,
    "type": "theoretical",
    "question": "What does workerData contain inside a worker thread?",
    "options": [
      "A live reference to parent memory",
      "The parent process environment object by reference",
      "The structured-cloneable value passed in Worker options by the parent",
      "Any function defined in the parent module"
    ],
    "correctIndex": 2,
    "explanation": "workerData is a serialized copy handed at construction, so workers start with initial configuration, not shared references.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1002,
    "type": "theoretical",
    "question": "What does parentPort.postMessage serialize by default?",
    "options": [
      "Only strings, other types throw",
      "A JSON string always",
      "Function references to the parent",
      "The value using structured clone semantics between threads"
    ],
    "correctIndex": 3,
    "explanation": "Messages are cloned (with transferable types movable), so mutations on one side do not alias the other side contents.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "event-emitter"
    ]
  },
  {
    "id": 1003,
    "type": "theoretical",
    "question": "What does Atomics enable with SharedArrayBuffer and worker threads?",
    "options": [
      "Synchronized atomic reads, writes and waits on shared typed arrays",
      "Automatic garbage collection sharing",
      "TLS termination in workers",
      "Promise creation across threads"
    ],
    "correctIndex": 0,
    "explanation": "Atomics operations make lock-free coordination safe for counters and queues shared between main thread and workers.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1004,
    "type": "theoretical",
    "question": "What does worker.terminate() do that postMessage cannot?",
    "options": [
      "It gracefully flushes pending messages",
      "It forcefully stops the worker thread execution",
      "It converts the worker into a child process",
      "It restarts the worker with fresh workerData"
    ],
    "correctIndex": 1,
    "explanation": "terminate is the hard stop for hung workers, returning a promise that resolves once the thread has exited.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1005,
    "type": "theoretical",
    "question": "What does isMainThread distinguish inside a module?",
    "options": [
      "Whether the module is the package entry point",
      "Whether strict mode is active",
      "Whether executing code runs on the main thread or a worker thread",
      "Whether the process is a cluster primary"
    ],
    "correctIndex": 2,
    "explanation": "The same file often branches on isMainThread to behave as spawner or worker, a common single-file pattern.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1006,
    "type": "theoretical",
    "question": "What does transferring an ArrayBuffer in postMessage accomplish?",
    "options": [
      "The buffer is encrypted in transit",
      "Both sides keep writable views simultaneously",
      "The buffer is persisted to disk",
      "Ownership moves to the receiver, detaching it on the sender without copying bytes"
    ],
    "correctIndex": 3,
    "explanation": "Transfer lists move buffers zero-copy, ideal for passing large results back from CPU workers.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "buffers"
    ]
  },
  {
    "id": 1007,
    "type": "theoretical",
    "question": "How do worker threads differ from cluster child processes in resource use?",
    "options": [
      "Workers share one process address space with separate V8 isolates, children are separate OS processes",
      "Workers are always heavier than processes",
      "Cluster workers share memory by default, threads do not",
      "Threads cannot run JavaScript modules"
    ],
    "correctIndex": 0,
    "explanation": "Threads are cheaper to spawn and can share memory deliberately, while processes isolate crashes at OS level.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "cluster"
    ]
  },
  {
    "id": 1008,
    "type": "theoretical",
    "question": "What does MessageChannel inside worker_threads provide?",
    "options": [
      "An HTTP upgrade channel",
      "A pair of MessagePorts for direct communication between any two contexts",
      "A replacement for the thread pool",
      "Shared timers between threads"
    ],
    "correctIndex": 1,
    "explanation": "MessagePorts can be passed around to build custom topologies beyond simple parent-worker pairs.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1009,
    "type": "theoretical",
    "question": "What does the worker \"error\" event signal?",
    "options": [
      "A normal message from the parent",
      "The worker finished its queued tasks",
      "An uncaught exception inside the worker thread",
      "The thread pool is saturated"
    ],
    "correctIndex": 2,
    "explanation": "Unhandled worker exceptions surface as error events on the Worker handle, letting parents restart or report jobs.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "error-handling"
    ]
  },
  {
    "id": 1010,
    "type": "theoretical",
    "question": "When are worker threads preferable to child processes for CPU work?",
    "options": [
      "When untrusted code must be OS-isolated",
      "When the work needs separate privileges",
      "When persistent daemons longer than the parent are required",
      "When low-latency messaging and shared memory matter within one trusted process"
    ],
    "correctIndex": 3,
    "explanation": "Threads excel for tightly coupled parallel computation, while processes suit isolation, privilege separation and longevity.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "performance"
    ]
  },
  {
    "id": 1011,
    "type": "theoretical",
    "question": "What does cluster.schedulingPolicy control in the primary?",
    "options": [
      "How connections are distributed between workers (round-robin vs OS-level)",
      "CPU affinity of worker processes",
      "The order workers are forked at startup",
      "TLS certificate selection per worker"
    ],
    "correctIndex": 0,
    "explanation": "Round-robin hands sockets to workers in the primary, while SCHED_NONE lets the OS balance accepts for better throughput on some platforms.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1012,
    "type": "theoretical",
    "question": "What does cluster.worker.send(message) deliver in a worker?",
    "options": [
      "An HTTP response to the client",
      "An IPC message to the primary process",
      "A signal to the operating system",
      "A write to the shared log file"
    ],
    "correctIndex": 1,
    "explanation": "Workers communicate with the primary over the fork IPC channel, used for coordination, shutdown and custom protocols.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 1013,
    "type": "theoretical",
    "question": "What does cluster.fork() return?",
    "options": [
      "The child pid as a number only",
      "A promise resolving when the worker listens",
      "A Worker object for the newly created child process",
      "A shared server handle"
    ],
    "correctIndex": 2,
    "explanation": "The returned Worker exposes process, send, kill and event hooks for lifecycle management of that child.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 1014,
    "type": "theoretical",
    "question": "How does the primary share a listening port with workers?",
    "options": [
      "Each worker binds its own port and a proxy routes",
      "The primary proxies HTTP requests to workers",
      "Workers connect to the primary as clients",
      "Workers inherit the server handle through IPC so all can accept on one port"
    ],
    "correctIndex": 3,
    "explanation": "Handle passing lets multiple processes accept on the same socket, distributing connections across cores.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "http"
    ]
  },
  {
    "id": 1015,
    "type": "theoretical",
    "question": "What should a primary do when a worker exits unexpectedly?",
    "options": [
      "Log and fork a replacement to restore capacity, with backoff limits",
      "Exit itself immediately always",
      "Ignore it until deployment",
      "Reconnect the dead worker without forking"
    ],
    "correctIndex": 0,
    "explanation": "Self-healing primaries refork crashed workers while guarding against crash loops that would fork-bomb the host.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "deployment"
    ]
  },
  {
    "id": 1016,
    "type": "theoretical",
    "question": "What distinguishes cluster workers from worker threads for scaling an HTTP server?",
    "options": [
      "Threads can share ports directly, workers cannot",
      "Workers are separate processes sharing ports; threads share one process",
      "Workers must use IPC sockets, threads use TCP",
      "They are interchangeable names for the same API"
    ],
    "correctIndex": 1,
    "explanation": "Cluster isolates crashes per process and scales listen sockets, whereas threads parallelize CPU inside one process.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "worker-threads"
    ]
  },
  {
    "id": 1017,
    "type": "theoretical",
    "question": "What does Worker.disconnect() do in cluster?",
    "options": [
      "It kills the worker instantly with SIGKILL",
      "It closes the IPC channel permanently without exit listeners",
      "It stops the worker from accepting new connections but lets in-flight work finish before exit",
      "It removes the worker from the process table"
    ],
    "correctIndex": 2,
    "explanation": "Graceful worker shutdown disconnects listeners first, draining requests before the process terminates supervision-cleanly.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1018,
    "type": "theoretical",
    "question": "What does cluster.isWorker report inside a forked child?",
    "options": [
      "true only on the primary during fork()",
      "false for all code paths by default",
      "Whether a worker thread exists",
      "true when running as a cluster worker process"
    ],
    "correctIndex": 3,
    "explanation": "Branching on isPrimary/isWorker lets one entry file serve both roles, the canonical cluster bootstrap pattern.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1019,
    "type": "theoretical",
    "question": "Why limit cluster worker count near available parallelism?",
    "options": [
      "More processes than cores mainly adds context switching and memory overhead without throughput",
      "Node forbids more workers than ports",
      "Each worker needs its own certificate",
      "IPC channels cap at one worker per core by OS rule"
    ],
    "correctIndex": 0,
    "explanation": "Sizing workers to cores (from os.availableParallelism()) balances utilization against memory duplication across processes.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "os",
      "performance"
    ]
  },
  {
    "id": 1020,
    "type": "theoretical",
    "question": "What does setupPrimary({ silent }) suppress for forked workers?",
    "options": [
      "Worker error events on the primary",
      "Worker stdout/stderr inheritance, so output is routed through IPC instead of direct streams",
      "TLS handshake logs",
      "Cluster scheduling itself"
    ],
    "correctIndex": 1,
    "explanation": "Silent mode lets the primary aggregate worker logs centrally rather than interleaving raw process output.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "logging"
    ]
  },
  {
    "id": 1021,
    "type": "theoretical",
    "question": "What does the built-in test runner discover when invoked by node --test with no paths?",
    "options": [
      "Every .js file in node_modules",
      "Only files listed in package.json main",
      "Files matching test patterns such as *.test.js under the working tree conventions",
      "Nothing without a configuration file"
    ],
    "correctIndex": 2,
    "explanation": "Default globbing finds test-named files, letting node --test serve as the zero-config CI entry point.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1022,
    "type": "theoretical",
    "question": "What does describe/it provide over bare test() calls?",
    "options": [
      "Automatic mocking of fs and http",
      "Parallel execution guarantees per file",
      "Snapshot generation for outputs",
      "Grouped suites with nested structure and shared hooks"
    ],
    "correctIndex": 3,
    "explanation": "describe organizes related cases and before/after hooks scope setup to groups, reducing duplication in suites.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1023,
    "type": "theoretical",
    "question": "What does the mock module in node:test provide?",
    "options": [
      "Mock functions, timers and timers methods for isolating units under test",
      "A fake HTTP server implementation",
      "Automatic database seeding",
      "Coverage instrumentation"
    ],
    "correctIndex": 0,
    "explanation": "mock.fn and mock.timers let tests stub collaborators and control time without external libraries.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1024,
    "type": "theoretical",
    "question": "What does a test context (t) passed to test callbacks enable?",
    "options": [
      "Changing the global assertion library",
      "Per-test diagnostics, subtests, cleanup hooks and skip/todo marking",
      "Automatic retries after failures",
      "Parallel workers per assertion"
    ],
    "correctIndex": 1,
    "explanation": "The context object scopes lifecycle helpers like t.after to the individual test, improving isolation.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1025,
    "type": "theoretical",
    "question": "How does test concurrency default behave for top-level tests in a file?",
    "options": [
      "All tests run fully parallel by default",
      "Order is randomized per run",
      "Tests in one file run sequentially by default unless concurrency is requested",
      "Files execute tests concurrently across processes always"
    ],
    "correctIndex": 2,
    "explanation": "Deterministic sequential execution within a file avoids shared-state races, while different files may run in parallel processes.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1026,
    "type": "theoretical",
    "question": "What does --test-reporter=spec change?",
    "options": [
      "The test discovery patterns",
      "Assertion strictness in node:assert",
      "Coverage collection automatically",
      "Human-readable hierarchical output instead of the default TAP stream"
    ],
    "correctIndex": 3,
    "explanation": "Reporters render results; spec output suits terminals, TAP suits CI parsers and tooling.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1027,
    "type": "theoretical",
    "question": "What is a fixture-style before/after hook in node:test used for?",
    "options": [
      "Setup and teardown such as starting servers or seeding data around a suite",
      "Randomizing test order per run",
      "Replacing assertions with snapshots",
      "Mocking the clock globally"
    ],
    "correctIndex": 0,
    "explanation": "Lifecycle hooks guarantee expensive resources exist for a suite and are released even when individual tests fail.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1028,
    "type": "theoretical",
    "question": "What does t.skip(reason) inside a test accomplish?",
    "options": [
      "It throws a special error failing the suite",
      "It marks the test as skipped with a reason, not failed",
      "It retries the test once",
      "It deletes the test from discovery"
    ],
    "correctIndex": 1,
    "explanation": "Skips document environment-dependent gaps (missing services, platform features) without turning CI red.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1029,
    "type": "theoretical",
    "question": "Why test error paths explicitly in Node APIs?",
    "options": [
      "Errors cannot occur in tested code",
      "Coverage counts error lines automatically",
      "Error-first, rejection and throw behaviors diverge; happy-path tests miss the contract",
      "Node suppresses unhandled errors in tests"
    ],
    "correctIndex": 2,
    "explanation": "Suites should pin failure modes (codes, messages, settlements) because callers branch on exactly those details.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "error-handling"
    ]
  },
  {
    "id": 1030,
    "type": "theoretical",
    "question": "What does the --experimental-test-coverage flag add to node --test runs?",
    "options": [
      "Automatic assertion generation from snapshots",
      "Parallel test sharding across machines",
      "Mock timers installation",
      "Line coverage reporting for executed files"
    ],
    "correctIndex": 3,
    "explanation": "Built-in coverage shows which lines tests exercise, guiding additions where critical branches remain untested.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "debugging"
    ]
  },
  {
    "id": 1031,
    "type": "theoretical",
    "question": "Why emit structured (JSON) logs for production Node servers?",
    "options": [
      "Machines can parse fields, filter by level and correlate request ids across services",
      "JSON logs are smaller in every case",
      "Humans cannot read structured logs at all",
      "Console methods stop working with JSON emitters"
    ],
    "correctIndex": 0,
    "explanation": "One JSON object per line preserves types and context, enabling aggregation queries instead of regex archaeology.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1032,
    "type": "theoretical",
    "question": "What is a correlation/request id in logging practice?",
    "options": [
      "The TCP port of the server",
      "An identifier threaded through logs of one logical request across layers",
      "The package version string",
      "A hash of the log file name"
    ],
    "correctIndex": 1,
    "explanation": "Propagating a request id (often via AsyncLocalStorage) lets operators reconstruct one request journey from many log lines.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "async-hooks"
    ]
  },
  {
    "id": 1033,
    "type": "theoretical",
    "question": "When should routine request logs be at info level rather than debug?",
    "options": [
      "Info and debug are identical thresholds",
      "Debug logs cannot be enabled in production safely",
      "Info is for notable lifecycle events; per-request chatter belongs at debug in production",
      "Info excludes timestamps so it is cheaper"
    ],
    "correctIndex": 2,
    "explanation": "Level discipline keeps production log volume survivable while debug switches retain detail for incidents.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1034,
    "type": "theoretical",
    "question": "Why redact secrets and PII before writing logs?",
    "options": [
      "Redaction is handled automatically by console",
      "Secrets compressed in logs become unreadable",
      "Logging libraries encrypt fields by default",
      "Logs are copied to aggregators and backups with broader access than the app database"
    ],
    "correctIndex": 3,
    "explanation": "Treat log sinks as semi-public storage: strip passwords, tokens and personal data before emission.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "security"
    ]
  },
  {
    "id": 1035,
    "type": "theoretical",
    "question": "What does writing logs to stdout (12-factor style) simplify?",
    "options": [
      "Platforms capture and rotate streams uniformly without app-level file handling",
      "Log files grow unbounded safely",
      "Applications need no log levels",
      "stdout writes are automatically persisted forever"
    ],
    "correctIndex": 0,
    "explanation": "Container platforms own collection and retention when apps emit to stdout/stderr, removing in-app rotation code.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 1036,
    "type": "theoretical",
    "question": "Why include error stacks only at error level logging?",
    "options": [
      "Stacks cannot be serialized to JSON",
      "Stacks are bulky and low-signal for expected warnings, but essential for failures",
      "Lower levels strip properties automatically",
      "Stacks trigger process exit by themselves"
    ],
    "correctIndex": 1,
    "explanation": "Graduated verbosity keeps routine warnings scannable while preserving full diagnostics where action is required.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "error-handling"
    ]
  },
  {
    "id": 1037,
    "type": "theoretical",
    "question": "What is log sampling used for in high-traffic services?",
    "options": [
      "Encrypting logs before shipping",
      "Sorting log lines by timestamp",
      "Recording a fraction of routine events to bound volume and cost while keeping failures complete",
      "Disabling all errors under load"
    ],
    "correctIndex": 2,
    "explanation": "Sampling trims predictable successes, retaining errors at 100% so signal-to-noise and storage stay manageable.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 1038,
    "type": "theoretical",
    "question": "How do child loggers with bound context help code?",
    "options": [
      "They write to separate files per module automatically",
      "They disable parent levels entirely",
      "They buffer messages until process exit",
      "They carry fixed fields (module, requestId) so call sites only add the varying data"
    ],
    "correctIndex": 3,
    "explanation": "Bound child loggers reduce repetition and inconsistency, a standard pattern in pino and winston usage.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1039,
    "type": "theoretical",
    "question": "Why avoid console.log of huge objects in production request paths?",
    "options": [
      "Inspection and I/O cost scale with object size and can stall the event loop",
      "Console truncates all objects to empty",
      "Objects cannot be logged after awaiting",
      "Logging changes object prototypes"
    ],
    "correctIndex": 0,
    "explanation": "Synchronous formatting of deeply nested payloads blocks other requests; log selected fields instead.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 1040,
    "type": "theoretical",
    "question": "What does a health-versus-readiness distinction mean for logs?",
    "options": [
      "Both should log at error level always",
      "Liveness probes are expected noise; readiness failures deserve alertable error logs",
      "Health endpoints must never be logged",
      "Readiness logs replace metrics entirely"
    ],
    "correctIndex": 1,
    "explanation": "Separating probe traffic from genuine dependency failures keeps alerts focused on actionable incidents.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 1041,
    "type": "theoretical",
    "question": "What defense-in-depth principle applies to Node server configuration?",
    "options": [
      "One strong password is sufficient everywhere",
      "Security belongs only at the network edge",
      "Multiple layers (TLS, validation, least privilege, headers) so one failure is not total compromise",
      "Dependencies need no auditing when the app is small"
    ],
    "correctIndex": 2,
    "explanation": "Defense in depth assumes individual controls fail, layering transport, input and runtime protections.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 1042,
    "type": "theoretical",
    "question": "What does the npm audit signatures / provenance ecosystem help verify?",
    "options": [
      "User passwords stored by applications",
      "TLS certificate expiry dates",
      "HTTP response header correctness",
      "That published packages were built by claimed publishers from claimed sources"
    ],
    "correctIndex": 3,
    "explanation": "Provenance attestations bind artifacts to CI identities, raising the bar against account-takeover publishing attacks.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "npm"
    ]
  },
  {
    "id": 1043,
    "type": "theoretical",
    "question": "Why run Node servers with least privilege (non-root user)?",
    "options": [
      "A compromise then lacks system-wide powers for persistence and lateral movement",
      "Root users cannot read environment variables",
      "Non-root always improves performance",
      "Privileges are inherited by child processes only"
    ],
    "correctIndex": 0,
    "explanation": "Dropping privileges contains breaches to the application account, a foundational container practice.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 1044,
    "type": "theoretical",
    "question": "What does parameterized querying prevent in database-backed Node apps?",
    "options": [
      "Slow query plans from large tables",
      "SQL injection via values being bound as data rather than parsed as SQL",
      "Connection pool exhaustion",
      "Missing indexes on foreign keys"
    ],
    "correctIndex": 1,
    "explanation": "Placeholders keep user input out of SQL grammar, eliminating the classic injection class when used consistently.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 1045,
    "type": "theoretical",
    "question": "What do security response headers like Content-Security-Policy mitigate?",
    "options": [
      "Server CPU exhaustion",
      "TLS handshake failures",
      "Browser-side exploitation of injected scripts and resource loading abuse",
      "Database deadlocks"
    ],
    "correctIndex": 2,
    "explanation": "CSP constrains script origins, reducing XSS impact even if an injection slips past output encoding.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "http"
    ]
  },
  {
    "id": 1046,
    "type": "theoretical",
    "question": "What rate limiting protects a public Node API against?",
    "options": [
      "TLS certificate expiry",
      "Slow DNS resolution",
      "Heap fragmentation",
      "Credential stuffing, scraping and resource exhaustion from abusive clients"
    ],
    "correctIndex": 3,
    "explanation": "Per-IP or per-account limits slow automated attacks and cap cost, complemented by body size limits.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "http"
    ]
  },
  {
    "id": 1047,
    "type": "theoretical",
    "question": "Why pin and review dependencies rather than installing latest blindly?",
    "options": [
      "The supply chain is code execution at install and runtime; lockfiles and audits control the blast radius",
      "Latest versions are always malicious",
      "Lockfiles prevent all vulnerabilities",
      "Audits replace the need for updates"
    ],
    "correctIndex": 0,
    "explanation": "Every dependency is trusted code, so reproducible installs plus advisory monitoring keep that trust explicit.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "npm"
    ]
  },
  {
    "id": 1048,
    "type": "theoretical",
    "question": "What does validating and bounding request body size prevent?",
    "options": [
      "TLS renegotiation attacks",
      "Memory exhaustion and parser abuse from oversized or deeply nested payloads",
      "Cookie tossing by browsers",
      "Slow loris at the TCP layer only"
    ],
    "correctIndex": 1,
    "explanation": "Explicit limits fail oversized bodies early, before buffering and parsing consume unbounded resources.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "http"
    ]
  },
  {
    "id": 1049,
    "type": "theoretical",
    "question": "How does --experimental-permission (Node permission model) help secure workers?",
    "options": [
      "It encrypts the event loop",
      "It replaces TLS certificate checks",
      "It restricts filesystem and subprocess access per process unless explicitly granted",
      "It disables garbage collection pauses"
    ],
    "correctIndex": 2,
    "explanation": "The permission model gives least-privilege enforcement inside Node when launched with the right flags and allowlists.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "process"
    ]
  },
  {
    "id": 1050,
    "type": "theoretical",
    "question": "Why rotate secrets and database credentials periodically?",
    "options": [
      "Rotation improves query performance",
      "Old secrets stop working in TLS anyway",
      "Rotation replaces hashing of passwords",
      "It bounds exposure windows after leaks and enables revocation of compromised material"
    ],
    "correctIndex": 3,
    "explanation": "Rotation assumes eventual leakage; short-lived or regularly replaced credentials limit attacker dwell time.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 1051,
    "type": "theoretical",
    "question": "What is the dev/prod split in Node deployments mainly about?",
    "options": [
      "Different environment settings, dependencies and verbosity between laptop and production",
      "Two separate codebases maintained in parallel",
      "Production must run a different language runtime",
      "Dev code is never tested before promotion"
    ],
    "correctIndex": 0,
    "explanation": "The same artifact runs everywhere; environment variables, NODE_ENV branches and omitted devDependencies shape behavior per stage.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1052,
    "type": "theoretical",
    "question": "Why install with npm ci --omit=dev in production images?",
    "options": [
      "Dev dependencies break production modules at runtime",
      "Dev tooling is excluded, shrinking attack surface and image size while lockfile fidelity remains",
      "Production forbids lockfiles",
      "Omitted packages are downloaded on demand at runtime"
    ],
    "correctIndex": 1,
    "explanation": "Production installs ship only runtime dependencies, reproducible from the lockfile, built once and promoted unchanged.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "npm"
    ]
  },
  {
    "id": 1053,
    "type": "theoretical",
    "question": "What does a graceful SIGTERM handler in a container entrypoint need to close?",
    "options": [
      "Only the process title",
      "The container runtime itself",
      "HTTP listeners, then pools and files, before exiting",
      "All environment variables"
    ],
    "correctIndex": 2,
    "explanation": "Ordered shutdown stops new traffic, drains in-flight requests, releases resources and exits within orchestrator grace periods.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1054,
    "type": "theoretical",
    "question": "Why run containers with node as PID 1 carefully?",
    "options": [
      "PID 1 cannot open sockets",
      "Containers forbid signal handling entirely",
      "Node refuses to be PID 1 by design",
      "PID 1 must reap zombies and forward signals or children linger and shutdowns hang"
    ],
    "correctIndex": 3,
    "explanation": "Init semantics matter: signal forwarding and zombie reaping require proper handling or a tiny init shim.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1055,
    "type": "theoretical",
    "question": "What do health and readiness probes signal to orchestrators?",
    "options": [
      "Liveness: restart if stuck; readiness: route traffic only when dependencies are usable",
      "Both restart the container identically",
      "Only readiness is implemented by platforms",
      "Probes replace application logging"
    ],
    "correctIndex": 0,
    "explanation": "Separating liveness from readiness prevents restart loops during dependency outages while keeping dead processes recoverable.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1056,
    "type": "theoretical",
    "question": "Why set --max-old-space-size explicitly in containers?",
    "options": [
      "To increase heap beyond physical RAM safely",
      "To align V8 heap limits with container memory so GC responds before OOM-kill",
      "To disable garbage collection",
      "To make sockets faster"
    ],
    "correctIndex": 1,
    "explanation": "Matching heap limits to cgroup memory lets the GC work proactively instead of the kernel killing the process outright.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "memory-management"
    ]
  },
  {
    "id": 1057,
    "type": "theoretical",
    "question": "What is immutable infrastructure advice for Node releases?",
    "options": [
      "SSH in and patch running servers",
      "Reinstall dependencies differently per environment",
      "Build an artifact once, promote the identical image through environments",
      "Edit production files directly for hotfixes only"
    ],
    "correctIndex": 2,
    "explanation": "Promoting one tested artifact eliminates environment drift, the root cause of works-on-my-machine failures.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1058,
    "type": "theoretical",
    "question": "What does NODE_ENV=production commonly switch in frameworks?",
    "options": [
      "The module system to CommonJS",
      "Database drivers to in-memory mode",
      "TLS verification off by default",
      "Minified assets, cached templates and warning-level logging verbosity"
    ],
    "correctIndex": 3,
    "explanation": "Production mode trades debuggability for speed and quiet in many libraries, so it must be set deliberately in deploys.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1059,
    "type": "theoretical",
    "question": "Why externalize sessions/state from a single Node process in scaled deployments?",
    "options": [
      "Any instance must serve any request; in-process state breaks with multiple replicas",
      "External stores are always faster",
      "Processes cannot hold state safely",
      "Statelessness forbids databases"
    ],
    "correctIndex": 0,
    "explanation": "Horizontal scaling requires shared stores or sticky routing; keeping per-process session memory silently loses users on deploys.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "cluster"
    ]
  },
  {
    "id": 1060,
    "type": "theoretical",
    "question": "What does a twelve-factor style start command ensure?",
    "options": [
      "Scripts are hidden from operators",
      "One declared process type launches the app identically across providers",
      "The app auto-scales without configuration",
      "Dependencies install at every boot regardless of lockfile"
    ],
    "correctIndex": 1,
    "explanation": "A single reproducible start command (often npm start or node server.js) is the contract platforms rely on to run the app.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "npm"
    ]
  },
  {
    "id": 1061,
    "type": "theoretical",
    "question": "What do V8 generations (young/old) mean for garbage collection strategy?",
    "options": [
      "All objects live in one heap space equally",
      "Young objects are never collected",
      "Most objects die young, so frequent young GC is cheap; survivors promote to old gen",
      "Generations apply only to Buffers"
    ],
    "correctIndex": 2,
    "explanation": "Generational GC exploits short-lived allocation patterns, scavenging new space often and major-collecting old space rarely.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1062,
    "type": "theoretical",
    "question": "What does an ArrayBuffer backing store counted as external memory represent?",
    "options": [
      "Immortal objects excluded from GC accounting",
      "Disk cache managed by the OS",
      "Code pages of the V8 binary",
      "Off-heap bytes held by Buffers and typed arrays, tracked outside the JS heap"
    ],
    "correctIndex": 3,
    "explanation": "External memory (Buffers, ArrayBuffers) still pressures RSS and GC via limits, even though it lives off the V8 heap.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "buffers"
    ]
  },
  {
    "id": 1063,
    "type": "theoretical",
    "question": "What pattern creates a classic closure retention leak?",
    "options": [
      "A long-lived emitter or cache retaining callbacks that close over large per-request objects",
      "Freezing objects with Object.freeze",
      "Using WeakMap for per-object metadata",
      "Short-lived timers that complete normally"
    ],
    "correctIndex": 0,
    "explanation": "Retained listeners and caches pin their closures and everything they capture, so lifetimes must match data lifetimes.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "event-emitter"
    ]
  },
  {
    "id": 1064,
    "type": "theoretical",
    "question": "What does --expose-gc enable and why is manual gc() usually discouraged in servers?",
    "options": [
      "Automatic heap snapshots on every request",
      "A global.gc handle; forcing GC can pause the loop unpredictably instead of letting heuristics work",
      "Disabling all garbage collection",
      "Doubling the default heap limit"
    ],
    "correctIndex": 1,
    "explanation": "Manual collection is a diagnostic tool, while production tuning belongs in heap sizing and allocation discipline.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 1065,
    "type": "theoretical",
    "question": "What does heap snapshot comparison reveal in a leak hunt?",
    "options": [
      "CPU hot spots per function",
      "Network payloads per socket",
      "Object classes/counts that grow between snapshots and their retaining paths",
      "TLS session tickets issued"
    ],
    "correctIndex": 2,
    "explanation": "Diffing snapshots isolates accumulating types and shortest retention paths, converting raw growth into actionable references.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 1066,
    "type": "theoretical",
    "question": "Why can unbounded in-memory caches become leaks?",
    "options": [
      "Caches are stored on disk by the GC",
      "Maps automatically delete old keys",
      "Cache keys pin the event loop",
      "Entries accumulate without eviction until RSS hits container limits"
    ],
    "correctIndex": 3,
    "explanation": "Bounded caches with TTL or LRU eviction trade hit rate for predictable memory ceilings.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1067,
    "type": "theoretical",
    "question": "What does WeakRef allow that a strong reference does not?",
    "options": [
      "Referencing an object without preventing its collection; deref() may return undefined later",
      "Keeping objects alive across GC explicitly",
      "Serializing objects by reference",
      "Mutating collected objects safely"
    ],
    "correctIndex": 0,
    "explanation": "WeakRef supports caches that vanish under pressure, with FinalizationRegistry for cleanup when targets die.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1068,
    "type": "theoretical",
    "question": "What does process.memoryUsage().external include?",
    "options": [
      "Only code segment bytes",
      "Memory allocated outside JS objects, notably ArrayBuffers and Buffers",
      "Kernel socket buffers",
      "Environment variable storage"
    ],
    "correctIndex": 1,
    "explanation": "External accounting explains RSS growth that heapUsed misses when binary data dominates working set.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 1069,
    "type": "theoretical",
    "question": "Why do long-lived strings from slicing large buffers retain extra memory?",
    "options": [
      "Strings are copied into the heap always",
      "Sliced strings are stored on disk",
      "Slices can pin the parent ArrayBuffer backing store if views are retained",
      "Retention applies only to Buffers over 8 KiB pools"
    ],
    "correctIndex": 2,
    "explanation": "Subarray views share backing stores; retaining a small slice may pin a whole large allocation alive.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "buffers"
    ]
  },
  {
    "id": 1070,
    "type": "theoretical",
    "question": "What is generally the right first response to an OOM kill in containers?",
    "options": [
      "Double the memory limit repeatedly",
      "Disable garbage collection flags",
      "Move all data into globals for speed",
      "Inspect heap/external growth and retention before raising limits blindly"
    ],
    "correctIndex": 3,
    "explanation": "Raising limits without fixing retention only postpones OOM; snapshots and metrics identify the accumulating objects.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "deployment"
    ]
  },
  {
    "id": 1071,
    "type": "theoretical",
    "question": "What does performance.eventLoopUtilization() report?",
    "options": [
      "Fraction of time the event loop was busy versus idle since process start or last call",
      "CPU percentage of the whole host",
      "GC pause count per second",
      "Number of pending promises"
    ],
    "correctIndex": 0,
    "explanation": "ELU near 1.0 signals a saturated loop unable to accept new work promptly, a key saturation metric for servers.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1072,
    "type": "theoretical",
    "question": "What does monitorEventLoopDelay histogram percentile methods (percentile(99)) estimate?",
    "options": [
      "Average request latency for HTTP handlers",
      "The 99th-percentile event-loop delay in nanoseconds under load",
      "Heap occupancy percentiles",
      "DNS lookup durations"
    ],
    "correctIndex": 1,
    "explanation": "Tail percentiles expose stalls that averages hide, guiding whether loop blocking or GC pauses dominate latency.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1073,
    "type": "theoretical",
    "question": "What does performance.mark represent in the User Timing API?",
    "options": [
      "A breakpoint for the debugger",
      "A GC major-minor generation marker",
      "A named timestamp entry in the performance timeline",
      "A socket connection identifier"
    ],
    "correctIndex": 2,
    "explanation": "Marks label instants; measures between marks quantify phases like parse, query and render.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1074,
    "type": "theoretical",
    "question": "What does PerformanceObserver enable that polling getEntries does not?",
    "options": [
      "Automatic optimization of slow functions",
      "Heap snapshot capture on marks",
      "Timer cancellation across phases",
      "Asynchronous notification when new performance entries are recorded"
    ],
    "correctIndex": 3,
    "explanation": "Observers stream longtask, mark and resource entries as they occur, suiting metrics pipelines.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1075,
    "type": "theoretical",
    "question": "What does timerify add to a wrapped function?",
    "options": [
      "It records duration entries in the performance timeline for each call",
      "It memoizes results automatically",
      "It runs the function on a worker thread",
      "It converts callbacks to promises"
    ],
    "correctIndex": 0,
    "explanation": "timerify instruments functions with User Timing entries, exposing hot functions in profiles without manual mark pairs.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1076,
    "type": "theoretical",
    "question": "What does performance.timeOrigin represent?",
    "options": [
      "The first mark timestamp ever recorded",
      "The epoch timestamp at which the performance timeline began",
      "Server boot time from the OS",
      "The Date.now() at process exit"
    ],
    "correctIndex": 1,
    "explanation": "Adding timeOrigin to timeline values converts relative performance.now() readings into wall-clock epochs.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "process"
    ]
  },
  {
    "id": 1077,
    "type": "theoretical",
    "question": "Why measure with performance.now() rather than Date.now() for durations?",
    "options": [
      "Date.now returns nanoseconds in Node",
      "performance.now synchronizes across processes",
      "performance.now is monotonic and high-resolution, immune to clock adjustments",
      "Date.now is deprecated in Node 20"
    ],
    "correctIndex": 2,
    "explanation": "Monotonic clocks give trustworthy elapsed intervals even if NTP adjusts wall time mid-measurement.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1078,
    "type": "theoretical",
    "question": "What does the node:perf_hooks constants set expose?",
    "options": [
      "Default heap size recommendations",
      "HTTP status code meanings",
      "Supported character encodings list",
      "Numeric constants for event-loop utilization and entry types"
    ],
    "correctIndex": 3,
    "explanation": "Constants name internal codes for instrumentation, avoiding magic numbers in perf tooling.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1079,
    "type": "theoretical",
    "question": "What does a longtask performance entry indicate?",
    "options": [
      "A continuous task blocking the main thread beyond the reporting threshold",
      "A long HTTP request body upload",
      "A worker exceeding its memory quota",
      "A slow DNS resolution chain"
    ],
    "correctIndex": 0,
    "explanation": "Longtask entries pinpoint synchronous bottlenecks that delay timers and interactivity.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1080,
    "type": "theoretical",
    "question": "How should microbenchmark results be interpreted before optimizing?",
    "options": [
      "Microbenchmarks always predict production latency exactly",
      "They compare relative costs in isolation; end-to-end profiles confirm real bottlenecks",
      "Faster microbenchmarks guarantee faster servers",
      "GC effects never appear in microbenchmarks"
    ],
    "correctIndex": 1,
    "explanation": "Isolated loops omit I/O, GC pressure and cold-start effects, so profile-driven optimization avoids premature tuning.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(0 ?? 7, 0 || 7, \"\" ?? 7, \"\" || 7);\n```",
    "options": [
      "0 0 7 7",
      "0 7 7 7",
      "0 7  7",
      "7 7 7 7"
    ],
    "correctIndex": 2,
    "explanation": "?? only falls through on null/undefined, so 0 and \"\" survive it, while || replaces every falsy value with 7.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cfg = {};\nconsole.log(cfg?.server?.port ?? 8080);\n```",
    "options": [
      "undefined",
      "TypeError thrown",
      "null",
      "8080"
    ],
    "correctIndex": 3,
    "explanation": "Optional chaining yields undefined when server is absent, then ?? supplies the default 8080.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals",
      "error-handling"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { host = \"localhost\", port = 3000 } = { port: 0 };\nconsole.log(host, port);\n```",
    "options": [
      "localhost 0",
      "undefined 0",
      "localhost 3000",
      "localhost undefined"
    ],
    "correctIndex": 0,
    "explanation": "Defaults apply only for undefined; a missing host uses localhost, but port 0 is present so the default is ignored.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst a = { n: { v: 1 } };\nconst b = { ...a };\nb.n.v = 9;\nconsole.log(a.n.v, a === b, a.n === b.n);\n```",
    "options": [
      "1 true false",
      "9 false true",
      "1 false false",
      "9 false false"
    ],
    "correctIndex": 1,
    "explanation": "Spread copies only the top level; both objects share the nested n, so mutating b.n.v changes a too, but a !== b.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "What does this print?\n\n```\nfunction f(x = 5) { return x; }\nconsole.log(f(), f(undefined), f(null));\n```",
    "options": [
      "5 undefined null",
      "undefined undefined null",
      "5 5 null",
      "5 5 undefined"
    ],
    "correctIndex": 2,
    "explanation": "Defaults trigger on omitted or explicit undefined arguments, but null is passed through unchanged.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst m = new Map();\nm.set({}, \"obj\").set(\"k\", 2);\nconsole.log(m.get(\"k\"), m.size);\n```",
    "options": [
      "2 1",
      "undefined 2",
      "obj 2",
      "2 2"
    ],
    "correctIndex": 3,
    "explanation": "Map keys can be objects; size counts both entries, and the string key k retrieves 2.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet total = 0;\nfor (const v of [0, \"\", 1]) { if (v) total += 1; }\nconsole.log(total);\n```",
    "options": [
      "1",
      "3",
      "2",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "Only 1 is truthy among 0 and \"\"; the counter increments exactly once.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst obj = { count: 1 };\nfunction inc(o) { o.count += 1; }\ninc(obj);\nconsole.log(obj.count);\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Objects are passed by reference share, so the mutation inside inc is visible to the caller.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet x = 1;\n{ let x = 2; console.log(x); }\nconsole.log(x);\n```",
    "options": [
      "2 2",
      "1 1",
      "2 1",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "The inner let shadows the outer one inside the block; leaving the block restores visibility of the outer x.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst counter = () => { let n = 0; return () => ++n; };\nconst next = counter();\nconsole.log(next(), next(), next());\n```",
    "options": [
      "1 1 1",
      "0 1 2",
      "3 2 1",
      "1 2 3"
    ],
    "correctIndex": 3,
    "explanation": "The returned closure retains and increments the same n binding across calls, yielding 1, 2, 3.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals",
      "callbacks"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.any([ Promise.reject(\"a\"), Promise.resolve(7), Promise.resolve(8) ]).then(v => console.log(v));\n```",
    "options": [
      "7",
      "8",
      "a",
      "[7,8]"
    ],
    "correctIndex": 0,
    "explanation": "Promise.any fulfills with the first fulfilled value; the earlier rejection is ignored once a fulfillment arrives.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.any([ Promise.reject(new Error(\"x\")), Promise.reject(\"y\") ]).catch(e => console.log(e.name, e.errors.length));\n```",
    "options": [
      "Error 1",
      "AggregateError 2",
      "TypeError 0",
      "undefined undefined"
    ],
    "correctIndex": 1,
    "explanation": "All inputs rejected, so Promise.any rejects with an AggregateError holding both reasons.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.resolve(1).then(() => Promise.resolve(2)).then(v => console.log(v));\n```",
    "options": [
      "1",
      "Promise object",
      "2",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Returning a promise makes the chain adopt it, so the second handler receives 2 rather than a promise object.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "What is the output order?\n\n```\nconst p = Promise.resolve(\"done\");\np.then(v => console.log(\"first\", v));\np.then(v => console.log(\"second\", v));\nconsole.log(\"sync\");\n```",
    "options": [
      "first done, second done, sync",
      "sync, second done, first done",
      "first done, sync, second done",
      "sync, first done, second done"
    ],
    "correctIndex": 3,
    "explanation": "Both handlers are queued as microtasks in attachment order, so synchronous code logs first, then the reactions run in order.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.resolve(5).finally(() => console.log(\"cleanup\")).then(v => console.log(v));\n```",
    "options": [
      "cleanup, then 5",
      "cleanup only",
      "5, then cleanup",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "finally runs its callback without an argument, then passes the original fulfillment 5 to the next handler.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst p = new Promise((resolve) => { resolve(1); resolve(2); });\np.then(v => console.log(v));\n```",
    "options": [
      "2",
      "1",
      "Both 1 and 2",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "The first resolve settles the promise; the second call is ignored because settlement is irreversible.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.resolve(Promise.resolve(9)).then(v => console.log(v, typeof v));\n```",
    "options": [
      "[object Promise] object",
      "undefined undefined",
      "9 number",
      "9 object"
    ],
    "correctIndex": 2,
    "explanation": "Promise.resolve adopts the inner promise and fulfills with 9 itself, not with a nested promise object.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.reject(new Error(\"boom\"))\n  .catch(() => 42)\n  .then(v => console.log(v));\n```",
    "options": [
      "boom",
      "undefined",
      "Error object",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "The catch handler recovers by returning 42, so the chain becomes fulfilled with 42 for the next handler.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "What does this print?\n\n```\nPromise.all([Promise.resolve(1), 2, Promise.resolve(3)]).then(v => console.log(v.join(\",\")));\n```",
    "options": [
      "1,2,3",
      "1,3",
      "Promise",
      "TypeError shebang"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all wraps plain values as fulfilled promises, preserving input order in the resolved array.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "What is the output order?\n\n```\nconsole.log(\"1\");\nPromise.resolve().then(() => console.log(\"2\"));\nconsole.log(\"3\");\n```",
    "options": [
      "1 2 3",
      "1 3 2",
      "2 1 3",
      "3 2 1"
    ],
    "correctIndex": 1,
    "explanation": "The then callback is a microtask, so both synchronous logs (1 and 3) print before the microtask runs.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "event-loop"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "What is the output order?\n\n```\nasync function f() { console.log(\"a\"); await 1; console.log(\"b\"); }\nf();\nconsole.log(\"c\");\n```",
    "options": [
      "a b c",
      "c a b",
      "a c b",
      "b a c"
    ],
    "correctIndex": 2,
    "explanation": "f runs synchronously until await, logs c, then resumes as a microtask to log b.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "What does this print in an ES module using top-level await?\n\n```\nconst v = await Promise.resolve(21 * 2);\nconsole.log(v);\n```",
    "options": [
      "undefined",
      "Promise",
      "TypeError",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "Top-level await in ESM pauses module evaluation until the promise fulfills with 42.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "es-modules"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { try { return await Promise.reject(new Error(\"nope\")); } catch (e) { return e.message; } }\nf().then(v => console.log(v));\n```",
    "options": [
      "nope",
      "undefined",
      "Error: nope",
      "unhandled rejection"
    ],
    "correctIndex": 0,
    "explanation": "return await inside try routes the rejection into catch, which returns the message as the fulfilled value.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { return 1; }\nconsole.log(typeof f().then);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "number"
    ],
    "correctIndex": 1,
    "explanation": "Async functions always return a promise, whose then property is a function.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "Which snippet starts two independent delays concurrently rather than sequentially?\n\n```\nconst wait = (ms) => new Promise(r => setTimeout(r, ms));\n// A: await wait(20); await wait(20);\n// B: await Promise.all([wait(20), wait(20)]);\n```",
    "options": [
      "A only",
      "Neither, both are sequential",
      "B only",
      "Both are concurrent"
    ],
    "correctIndex": 2,
    "explanation": "Creating both promises first lets their timers overlap, while awaiting in sequence adds the delays.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { const v = await { then(res) { res(8); } }; return v; }\nf().then(console.log);\n```",
    "options": [
      "undefined",
      "thenable object",
      "TypeError",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "await assimilates thenables by calling their then method, so the custom thenable resolves with 8.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "What is printed when the async function is merely called, before any await resolves?\n\n```\nasync function f() { console.log(\"start\"); await Promise.resolve(); console.log(\"end\"); }\nconst p = f();\nconsole.log(\"called\");\n```",
    "options": [
      "start, called, end",
      "start, end, called",
      "called, start, end",
      "end, start, called"
    ],
    "correctIndex": 0,
    "explanation": "Code before the first await runs synchronously (start), the caller continues (called), then the resumed function logs end.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { return await 5; }\nf().then(v => console.log(v + 1));\n```",
    "options": [
      "5",
      "6",
      "Promise",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Awaiting a plain value wraps it as fulfilled, so f resolves with 5 and the handler prints 6.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { console.log(\"sync throw\"); throw \"bad\"; }\nf().catch(e => console.log(e));\n```",
    "options": [
      "Throws synchronously at call site",
      "sync throw only, unhandled",
      "sync throw, then bad as rejection",
      "Nothing is printed"
    ],
    "correctIndex": 2,
    "explanation": "The log runs synchronously, then the throw becomes a rejection of the returned promise, caught by catch.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { await new Promise(() => {}); return 1; }\nlet done = false;\nf().then(() => { done = true; });\nconsole.log(done);\n```",
    "options": [
      "true",
      "TypeError",
      "1",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "The inner promise never settles, so f stays pending and done is still false synchronously after the call.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet calls = 0;\nfunction once(fn) { return (...a) => { if (calls++ === 0) fn(...a); }; }\nconst done = once(v => console.log(v));\ndone(1); done(2);\n```",
    "options": [
      "1 only",
      "1 and 2",
      "2 only",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "The guard increments calls each invocation but only forwards the first, preventing duplicate completions.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "What is the output order?\n\n```\nfunction load(cb) { setImmediate(() => cb(null, \"data\")); }\nload((err, data) => console.log(err, data));\nconsole.log(\"sync\");\n```",
    "options": [
      "data, sync",
      "sync, then null data",
      "null data only",
      "Throws TypeError"
    ],
    "correctIndex": 1,
    "explanation": "The deferred callback runs in the check phase after synchronous code, receiving null error and data.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst out = [];\nfor (const n of [1, 2, 3]) { out.push(n * 10); }\nconsole.log(out.join(\"-\"));\n```",
    "options": [
      "1-2-3",
      "undefined",
      "10-20-30",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "The loop pushes transformed values synchronously; there is no async callback involved in the result.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "What does this print?\n\n```\nfunction read(cb) { cb(null, 40 + 2); }\nread((err, v) => { if (err) throw err; console.log(v); });\n```",
    "options": [
      "40",
      "undefined",
      "null",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "The error-first callback receives null (falsy), so the handler proceeds to log the result 42.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function work(cb) { cb(null, await Promise.resolve(5)); }\nwork((e, v) => console.log(v));\n```",
    "options": [
      "5 after a microtask",
      "5 immediately synchronously",
      "undefined",
      "Promise object"
    ],
    "correctIndex": 0,
    "explanation": "await suspends work first, so the callback receiving 5 runs on a later microtask, not synchronously.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst seen = [];\n[1, 2].forEach(async (n) => { seen.push(n); });\nconsole.log(seen.length);\n```",
    "options": [
      "0, promises pending forever",
      "2",
      "1",
      "TypeError from forEach"
    ],
    "correctIndex": 1,
    "explanation": "forEach invokes async callbacks synchronously up to their first await (here none before push), so both pushes already happened; the returned promises are ignored.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "What does this print?\n\n```\nfunction risky(cb) { try { cb(new Error(\"x\")); } catch (e) { console.log(\"caught-sync\"); } }\nrisky((err) => { console.log(err.message); });\n```",
    "options": [
      "caught-sync only",
      "x, then nothing",
      "x only",
      "TypeError propagates"
    ],
    "correctIndex": 2,
    "explanation": "The callback runs synchronously inside risky, prints x, and does not throw, so the catch never fires.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { promisify } = require(\"node:util\");\nfunction twice(n, cb) { cb(null, n * 2); }\npromisify(twice)(21).then(v => console.log(v));\n```",
    "options": [
      "21",
      "Promise",
      "undefined",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "promisify converts the error-first callback API into a promise resolving with the callback result.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "promises",
      "util"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "What does this print?\n\n```\nfunction defer(cb) { queueMicrotask(() => cb(null, \"later\")); }\ndefer((e, v) => console.log(v));\nconsole.log(\"now\");\n```",
    "options": [
      "now, later",
      "later, now",
      "now only",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "queueMicrotask schedules the callback after synchronous code, so \"now\" prints before \"later\".",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet n = 0;\nfunction step(cb) { n += 1; if (n < 3) step(cb); else cb(null, n); }\nstep((e, v) => console.log(v));\n```",
    "options": [
      "1",
      "3",
      "2",
      "cb called three times"
    ],
    "correctIndex": 1,
    "explanation": "Recursion continues until n reaches 3, then the continuation fires once with the final count.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "What does this print?\n\n```\ntry { throw new RangeError(\"too far\"); } catch (e) { console.log(e instanceof RangeError, e.name); }\n```",
    "options": [
      "false RangeError",
      "true Error",
      "true RangeError",
      "false undefined"
    ],
    "correctIndex": 2,
    "explanation": "RangeError instances pass instanceof RangeError and report their class name through .name.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst root = new Error(\"root\");\nconst err = new Error(\"wrap\", { cause: root });\nconsole.log(err.cause === root, err.cause.message);\n```",
    "options": [
      "false root",
      "true wrap",
      "undefined root",
      "true root"
    ],
    "correctIndex": 3,
    "explanation": "The cause option stores the underlying error object, inspectable via err.cause.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "What does this print?\n\n```\nfunction f() { try { return \"try\"; } catch (e) { return \"catch\"; } finally { console.log(\"fin\"); } }\nconsole.log(f());\n```",
    "options": [
      "fin, then try",
      "fin only",
      "try only",
      "try, then fin"
    ],
    "correctIndex": 0,
    "explanation": "finally runs (logging fin) on the way out, but does not override the return value from try, so f returns \"try\" after.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "What does this print?\n\n```\ntry { throw \"plain\"; } catch (e) { console.log(typeof e, e); }\n```",
    "options": [
      "object Error",
      "string plain",
      "undefined plain",
      "function plain"
    ],
    "correctIndex": 1,
    "explanation": "Thrown primitives reach catch unchanged; handlers cannot assume Error properties exist.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "What does this print?\n\n```\nimport fs from \"node:fs\";\ntry { fs.readFileSync(\"/no/such/dir-xyz/file\", \"utf8\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "EACCES",
      "SyntaxError",
      "ENOENT",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Missing paths produce system errors whose stable .code (ENOENT) is the programmatic branch signal.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "fs"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "What does this print?\n\n```\nclass MyError extends Error { constructor(m) { super(m); this.name = \"MyError\"; } }\nconst e = new MyError(\"bad input\");\nconsole.log(e instanceof Error, e.name, e.message);\n```",
    "options": [
      "false Error bad input",
      "true Error bad input",
      "false MyError undefined",
      "true MyError bad input"
    ],
    "correctIndex": 3,
    "explanation": "Extending Error with super(message) and setting name yields a recognizable custom error type matching Error contracts.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst o = {};\nError.captureStackTrace(o);\nconsole.log(typeof o.stack, o.stack.length > 0);\n```",
    "options": [
      "string true",
      "undefined false",
      "function false",
      "object true"
    ],
    "correctIndex": 0,
    "explanation": "captureStackTrace attaches a formatted stack string to any object without throwing it.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "What happens when this runs in strict module code?\n\n```\nfunction f() { try { return 1; } finally { return 2; } }\nconsole.log(f());\n```",
    "options": [
      "1",
      "2",
      "SyntaxError at parse",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "A return in finally overrides the pending return from try, so callers see 2 (an often-surprising edge).",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "What does this print?\n\n```\nasync function f() { await Promise.reject(new Error(\"async-boom\")); }\nf().catch(e => console.log(e.message));\n```",
    "options": [
      "async-boom thrown synchronously",
      "Nothing, unhandled",
      "async-boom via catch",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The awaited rejection rejects the async function promise, which the caller handles with catch.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "async-await"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet cleaned = false;\ntry { throw new Error(\"x\"); } catch (e) { console.log(\"caught\"); } finally { cleaned = true; }\nconsole.log(cleaned);\n```",
    "options": [
      "false",
      "caught",
      "true then caught",
      "caught then true"
    ],
    "correctIndex": 3,
    "explanation": "catch runs first, finally then sets cleaned, and the final log prints true after caught.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.mark(\"a\");\nconst t0 = performance.now();\nperformance.mark(\"b\");\nconsole.log(performance.getEntriesByType(\"mark\").length, t0 >= 0);\n```",
    "options": [
      "2 true",
      "1 true",
      "0 false",
      "2 false"
    ],
    "correctIndex": 0,
    "explanation": "Two marks were recorded, and performance.now() returns a non-negative monotonic duration.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "What does this print when run plainly with node (no --inspect)?\n\n```\nconsole.trace(\"here\");\n```",
    "options": [
      "Only \"here\" with no stack",
      "A Trace label plus a stack trace to stderr",
      "Throws because no debugger is attached",
      "Nothing at all"
    ],
    "correctIndex": 1,
    "explanation": "console.trace always prints the message and stack trace regardless of any attached debugger.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.config.variables.node_prefix !== undefined);\n```",
    "options": [
      "false",
      "TypeError",
      "true on typical official builds",
      "It depends on build prefix being undefined on all builds"
    ],
    "correctIndex": 2,
    "explanation": "Official Node builds embed configuration variables including node_prefix, so the check is true there, illustrating build introspection.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "What does this print when run with NODE_OPTIONS=--trace-warnings (process emits a warning)?\n\n```\nprocess.emitWarning(\"careful\", \"MyWarning\");\nconsole.log(\"after\");\n```",
    "options": [
      "Only \"after\"",
      "Process exits with code 1",
      "Warning swallowed silently",
      "Warning text, a stack trace, then \"after\""
    ],
    "correctIndex": 3,
    "explanation": "--trace-warnings adds stack traces to emitted warnings so their origin is visible in output.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconst d = util.debuglog(\"customsection\");\nconsole.log(typeof d);\n```",
    "options": [
      "function",
      "undefined",
      "object",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "debuglog always returns a callable logger; it only writes when NODE_DEBUG includes the section.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "util"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet step = 0;\nfunction go() { step += 1; debugger; return step; }\nconsole.log(go());\n```",
    "options": [
      "0 when no inspector attached",
      "1 when no inspector attached (debugger is a no-op)",
      "Pause forever without inspector",
      "Throws ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "Without an attached debugger the debugger statement is ignored, so go() returns 1 normally.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof process.report?.getReport);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "number"
    ],
    "correctIndex": 2,
    "explanation": "process.report.getReport exists in modern Node for generating diagnostic reports on demand.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst e = new Error(\"probe\");\nconsole.log(e.stack.split(\"\\n\")[0]);\n```",
    "options": [
      "Just the message text with no Error prefix",
      "undefined",
      "The word \"stack\"",
      "Error: probe"
    ],
    "correctIndex": 3,
    "explanation": "The first stack line is \"Error: probe\" by default (class name plus message).",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "error-handling"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.memoryUsage().heapUsed > 0, process.memoryUsage().rss > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "Both heap-used and resident-set measurements are positive in any running Node process.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "memory-management"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nconsole.log(als.getStore());\n```",
    "options": [
      "{} empty object",
      "undefined outside any run",
      "null",
      "The global object"
    ],
    "correctIndex": 1,
    "explanation": "With no active run() context, getStore() returns undefined.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "async-hooks"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.stringify({ a: 1, b: [2, undefined, () => 3] }));\n```",
    "options": [
      "{\"a\":1,\"b\":[2]}",
      "{\"a\":1}",
      "{\"a\":1,\"b\":[2,null]}",
      "{\"a\":1,\"b\":[2,undefined]}"
    ],
    "correctIndex": 2,
    "explanation": "In arrays, undefined and functions serialize as null (positions preserved), while functions in objects would be omitted.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.stringify({ when: new Date(0) }));\n```",
    "options": [
      "{\"when\":0}",
      "{\"when\":{}}",
      "Throws TypeError",
      "{\"when\":\"1970-01-01T00:00:00.000Z\"}"
    ],
    "correctIndex": 3,
    "explanation": "Date.prototype.toJSON makes stringify emit the ISO string for the epoch.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "What does this print?\n\n```\ntry { JSON.stringify({ n: { self: null } }); const o = {}; o.me = o; JSON.stringify(o); } catch (e) { console.log(e.constructor.name); }\n```",
    "options": [
      "TypeError",
      "SyntaxError",
      "RangeError",
      "No error"
    ],
    "correctIndex": 0,
    "explanation": "The circular object o.me = o cannot be serialized, so stringify throws a TypeError.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.stringify({ v: NaN, w: Infinity }, null));\n```",
    "options": [
      "{\"v\":\"NaN\",\"w\":\"Infinity\"}",
      "{\"v\":null,\"w\":null}",
      "Throws",
      "{\"v\":0,\"w\":0}"
    ],
    "correctIndex": 1,
    "explanation": "Non-finite numbers serialize as null because JSON numbers must be finite.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst o = JSON.parse('{\"a\":1,\"b\":2}', (k, v) => k === \"b\" ? undefined : v);\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":1,\"b\":2}",
      "{\"b\":2}",
      "{\"a\":1}",
      "{}"
    ],
    "correctIndex": 2,
    "explanation": "Returning undefined from a reviver deletes that property from the parsed result.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.stringify({ a: 1, b: 2 }, [\"b\", \"a\"]));\n```",
    "options": [
      "{\"a\":1,\"b\":2}",
      "{\"b\":2}",
      "Throws",
      "{\"b\":2,\"a\":1}"
    ],
    "correctIndex": 3,
    "explanation": "The replacer array both whitelists b and a and dictates their output order b then a.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.stringify({ a: 1 }, null, 2));\n```",
    "options": [
      "{\n  \"a\": 1\n} pretty-printed",
      "{\"a\":1} on one line always",
      "null",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "The third argument 2 indents with two spaces per level for pretty-printing.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst o = { toJSON(key) { return key === \"\" ? { wrapped: 1 } : 2; } };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{}",
      "{\"wrapped\":1}",
      "Throws because toJSON is a function property",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "stringify calls toJSON(\"\") at the root and serializes its return value.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "What does this print?\n\n```\ntry { JSON.stringify(10n); } catch (e) { console.log(e.name); }\n```",
    "options": [
      "SyntaxError",
      "RangeError",
      "TypeError",
      "No error, prints \"10\""
    ],
    "correctIndex": 2,
    "explanation": "JSON cannot represent BigInt, so stringify throws a TypeError.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.parse('{\"x\":1,\"x\":2}').x);\n```",
    "options": [
      "1",
      "Throws SyntaxError",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Duplicate keys do not error; the later value overwrites the earlier when building the object.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "In an ES module, what does this print?\n\n```\nimport { fileURLToPath } from \"node:url\";\nconsole.log(typeof fileURLToPath(import.meta.url));\n```",
    "options": [
      "string",
      "undefined",
      "function",
      "URL object"
    ],
    "correctIndex": 0,
    "explanation": "fileURLToPath converts the module URL to a platform path string.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "url"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "What does this print? (assume other.mjs exports let count = 0 and function bump() { count++; })\n\n```\nimport { count, bump } from \"./other.mjs\";\nbump(); bump();\nconsole.log(count);\n```",
    "options": [
      "0, frozen at import time",
      "2, live binding reflects exporter updates",
      "undefined",
      "TypeError on reassignment"
    ],
    "correctIndex": 1,
    "explanation": "Imported bindings are live views, so exporter increments are visible through the imported name.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "What does this print?\n\n```\nimport * as ns from \"node:path\";\nconsole.log(typeof ns.join, ns.default === undefined);\n```",
    "options": [
      "undefined true",
      "function true",
      "function false",
      "object false"
    ],
    "correctIndex": 2,
    "explanation": "Built-in CommonJS modules expose named properties on the namespace and a default export, so ns.default is the module.exports object, not undefined, and ns.join exists via interop naming.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof import.meta.dirname);\n```",
    "options": [
      "undefined in Node 20 ESM always",
      "function",
      "Throws ReferenceError in CJS only",
      "string in recent Node ESM"
    ],
    "correctIndex": 3,
    "explanation": "Recent Node versions provide import.meta.dirname as the module directory string in ESM; in CJS import.meta itself is a syntax error contextually.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst m = await import(\"node:os\");\nconsole.log(typeof m.platform, typeof m.default.platform);\n```",
    "options": [
      "function function",
      "function undefined",
      "undefined function",
      "object object"
    ],
    "correctIndex": 0,
    "explanation": "Built-ins surface named exports plus a default, both exposing platform as a function.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "os"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "What does this print? (a.mjs: export const order = []; order.push(\"a\"))\n\n```\nimport \"./a.mjs\";\nimport { order } from \"./a.mjs\";\nconsole.log(order.join(\",\"));\n```",
    "options": [
      "Empty, side effects imports are lazy",
      "a, module evaluated once on first import",
      "a,a duplicated",
      "Throws duplicate import"
    ],
    "correctIndex": 1,
    "explanation": "Side-effect imports still evaluate the module once; the later named import reuses the same instance.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(new URL(import.meta.url).protocol);\n```",
    "options": [
      "https:",
      "node:",
      "file:",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Module URLs are file: URLs pointing at the source file on disk.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "url"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "Which import form is valid for a default-only export in ESM?\n\n```\n// lib.mjs: export default function greet() { return \"hi\"; }\n```",
    "options": [
      "import { greet } from \"./lib.mjs\"",
      "require(\"./lib.mjs\")",
      "import greet, { greet as g } from \"./lib.mjs\"",
      "import greet from \"./lib.mjs\""
    ],
    "correctIndex": 3,
    "explanation": "Default imports take any local name without braces; named braces would look for a named export that does not exist.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst name = \"node:path\";\nconst m = await import(name);\nconsole.log(typeof m.basename);\n```",
    "options": [
      "function",
      "undefined",
      "object",
      "TypeError at parse time"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic import accepts computed specifiers, loading node:path whose basename is a function.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "What happens with this ESM code?\n\n```\nimport { value } from \"./missing.mjs\";\nconsole.log(value);\n```",
    "options": [
      "value is undefined and log runs",
      "Module resolution fails before evaluation with ERR_MODULE_NOT_FOUND",
      "value is null",
      "A warning but code continues"
    ],
    "correctIndex": 1,
    "explanation": "Unresolvable static imports abort loading before any module code executes.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "node-modules"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "What does this print in a CommonJS file?\n\n```\nmodule.exports = { value: 1 };\nexports.extra = 2;\nconsole.log(require.cache[__filename] !== undefined);\n```",
    "options": [
      "false, replaced exports breaks cache",
      "TypeError on exports after replacement",
      "true, module is cached by filename regardless",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The module is cached under its resolved filename before evaluation details; writing to the orphaned exports alias does not affect the cached module.exports value.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "What does this print? (assume mod.cjs sets exports.a = 1; module.exports = { b: 2 };)\n\n```\nconst m = require(\"./mod.cjs\");\nconsole.log(m.a, m.b);\n```",
    "options": [
      "1 2",
      "1 undefined",
      "undefined undefined",
      "undefined 2"
    ],
    "correctIndex": 3,
    "explanation": "Reassigning module.exports discards the earlier exports properties, so only b survives.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst p1 = require(\"node:path\");\ndelete require.cache[require.resolve(\"node:path\")];\nconst p2 = require(\"node:path\");\nconsole.log(p1 === p2);\n```",
    "options": [
      "true, core modules are singletons regardless",
      "false, cache eviction forces reload identity change",
      "Throws on deleting core cache",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Core modules are not ordinary cache entries for eviction in that way; require returns the same built-in object.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "What does this print in a CommonJS module?\n\n```\nconsole.log(typeof __dirname, typeof __filename, __filename.endsWith(\".js\") || __filename.endsWith(\".cjs\") || __filename.endsWith(\".mjs\"));\n```",
    "options": [
      "undefined undefined false",
      "string string true",
      "object object false",
      "function function true"
    ],
    "correctIndex": 1,
    "explanation": "The CJS wrapper injects __dirname and __filename as path strings for the current file.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(require.resolve(\"node:fs\"));\n```",
    "options": [
      "A filesystem path like /usr/lib/node/fs.js",
      "undefined",
      "node:fs",
      "Throws for core modules"
    ],
    "correctIndex": 2,
    "explanation": "require.resolve returns the specifier itself for core modules.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "What does this print? (a.cjs requires b.cjs, b.cjs requires a.cjs back and reads a.loaded)\n\n```\nconst a = require(\"./a.cjs\");\nconsole.log(a.done);\n```",
    "options": [
      "true deterministically for all cycles",
      "Throws circular dependency error",
      "null",
      "undefined during circular load completion states vary, final exports may set done later"
    ],
    "correctIndex": 3,
    "explanation": "Circular requires return partially populated exports; whether done is set depends on assignment order in the cycle, so no universal true.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "What does this print?\n\n```\nexports.fn = function() { return 7; };\nmodule.exports = exports;\nconsole.log(module.exports.fn());\n```",
    "options": [
      "7",
      "undefined",
      "TypeError fn is not a function",
      "exports object"
    ],
    "correctIndex": 0,
    "explanation": "Assigning the same object back to module.exports preserves its properties, so fn() returns 7.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof module.exports, module.exports === exports);\n```",
    "options": [
      "function false",
      "object true at module top level initially",
      "undefined true",
      "object false"
    ],
    "correctIndex": 1,
    "explanation": "At load start in CJS, exports aliases module.exports (an empty object), so identity holds true initially.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fsPath = require.resolve(\"fs\");\nconsole.log(fsPath);\n```",
    "options": [
      "E:/(node install)/fs.js path",
      "node:fs",
      "fs",
      "Throws ERR_INVALID_MODULE_SPECIFIER"
    ],
    "correctIndex": 2,
    "explanation": "Core specifiers without the node: prefix resolve to themselves as well.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "What does this print?\n\n```\nmodule.exports = () => \"callable\";\nconsole.log(typeof require(__filename));\n```",
    "options": [
      "object",
      "string",
      "undefined",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "Requiring the same file returns cached module.exports, currently the assigned function.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst p = { name: \"app\", private: true, scripts: { start: \"node index.js\" } };\nconsole.log(p.private, p.scripts.start);\n```",
    "options": [
      "true node index.js",
      "undefined node index.js",
      "true undefined",
      "Throws on private as reserved word"
    ],
    "correctIndex": 0,
    "explanation": "private is a plain JSON key here; reading the parsed object fields works normally.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst pkg = JSON.parse('{\"exports\":{\".\":\"./main.js\",\"./util\":\"./util.js\"}}');\nconsole.log(Object.keys(pkg.exports).join(\",\"));\n```",
    "options": [
      "main.js,util.js",
      ".,./util",
      "exports",
      "Throws on dot key"
    ],
    "correctIndex": 1,
    "explanation": "Object.keys lists the public subpath patterns exactly as declared in the exports map.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst pkg = JSON.parse('{\"type\":\"module\",\"engines\":{\"node\":\">=20\"}}');\nconsole.log(pkg.type, pkg.engines.node);\n```",
    "options": [
      "undefined >=20",
      "module undefined",
      "module >=20",
      "commonjs >=20"
    ],
    "correctIndex": 2,
    "explanation": "Fields read directly from the parsed manifest: type module and the engines range string.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst pkg = JSON.parse('{\"bin\":{\"mytool\":\"./cli.js\"}}');\nconsole.log(pkg.bin.mytool);\n```",
    "options": [
      "mytool",
      "undefined",
      "[object Object]",
      "./cli.js"
    ],
    "correctIndex": 3,
    "explanation": "The bin map points command names at executable file paths.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst pkg = JSON.parse('{\"files\":[\"dist\"],\"sideEffects\":false}');\nconsole.log(pkg.files[0], pkg.sideEffects);\n```",
    "options": [
      "dist false",
      "undefined false",
      "dist undefined",
      "Throws on sideEffects boolean"
    ],
    "correctIndex": 0,
    "explanation": "files is an allow-list array and sideEffects a boolean flag, both readable from parsed JSON.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst pkg = JSON.parse('{\"dependencies\":{\"left-pad\":\"^1.3.0\"}}');\nconsole.log(pkg.dependencies[\"left-pad\"]); \n```",
    "options": [
      "1.3.0",
      "^1.3.0",
      "undefined",
      "left-pad"
    ],
    "correctIndex": 1,
    "explanation": "Dependency values are the declared semver ranges including the caret operator.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst pkg = JSON.parse('{\"exports\":{\".\":{\"types\":\"./index.d.ts\",\"import\":\"./index.mjs\",\"require\":\"./index.cjs\"}}}');\nconsole.log(Object.keys(pkg.exports[\".\"]).join(\",\"));\n```",
    "options": [
      "index.d.ts,index.mjs,index.cjs",
      ". only",
      "types,import,require",
      "Throws nested conditional"
    ],
    "correctIndex": 2,
    "explanation": "Conditional exports nest condition names (types, import, require) mapping to target files.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "es-modules"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst pkg = JSON.parse('{\"scripts\":{\"pretest\":\"echo pre\",\"test\":\"node --test\"}}');\nconsole.log(\"pretest\" in pkg.scripts, pkg.scripts.test);\n```",
    "options": [
      "false node --test",
      "true echo pre",
      "SyntaxError",
      "true node --test"
    ],
    "correctIndex": 3,
    "explanation": "The pretest lifecycle scriptkey exists alongside test in the scripts object.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "testing"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "In a package with {\"main\":\"lib/index.js\"}, what does require of the package folder resolve to (when no exports field exists)?\n\n```\nconsole.log(require.resolve(\"./pkg\"));\n```",
    "options": [
      "pkg/lib/index.js main entry",
      "pkg/package.json itself",
      "pkg/index.js always",
      "Throws without exports"
    ],
    "correctIndex": 0,
    "explanation": "Without an exports map, the main field names the entry file Node loads for bare or folder requires.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "node-modules"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst pkg = JSON.parse('{\"type\":\"commonjs\"}');\nconsole.log(pkg.type === \"module\");\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "Explicit commonjs type is not module, so .js files default to CommonJS in that package.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "commonjs"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst semverAllows = (v) => /^1\\./.test(v);\nconsole.log([\"1.2.3\", \"1.9.0\", \"2.0.0\"].filter(semverAllows).join(\",\"));\n```",
    "options": [
      "1.2.3,1.9.0,2.0.0",
      "2.0.0",
      "1.2.3,1.9.0",
      "Empty"
    ],
    "correctIndex": 2,
    "explanation": "This mirrors a ^1.2.3 caret range: minor/patch updates within major 1 pass, major 2 does not.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log([\"~1.2.3 allows 1.2.9:\", true, \"allows 1.3.0:\", false].join(\" \"));\n```",
    "options": [
      "Allows every 1.x",
      "Exact pin only",
      "Throws",
      "~1.2.3 allows 1.2.9: true allows 1.3.0: false"
    ],
    "correctIndex": 3,
    "explanation": "Tilde ranges permit patch-level changes within the same minor, not minor bumps.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst deps = { dependencies: { a: \"1.0.0\" }, devDependencies: { t: \"2.0.0\" } };\nconsole.log(Object.keys(deps).join(\",\"), deps.devDependencies.t);\n```",
    "options": [
      "dependencies,devDependencies 2.0.0",
      "dependencies 2.0.0",
      "a,t 1.0.0",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "Top-level keys list both sections, and the devDependency range reads 2.0.0.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(packageJsonNameValid(\"my-pkg\"));\nfunction packageJsonNameValid(n) { return /^[a-z0-9][a-z0-9-_]*$/.test(n); }\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Lowercase hyphenated names match the simplified npm name pattern used here.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cmd = [\"install\", \"--save-dev\", \"vitest\"].join(\" \");\nconsole.log(cmd);\n```",
    "options": [
      "npm install vitest",
      "undefined",
      "install --save-dev vitest",
      "vitest --save-dev install"
    ],
    "correctIndex": 2,
    "explanation": "Joining the words with spaces yields the argument portion of npm install --save-dev vitest.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst scripts = { prestart: \"npm run build\", start: \"node server.js\" };\nconsole.log(Object.keys(scripts).join(\">\"));\n```",
    "options": [
      "start>prestart",
      "build>server.js",
      "Throws",
      "prestart>start"
    ],
    "correctIndex": 3,
    "explanation": "Keys preserve declaration order here: prestart before start, matching lifecycle execution order for npm run start.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(\"^0.2.3 allows 0.2.9:\", /^0\\.2\\./.test(\"0.2.9\"), \"allows 0.3.0:\", /^0\\.2\\./.test(\"0.3.0\"));\n```",
    "options": [
      "true, false",
      "true, true",
      "false, false",
      "false, true"
    ],
    "correctIndex": 0,
    "explanation": "Pre-1.0 caret pins minor, so 0.2.9 is allowed but 0.3.0 is not.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst audit = [{ severity: \"high\", fixAvailable: true }, { severity: \"low\", fixAvailable: false }];\nconsole.log(audit.filter(v => v.fixAvailable).length);\n```",
    "options": [
      "2",
      "1",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Only one advisory reports an available fix, the sort of triage npm audit surfaces.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "security"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log([\"ci\", \"install\"].sort().join(\" \"));\n```",
    "options": [
      "install ci",
      "ciinstall",
      "ci install",
      "Throws on sort"
    ],
    "correctIndex": 2,
    "explanation": "Alphabetical sort puts ci before install; npm ci is the lockfile-exact command form.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst files = [\"dist/index.js\", \"src/dev.js\", \"README.md\"];\nconsole.log(files.filter(f => f.startsWith(\"dist/\")).length);\n```",
    "options": [
      "3",
      "2",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "A files allow-list of dist would pack only the dist entry among these paths.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(require.resolve(\"node:path\"), require.resolve(\"path\"));\n```",
    "options": [
      "node:path and path",
      "Both resolve to a filesystem path",
      "Both undefined",
      "Throws for node: prefix"
    ],
    "correctIndex": 0,
    "explanation": "Core modules resolve to their own specifier string, preserving whichever spelling was used.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof require, typeof import.meta);\n```",
    "options": [
      "function object in ESM",
      "undefined object in ESM",
      "function undefined in CJS",
      "object function"
    ],
    "correctIndex": 1,
    "explanation": "In an ES module there is no require global, while import.meta is an object; the reverse holds in CommonJS.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "es-modules",
      "commonjs"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst scoped = \"@scope/pkg\";\nconsole.log(scoped.startsWith(\"@\"), scoped.includes(\"/\"));\n```",
    "options": [
      "false false",
      "true false",
      "true true",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "Scoped package names begin with @ and contain a slash separating scope from package name.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "npm"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "What does this print?\n\n```\nimport fs from \"node:fs\";\nconsole.log(fs === (await import(\"node:fs\")).default);\n```",
    "options": [
      "false, separate instances",
      "Throws mixing import styles",
      "undefined comparison",
      "true, same built-in module object"
    ],
    "correctIndex": 3,
    "explanation": "Default and dynamic imports of a built-in share the same module namespace object.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "es-modules"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(require(\"node:module\").builtinModules.includes(\"node:fs\"));\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "builtinModules lists core specifiers including node:-prefixed forms.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(require(\"node:module\").builtinModules.includes(\"fs\"));\n```",
    "options": [
      "false, only node: forms are listed",
      "true, both spellings are listed in modern Node",
      "undefined",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "Modern builtinModules includes both bare and node:-prefixed spellings for core modules.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "What does this print in ESM?\n\n```\nimport { createRequire } from \"node:module\";\nconst require = createRequire(import.meta.url);\nconsole.log(typeof require(\"./helper.cjs\"));\n```",
    "options": [
      "function always",
      "Throws in ESM",
      "Depends on helper.cjs module.exports type",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "createRequire enables loading CJS from ESM; the resulting type is whatever the required module exports.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst m = require(\"node:module\");\nconsole.log(typeof m.createRequire, typeof m.Module);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function undefined",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "node:module exposes createRequire and the Module class used by the CJS loader.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "commonjs"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(require(\"node:path\").posix === require(\"path\").posix);\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws mixing prefixes"
    ],
    "correctIndex": 0,
    "explanation": "node:path and path are the same core module, so their posix namespaces are identical objects.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "path"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "What does this print when NODE_PATH is set to an empty string in the parent environment (child inherits)?\n\n```\nconsole.log(typeof process.env.NODE_PATH);\n```",
    "options": [
      "undefined always",
      "string (possibly empty) as inherited",
      "object",
      "number 0"
    ],
    "correctIndex": 1,
    "explanation": "Environment values arrive as strings; an inherited empty NODE_PATH is the empty string, not undefined.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "environment-variables"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(globalThis === global, typeof globalThis.setTimeout);\n```",
    "options": [
      "false undefined",
      "true object",
      "true function",
      "false function"
    ],
    "correctIndex": 2,
    "explanation": "globalThis is the same global object, and timer functions are copied onto it.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "What does this print?\n\n```\nglobalThis.__quizValue = 41;\nconsole.log(global.__quizValue + 1);\n```",
    "options": [
      "NaN",
      "41",
      "undefined",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "Assigning through globalThis stores on the shared global object, readable via global alias.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof Buffer, Buffer.isBuffer(Buffer.from(\"x\")));\n```",
    "options": [
      "function true",
      "object false",
      "undefined false",
      "function false"
    ],
    "correctIndex": 0,
    "explanation": "Buffer is a global constructor function in Node, and isBuffer recognizes its instances.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "buffers"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "What does this print?\n\n```\nqueueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "micro, sync",
      "sync, micro",
      "sync only",
      "Throws queueMicrotask missing"
    ],
    "correctIndex": 1,
    "explanation": "Microtasks run after the current synchronous execution, so sync logs first.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "event-loop"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "What does this print in a CommonJS file?\n\n```\nconsole.log(typeof __dirname === \"string\" && typeof __filename === \"string\");\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "The CJS wrapper supplies both path locals as strings.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "commonjs"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst id = setTimeout(() => {}, 1000);\nconsole.log(typeof id, id instanceof Object);\nclearTimeout(id);\n```",
    "options": [
      "number false",
      "string true",
      "undefined false",
      "object true"
    ],
    "correctIndex": 3,
    "explanation": "Node timers return Timeout objects, not browser-style numbers.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "timers"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Object.getPrototypeOf(globalThis) === null);\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "The global object has Object.prototype in its chain (itself a plain extensible object), so the prototype is not null.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "What does this print?\n\n```\ndelete globalThis.__quizValue;\nconsole.log(globalThis.__quizValue);\n```",
    "options": [
      "null",
      "undefined",
      "Throws ReferenceError",
      "\"\" empty string"
    ],
    "correctIndex": 1,
    "explanation": "Reading a deleted global property yields undefined.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof console, typeof process, typeof setImmediate);\n```",
    "options": [
      "function function function",
      "object undefined function",
      "object object function",
      "undefined undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "console and process are global objects, setImmediate is a global function.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "process",
      "console"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(globalThis.queueMicrotask === queueMicrotask);\n```",
    "options": [
      "false",
      "undefined",
      "Throws",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "queueMicrotask is a property of the global object, identical to the bare identifier.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "event-loop"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "When run as node app.js alpha beta, what does this print?\n\n```\nconsole.log(process.argv[0].endsWith(\"node\"), process.argv[2]);\n```",
    "options": [
      "true alpha",
      "false beta",
      "true beta",
      "undefined alpha"
    ],
    "correctIndex": 0,
    "explanation": "argv[0] is the node executable, argv[1] is app.js, so the first user argument alpha is argv[2].",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.title = \"quiz-worker\";\nconsole.log(process.title);\n```",
    "options": [
      "node",
      "quiz-worker",
      "undefined",
      "Throws read-only"
    ],
    "correctIndex": 1,
    "explanation": "process.title is writable and reflects the assigned process listing name.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof process.pid, typeof process.ppid);\n```",
    "options": [
      "string string",
      "number undefined always",
      "number number on POSIX, ppid may be undefined elsewhere",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "pid is numeric everywhere; ppid is numeric where supported and undefined on platforms lacking it.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "os"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst start = process.hrtime.bigint();\nlet s = 0; for (let i = 0; i < 1000; i++) s += i;\nconsole.log(typeof (process.hrtime.bigint() - start), s > 0);\n```",
    "options": [
      "number true",
      "undefined true",
      "object true",
      "bigint true"
    ],
    "correctIndex": 3,
    "explanation": "hrtime.bigint differences are BigInt nanosecond durations, always at least zero after work.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "performance"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.platform.length > 0, [\"win32\", \"linux\", \"darwin\"].includes(process.platform) || process.platform.length > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "platform is a non-empty OS string; the disjunction is therefore true regardless.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "os"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "What is the output order?\n\n```\nprocess.on(\"beforeExit\", () => console.log(\"beforeExit\"));\nconsole.log(\"main\");\n```",
    "options": [
      "beforeExit, main",
      "main, beforeExit",
      "main only",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "Main logs synchronously; beforeExit fires only once the loop drains afterward.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "event-loop"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.cwd().length > 0, typeof process.cwd());\n```",
    "options": [
      "false number",
      "true object",
      "true string",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "cwd() returns the current working directory as a non-empty string.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.execPath.includes(\"node\"), process.argv.length >= 2);\n```",
    "options": [
      "false false",
      "true false always",
      "undefined undefined",
      "true true (when run as a file)"
    ],
    "correctIndex": 3,
    "explanation": "execPath points at the node binary and argv holds at least executable plus script when run as a file.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.exitCode = 0;\nconsole.log(process.exitCode);\n```",
    "options": [
      "0",
      "undefined",
      "null",
      "\"0\" string"
    ],
    "correctIndex": 0,
    "explanation": "Assigning exitCode stores the numeric code the process will use on natural exit.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof process.uptime(), process.uptime() >= 0);\n```",
    "options": [
      "string true",
      "number true",
      "bigint false",
      "undefined false"
    ],
    "correctIndex": 1,
    "explanation": "uptime() returns seconds of process life as a number, never negative.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.env.QUIZ_PORT = 8080;\nconsole.log(process.env.QUIZ_PORT, typeof process.env.QUIZ_PORT);\n```",
    "options": [
      "8080 number",
      "\"8080\" number",
      "8080 string",
      "undefined object"
    ],
    "correctIndex": 2,
    "explanation": "Environment assignments are coerced to strings, so the stored value reads back as \"8080\" text.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "What does this print?\n\n```\ndelete process.env.QUIZ_MISSING;\nconsole.log(process.env.QUIZ_MISSING);\n```",
    "options": [
      "\"\"",
      "null",
      "Throws ReferenceError",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Absent variables read as undefined, distinct from an assigned empty string.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "When run with FEATURE_X=false, what does this print?\n\n```\nconsole.log(process.env.FEATURE_X === \"true\", Boolean(process.env.FEATURE_X));\n```",
    "options": [
      "false true",
      "true true",
      "false false",
      "true false"
    ],
    "correctIndex": 0,
    "explanation": "The string \"false\" is truthy, so Boolean() is true even though the flag means off semantically.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.env.EMPTY_QUIZ = \"\";\nconsole.log(process.env.EMPTY_QUIZ === \"\", process.env.EMPTY_QUIZ ?? \"fallback\");\n```",
    "options": [
      "false fallback",
      "true ",
      "true fallback",
      "false undefined"
    ],
    "correctIndex": 1,
    "explanation": "Empty string is present and not nullish, so equality holds and ?? keeps the empty string.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.env.NUM = undefined;\nconsole.log(process.env.NUM);\n```",
    "options": [
      "undefined (removed)",
      "null",
      "The string \"undefined\"",
      "\"\""
    ],
    "correctIndex": 2,
    "explanation": "Assigning undefined coerces to the literal string \"undefined\" unless the key is deleted.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Number(process.env.QUIZ_MISSING ?? \"41\") + 1);\n```",
    "options": [
      "NaN",
      "41",
      "undefined",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "The fallback string \"41\" converts to 41, plus one is 42.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.env.NODE_ENV = \"production\";\nconsole.log(process.env.NODE_ENV === \"production\");\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws read-only env"
    ],
    "correctIndex": 0,
    "explanation": "NODE_ENV is an ordinary writable environment variable within the process.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(\"PATH\" in process.env, typeof process.env.PATH);\n```",
    "options": [
      "false undefined",
      "true string",
      "true object",
      "Throws when PATH absent"
    ],
    "correctIndex": 1,
    "explanation": "PATH is supplied by the OS environment in normal shells as a string.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "os"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst port = Number(process.env.PORT ?? 3000);\nconsole.log(port > 0);\n```",
    "options": [
      "false",
      "NaN",
      "true",
      "Throws"
    ],
    "correctIndex": 2,
    "explanation": "With no PORT set the numeric fallback 3000 applies and is positive.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.env.FLAG = \"0\";\nconsole.log(process.env.FLAG === \"0\", Boolean(process.env.FLAG));\n```",
    "options": [
      "false false",
      "true false",
      "false true",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "The string \"0\" equals itself and is truthy, another reason env flags need explicit parsing.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(\"%d-%s-%j\", 42, \"x\", { a: 1 });\n```",
    "options": [
      "42-x-{\"a\":1}",
      "42-x-[object Object]",
      "%d-%s-%j 42 x",
      "Throws on %j"
    ],
    "correctIndex": 0,
    "explanation": "%d formats a number, %s a string, and %j the object as JSON.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "json"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.assert(1 === 1, \"same\");\nconsole.assert(1 === 2, \"different\");\nconsole.log(\"continued\");\n```",
    "options": [
      "Exits after assertion",
      "Assertion message for different, then continued",
      "Nothing else",
      "Throws AssertionError"
    ],
    "correctIndex": 1,
    "explanation": "console.assert logs failures to stderr without throwing, so execution continues to the final log.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "assert"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.count(\"jobs\");\nconsole.count(\"jobs\");\nconsole.countReset(\"jobs\");\nconsole.count(\"jobs\");\n```",
    "options": [
      "jobs: 1, jobs: 2, jobs: 3",
      "jobs: 2 only",
      "jobs: 1, jobs: 2, jobs: 1",
      "Warning and no counts"
    ],
    "correctIndex": 2,
    "explanation": "count increments and prints each time; reset returns the label to zero so the next count prints 1.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.dir({ nested: { deep: { value: 9 } } }, { depth: 1 });\n```",
    "options": [
      "Full nested deep object",
      "JSON string",
      "Throws depth option unsupported",
      "Truncated after depth 1 (nested shown, deep as [Object])"
    ],
    "correctIndex": 3,
    "explanation": "console.dir honors util.inspect depth; depth 1 collapses deeper levels.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "util"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "What stream receives this by default?\n\n```\nconsole.warn(\"careful\");\n```",
    "options": [
      "stderr",
      "stdout",
      "A log file",
      "Nowhere, warn is silent in Node"
    ],
    "correctIndex": 0,
    "explanation": "console.warn writes to stderr like console.error, separating diagnostics from stdout data.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(\"%o\", { a: 1 });\n```",
    "options": [
      "%o literal",
      "Object inspection of { a: 1 }",
      "Throws unknown placeholder",
      "JSON {\"a\":1}"
    ],
    "correctIndex": 1,
    "explanation": "%o formats values using util.inspect, showing the object structure.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "util"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.time(\"op\");\nconsole.timeLog(\"op\", \"mid\");\nconsole.timeEnd(\"op\");\n```",
    "options": [
      "Only timeEnd line, timeLog silent",
      "Throws duplicate timer",
      "op: duration with mid data, then op: duration",
      "op: mid only"
    ],
    "correctIndex": 2,
    "explanation": "timeLog reports elapsed so far with extra data without ending the timer; timeEnd then reports final duration.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "performance"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.table([{ n: \"a\", v: 1 }, { n: \"b\", v: 2 }]);\n```",
    "options": [
      "Raw JSON array",
      "Nothing without TTY",
      "Throws in non-TTY",
      "A rendered table with index, n and v columns"
    ],
    "correctIndex": 3,
    "explanation": "console.table renders arrays of objects as aligned columns in terminal output.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(\"a\", \"b\");\n```",
    "options": [
      "a b",
      "ab",
      "a,b",
      "[\"a\",\"b\"]"
    ],
    "correctIndex": 0,
    "explanation": "Multiple non-format arguments are inspected and joined with spaces.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.group(\"outer\");\nconsole.log(\"inside\");\nconsole.groupEnd();\nconsole.log(\"outside\");\n```",
    "options": [
      "All lines indented permanently",
      "inside indented, outside unindented",
      "Throws group unsupported",
      "Nothing printed"
    ],
    "correctIndex": 1,
    "explanation": "group increases indentation, groupEnd restores it for subsequent lines.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { setTimeout: wait } = require(\"node:timers/promises\");\nwait(0, \"done\").then(v => console.log(v));\n```",
    "options": [
      "undefined",
      "Timeout object",
      "done",
      "Throws missing value arg"
    ],
    "correctIndex": 2,
    "explanation": "The promise timer resolves with the supplied value after the delay.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "What is the output order?\n\n```\nconsole.log(\"start\");\nsetTimeout(() => console.log(\"timer\"), 10);\nconsole.log(\"end\");\n```",
    "options": [
      "start, timer, end",
      "timer, start, end",
      "end, start, timer",
      "start, end, timer"
    ],
    "correctIndex": 3,
    "explanation": "Synchronous logs complete before the timer callback fires at least roughly 10ms later.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet n = 0;\nconst t = setInterval(() => { n++; if (n === 3) { clearInterval(t); console.log(n); } }, 1);\n```",
    "options": [
      "3",
      "1",
      "2",
      "Never stops, prints forever"
    ],
    "correctIndex": 0,
    "explanation": "The interval ticks three times, clearing itself at n===3 after logging 3.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 5);\nid.refresh();\nclearTimeout(id);\nconsole.log(\"cleared\");\n```",
    "options": [
      "never fires",
      "cleared only",
      "never, then cleared",
      "Throws refresh on cleared timer"
    ],
    "correctIndex": 1,
    "explanation": "refresh re-arms the timer, then clearTimeout cancels it before it can fire, so only cleared prints.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst id = setInterval(() => {}, 1000);\nid.unref();\nconsole.log(id.hasRef());\nid.ref();\nconsole.log(id.hasRef());\nclearInterval(id);\n```",
    "options": [
      "true, true",
      "false, false",
      "false, true",
      "Throws hasRef missing"
    ],
    "correctIndex": 2,
    "explanation": "unref drops the keep-alive ref, ref() restores it, reflected by hasRef().",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "What does this print?\n\n```\nfunction later(v) { console.log(v); }\nsetTimeout(later, 1, \"passed-arg\");\n```",
    "options": [
      "undefined",
      "Throws extra arguments not allowed",
      "Timeout identifier",
      "passed-arg"
    ],
    "correctIndex": 3,
    "explanation": "Arguments after the delay are forwarded to the callback when it runs.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "callbacks"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { setTimeout: wait } = require(\"node:timers/promises\");\nconst ac = new AbortController();\nac.abort();\nwait(10, \"x\", { signal: ac.signal }).catch(e => console.log(e.name));\n```",
    "options": [
      "AbortError",
      "x",
      "TimeoutError",
      "No output, hangs"
    ],
    "correctIndex": 0,
    "explanation": "An already-aborted signal rejects the promise timer with an AbortError-named error.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof setTimeout(() => {}, 1));\n```",
    "options": [
      "number",
      "object (Timeout)",
      "function",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "In Node the returned handle is a Timeout object; it is cleared inline here by process exit timing in this fragment.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "What is the output order in an I/O callback?\n\n```\nrequire(\"node:fs\").readFile(__filename, () => {\n  setTimeout(() => console.log(\"timeout\"), 0);\n  setImmediate(() => console.log(\"immediate\"));\n});\n```",
    "options": [
      "timeout, immediate",
      "Order undefined even here",
      "immediate, timeout",
      "immediate only"
    ],
    "correctIndex": 2,
    "explanation": "From poll, the check phase (immediate) comes before waiting for the timers phase next iteration.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet count = 0;\nfunction tick() { count++; if (count < 3) setTimeout(tick, 1); else console.log(count); }\ntick();\n```",
    "options": [
      "0",
      "1",
      "Runs forever",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Recursive timeout schedules each next run after the previous, logging 3 when the chain ends.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "What is the exact output order?\n\n```\nconsole.log(\"a\");\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nsetImmediate(() => console.log(\"imm\"));\n```",
    "options": [
      "a, tick, promise, imm",
      "a, promise, tick, imm",
      "tick, promise, imm, a",
      "a, imm, tick, promise"
    ],
    "correctIndex": 0,
    "explanation": "Sync first, then the nextTick queue, then promise microtasks, then the check phase immediate.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "What does this print?\n\n```\nsetTimeout(() => console.log(\"t0\"), 0);\nqueueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "micro, sync, t0",
      "sync, micro, t0",
      "sync, t0, micro",
      "t0, sync, micro"
    ],
    "correctIndex": 1,
    "explanation": "Microtasks drain after sync code but before the timers macrotask phase.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "What happens to timers while this runs?\n\n```\nconst end = Date.now() + 50;\nwhile (Date.now() < end) {}\nconsole.log(\"done\");\nsetTimeout(() => console.log(\"timer\"), 0);\n```",
    "options": [
      "Timer fires during the loop concurrently",
      "Timer is cancelled by the loop",
      "Loop blocks, timer callback runs after done log scheduling",
      "Process exits before timer"
    ],
    "correctIndex": 2,
    "explanation": "The busy loop occupies the main thread, so even a 0ms timer cannot run until it yields.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "What is the output order?\n\n```\nPromise.resolve().then(() => console.log(\"p1\")).then(() => console.log(\"p2\"));\nqueueMicrotask(() => console.log(\"qm\"));\nconsole.log(\"s\");\n```",
    "options": [
      "s, qm, p1, p2",
      "qm, p1, p2, s",
      "s, p1, p2, qm",
      "s, p1, qm, p2"
    ],
    "correctIndex": 3,
    "explanation": "After sync, promise reaction p1 was queued first, then queueMicrotask qm, then chained p2 after p1.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "What does this print (assuming the read callback runs)?\n\n```\nrequire(\"node:fs\").readFile(__filename, () => {\n  Promise.resolve().then(() => console.log(\"micro\"));\n  setImmediate(() => console.log(\"imm\"));\n  console.log(\"io\");\n});\n```",
    "options": [
      "io, micro, imm",
      "io, imm, micro",
      "micro, io, imm",
      "imm, io, micro"
    ],
    "correctIndex": 0,
    "explanation": "Inside the I/O callback, io logs synchronously, microtasks drain next, then the check phase runs imm.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet order = [];\norder.push(\"1\");\nprocess.nextTick(() => order.push(\"2\"));\norder.push(\"3\");\nPromise.resolve().then(() => console.log(order.join(\"\")));\n```",
    "options": [
      "132",
      "123",
      "321",
      "13 only (nextTick lost)"
    ],
    "correctIndex": 1,
    "explanation": "Sync pushes 1 and 3, nextTick pushes 2 before promise microtasks, so the promise handler sees 123.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "What is printed when the process has no other work?\n\n```\nconsole.log(\"only\");\n```",
    "options": [
      "only repeated forever",
      "Nothing, loop keeps running",
      "only, then process exits as loop drains",
      "Error no handles"
    ],
    "correctIndex": 2,
    "explanation": "With no referenced handles or queues left, Node exits after the synchronous script completes.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "process"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "What does this print?\n\n```\nsetImmediate(() => console.log(\"imm\"));\nsetTimeout(() => console.log(\"timeout\"), 0);\nconsole.log(\"sync\");\n```",
    "options": [
      "sync, imm, timeout guaranteed",
      "sync, timeout, imm guaranteed",
      "imm, timeout, sync",
      "sync, then order never guaranteed between imm/timeout at top level"
    ],
    "correctIndex": 3,
    "explanation": "From the main module, the relative order of a 0ms timer and immediate is nondeterministic.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "What does this print?\n\n```\nfunction spin() { process.nextTick(spin); }\ntry { spin(); } catch (e) { console.log(\"caught\"); }\nconsole.log(\"unreachable\");\n```",
    "options": [
      "Starves: nextTick recursion keeps the loop from advancing, timers never run",
      "unreachable only, then completes normally",
      "caught then unreachable",
      "Immediate stack overflow"
    ],
    "correctIndex": 0,
    "explanation": "Recursive nextTick keeps requeueing forever without yielding to other phases, so timers and I/O starve while spin continues.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "What is the output order?\n\n```\nconsole.log(\"1\");\nsetImmediate(() => console.log(\"2\"));\nPromise.resolve().then(() => console.log(\"3\"));\n```",
    "options": [
      "1, 2, 3",
      "1, 3, 2",
      "3, 1, 2",
      "2, 3, 1"
    ],
    "correctIndex": 1,
    "explanation": "Sync 1, promise microtask 3 drains before the check-phase immediate 2.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof require(\"node:os\").cpus, require(\"node:os\").availableParallelism() > 0);\n```",
    "options": [
      "undefined false",
      "object true",
      "function true",
      "function 0"
    ],
    "correctIndex": 2,
    "explanation": "cpus is a function and available parallelism is a positive core count.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "os"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.env.UV_THREADPOOL_SIZE ?? \"default\");\n```",
    "options": [
      "Always \"4\"",
      "Throws reading env",
      "undefined number",
      "default when unset (value chosen internally)"
    ],
    "correctIndex": 3,
    "explanation": "The threadpool env var is only present when explicitly set; otherwise libuv picks its default size internally.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "environment-variables"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(__filename, (err) => console.log(err === null));\n```",
    "options": [
      "true (successful async read via pool)",
      "false",
      "Throws synchronous",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Reading the current file succeeds off the main thread in libuv, reporting a null error.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "fs"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "Which snippet blocks the main thread (libuv pool cannot help)?\n\n```\n// A: let s=0; for (let i=0;i<1e8;i++) s+=i;\n// B: fs.readFile(big, () => {});\n```",
    "options": [
      "B only",
      "A only: CPU loop never yields to hand work off",
      "Both equally offloaded",
      "Neither blocks"
    ],
    "correctIndex": 1,
    "explanation": "Pure JavaScript computation occupies the main thread; async fs work is the libuv-offloaded kind.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "performance"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.lookup, typeof dns.resolve);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "function undefined"
    ],
    "correctIndex": 2,
    "explanation": "Both lookup (system resolver) and resolve (DNS protocol) are functions on node:dns.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "dns"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.env.UV_THREADPOOL_SIZE);\n```",
    "options": [
      "\"4\" always",
      "Number 4",
      "Throws",
      "Value if set before process start, else undefined"
    ],
    "correctIndex": 3,
    "explanation": "libuv reads the variable at startup; JavaScript observes whatever string was inherited, or undefined when unset.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "environment-variables"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { scrypt } = require(\"node:crypto\");\nconsole.log(typeof scrypt);\n```",
    "options": [
      "function (async, pool-backed KDF)",
      "undefined",
      "object",
      "Throws requires flag"
    ],
    "correctIndex": 0,
    "explanation": "Async scrypt is a callback API whose expensive derivation can run on the libuv thread pool.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "crypto"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(require(\"node:os\").availableParallelism() >= 1);\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Throws cgroup check"
    ],
    "correctIndex": 1,
    "explanation": "At least one logical core is available to any running process.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "os"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet done = false;\nrequire(\"node:fs\").readFile(__filename, () => { done = true; });\nconsole.log(done);\n```",
    "options": [
      "true synchronously",
      "Throws",
      "false, callback runs later via loop",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Async file completion is posted back to the loop, so done is still false immediately after scheduling.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "event-loop"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIP(\"127.0.0.1\") === 4);\n```",
    "options": [
      "false",
      "undefined",
      "Throws IP check needs server",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Socket readiness uses OS mechanisms in libuv; isIP here confirms IPv4 detection returns 4.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "net"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconsole.log(e.on(\"x\", () => {}).listenerCount(\"x\"));\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "Throws chaining on()"
    ],
    "correctIndex": 0,
    "explanation": "on() returns the emitter for chaining, and listenerCount reports the one registered handler.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst t = new EventTarget();\nlet hits = 0;\nt.addEventListener(\"ping\", () => hits++, { once: true });\nt.dispatchEvent(new Event(\"ping\"));\nt.dispatchEvent(new Event(\"ping\"));\nconsole.log(hits);\n```",
    "options": [
      "2",
      "1",
      "0",
      "Throws once unsupported"
    ],
    "correctIndex": 1,
    "explanation": "The once listener is removed after its first invocation.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { once } = require(\"node:events\");\nconst { EventEmitter } = require(\"node:events\");\n(async () => { const e = new EventEmitter(); const p = once(e, \"go\"); e.emit(\"go\", 5); console.log(await p); })();\n```",
    "options": [
      "undefined",
      "[ 5 ]",
      "true",
      "Rejects with error"
    ],
    "correctIndex": 1,
    "explanation": "events.once resolves with an array of the emitted arguments, here [ 5 ].",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst t = new EventTarget();\nconst ac = new AbortController();\nlet n = 0;\nt.addEventListener(\"x\", () => n++, { signal: ac.signal });\nac.abort();\nt.dispatchEvent(new Event(\"x\"));\nconsole.log(n);\n```",
    "options": [
      "1",
      "Throws on aborted listener",
      "2",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "Aborting the signal removes the listener before dispatch, so it never runs.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconst fn = () => {};\ne.on(\"x\", fn);\ne.off(\"x\", fn);\nconsole.log(e.listenerCount(\"x\"));\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "Throws off needs once"
    ],
    "correctIndex": 0,
    "explanation": "off removes the exact function reference that was registered.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst t = new EventTarget();\nconsole.log(t.dispatchEvent(new Event(\"nothing\")));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Throws no listeners"
    ],
    "correctIndex": 1,
    "explanation": "dispatchEvent returns true when the event was not canceled (preventDefault not called).",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconsole.log(EventEmitter.defaultMaxListeners);\n```",
    "options": [
      "0",
      "Infinity",
      "10",
      "100"
    ],
    "correctIndex": 2,
    "explanation": "The process-wide default warning threshold starts at 10 listeners per event.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.setMaxListeners(0);\nconsole.log(e.getMaxListeners());\n```",
    "options": [
      "10",
      "undefined",
      "-1",
      "0 (unlimited)"
    ],
    "correctIndex": 3,
    "explanation": "Setting max listeners to 0 disables the warning threshold for that emitter.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst ev = new Event(\"custom\");\nconsole.log(ev.type, ev.bubbles);\n```",
    "options": [
      "custom false",
      "undefined true",
      "custom true",
      "Throws needs target"
    ],
    "correctIndex": 0,
    "explanation": "Event objects carry their type; bubbles defaults to false unless configured.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"x\", () => {});\ne.removeAllListeners(\"x\");\nconsole.log(e.eventNames().length);\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "After removing all x listeners, no event names remain registered.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconst order = [];\ne.on(\"x\", () => order.push(1));\ne.prependListener(\"x\", () => order.push(0));\ne.emit(\"x\");\nconsole.log(order.join(\",\"));\n```",
    "options": [
      "1,0",
      "0",
      "0,1",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "prependListener puts its handler first, so order is 0 then 1 despite registration order.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nlet seen = [];\ne.on(\"newListener\", (name) => seen.push(name));\ne.on(\"later\", () => {});\nconsole.log(seen.join(\",\"));\n```",
    "options": [
      "newListener only (its own registration excluded)",
      "later,newListener",
      "Empty",
      "later"
    ],
    "correctIndex": 3,
    "explanation": "newListener fires for subsequent registrations (not for newListener itself), capturing \"later\".",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconsole.log(e.emit(\"no-listeners\"));\n```",
    "options": [
      "false",
      "Throws",
      "true",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "emit returns false when no listeners were invoked for that event.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "What happens when this runs?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ntry { e.emit(\"error\", new Error(\"oops\")); } catch (err) { console.log(err.message); }\n```",
    "options": [
      "Nothing printed, error swallowed",
      "oops",
      "Process exits uncaught",
      "Returns false"
    ],
    "correctIndex": 1,
    "explanation": "Emitting \"error\" with no error listener throws the passed Error, caught here.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nlet log = [];\ne.on(\"x\", () => { log.push(\"first\"); e.on(\"x\", () => log.push(\"late\")); });\ne.emit(\"x\");\nconsole.log(log.join(\",\"));\n```",
    "options": [
      "first,late",
      "late,first",
      "first",
      "first,first"
    ],
    "correctIndex": 2,
    "explanation": "emit iterates a snapshot of listeners, so a listener added mid-emit does not run for that emission.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => { console.log(\"once-run\"); e.emit(\"go\"); });\ne.emit(\"go\");\n```",
    "options": [
      "once-run twice (recursion)",
      "Stack overflow",
      "Nothing",
      "once-run once (removed before invocation)"
    ],
    "correctIndex": 3,
    "explanation": "once listeners unregister before calling, so the re-entrant emit finds no listener.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nclass Door extends EventEmitter {}\nconst d = new Door();\nd.on(\"open\", () => console.log(\"opened\"));\nd.emit(\"open\");\n```",
    "options": [
      "opened",
      "Throws not an emitter",
      "undefined",
      "Door instance dump"
    ],
    "correctIndex": 0,
    "explanation": "Subclassing EventEmitter gives domain objects the standard on/emit behavior.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"x\", () => {});\nconsole.log(e.listeners(\"x\").length, e.listenerCount(\"x\"));\n```",
    "options": [
      "0 0",
      "1 1",
      "undefined 1",
      "1 undefined"
    ],
    "correctIndex": 1,
    "explanation": "Both accessors reflect the single registered listener.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nfor (let i = 0; i < 3; i++) e.on(\"tick\", () => {});\nconsole.log(e.eventNames(), e.listenerCount(\"tick\"));\n```",
    "options": [
      "[] 0",
      "[tick,tick,tick] 3",
      "[tick] 3",
      "Throws max listeners at 3"
    ],
    "correctIndex": 2,
    "explanation": "eventNames lists unique names once each; listenerCount totals three handlers.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconst out = [];\ne.on(\"error\", (err) => out.push(err.message));\ne.emit(\"error\", new Error(\"handled\"));\nconsole.log(out.join(\",\"));\n```",
    "options": [
      "Throws despite listener",
      "Empty",
      "false",
      "handled"
    ],
    "correctIndex": 3,
    "explanation": "With an error listener registered, emitting error delivers the error instead of throwing.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.run({ id: 7 }, () => console.log(als.getStore().id));\n```",
    "options": [
      "7",
      "undefined",
      "{}",
      "Throws outside context"
    ],
    "correctIndex": 0,
    "explanation": "Inside run(), getStore returns the supplied store object.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.run(\"ctx\", () => setTimeout(() => console.log(als.getStore()), 0));\n```",
    "options": [
      "undefined (lost at timer)",
      "ctx (captured at creation)",
      "null",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "The timer resource captures the creator context, restoring it when the callback fires.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "timers"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst ah = require(\"node:async_hooks\");\nconsole.log(ah.executionAsyncId() > 0, ah.triggerAsyncId() >= 0);\n```",
    "options": [
      "false false",
      "true false on trigger",
      "true true",
      "Throws outside hook"
    ],
    "correctIndex": 2,
    "explanation": "Both ids are non-negative numbers in normal execution (trigger may be 0 at root).",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.run(1, () => als.run(2, () => console.log(als.getStore())));\nconsole.log(als.getStore());\n```",
    "options": [
      "2, then 1",
      "1, then undefined",
      "undefined, then 2",
      "2, then undefined outside runs"
    ],
    "correctIndex": 3,
    "explanation": "Nested run shadows with 2 inside; after both runs exit, the outer context is gone in this synchronous top-level snippet.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.enterWith(\"entered\");\nconsole.log(als.getStore());\n```",
    "options": [
      "entered",
      "undefined",
      "null",
      "Throws enterWith requires run"
    ],
    "correctIndex": 0,
    "explanation": "enterWith sets the store for the remainder of the current async flow.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst hook = require(\"node:async_hooks\").createHook({ init() {} });\nconsole.log(typeof hook.enable, typeof hook.disable);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws createHook"
    ],
    "correctIndex": 1,
    "explanation": "Created hooks expose enable/disable lifecycle controls.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { AsyncResource } = require(\"node:async_hooks\");\nconst r = new AsyncResource(\"TEST\");\nr.runInAsyncScope(() => console.log(require(\"node:async_hooks\").executionAsyncId() === r.asyncId()));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws AsyncResource"
    ],
    "correctIndex": 2,
    "explanation": "runInAsyncScope makes this resource the current execution context during the callback.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.run({ user: \"sam\" }, async () => { await Promise.resolve(); console.log(als.getStore().user); });\n```",
    "options": [
      "undefined after await",
      "Throws",
      "null",
      "sam (context survives await)"
    ],
    "correctIndex": 3,
    "explanation": "AsyncLocalStorage context propagates across awaits within the run scope.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "async-await"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof require(\"node:async_hooks\").AsyncLocalStorage);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "Throws in CJS"
    ],
    "correctIndex": 0,
    "explanation": "AsyncLocalStorage is a class (constructor function) exported from async_hooks.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst ids = [];\nconst hook = require(\"node:async_hooks\").createHook({ init(id, type) { if (type === \"Timeout\") ids.push(type); } });\nhook.enable();\nsetTimeout(() => {}, 1);\nhook.disable();\nconsole.log(ids.length >= 1);\n```",
    "options": [
      "false",
      "true (a Timeout resource init was observed)",
      "Throws hook types",
      "1 exactly always"
    ],
    "correctIndex": 1,
    "explanation": "Enabling the hook before scheduling observes the Timeout async resource creation.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "timers"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({ n: 10 });\nconsole.log(vm.runInContext(\"n + 5\", ctx));\n```",
    "options": [
      "10",
      "undefined",
      "15",
      "Throws n not defined"
    ],
    "correctIndex": 2,
    "explanation": "The contextified sandbox supplies n, so the script evaluates 10 + 5.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.runInNewContext(\"typeof process\"));\n```",
    "options": [
      "object",
      "function",
      "Throws ReferenceError",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "A fresh context does not inject host globals like process.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\nconst fn = vm.compileFunction(\"return a * b;\", [\"a\", \"b\"]);\nconsole.log(fn(6, 7));\n```",
    "options": [
      "42",
      "13",
      "undefined",
      "Throws a not defined"
    ],
    "correctIndex": 0,
    "explanation": "compileFunction builds a callable with named parameters a and b.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\nconst script = new vm.Script(\"1 + 2\");\nconsole.log(script.runInNewContext());\n```",
    "options": [
      "\"1 + 2\"",
      "3",
      "undefined",
      "Throws needs context"
    ],
    "correctIndex": 1,
    "explanation": "A precompiled Script can be run in a new context, evaluating to 3.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.isContext({}), vm.isContext(vm.createContext({})));\n```",
    "options": [
      "true true",
      "false false",
      "false true",
      "true false"
    ],
    "correctIndex": 2,
    "explanation": "Only contextified objects report true from isContext.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({});\nvm.runInContext(\"globalThis.added = 9;\", ctx);\nconsole.log(ctx.added);\n```",
    "options": [
      "undefined",
      "null",
      "Throws strict assignment",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "Assignments to the context global land on the sandbox object.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\ntry { vm.runInNewContext(\"while (true) {}\", { timeout: 10 }); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "ERR_SCRIPT_EXECUTION_TIMEOUT",
      "No error, infinite loop escapes",
      "Returns undefined",
      "SyntaxError"
    ],
    "correctIndex": 0,
    "explanation": "The timeout option aborts long synchronous scripts with a vm timeout error.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.runInThisContext(\"1 + 1\"));\n```",
    "options": [
      "\"1 + 1\"",
      "2",
      "undefined",
      "Throws needs context"
    ],
    "correctIndex": 1,
    "explanation": "runInThisContext evaluates in the host context returning 2.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({ result: null }, { codeGeneration: { strings: false, wasm: false } });\ntry { vm.runInContext(\"eval('1')\", ctx); } catch (e) { console.log(e.constructor.name); }\n```",
    "options": [
      "No error, eval allowed",
      "SyntaxError",
      "EvalError",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Disabling string code generation makes eval inside the context throw an EvalError.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "What does this print?\n\n```\nimport vm from \"node:vm\";\nconsole.log(vm.runInNewContext(\"[1,2,3].length\"));\n```",
    "options": [
      "undefined",
      "Throws array syntax",
      "NaN",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Language intrinsics like Array are available in a fresh context.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst repl = require(\"node:repl\");\nconsole.log(typeof repl.start);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "Throws needs TTY"
    ],
    "correctIndex": 0,
    "explanation": "repl.start is the function that creates an interactive server.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "What is the result of typing this at a Node REPL prompt and then typing _ ?\n\n```\n5 * 5\n```",
    "options": [
      "undefined",
      "25",
      "Throws _ undeclared",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "The REPL stores the last evaluation in _, so _ reads 25 after the expression.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough(); const output = new PassThrough();\nconst server = require(\"node:repl\").start({ input, output, terminal: false });\noutput.write(\"1+1\\n\");\nsetImmediate(() => console.log(output.read()?.toString().includes(\"2\")));\n```",
    "options": [
      "false",
      "Throws TTY required",
      "true (REPL evaluated the line and echoed 2)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "With piped streams a REPL server evaluates input lines and writes results to output.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl",
      "streams"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "What does the REPL dot command .help do?\n\n```\n.help\n```",
    "options": [
      "Exits the REPL",
      "Shows Node version only",
      "Throws unknown command",
      "Lists available dot commands"
    ],
    "correctIndex": 3,
    "explanation": ".help prints the available dot commands in the REPL.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst repl = require(\"node:repl\");\nconsole.log(typeof repl.REPLServer);\n```",
    "options": [
      "function (constructor)",
      "object only",
      "undefined",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "REPLServer is the constructor/class behind repl.start instances.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "What happens when you type this at the REPL?\n\n```\n.exit\n```",
    "options": [
      "Evaluates to the string \"exit\"",
      "Exits the REPL (and process for the default terminal REPL)",
      "Throws SyntaxError",
      "Clears history"
    ],
    "correctIndex": 1,
    "explanation": ".exit is a built-in dot command terminating the session.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst out = new PassThrough();\nconst s = require(\"node:repl\").start({ input, output: out, terminal: false });\ns.defineCommand(\"hello\", () => console.log(\"custom\"));\nconsole.log(typeof s.defineCommand);\n```",
    "options": [
      "undefined",
      "Throws defineCommand missing",
      "function",
      "string"
    ],
    "correctIndex": 2,
    "explanation": "REPLServer instances expose defineCommand for adding dot commands.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "What does .load do at the REPL?\n\n```\n.load ./setup.js\n```",
    "options": [
      "Downloads setup.js from npm",
      "Saves the session as setup.js",
      "Restarts Node with setup.js",
      "Evaluates setup.js contents in the REPL context"
    ],
    "correctIndex": 3,
    "explanation": ".load runs a file in the shared REPL context.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "What does .save do at the REPL?\n\n```\n.save ./session.js\n```",
    "options": [
      "Writes entered history lines to the file",
      "Snapshots the heap to the file",
      "Saves all modules to disk",
      "Exits after saving"
    ],
    "correctIndex": 0,
    "explanation": ".save persists the session input history as a reusable script.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof require(\"node:repl\").start({ terminal: false }));\n```",
    "options": [
      "string",
      "REPLServer instance object (with stdin defaults when run attached)",
      "undefined",
      "Throws without input in all cases"
    ],
    "correctIndex": 1,
    "explanation": "start returns a REPLServer; with terminal false and streams defaulting it still constructs an instance in attached contexts.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1321,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconst cbify = util.callbackify(async (n) => n * 3);\ncbify(14, (err, v) => console.log(err, v));\n```",
    "options": [
      "undefined 14",
      "Error 42",
      "null 42",
      "Throws callbackify"
    ],
    "correctIndex": 2,
    "explanation": "callbackify adapts the async function to error-first callbacks, delivering null error and 42.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "callbacks"
    ]
  },
  {
    "id": 1322,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.isDeepStrictEqual({ a: [1, 2] }, { a: [1, 2] }));\n```",
    "options": [
      "false (different references)",
      "undefined",
      "Throws needs assert",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "isDeepStrictEqual compares structure deeply and returns a boolean instead of throwing.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "assert"
    ]
  },
  {
    "id": 1323,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconst p = new Proxy({}, {});\nconsole.log(util.types.isProxy(p), util.types.isPromise(Promise.resolve(1)));\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "false true"
    ],
    "correctIndex": 0,
    "explanation": "util.types predicates recognize Proxy instances and native promises reliably.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 1324,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ deep: { deeper: { x: 1 } } }, { depth: 1 }));\n```",
    "options": [
      "{ deep: { deeper: { x: 1 } } } full",
      "{ deep: { deeper: [Object] } } truncated",
      "Throws depth must be null",
      "JSON string"
    ],
    "correctIndex": 1,
    "explanation": "Depth 1 shows the first nested level and collapses deeper objects.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 1325,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.getSystemErrorName(-2));\n```",
    "options": [
      "EACCES",
      "undefined",
      "ENOENT",
      "Throws for negative codes"
    ],
    "correctIndex": 2,
    "explanation": "getSystemErrorName takes the negative errno form used by libuv; -2 maps to ENOENT.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "error-handling"
    ]
  },
  {
    "id": 1326,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconst fn = util.deprecate(() => 5, \"old api\");\nconsole.log(fn());\n```",
    "options": [
      "undefined plus warning",
      "Throws deprecated",
      "Deprecation silenced always",
      "5 (warning emitted to stderr on first call)"
    ],
    "correctIndex": 3,
    "explanation": "deprecate wraps the function so it still runs but emits a deprecation warning.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 1327,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.types.isDate(new Date()), util.types.isRegExp(/x/));\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "false true"
    ],
    "correctIndex": 0,
    "explanation": "Internal type predicates identify Date and RegExp instances across realms.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 1328,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nfunction read(cb) { cb(null, \"data\"); }\nread[util.promisify.custom] = async () => \"custom\";\nutil.promisify(read)().then(v => console.log(v));\n```",
    "options": [
      "data",
      "custom",
      "undefined",
      "Throws custom symbol"
    ],
    "correctIndex": 1,
    "explanation": "promisify prefers the implementation supplied under util.promisify.custom when present.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 1329,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"%j\", { ok: true }));\n```",
    "options": [
      "[object Object]",
      "Throws %j unsupported in format",
      "{\"ok\":true}",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "util.format supports %j JSON placeholder like console formatting.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "json"
    ]
  },
  {
    "id": 1330,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.types.isAnyArrayBuffer(new ArrayBuffer(8)), util.types.isAnyArrayBuffer(new SharedArrayBuffer(8)));\n```",
    "options": [
      "false false",
      "true false",
      "false true",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "isAnyArrayBuffer covers both ArrayBuffer and SharedArrayBuffer.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "buffers"
    ]
  },
  {
    "id": 1331,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([1, 2, 3]);\nlet total = 0;\nr.on(\"data\", (n) => { total += n; });\nr.on(\"end\", () => console.log(total));\n```",
    "options": [
      "6",
      "3",
      "123",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Data events sum the numeric chunks 1+2+3 before end fires.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1332,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Readable, Writable } = require(\"node:stream\");\nconst { pipeline } = require(\"node:stream/promises\");\nconst chunks = [];\nconst w = new Writable({ write(c, e, cb) { chunks.push(c.toString()); cb(); } });\npipeline(Readable.from([\"a\", \"b\", \"c\"]), w).then(() => console.log(chunks.join(\"\")));\n```",
    "options": [
      "cba",
      "abc",
      "Empty",
      "Throws pipeline needs files"
    ],
    "correctIndex": 1,
    "explanation": "pipeline forwards chunks in order and resolves after the writable finishes.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1333,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Transform } = require(\"node:stream\");\nconst t = new Transform({ transform(c, e, cb) { cb(null, c.toString().length); } });\nlet out = \"\";\nt.on(\"data\", (n) => { out += n; });\nt.end(\"hello\");\nt.on(\"end\", () => console.log(out));\n```",
    "options": [
      "hello",
      "0",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The transform emits the length 5 for the chunk \"hello\".",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1334,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Writable } = require(\"node:stream\");\nconst w = new Writable({ write(c, e, cb) { cb(); } });\nw.cork();\nw.write(\"x\");\nconsole.log(w.writableCorked);\nw.uncork();\n```",
    "options": [
      "0",
      "undefined",
      "Throws cork on Writable",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "After one cork() call the cork count is 1 until uncork() balances it.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1335,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Readable } = require(\"node:stream\");\n(async () => { const parts = []; for await (const c of Readable.from([\"x\", \"y\"])) parts.push(c); console.log(parts.join(\"\")); })();\n```",
    "options": [
      "xy",
      "yx",
      "undefined",
      "Throws async iteration unsupported"
    ],
    "correctIndex": 0,
    "explanation": "Readable streams are async iterable, yielding chunks one by one in order.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 1336,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { finished } = require(\"node:stream\");\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"only\"]);\nfinished(r, (err) => console.log(err === null));\nr.on(\"data\", () => {});\n```",
    "options": [
      "false",
      "true",
      "undefined err",
      "Throws finished error"
    ],
    "correctIndex": 1,
    "explanation": "finished calls back with null when the stream completes without error.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1337,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = new Readable({ objectMode: true, read() { this.push({ v: 1 }); this.push(null); } });\nr.on(\"data\", (o) => console.log(o.v));\n```",
    "options": [
      "null",
      "[object Object]",
      "1",
      "Throws push object in byte mode"
    ],
    "correctIndex": 2,
    "explanation": "Object mode delivers whole objects, so the data handler receives { v: 1 }.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1338,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst pt = new PassThrough();\npt.on(\"data\", (c) => console.log(c.toString()));\npt.end(\"through\");\n```",
    "options": [
      "Nothing, PassThrough needs pipe",
      "Throws end with data",
      "undefined",
      "through"
    ],
    "correctIndex": 3,
    "explanation": "PassThrough forwards written data to its readable side where the data listener receives it.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1339,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nconsole.log(r.readableObjectMode);\nr.resume();\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws property"
    ],
    "correctIndex": 0,
    "explanation": "Readable.from defaults to object mode for iterables, so readableObjectMode is true even for string chunks.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1340,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Writable } = require(\"node:stream\");\nlet out = \"\";\nconst w = new Writable({ write(c, e, cb) { out += c.toString(); cb(); } });\nw.end(\"tail\", () => console.log(out));\n```",
    "options": [
      "Empty",
      "tail",
      "Throws end chunk",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Ending with a final chunk writes it before the finish callback logs the accumulator.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1341,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.byteLength(\"héllo\", \"utf8\"), \"héllo\".length);\n```",
    "options": [
      "5 5",
      "5 6",
      "6 5",
      "6 6"
    ],
    "correctIndex": 2,
    "explanation": "é needs two UTF-8 bytes, so byte length is 6 while string length counts 5 code units.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 1342,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst b = Buffer.from(\"abcd\");\nb.fill(90, 1, 3);\nconsole.log(b.toString());\n```",
    "options": [
      "ZZZZ",
      "abcd",
      "Throws fill range",
      "aZZd"
    ],
    "correctIndex": 3,
    "explanation": "fill replaces byte offsets 1 and 2 with 90 (\"Z\"), leaving a and d intact.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1343,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst b = Buffer.from([1, 2, 3, 4]);\nb.swap16();\nconsole.log(b.toString(\"hex\"));\n```",
    "options": [
      "02010403",
      "01020304",
      "04030201",
      "Throws needs even pairs"
    ],
    "correctIndex": 0,
    "explanation": "swap16 exchanges bytes within each 16-bit pair: 01<->02 and 03<->04.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1344,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst a = Buffer.from(\"hello world\");\nconsole.log(a.includes(\"o w\"), a.indexOf(\"o\", 5));\n```",
    "options": [
      "false undefined",
      "true 7",
      "true 4",
      "true 5"
    ],
    "correctIndex": 1,
    "explanation": "\"o w\" occurs crossing the space, and searching from offset 5 finds \"o\" of world at index 7.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1345,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst target = Buffer.alloc(4);\nconst copied = Buffer.from(\"abcdef\").copy(target, 1, 2, 5);\nconsole.log(copied, target.toString(\"hex\"));\n```",
    "options": [
      "6 00646365",
      "6 61626364",
      "3 00636465",
      "0 00000000"
    ],
    "correctIndex": 2,
    "explanation": "copy returns bytes copied (3 for cde) and writes them at target offset 1: hex 00 63 64 65 with a trailing 00 byte.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1346,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst ab = new ArrayBuffer(4);\nconst view = Buffer.from(ab);\nview[0] = 65;\nconsole.log(new Uint8Array(ab)[0]);\n```",
    "options": [
      "0 (copy semantics)",
      "undefined",
      "Throws detached",
      "65 (shared ArrayBuffer view)"
    ],
    "correctIndex": 3,
    "explanation": "Buffer.from(arrayBuffer) creates a shared view, so writes are visible through the Uint8Array.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1347,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.alloc(3).equals(Buffer.from([0, 0, 0])));\n```",
    "options": [
      "true (same zero bytes)",
      "false (different allocations)",
      "undefined",
      "Throws equals needs pool"
    ],
    "correctIndex": 0,
    "explanation": "equals compares byte content, and both buffers are three zero bytes.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1348,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.compare(Buffer.from(\"b\"), Buffer.from(\"a\")));\n```",
    "options": [
      "-1",
      "1",
      "0",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "\"b\" is lexicographically greater than \"a\", so compare returns 1.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1349,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.poolSize);\n```",
    "options": [
      "1024",
      "16384",
      "8192",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The default shared pool slab is 8 KiB (8192 bytes).",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1350,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst b = Buffer.from(\"hello\");\nconsole.log(b.subarray(5).length, b.length);\n```",
    "options": [
      "5 5",
      "Throws out of bounds",
      "undefined 5",
      "0 5"
    ],
    "correctIndex": 3,
    "explanation": "A subarray starting at the end is empty and does not change the parent length.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1351,
    "type": "practical",
    "question": "What does this print? (run in a fresh temp directory)\n\n```\nconst fs = require(\"node:fs/promises\");\n(async () => { await fs.writeFile(\"note.txt\", \"hello\"); console.log(await fs.readFile(\"note.txt\", \"utf8\")); })();\n```",
    "options": [
      "hello",
      "Buffer hex dump",
      "undefined",
      "Throws promises read needs callback"
    ],
    "correctIndex": 0,
    "explanation": "fs/promises writeFile resolves after writing, and readFile with utf8 resolves with the text.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1352,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nfs.mkdirSync(\"nested/deep\", { recursive: true });\nconsole.log(fs.existsSync(\"nested/deep\"));\n```",
    "options": [
      "false",
      "true",
      "Throws existsSync deprecated always false",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Recursive mkdir creates parents, so the deep directory exists afterwards.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1353,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"data.txt\", \"12345\");\nfs.appendFileSync(\"data.txt\", \"6\");\nconsole.log(fs.readFileSync(\"data.txt\", \"utf8\"));\n```",
    "options": [
      "12345",
      "6",
      "123456",
      "Throws append needs flag"
    ],
    "correctIndex": 2,
    "explanation": "appendFileSync adds to the end without truncating the existing content.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1354,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\ntry { fs.writeFileSync(\"out.txt\", \"x\", { flag: \"wx\" }); fs.writeFileSync(\"out.txt\", \"y\", { flag: \"wx\" }); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "No error, wx overwrites",
      "ENOENT",
      "EISDIR",
      "EEXIST"
    ],
    "correctIndex": 3,
    "explanation": "The x flag fails when the file exists, so the second exclusive write throws EEXIST.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1355,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(fs.statSync(__filename).isFile());\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws stat needs await"
    ],
    "correctIndex": 0,
    "explanation": "The current source file stats as a regular file.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1356,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconst dir = fs.mkdtempSync(\"tmp-\");\nconsole.log(dir.startsWith(\"tmp-\"), fs.statSync(dir).isDirectory());\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "Throws mkdtemp needs promises"
    ],
    "correctIndex": 1,
    "explanation": "mkdtempSync creates a uniquely suffixed directory with the given prefix.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1357,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nfs.readdirSync(\".\", { withFileTypes: true }).every((d) => typeof d.isFile === \"function\");\nconsole.log(\"checked\");\n```",
    "options": [
      "Throws withFileTypes unsupported",
      "Nothing, readdir needs callback",
      "checked (Dirents expose isFile())",
      "false only"
    ],
    "correctIndex": 2,
    "explanation": "withFileTypes returns Dirent objects whose isFile predicate is a function for every entry.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1358,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"copy-src.txt\", \"payload\");\nfs.copyFileSync(\"copy-src.txt\", \"copy-dst.txt\");\nconsole.log(fs.readFileSync(\"copy-dst.txt\", \"utf8\"));\n```",
    "options": [
      "Empty",
      "copy-src.txt",
      "Throws copyFileSync needs async",
      "payload"
    ],
    "correctIndex": 3,
    "explanation": "copyFileSync duplicates the source bytes to the destination file.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1359,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(fs.readFileSync(__filename, \"utf8\").length > 0);\n```",
    "options": [
      "true",
      "false (empty file)",
      "undefined",
      "Throws reading own file"
    ],
    "correctIndex": 0,
    "explanation": "The running script file has content, so its utf8 length is positive.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1360,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconst s = fs.createReadStream(__filename, { highWaterMark: 16 });\nconsole.log(s.readableHighWaterMark);\n```",
    "options": [
      "16384 default always",
      "16",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The highWaterMark option sets the stream buffer threshold reported on the instance.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "streams"
    ]
  },
  {
    "id": 1361,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.normalize(\"a//b/./c/../d\"));\n```",
    "options": [
      "a/b/c/../d unchanged",
      "a//b/d",
      "a/b/d",
      "/a/b/d"
    ],
    "correctIndex": 2,
    "explanation": "normalize collapses duplicate separators and resolves . and .. lexically to a/b/d.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1362,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.relative(\"/data/a\", \"/data/b/c.txt\"));\n```",
    "options": [
      "/b/c.txt",
      "b/c.txt",
      "a/b/c.txt",
      "../b/c.txt"
    ],
    "correctIndex": 3,
    "explanation": "From /data/a one must go up to /data then down into b/c.txt.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1363,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.isAbsolute(\"/x\"), path.posix.isAbsolute(\"x/y\"), path.posix.isAbsolute(\"\"));\n```",
    "options": [
      "true false false",
      "true false true",
      "false false false",
      "Throws empty path"
    ],
    "correctIndex": 0,
    "explanation": "Only the rooted /x is absolute; relative and empty paths are not.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1364,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconst p = path.posix.parse(\"/srv/app/index.js\");\nconsole.log(p.dir, p.base, p.ext, p.name);\n```",
    "options": [
      "/srv index.js js app",
      "/srv/app index.js .js index",
      "srv/app/index.js.js index.js",
      "Throws parse object"
    ],
    "correctIndex": 1,
    "explanation": "parse decomposes into dir, base (file name), ext (with dot) and name (without ext).",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1365,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.format({ dir: \"/a/b\", base: \"c.txt\" }));\n```",
    "options": [
      "c.txt",
      "/a/b",
      "/a/b/c.txt",
      "Throws format needs ext"
    ],
    "correctIndex": 2,
    "explanation": "format reassembles dir and base into the full path.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1366,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.resolve(\"/root\", \"a\", \"/abs\", \"b\"));\n```",
    "options": [
      "/root/a/abs/b",
      "/root/abs/b",
      "Throws mixed absolute",
      "/abs/b"
    ],
    "correctIndex": 3,
    "explanation": "An absolute segment discards everything resolved before it.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1367,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.dirname(\"/a/b/c/\"));\n```",
    "options": [
      "/a/b",
      "/a/b/c",
      "/",
      "c"
    ],
    "correctIndex": 0,
    "explanation": "Trailing slashes are ignored for the last component, so the parent of c is /a/b.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1368,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.win32.join(\"C:\\\\srv\", \"app\"));\n```",
    "options": [
      "C:\\srv/app",
      "C:\\srv\\app",
      "srv\\\\app",
      "Throws win32 on posix"
    ],
    "correctIndex": 1,
    "explanation": "win32 namespace joins with backslashes and keeps the drive root, even on POSIX hosts.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1369,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.sep, path.posix.delimiter);\n```",
    "options": [
      "\\ ; (windows)",
      "/ ;",
      "/ :",
      "\\ :"
    ],
    "correctIndex": 2,
    "explanation": "POSIX separator is / and the PATH delimiter is a colon.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1370,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.basename(\"/a/b/\"));\n```",
    "options": [
      "a",
      "",
      "Throws trailing slash",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "basename returns the last non-empty component, b, ignoring the trailing slash.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1371,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconst w = fs.watch(\".\", { persistent: false });\nconsole.log(typeof w.close);\nw.close();\n```",
    "options": [
      "function",
      "undefined (no handle)",
      "object",
      "Throws watch needs recursive"
    ],
    "correctIndex": 0,
    "explanation": "fs.watch returns an FSWatcher whose close method is a function.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 1372,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nfs.watchFile(\"no-such-watch-target.txt\", { interval: 10 }, () => {});\nconsole.log(typeof fs.unwatchFile);\nfs.unwatchFile(\"no-such-watch-target.txt\");\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws watching missing file"
    ],
    "correctIndex": 1,
    "explanation": "unwatchFile is the function paired with watchFile polling registration.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1373,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconst w = fs.watch(\".\", () => {});\nconsole.log(typeof w.ref, typeof w.unref);\nw.close();\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws ref missing"
    ],
    "correctIndex": 2,
    "explanation": "FSWatcher handles expose ref/unref like other loop handles.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "timers"
    ]
  },
  {
    "id": 1374,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst ev = [\"rename\", \"change\"];\nconsole.log(ev.includes(\"change\"), ev.length);\n```",
    "options": [
      "false 2",
      "true 1",
      "Throws event types",
      "true 2"
    ],
    "correctIndex": 3,
    "explanation": "fs.watch listeners receive one of these two event type strings.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1375,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"watched.txt\", \"a\");\nlet fired = false;\nconst w = fs.watchFile(\"watched.txt\", { interval: 20 }, () => { fired = true; });\nsetTimeout(() => { fs.writeFileSync(\"watched.txt\", \"ab\"); }, 30);\nsetTimeout(() => { console.log(fired); w.close?.(); fs.unwatchFile(\"watched.txt\"); }, 200);\n```",
    "options": [
      "true (interval poll detected the size change)",
      "false (polling missed change)",
      "Throws watchFile interval",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Polling stats detects the later write within the interval window, invoking the listener.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 1376,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(typeof fs.watch, typeof fs.watchFile);\n```",
    "options": [
      "object object",
      "function function",
      "undefined function",
      "function undefined"
    ],
    "correctIndex": 1,
    "explanation": "Both watching APIs are functions on node:fs.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1377,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconst w = fs.watch(\".\", { persistent: false });\nw.unref();\nconsole.log(\"watcher set up\");\n```",
    "options": [
      "Process hangs forever due watcher",
      "Throws unref on watcher",
      "watcher set up, process may exit (unref persistent false)",
      "Nothing printed"
    ],
    "correctIndex": 2,
    "explanation": "A non-persistent unreffed watcher does not keep the process alive after setup logs.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1378,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nlet events = 0;\nconst w = fs.watch(\".\", () => events++);\nw.close();\nconsole.log(events);\n```",
    "options": [
      "1",
      "Throws close twice",
      "undefined",
      "0 (closed before any event)"
    ],
    "correctIndex": 3,
    "explanation": "Closing immediately prevents any change notifications from being delivered.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1379,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst opts = { persistent: false, recursive: true };\nconsole.log(opts.recursive);\n```",
    "options": [
      "true where platform supports tree watching",
      "undefined (unsupported everywhere)",
      "Throws recursive option invalid",
      "false"
    ],
    "correctIndex": 0,
    "explanation": "Recursive watching is honored on supporting platforms (macOS, Windows, newer Linux) and reported per the options object here.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1380,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst fs = require(\"node:fs\");\nconst cb = (curr, prev) => {};\nfs.watchFile(\"poll-target.txt\", cb);\nconsole.log(fs.watchFile.toString().includes(\"function\") || typeof fs.watchFile === \"function\");\nfs.unwatchFile(\"poll-target.txt\", cb);\n```",
    "options": [
      "false",
      "true",
      "Throws watchFile with callback only",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "watchFile is a function accepting a listener with curr/prev stats arguments.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1381,
    "type": "practical",
    "question": "What does this print? (server listening on an ephemeral port)\n\n```\nconst http = require(\"node:http\");\nconst s = http.createServer((req, res) => { console.log(req.httpVersion, req.method); res.end(\"ok\"); });\nconsole.log(typeof s.listen);\n```",
    "options": [
      "undefined",
      "Throws createServer needs options",
      "function",
      "object listen property only"
    ],
    "correctIndex": 2,
    "explanation": "http.createServer returns a Server whose listen method starts accepting connections.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1382,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http = require(\"node:http\");\nconsole.log(http.STATUS_CODES[201], http.STATUS_CODES[500]);\n```",
    "options": [
      "OK Not Found",
      "Undefined codes",
      "Throws STATUS_CODES private",
      "Created Internal Server Error"
    ],
    "correctIndex": 3,
    "explanation": "STATUS_CODES maps numeric codes to their standard reason phrases.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1383,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http = require(\"node:http\");\nconst agent = new http.Agent({ keepAlive: true, maxSockets: 5 });\nconsole.log(agent.keepAlive, agent.maxSockets);\n```",
    "options": [
      "true 5",
      "false Infinity",
      "true Infinity",
      "Throws agent options"
    ],
    "correctIndex": 0,
    "explanation": "Agent options are reflected as properties: keepAlive true and the configured socket cap.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1384,
    "type": "practical",
    "question": "What happens? \n\n```\nconst http = require(\"node:http\");\nconst res = { setHeader() { throw Object.assign(new Error(\"sent\"), { code: \"ERR_HTTP_HEADERS_SENT\" }); }, writeHead() {} };\ntry { res.writeHead(200); res.setHeader(\"x-a\", \"1\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "No error recorded",
      "ERR_HTTP_HEADERS_SENT (simulated post-writeHead setHeader)",
      "SyntaxError",
      "Header replaces sent block"
    ],
    "correctIndex": 1,
    "explanation": "Real ServerResponse throws ERR_HTTP_HEADERS_SENT for setHeader after writeHead, modeled here by the stub.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1385,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log([\"GET\", \"POST\", \"PATCH\"].includes(\"PATCH\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws includes on methods"
    ],
    "correctIndex": 2,
    "explanation": "http.METHODS includes PATCH among standard verbs; the literal check mirrors that membership.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1386,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http = require(\"node:http\");\ntry { http.validateHeaderName(\"Bad Name\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "No output, valid",
      "ERR_INVALID_CHAR",
      "TypeError generic",
      "ERR_INVALID_HTTP_TOKEN"
    ],
    "correctIndex": 3,
    "explanation": "Spaces are invalid in header names, rejected with ERR_INVALID_HTTP_TOKEN.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 1387,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http = require(\"node:http\");\nconsole.log(http.METHODS.includes(\"CONNECT\"));\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws METHODS private"
    ],
    "correctIndex": 0,
    "explanation": "CONNECT is among the standard HTTP methods Node lists.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1388,
    "type": "practical",
    "question": "What does this print? (with a request to a handler)\n\n```\nconst http = require(\"node:http\");\nconst s = http.createServer((req, res) => res.end(req.url));\nconsole.log(typeof s.timeout, s.maxHeadersCount > 0);\n```",
    "options": [
      "number false",
      "number true",
      "undefined true",
      "Throws maxHeadersCount"
    ],
    "correctIndex": 1,
    "explanation": "Server timeout defaults to a number of milliseconds and maxHeadersCount is a positive bound.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1389,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http = require(\"node:http\");\nconsole.log(typeof http.request, typeof http.get);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws client APIs in server only"
    ],
    "correctIndex": 2,
    "explanation": "node:http provides both request and the convenience get client functions.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1390,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst chunks = [];\nconst fakeReq = { on(ev, cb) { if (ev === \"data\") cb(\"chunk\"); if (ev === \"end\") cb(); } };\nfakeReq.on(\"data\", (c) => chunks.push(c));\nfakeReq.on(\"end\", () => console.log(chunks.join(\",\")));\n```",
    "options": [
      "Empty",
      "Throws data handler needs Buffer",
      "undefined",
      "chunk"
    ],
    "correctIndex": 3,
    "explanation": "Handlers accumulate data events until end, logging the joined chunk: this models reading a request body.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 1391,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst https = require(\"node:https\");\nconsole.log(typeof https.createServer, typeof https.globalAgent);\n```",
    "options": [
      "function object",
      "undefined undefined",
      "object function",
      "Throws needs certs to import"
    ],
    "correctIndex": 0,
    "explanation": "Importing the module is safe without certificates; createServer is a function and globalAgent an object.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 1392,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst https = require(\"node:https\");\nconst a = new https.Agent({ keepAlive: false, maxSockets: 3 });\nconsole.log(a.keepAlive, a.maxSockets);\n```",
    "options": [
      "true 3",
      "false 3",
      "false Infinity",
      "Throws agent"
    ],
    "correctIndex": 1,
    "explanation": "Custom agent properties reflect the supplied options.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "http"
    ]
  },
  {
    "id": 1393,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(new URL(\"https://example.com:8443/x\").origin);\n```",
    "options": [
      "https://example.com",
      "example.com:8443",
      "https://example.com:8443",
      "Throws origin for https"
    ],
    "correctIndex": 2,
    "explanation": "Origin includes a non-default port when present.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "url"
    ]
  },
  {
    "id": 1394,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.createSecureContext().context);\n```",
    "options": [
      "undefined",
      "function",
      "Throws needs cert files",
      "object"
    ],
    "correctIndex": 3,
    "explanation": "An empty secure context can be created and exposes its native context object.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 1395,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(new URL(\"wss://example.com/chat\").protocol);\n```",
    "options": [
      "wss:",
      "ws:",
      "https:",
      "Throws wss scheme"
    ],
    "correctIndex": 0,
    "explanation": "Secure WebSockets use the wss scheme over TLS, analogous to https.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "websockets"
    ]
  },
  {
    "id": 1396,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst https = require(\"node:https\");\nconsole.log(https.globalAgent.keepAlive);\n```",
    "options": [
      "false",
      "true in modern Node defaults",
      "undefined",
      "Throws globalAgent private"
    ],
    "correctIndex": 1,
    "explanation": "The shared global HTTPS agent enables keep-alive by default in current Node releases.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 1397,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof require(\"node:https\").request);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "Throws needs server running"
    ],
    "correctIndex": 2,
    "explanation": "https.request is the client request constructor function, usable without a listening server.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 1398,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst opts = { rejectUnauthorized: false };\nconsole.log(opts.rejectUnauthorized === false);\n```",
    "options": [
      "false",
      "undefined",
      "Throws insecure option",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "The option value is readable as supplied; setting it skips certificate verification in real clients.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "security"
    ]
  },
  {
    "id": 1399,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(new URL(\"https://EXAMPLE.com/Path\").hostname);\n```",
    "options": [
      "example.com",
      "EXAMPLE.com",
      "https://example.com",
      "Throws uppercase host"
    ],
    "correctIndex": 0,
    "explanation": "URL parsing lowercases the hostname while preserving path case.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "url"
    ]
  },
  {
    "id": 1400,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(tls.DEFAULT_MAX_VERSION);\n```",
    "options": [
      "TLSv1.2",
      "TLSv1.3",
      "SSLv3",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Modern Node defaults the maximum TLS version to 1.3.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 1401,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.HTTP2_HEADER_CONTENT_TYPE);\n```",
    "options": [
      ":status",
      ":method",
      "content-type",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Regular headers keep lowercase names in HTTP/2 frame representation.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1402,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(typeof http2.connect, typeof http2.createSecureServer);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws needs TLS certs loaded",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Both client connect and secure server factories are functions on node:http2.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1403,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.NGHTTP2_NO_ERROR, http2.constants.NGHTTP2_CANCEL);\n```",
    "options": [
      "0 8",
      "8 0",
      "0 0",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "nghttp2 error codes: NO_ERROR is 0 and CANCEL is 8.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1404,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.HTTP2_HEADER_PATH, http2.constants.HTTP2_HEADER_AUTHORITY);\n```",
    "options": [
      "path authority",
      ":path :authority",
      ":method :scheme",
      "Throws constants private"
    ],
    "correctIndex": 1,
    "explanation": "Pseudo-headers carry leading colons in HTTP/2.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1405,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(typeof http2.sensitiveHeaders);\n```",
    "options": [
      "string",
      "symbol",
      "function",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "http2.sensitiveHeaders is the well-known symbol marking sensitive header fields.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1406,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.HTTP2_METHOD_GET);\n```",
    "options": [
      "get",
      "undefined",
      "Throws method constants missing",
      "GET"
    ],
    "correctIndex": 3,
    "explanation": "Method constants hold the uppercase HTTP token strings.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "http"
    ]
  },
  {
    "id": 1407,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(new URL(\"https://x.test/p\").origin);\n```",
    "options": [
      "https://x.test",
      "https://x.test:443",
      "x.test",
      "Throws origin http2"
    ],
    "correctIndex": 0,
    "explanation": "Default ports are omitted from the origin serialization.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "url"
    ]
  },
  {
    "id": 1408,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http2 = require(\"node:http2\");\nconst id = http2.constants.HTTP2_HEADER_STATUS;\nconsole.log(id.startsWith(\":\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Throws startsWith on constant"
    ],
    "correctIndex": 1,
    "explanation": ":status is a pseudo-header, so it begins with a colon.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1409,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof require(\"node:http2\").createServer);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "Throws cleartext unsupported"
    ],
    "correctIndex": 2,
    "explanation": "createServer exists for cleartext h2c servers alongside the secure variant.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1410,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.DEFAULT_SETTINGS_INITIAL_WINDOW_SIZE);\n```",
    "options": [
      "0",
      "65535",
      "undefined",
      "Throws constants load"
    ],
    "correctIndex": 1,
    "explanation": "The default HTTP/2 initial flow-control window size is 65535 bytes.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "streams"
    ]
  },
  {
    "id": 1411,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst r = new Response(JSON.stringify({ ok: true }), { status: 200, headers: { \"content-type\": \"application/json\" } });\nconsole.log(r.ok, await r.json().then(v => v.ok));\n```",
    "options": [
      "true true",
      "false true",
      "true false",
      "Throws json on Response stub"
    ],
    "correctIndex": 0,
    "explanation": "Status 200 is ok, and the JSON body parses to an object with ok true (second await unwraps).",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1412,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst h = new Headers();\nh.set(\"X-Mode\", \"test\");\nh.append(\"x-mode\", \"extra\");\nconsole.log(h.get(\"X-MODE\"));\n```",
    "options": [
      "test",
      "test, extra",
      "extra",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "Names are case-insensitive; append combines values with comma separation.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1413,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst r = new Response(\"body\");\nconst clone = r.clone();\nconsole.log(await r.text(), await clone.text());\n```",
    "options": [
      "body once then TypeError",
      "Empty twice",
      "body body",
      "Throws clone after construct"
    ],
    "correctIndex": 2,
    "explanation": "Cloning before consumption tees the body so both copies can be read independently.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "streams"
    ]
  },
  {
    "id": 1414,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst req = new Request(\"https://example.com/api\", { method: \"POST\", body: \"payload\" });\nconsole.log(req.method, await req.text());\n```",
    "options": [
      "GET payload",
      "POST undefined",
      "Throws body on Request",
      "POST payload"
    ],
    "correctIndex": 3,
    "explanation": "POST requests may carry a body readable via text().",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1415,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst r = new Response(null, { status: 404 });\nconsole.log(r.ok, r.status);\n```",
    "options": [
      "false 404",
      "true 404",
      "false 200",
      "Throws 404 Response"
    ],
    "correctIndex": 0,
    "explanation": "404 is outside 2xx, so ok is false while fetch would still resolve.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1416,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst h = new Headers({ \"x-a\": \"1\" });\nconsole.log(h.has(\"X-A\"), h.get(\"missing\"));\n```",
    "options": [
      "false x",
      "true null",
      "true undefined",
      "Throws has"
    ],
    "correctIndex": 1,
    "explanation": "has is case-insensitive true, and reading a missing header yields null.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1417,
    "type": "practical",
    "question": "What does this print?\n\n```\ntry { new Request(\"https://example.com\", { method: \"GET\", body: \"x\" }); } catch (e) { console.log(e.constructor.name); }\n```",
    "options": [
      "No error",
      "SyntaxError",
      "TypeError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "GET/HEAD requests cannot have a body; construction throws a TypeError.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1418,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst data = await new Response(\"42\").text();\nconsole.log(typeof data, Number(data) + 1);\n```",
    "options": [
      "number 43",
      "string 421",
      "undefined NaN",
      "string 43"
    ],
    "correctIndex": 3,
    "explanation": "text() returns a string; Number conversion then arithmetic gives 43.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1419,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst ac = new AbortController();\nconsole.log(ac.signal.aborted);\nac.abort();\nconsole.log(ac.signal.aborted);\n```",
    "options": [
      "false true",
      "true true",
      "false false",
      "Throws signal"
    ],
    "correctIndex": 0,
    "explanation": "Signals start un-aborted and flip to true after abort().",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1420,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst r = new Response(\"x\", { headers: { \"content-type\": \"text/plain\" } });\nconsole.log(r.headers.get(\"Content-Type\"));\n```",
    "options": [
      "application/json",
      "text/plain",
      "null",
      "Throws headers casing"
    ],
    "correctIndex": 1,
    "explanation": "Header lookup is case-insensitive and returns the stored value.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "http"
    ]
  },
  {
    "id": 1421,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(dns.getDefaultResultOrder());\n```",
    "options": [
      "ipv4first",
      "verbatim",
      "ipv6first",
      "Throws needs lookup first"
    ],
    "correctIndex": 1,
    "explanation": "Modern Node defaults the DNS result order to verbatim unless setDefaultResultOrder changes it.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1422,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.promises.lookup, typeof dns.promises.resolve4);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws promises submodule",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "The promises namespace mirrors lookup and resolve4 as async functions.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 1423,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(dns.ADDRCONFIG > 0, dns.V4MAPPED > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "These constants are positive bit flags for lookup options.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1424,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\").promises;\nconst r = new dns.Resolver();\nconsole.log(typeof r.resolve4, typeof r.getServers);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws Resolver needs servers"
    ],
    "correctIndex": 1,
    "explanation": "Resolver instances expose the same query methods bound to their configuration.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1425,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\ndns.setServers([\"1.1.1.1\"]);\nconsole.log(dns.getServers().includes(\"1.1.1.1\"));\n```",
    "options": [
      "false",
      "Throws setServers private",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Setting servers updates the resolver list reported by getServers (restore defaults in real code afterward).",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1426,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.reverse, typeof dns.resolveTxt);\n```",
    "options": [
      "undefined undefined",
      "object function",
      "Throws TXT unsupported",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Reverse and typed record resolvers are both functions on the module.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1427,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(dns.ALL, dns.ADDRCONFIG, dns.V4MAPPED);\n```",
    "options": [
      "256 1024 2048",
      "0 0 0",
      "undefined undefined undefined",
      "Throws constants removed"
    ],
    "correctIndex": 0,
    "explanation": "These lookup option flags have stable numeric values on supported platforms.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1428,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { setDefaultResultOrder, getDefaultResultOrder } = require(\"node:dns\");\nsetDefaultResultOrder(\"ipv4first\");\nconsole.log(getDefaultResultOrder());\nsetDefaultResultOrder(\"ipv6first\");\n```",
    "options": [
      "ipv6first",
      "ipv4first",
      "verbatim",
      "Throws setter"
    ],
    "correctIndex": 1,
    "explanation": "The getter reflects the most recent setDefaultResultOrder value.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1429,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.lookup(\"localhost\", () => {}));\n```",
    "options": [
      "undefined",
      "object (GetAddrInfoReqWrap)",
      "string",
      "Throws lookup needs await"
    ],
    "correctIndex": 1,
    "explanation": "Callback-style dns.lookup returns the async request object immediately; results arrive via its callback.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "callbacks"
    ]
  },
  {
    "id": 1430,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.promises.resolve, typeof dns.promises.reverse);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws reverse promises",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Promise forms exist for both generic resolve and reverse lookups.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 1431,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIPv4(\"256.0.0.1\"), net.isIPv6(\"::1\"));\n```",
    "options": [
      "false true",
      "true true",
      "false false",
      "Throws invalid IP"
    ],
    "correctIndex": 0,
    "explanation": "256 is out of byte range so IPv4 validation fails, while ::1 is valid IPv6.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1432,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconsole.log(typeof net.createServer, typeof net.connect);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws TCP needs port"
    ],
    "correctIndex": 1,
    "explanation": "Both server and client connection factories are functions.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1433,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIP(\"127.0.0.1\"), net.isIP(\"2001:db8::1\"), net.isIP(\"not-an-ip\"));\n```",
    "options": [
      "true true false",
      "6 4 0",
      "4 6 0",
      "0 0 0"
    ],
    "correctIndex": 2,
    "explanation": "isIP returns the family number (4 or 6) or 0 for invalid input.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1434,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconst s = new net.Socket();\nconsole.log(typeof s.write, typeof s.setNoDelay);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws Socket constructor private",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Socket instances expose stream writes and Nagle controls.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "streams"
    ]
  },
  {
    "id": 1435,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconst server = net.createServer(() => {});\nconsole.log(typeof server.listen, server.maxConnections === Infinity || typeof server.maxConnections === \"number\");\n```",
    "options": [
      "function true",
      "false false",
      "undefined true",
      "Throws maxConnections"
    ],
    "correctIndex": 0,
    "explanation": "A net Server has listen, and maxConnections defaults to unlimited (Infinity) which is a number type.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1436,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIPv4(\"10.0.0.1\"), net.isIPv4(\"::1\"));\n```",
    "options": [
      "true true",
      "true false",
      "false true",
      "false false"
    ],
    "correctIndex": 1,
    "explanation": "Only dotted IPv4 satisfies isIPv4.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1437,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconst s = net.connect({ path: \"/nonexistent-quiz.sock\" });\ns.on(\"error\", (e) => console.log(e.code === \"ENOENT\" || e.code === \"ECONNREFUSED\"));\n```",
    "options": [
      "No error emitted",
      "Throws synchronously",
      "true (connection to missing socket fails)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Connecting to a nonexistent Unix socket path reports an async connection error.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "fs"
    ]
  },
  {
    "id": 1438,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIP(\"\"), net.isIP(\"1.2.3.4.5\"));\n```",
    "options": [
      "4 6",
      "undefined undefined",
      "Throws empty IP",
      "0 0"
    ],
    "correctIndex": 3,
    "explanation": "Empty and overlong dotted strings are not valid IPs, returning 0.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1439,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconst s = new net.Socket();\ns.setTimeout(100);\nconsole.log(typeof s.setEncoding);\ns.destroy();\n```",
    "options": [
      "function",
      "Throws timeout on unconnected socket",
      "undefined",
      "object"
    ],
    "correctIndex": 0,
    "explanation": "Socket configuration methods exist regardless of connection state.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "encoding"
    ]
  },
  {
    "id": 1440,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst net = require(\"node:net\");\nconsole.log(typeof net.Socket, typeof net.Server);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws classes private"
    ],
    "correctIndex": 1,
    "explanation": "Socket and Server are exposed constructor functions.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1441,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(tls.DEFAULT_MIN_VERSION, tls.DEFAULT_MAX_VERSION);\n```",
    "options": [
      "TLSv1 TLSv1.2",
      "SSLv3 TLSv1.3",
      "TLSv1.2 TLSv1.3",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "Modern defaults span TLS 1.2 through 1.3.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1442,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.connect, typeof tls.createServer);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws TLS needs certs to import",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Both client and server TLS factories are functions.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1443,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(tls.getCiphers().length > 0);\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws ciphers listing"
    ],
    "correctIndex": 0,
    "explanation": "The linked OpenSSL advertises a non-empty cipher suite list.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1444,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.createSecureContext);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws secure context needs key"
    ],
    "correctIndex": 1,
    "explanation": "createSecureContext is a factory function; it can be called with minimal options.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1445,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(tls.rootCertificates.length > 0);\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws root store access"
    ],
    "correctIndex": 2,
    "explanation": "Node ships a bundled root CA list for default verification.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 1446,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.TLSSocket);\n```",
    "options": [
      "undefined",
      "object",
      "Throws TLSSocket private",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "TLSSocket is exposed as a constructor function.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "net"
    ]
  },
  {
    "id": 1447,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(new URL(\"https://example.com/a/../b\").pathname);\n```",
    "options": [
      "/b",
      "/a/../b",
      "/",
      "Throws dot segments in URL"
    ],
    "correctIndex": 0,
    "explanation": "URL parsing resolves dot segments against the base path.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "url"
    ]
  },
  {
    "id": 1448,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconst ctx = tls.createSecureContext();\nconsole.log(typeof ctx.context);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "Throws empty context"
    ],
    "correctIndex": 1,
    "explanation": "Secure contexts expose their native context object.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1449,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log([\"TLSv1.2\", \"TLSv1.3\"].includes(\"TLSv1.3\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws includes"
    ],
    "correctIndex": 2,
    "explanation": "The supported protocol list includes TLS 1.3 in modern Node/OpenSSL.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1450,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.checkServerIdentity);\n```",
    "options": [
      "undefined",
      "object",
      "Throws identity helpers private",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "checkServerIdentity is the exported hostname verification helper.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 1451,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"https://user:pass@host.test:8443/p?q=1#frag\");\nconsole.log(u.username, u.password, u.port, u.hash);\n```",
    "options": [
      "user pass 8443 #frag",
      "empty empty 443 frag",
      "user pass \"\" #frag",
      "Throws userinfo deprecated"
    ],
    "correctIndex": 0,
    "explanation": "URL components expose credentials, non-default port and fragment distinctly.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1452,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"https://x.test/a/b?x=1\");\nu.searchParams.append(\"x\", \"2\");\nconsole.log(u.search);\n```",
    "options": [
      "?x=1",
      "?x=1&x=2",
      "?x=2",
      "Throws searchParams read-only"
    ],
    "correctIndex": 1,
    "explanation": "append adds a second pair, reflected when serializing u.search.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1453,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(URL.canParse(\"not a url\"), URL.canParse(\"https://x.test\"));\n```",
    "options": [
      "true true",
      "false true",
      "Throws on first call",
      "false false"
    ],
    "correctIndex": 1,
    "explanation": "URL.canParse reports false for unparseable input instead of throwing.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1454,
    "type": "practical",
    "question": "What does this print?\n\n```\nimport { domainToASCII } from \"node:url\";\nconsole.log(domainToASCII(\"münchen.example\"));\n```",
    "options": [
      "münchen.example unchanged",
      "munchen.example (transliterated)",
      "Throws non-ASCII domains",
      "xn--mnchen-3ya.example"
    ],
    "correctIndex": 3,
    "explanation": "Internationalized labels convert to punycode A-labels for DNS wire format.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1455,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"https://x.test/p\");\nu.pathname = \"/new path\";\nconsole.log(u.href);\n```",
    "options": [
      "https://x.test/new%20path",
      "https://x.test/new path (raw space)",
      "Throws pathname setter",
      "https://x.test/ unchanged"
    ],
    "correctIndex": 0,
    "explanation": "Setters percent-encode spaces so the serialized href stays a valid URL.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "encoding"
    ]
  },
  {
    "id": 1456,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"?a=1\", \"https://x.test/base\");\nconsole.log(u.href);\n```",
    "options": [
      "https://x.test/?a=1",
      "https://x.test/base?a=1",
      "Throws query-only relative",
      "?a=1"
    ],
    "correctIndex": 1,
    "explanation": "A query-only reference merges with the base path.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1457,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst params = new URLSearchParams(\"a=1&a=2&b=3\");\nparams.sort();\nconsole.log(params.toString());\n```",
    "options": [
      "b=3&a=1&a=2",
      "a=2&a=1&b=3",
      "a=1&a=2&b=3",
      "Throws sort on params"
    ],
    "correctIndex": 2,
    "explanation": "Keys were already sorted; sort stabilizes name order without changing values.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 1458,
    "type": "practical",
    "question": "What does this print?\n\n```\nimport { pathToFileURL, fileURLToPath } from \"node:url\";\nconst u = pathToFileURL(\"/tmp/a b.txt\");\nconsole.log(u.href.includes(\"%20\"), fileURLToPath(u).includes(\" \"));\n```",
    "options": [
      "false false",
      "true false",
      "Throws space in path",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "pathToFileURL percent-encodes spaces, and fileURLToPath decodes back to the spaced path.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "path"
    ]
  },
  {
    "id": 1459,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"https://x.test/#section\");\nconsole.log(u.hash, u.pathname);\n```",
    "options": [
      "#section /",
      "section /",
      "#section",
      "Throws fragment access"
    ],
    "correctIndex": 0,
    "explanation": "hash includes the leading #, pathname is the root slash.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1460,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"https://x.test/p\", \"https://ignored.test/base\");\nconsole.log(u.origin);\n```",
    "options": [
      "https://ignored.test",
      "https://x.test",
      "Throws absolute with base",
      "x.test"
    ],
    "correctIndex": 1,
    "explanation": "Absolute URLs ignore the base entirely.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1461,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(JSON.stringify(qs.parse(\"flag&x=1\")));\n```",
    "options": [
      "{\"flag\":\"1\"}",
      "{\"x\":\"1\"}",
      "{\"flag\":\"\",\"x\":\"1\"}",
      "Throws missing ="
    ],
    "correctIndex": 2,
    "explanation": "A bare key parses with an empty-string value.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1462,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.unescape(\"a%20b+c\"));\n```",
    "options": [
      "a b c",
      "a%20b+c unchanged",
      "Throws escape",
      "a b+c"
    ],
    "correctIndex": 3,
    "explanation": "unescape decodes %20 to space but leaves a literal plus as plus (unlike form decoding).",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "encoding"
    ]
  },
  {
    "id": 1463,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.stringify({ q: \"a b\", tag: [\"x\", \"y\"] }));\n```",
    "options": [
      "q=a%20b&tag=x&tag=y",
      "q=a+b&tag=x&tag=y",
      "q=a b&tag=x,y",
      "Throws arrays in stringify"
    ],
    "correctIndex": 0,
    "explanation": "querystring encodes spaces as %20 and expands arrays into repeated keys.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1464,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.parse(\"a=1;b=2\", \";\", \"=\").b);\n```",
    "options": [
      "undefined",
      "2",
      "1;b=2",
      "Throws separators"
    ],
    "correctIndex": 1,
    "explanation": "Custom separators parse semicolon-delimited pairs.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1465,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconst parsed = qs.parse(\"a=1&a=2&a=3\", null, null, { maxKeys: 1 });\nconsole.log(Object.keys(parsed).length);\n```",
    "options": [
      "3",
      "0",
      "1",
      "Throws maxKeys"
    ],
    "correctIndex": 2,
    "explanation": "maxKeys caps distinct keys retained when parsing.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 1466,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.escape(\"a+b\"));\n```",
    "options": [
      "a+b",
      "a b",
      "Throws escape plus",
      "a%2Bb"
    ],
    "correctIndex": 3,
    "explanation": "Plus is percent-encoded by querystring.escape (RFC 3986 oriented).",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "encoding"
    ]
  },
  {
    "id": 1467,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.stringify({ n: 42, ok: true }));\n```",
    "options": [
      "n=42&ok=true",
      "Throws non-string values",
      "n=&ok=",
      "Empty string"
    ],
    "correctIndex": 0,
    "explanation": "Numbers and booleans are coerced to their string forms.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1468,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.parse(\"?a=1\").a);\n```",
    "options": [
      "1",
      "undefined (? becomes part of key)",
      "Throws leading ? ",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "querystring.parse does not strip a leading ?; the key becomes \"?a\".",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 1469,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(new URLSearchParams(\"q=a+b\").get(\"q\"));\n```",
    "options": [
      "a+b",
      "undefined",
      "a b",
      "Throws + decoding"
    ],
    "correctIndex": 2,
    "explanation": "URLSearchParams follows form encoding where + decodes to a space.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 1470,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(JSON.stringify(qs.parse(\"a=1&a=2&b=\")));\n```",
    "options": [
      "{\"a\":\"1\",\"b\":\"\"}",
      "{\"a\":[\"1\",\"2\"]}",
      "Throws empty value",
      "{\"a\":[\"1\",\"2\"],\"b\":\"\"}"
    ],
    "correctIndex": 3,
    "explanation": "Repeated keys become arrays, and a trailing = yields an empty string.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1471,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst crypto = require(\"node:crypto\");\nconst key = crypto.randomBytes(16);\nconsole.log(key.length, typeof crypto.randomUUID);\n```",
    "options": [
      "16 function",
      "32 function",
      "undefined function",
      "Throws randomBytes sync missing"
    ],
    "correctIndex": 0,
    "explanation": "randomBytes(16) returns a 16-byte Buffer and randomUUID is a function.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 1472,
    "type": "practical",
    "question": "What does this print (status code lookup)?\n\n```\nconsole.log(require(\"node:http\").STATUS_CODES[101]);\n```",
    "options": [
      "Upgrade Required",
      "Switching Protocols",
      "OK",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "101 is the Switching Protocols status used by WebSocket upgrades.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 1473,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst u = new URL(\"wss://chat.example.test:9000/room\");\nconsole.log(u.protocol, u.port);\n```",
    "options": [
      "ws: 80",
      "https: 9000",
      "wss: 9000",
      "Throws wss port"
    ],
    "correctIndex": 2,
    "explanation": "The secure WebSocket scheme and explicit port parse as shown.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 1474,
    "type": "practical",
    "question": "What does this print if a global WebSocket refuses a wrong URL here (no server)? This fragment only constructs the object types:\n\n```\nconsole.log(typeof WebSocket);\n```",
    "options": [
      "undefined in Node 20",
      "object",
      "Throws ReferenceError in modules",
      "function in modern Node (global WebSocket client)"
    ],
    "correctIndex": 3,
    "explanation": "Modern Node exposes a global WebSocket client constructor compatible with browsers.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 1475,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst headers = { upgrade: \"websocket\", \"sec-websocket-key\": \"dGhlIHNhbXBsZSBub25jZQ==\" };\nconsole.log(headers.upgrade === \"websocket\", headers[\"sec-websocket-key\"].length > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "Throws header names"
    ],
    "correctIndex": 0,
    "explanation": "The upgrade token and a non-empty client key characterize a handshake request.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 1476,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst crypto = require(\"node:crypto\");\nconst accept = crypto.createHash(\"sha1\").update(\"x3JJHMbDL1EzLkh9GBhXDw==\" + \"258EAFA5-E914-47DA-95CA-C5AB0DC85B11\").digest(\"base64\");\nconsole.log(accept);\n```",
    "options": [
      "dGVzdA==",
      "HSmrc0sMlYUkAGmm5OPpG2HaGWk=",
      "Throws hash update",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "SHA-1 of this client key plus the protocol GUID, base64-encoded, yields the documented accept value for this nonce.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 1477,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(new URL(\"ws://example.com\").protocol);\n```",
    "options": [
      "wss:",
      "http:",
      "ws:",
      "Throws ws scheme in URL"
    ],
    "correctIndex": 2,
    "explanation": "Plain WebSocket URLs use the ws scheme.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 1478,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst codes = { 1000: \"normal\", 1001: \"going away\" };\nconsole.log(codes[1000], codes[1001]);\n```",
    "options": [
      "undefined undefined",
      "1000 1001",
      "Throws numeric keys",
      "normal going away"
    ],
    "correctIndex": 3,
    "explanation": "Well-known close codes map to their meanings as shown.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 1479,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log([\"ws\", \"wss\"].includes(new URL(\"wss://x.test\").protocol.slice(0, -1)));\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws slice on protocol"
    ],
    "correctIndex": 0,
    "explanation": "Stripping the colon leaves wss, which is in the secure/plain scheme set.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 1480,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst wsUrl = \"wss://chat.test/room?user=sam\";\nconst u = new URL(wsUrl);\nconsole.log(u.searchParams.get(\"user\"));\n```",
    "options": [
      "undefined",
      "sam",
      "chat.test",
      "Throws query on ws"
    ],
    "correctIndex": 1,
    "explanation": "Query parameters parse the same way on WebSocket URLs.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 1481,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.randomInt(5, 6));\n```",
    "options": [
      "Random 5 or 6",
      "Throws min must be &lt; max exclusive range issue",
      "Always 5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "randomInt(min, max) is exclusive of max, so [5,6) yields only 5.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1482,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { createHash } = require(\"node:crypto\");\nconsole.log(createHash(\"sha256\").update(\"abc\").digest(\"base64\").length);\n```",
    "options": [
      "32",
      "64",
      "88",
      "44"
    ],
    "correctIndex": 3,
    "explanation": "A 32-byte digest base64-encodes to 44 characters including padding.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1483,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { timingSafeEqual } = require(\"node:crypto\");\nconsole.log(timingSafeEqual(Buffer.from(\"same\"), Buffer.from(\"same\")));\n```",
    "options": [
      "true",
      "false",
      "Throws equal buffers forbidden",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Equal-length identical buffers compare true in constant time.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 1484,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { scryptSync, randomBytes } = require(\"node:crypto\");\nconst salt = randomBytes(16);\nconst hash = scryptSync(\"password\", salt, 32);\nconsole.log(hash.length, salt.length);\n```",
    "options": [
      "64 16",
      "32 16",
      "16 32",
      "Throws scryptSync"
    ],
    "correctIndex": 1,
    "explanation": "scryptSync output length is the requested key length (32), salt is the 16 random bytes supplied.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 1485,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.randomUUID().split(\"-\").length);\n```",
    "options": [
      "4",
      "36",
      "5",
      "Throws randomUUID"
    ],
    "correctIndex": 2,
    "explanation": "A UUID string has five hyphen-separated groups (8-4-4-4-12 hex digits).",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1486,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { createHmac } = require(\"node:crypto\");\nconst a = createHmac(\"sha256\", \"key\").update(\"msg\").digest(\"hex\");\nconst b = createHmac(\"sha256\", \"key\").update(\"msg\").digest(\"hex\");\nconsole.log(a === b);\n```",
    "options": [
      "false (random each time)",
      "Throws digest twice",
      "undefined",
      "true (deterministic for same key/data)"
    ],
    "correctIndex": 3,
    "explanation": "HMAC is deterministic: same key and message produce the same MAC.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1487,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { getHashes } = require(\"node:crypto\");\nconsole.log(getHashes().includes(\"sha256\"));\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws getHashes"
    ],
    "correctIndex": 0,
    "explanation": "sha256 is universally available in the linked OpenSSL hash list.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1488,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst crypto = require(\"node:crypto\");\nconst ecdh = crypto.createECDH(\"prime256v1\");\nconsole.log(ecdh.getPublicKey().length > 0);\n```",
    "options": [
      "false",
      "true",
      "Throws ECDH unsupported curve",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "After key generation on demand via getPublicKey, a non-empty public key buffer exists for P-256.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1489,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { createCipheriv, decipheriv } = require(\"node:crypto\");\nconsole.log(typeof createCipheriv, typeof decipheriv);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws cipher APIs deprecated"
    ],
    "correctIndex": 2,
    "explanation": "Both modern explicit key/IV cipher factories are functions.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1490,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { createSign, createVerify } = require(\"node:crypto\");\nconsole.log(typeof createSign, typeof createVerify);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws sign needs key first",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Sign and verify factory functions are exposed for asymmetric workflows.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1491,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.from(\"hello\", \"utf8\").toString(\"base64url\"));\n```",
    "options": [
      "aGVsbG8",
      "aGVsbG8=",
      "aGVsbG8%3D",
      "Throws base64url"
    ],
    "correctIndex": 0,
    "explanation": "Base64url omits padding, so the 5-byte hello encodes without trailing =.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 1492,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst d = new TextDecoder(\"utf-8\", { fatal: true });\ntry { d.decode(new Uint8Array([0xff])); } catch (e) { console.log(e.constructor.name); }\n```",
    "options": [
      "No error, replacement char",
      "TypeError",
      "SyntaxError",
      "RangeError"
    ],
    "correctIndex": 1,
    "explanation": "Fatal decoding throws a TypeError on invalid bytes instead of substituting U+FFFD.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 1493,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst d = new TextDecoder();\nconsole.log(d.decode(new Uint8Array([0xc3])), d.decode(new Uint8Array([0xa9])));\n```",
    "options": [
      "é é",
      "Throws incomplete sequence",
      "One replacement char each call without stream mode",
      "Empty strings"
    ],
    "correctIndex": 2,
    "explanation": "Without { stream: true } each call is independent, so lone continuation/lead bytes become replacement characters.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "streams"
    ]
  },
  {
    "id": 1494,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(\"e\\u0301\".normalize(\"NFC\").length);\n```",
    "options": [
      "2",
      "0",
      "Throws normalize unsupported",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "NFC composes e plus combining acute into the single code point é.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 1495,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.from(\"é\", \"latin1\").toString(\"hex\"));\n```",
    "options": [
      "e9",
      "c3a9 (utf8 bytes)",
      "Throws latin1 encode",
      "00e9"
    ],
    "correctIndex": 0,
    "explanation": "Latin1 encodes U+00E9 as the single byte e9.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 1496,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst bytes = new TextEncoder().encode(\"héllo\");\nconsole.log(bytes.length);\n```",
    "options": [
      "5",
      "6",
      "10",
      "Throws TextEncoder missing"
    ],
    "correctIndex": 1,
    "explanation": "UTF-8 encoding of é takes two bytes, total six.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 1497,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.from([0xef, 0xbb, 0xbf, 0x61]).toString(\"utf8\").length);\n```",
    "options": [
      "2 (BOM kept as U+FEFF plus a)",
      "1 (BOM stripped)",
      "0",
      "Throws BOM bytes"
    ],
    "correctIndex": 0,
    "explanation": "Buffer utf8 decoding keeps U+FEFF, giving length 2; TextDecoder would strip the BOM instead.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 1498,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.byteLength(\"😀\", \"utf8\"));\n```",
    "options": [
      "2 (UTF-16 units)",
      "1",
      "Throws astral chars",
      "4 (UTF-8 bytes)"
    ],
    "correctIndex": 3,
    "explanation": "Astral code points encode as four UTF-8 bytes (and two UTF-16 code units).",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 1499,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst d = new TextDecoder();\nconst first = d.decode(new Uint8Array([0xc3]), { stream: true });\nconst second = d.decode(new Uint8Array([0xa9]), { stream: true });\nconsole.log(first.length, second);\n```",
    "options": [
      "0 é",
      "1 é held then completed",
      "Replacement then é",
      "Throws stream decode reuse"
    ],
    "correctIndex": 0,
    "explanation": "Stream mode holds the incomplete lead byte (first length 0) and completes é on the next chunk.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "streams"
    ]
  },
  {
    "id": 1500,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Buffer.from(\"hi\").toString(\"hex\"));\n```",
    "options": [
      "aGk=",
      "6869",
      "104105",
      "Throws hex encode"
    ],
    "correctIndex": 1,
    "explanation": "Each ASCII byte renders as two hex digits: h=68, i=69.",
    "docUrl": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 1501,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.partialDeepStrictEqual({ a: 1, b: 2 }, { a: 1 }); console.log(\"pass\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "Throws ERR_ASSERTION (partial API differs)",
      "undefined only",
      "pass (only listed expected props compared)",
      "SyntaxError partialDeepStrictEqual missing"
    ],
    "correctIndex": 2,
    "explanation": "partialDeepStrictEqual checks only properties present in the expected subset.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1502,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.ifError(null);\nconsole.log(\"no error\");\n```",
    "options": [
      "Throws",
      "undefined",
      "AssertionError printed only",
      "no error"
    ],
    "correctIndex": 3,
    "explanation": "ifError passes for falsy error values like null.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "callbacks"
    ]
  },
  {
    "id": 1503,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.ifError(new Error(\"bad\")); } catch (e) { console.log(e.code, e instanceof assert.AssertionError); }\n```",
    "options": [
      "ERR_ASSERTION true",
      "No throw",
      "SyntaxError false",
      "undefined false"
    ],
    "correctIndex": 0,
    "explanation": "A truthy error fails ifError with an AssertionError.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 1504,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.doesNotThrow(() => 42);\nconsole.log(\"ok differ\");\n```",
    "options": [
      "Throws",
      "ok differ",
      "undefined",
      "42 printed by assert"
    ],
    "correctIndex": 1,
    "explanation": "doesNotThrow passes when the callback returns normally.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1505,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.strictEqual(NaN, NaN);\ntry { assert.strictEqual(-0, 0); console.log(\"zero passed\"); } catch (e) { console.log(\"minuszero differs\"); }\n```",
    "options": [
      "zero passed",
      "Throws on NaN first",
      "minuszero differs",
      "Only first assertion runs"
    ],
    "correctIndex": 2,
    "explanation": "strictEqual follows Object.is semantics: NaN equals NaN, but -0 and 0 are distinct, so the second assertion is caught.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1506,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.strictEqual(1, \"1\", \"numbers only\"); } catch (e) { console.log(e.message); }\n```",
    "options": [
      "1 == \"1\" generated text",
      "undefined",
      "No throw loose equal",
      "numbers only"
    ],
    "correctIndex": 3,
    "explanation": "The custom message becomes the AssertionError message in strict mode.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1507,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.throws(() => { throw new TypeError(\"nope\"); }, /nope/); console.log(\"matched\"); } catch (e) { console.log(\"failed\"); }\n```",
    "options": [
      "matched",
      "failed",
      "TypeError propagates",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "A regex matcher passes when it matches the thrown error message.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 1508,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.match(\"abc\", /z/); } catch (e) { console.log(e.operator); }\n```",
    "options": [
      "==",
      "match",
      "throws",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The AssertionError operator field names the failing assertion, here match.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1509,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\n(async () => { await assert.rejects(Promise.reject(new RangeError(\"out\")), RangeError); console.log(\"rejected ok\"); })();\n```",
    "options": [
      "Unhandled rejection",
      "Throws synchronously",
      "rejected ok",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "assert.rejects passes when the awaited promise rejects with a matching error class.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "promises"
    ]
  },
  {
    "id": 1510,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.deepStrictEqual([1, [2]], [1, [2]]); console.log(\"deep ok\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "ERR_ASSERTION",
      "undefined",
      "Throws deepStrictEqual missing",
      "deep ok"
    ],
    "correctIndex": 3,
    "explanation": "Structurally equal nested arrays pass deepStrictEqual.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1511,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.arch().length > 0, os.platform().length > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "Both architecture and platform strings are non-empty on any host.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1512,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(Array.isArray(os.loadavg()), os.loadavg().length);\n```",
    "options": [
      "false 0",
      "true 3 on POSIX, true 0 on Windows",
      "true 3 everywhere",
      "Throws loadavg on Windows"
    ],
    "correctIndex": 1,
    "explanation": "loadavg returns three numbers on POSIX and an empty array on Windows.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1513,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.hostname(), os.hostname().length >= 0);\n```",
    "options": [
      "number true",
      "undefined false",
      "string true",
      "Throws hostname"
    ],
    "correctIndex": 2,
    "explanation": "hostname() returns a string (possibly empty in exotic environments), so length check passes.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1514,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.EOL.length >= 1, typeof os.EOL);\n```",
    "options": [
      "false number",
      "true object",
      "undefined undefined",
      "true string"
    ],
    "correctIndex": 3,
    "explanation": "EOL is the platform newline string (\\n or \\r\\n).",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1515,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconst info = os.userInfo();\nconsole.log(typeof info.username, typeof info.homedir);\n```",
    "options": [
      "string string",
      "undefined undefined",
      "number number",
      "Throws userInfo on Windows"
    ],
    "correctIndex": 0,
    "explanation": "userInfo always provides username and homedir strings for the current user.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1516,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.cpus().length === os.availableParallelism() || os.cpus().length > 0);\n```",
    "options": [
      "false (never equal)",
      "true (at least the second clause holds)",
      "Throws comparing counts",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "availableParallelism can differ under quotas, but cpus() is non-empty so the disjunction is true.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "performance"
    ]
  },
  {
    "id": 1517,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.devNull.includes(\"dev\") || os.devNull.includes(\"NUL\"));\n```",
    "options": [
      "false",
      "Throws devNull access",
      "true (/dev/null or NUL)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The null device path is /dev/null on POSIX and NUL on Windows.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "fs"
    ]
  },
  {
    "id": 1518,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.release(), os.release().length > 0);\n```",
    "options": [
      "number false",
      "object true",
      "undefined false",
      "string true"
    ],
    "correctIndex": 3,
    "explanation": "release returns the non-empty kernel release string.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1519,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.uptime() >= 0, typeof os.uptime());\n```",
    "options": [
      "true number",
      "false string",
      "true string",
      "Throws uptime"
    ],
    "correctIndex": 0,
    "explanation": "System uptime is a non-negative number of seconds.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1520,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0, os.freemem() >= 0);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 1,
    "explanation": "Total memory is positive and free memory readings are non-negative.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1521,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nconst lines = [];\nrl.on(\"line\", (l) => lines.push(l));\ninput.end(\"one\\ntwo\\n\");\nrl.on(\"close\", () => console.log(lines.join(\",\")));\n```",
    "options": [
      "one",
      "Empty",
      "one,two",
      "Throws close timing"
    ],
    "correctIndex": 2,
    "explanation": "Both complete lines are emitted before close, joined as one,two.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1522,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.setPrompt(\"Name: \");\nconsole.log(rl.getPrompt());\nrl.close();\n```",
    "options": [
      "> ",
      "undefined",
      "Throws getPrompt missing",
      "Name: "
    ],
    "correctIndex": 3,
    "explanation": "setPrompt changes the prompt string returned by getPrompt().",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1523,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst readline = require(\"node:readline\");\nconsole.log(typeof readline.createInterface, typeof readline.Interface);\n```",
    "options": [
      "function function",
      "undefined undefined",
      "object object",
      "Throws Interface private"
    ],
    "correctIndex": 0,
    "explanation": "Both the factory and the Interface class are functions.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1524,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\n(async () => { const seen = []; for await (const line of rl) seen.push(line); console.log(seen.join(\"-\")); })();\ninput.end(\"a\\nb\\n\");\n```",
    "options": [
      "Empty iteration",
      "a-b",
      "ab",
      "Throws async iterator"
    ],
    "correctIndex": 1,
    "explanation": "Interfaces async-iterate lines in order until input closes.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "async-await"
    ]
  },
  {
    "id": 1525,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.pause();\nconsole.log(input.isPaused());\nrl.resume();\nrl.close();\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws pause on interface"
    ],
    "correctIndex": 2,
    "explanation": "pause() pauses the underlying input stream, reported by input.isPaused() until resume().",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 1526,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false, crlfDelay: Infinity });\nlet count = 0;\nrl.on(\"line\", () => count++);\ninput.end(\"a\\r\\nb\\r\\n\");\nrl.on(\"close\", () => console.log(count));\n```",
    "options": [
      "1 (CRLF split)",
      "0",
      "Throws crlfDelay option",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "CRLF terminators are treated as single line breaks, giving two lines.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1527,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst out = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, output: out, terminal: false });\nrl.question(\"Pick: \", (ans) => console.log(ans));\ninput.write(\"blue\\n\");\n```",
    "options": [
      "blue",
      "undefined never answered",
      "Pick: blue echoed only to out",
      "Throws question needs TTY"
    ],
    "correctIndex": 0,
    "explanation": "question() consumes the next line and invokes its callback with the answer text.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1528,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof require(\"node:readline/promises\").createInterface);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws readline/promises missing"
    ],
    "correctIndex": 1,
    "explanation": "The promises submodule exposes a promise-based createInterface factory.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "promises"
    ]
  },
  {
    "id": 1529,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.on(\"line\", (l) => console.log(l.length));\ninput.end(\"abcd\\nxy\\n\");\nsetImmediate(() => rl.close());\n```",
    "options": [
      "6 only",
      "1 and 1",
      "4 and 2",
      "Nothing"
    ],
    "correctIndex": 2,
    "explanation": "Line events carry each line without its terminator, so lengths are 4 then 2.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1530,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nconsole.log(typeof rl.question, typeof rl.prompt);\nrl.close();\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws methods missing",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Interface instances expose question and prompt methods.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1531,
    "type": "practical",
    "question": "What does this print in a non-TTY test run?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(1), process.stdout.isTTY);\n```",
    "options": [
      "false undefined/false when piped",
      "true true always",
      "Throws isatty fd 1",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "When piped, stdout is not a TTY, so isatty(1) is false and isTTY is falsy.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1532,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(typeof tty.ReadStream, typeof tty.WriteStream);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws tty classes"
    ],
    "correctIndex": 1,
    "explanation": "tty module exports ReadStream and WriteStream constructors.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1533,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.stdin.isTTY === undefined || typeof process.stdin.isTTY === \"boolean\");\n```",
    "options": [
      "false always throws",
      "undefined",
      "true",
      "Throws reading stdin flags"
    ],
    "correctIndex": 2,
    "explanation": "isTTY is either boolean when attached to a terminal or undefined for pipes, satisfying the disjunction.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "process"
    ]
  },
  {
    "id": 1534,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(\"not-a-number\"));\n```",
    "options": [
      "true",
      "Throws TypeError needs fd",
      "undefined",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "Non-descriptor inputs simply report false rather than throwing.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1535,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof process.stdout.getColorDepth);\n```",
    "options": [
      "function",
      "undefined on pipes always",
      "object",
      "Throws getColorDepth on stdout"
    ],
    "correctIndex": 0,
    "explanation": "WriteStream (including process.stdout) exposes getColorDepth as a method.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "console"
    ]
  },
  {
    "id": 1536,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tty = require(\"node:tty\");\nconst { Readable } = require(\"node:stream\");\nconst r = new Readable({ read() {} });\nconsole.log(tty.isatty(r.fd));\n```",
    "options": [
      "true",
      "false",
      "Throws fd missing",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "A synthetic Readable has no TTY fd, so isatty reports false.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "streams"
    ]
  },
  {
    "id": 1537,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof process.stdout.columns);\n```",
    "options": [
      "number always",
      "string",
      "number on TTY, undefined when piped",
      "Throws columns access"
    ],
    "correctIndex": 2,
    "explanation": "columns exists only for terminal-bound stdout; piped output leaves it undefined.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "console"
    ]
  },
  {
    "id": 1538,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(-1), tty.isatty(99999));\n```",
    "options": [
      "true true",
      "Throws invalid fd",
      "undefined undefined",
      "false false"
    ],
    "correctIndex": 3,
    "explanation": "Invalid descriptors report false.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1539,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof require(\"node:tty\").ReadStream.prototype.setRawMode);\n```",
    "options": [
      "function",
      "undefined",
      "object",
      "Throws prototype access"
    ],
    "correctIndex": 0,
    "explanation": "ReadStream prototype provides setRawMode for terminal mode control.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "readline"
    ]
  },
  {
    "id": 1540,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.stdout.isTTY ? \"tty\" : \"notty\");\n```",
    "options": [
      "Always tty in Node",
      "Depends on attachment: tty when terminal, notty when piped",
      "Throws isTTY",
      "Empty string"
    ],
    "correctIndex": 1,
    "explanation": "isTTY reflects the actual stdout attachment at runtime.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1541,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cp = require(\"node:child_process\");\nconst r = cp.spawnSync(process.execPath, [\"-p\", \"6*7\"], { encoding: \"utf8\" });\nconsole.log(r.stdout.trim(), r.status);\n```",
    "options": [
      "6*7 null",
      "Empty 1",
      "42 0",
      "Throws spawnSync"
    ],
    "correctIndex": 2,
    "explanation": "spawnSync runs node -p 6*7, capturing stdout \"42\" and success status 0.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 1542,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconst out = execFileSync(process.execPath, [\"-e\", \"process.stdout.write(process.argv[1])\", \"hello-arg\"], { encoding: \"utf8\" });\nconsole.log(out);\n```",
    "options": [
      "Empty string",
      "node",
      "-e script text",
      "hello-arg"
    ],
    "correctIndex": 3,
    "explanation": "For node files, argv[1] after -e script is the first extra argument passed after the script body.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 1543,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cp = require(\"node:child_process\");\nconst child = cp.spawn(process.execPath, [\"-p\", \"1\"], { stdio: \"pipe\" });\nconsole.log(typeof child.kill, typeof child.pid);\nchild.kill();\n```",
    "options": [
      "function number",
      "undefined undefined",
      "object string",
      "Throws kill before exit"
    ],
    "correctIndex": 0,
    "explanation": "Spawned children expose kill() and a numeric pid immediately.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 1544,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { spawnSync } = require(\"node:child_process\");\nconst r = spawnSync(process.execPath, [\"-e\", \"process.exit(3)\"], { encoding: \"utf8\" });\nconsole.log(r.status);\n```",
    "options": [
      "0",
      "3",
      "null",
      "undefined signal only"
    ],
    "correctIndex": 1,
    "explanation": "The child exits with code 3, reported on the sync result status.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 1545,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cp = require(\"node:child_process\");\nconsole.log(typeof cp.exec, typeof cp.execFile, typeof cp.fork);\n```",
    "options": [
      "undefined undefined undefined",
      "object object object",
      "function function function",
      "Throws fork needs cluster"
    ],
    "correctIndex": 2,
    "explanation": "All three child_process factories are functions.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 1546,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { execSync } = require(\"node:child_process\");\nconst out = execSync(process.execPath + \" -p \\\"2+2\\\"\", { encoding: \"utf8\" });\nconsole.log(out.trim());\n```",
    "options": [
      "2+2 literal",
      "Empty (shell quoting)",
      "Throws execSync shell",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "execSync goes through a shell, evaluating node -p 2+2 to stdout 4.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 1547,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cp = require(\"node:child_process\");\nconst child = cp.spawn(process.execPath, [\"-e\", \"setTimeout(()=>{}, 1000)\"], { detached: true });\nconsole.log(typeof child.unref);\nchild.unref();\n```",
    "options": [
      "function",
      "undefined",
      "Throws unref on detached",
      "object only"
    ],
    "correctIndex": 0,
    "explanation": "ChildProcess handles expose unref() so parents need not wait for detached children.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "deployment"
    ]
  },
  {
    "id": 1548,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cp = require(\"node:child_process\");\nconst r = cp.spawnSync(\"node\", [\"-p\", \"process.version.startsWith('v')\"], { encoding: \"utf8\" });\nconsole.log(r.stdout.trim());\n```",
    "options": [
      "false",
      "true",
      "Empty on systems without PATH node",
      "Throws spawnSync shell"
    ],
    "correctIndex": 1,
    "explanation": "Resolving node via PATH and printing the boolean yields true.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 1549,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { fork } = require(\"node:child_process\");\nconsole.log(typeof fork);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "Throws fork needs script file"
    ],
    "correctIndex": 2,
    "explanation": "fork is a function; calling it requires a module path argument.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "cluster"
    ]
  },
  {
    "id": 1550,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cp = require(\"node:child_process\");\ntry { cp.execFileSync(\"/definitely/not-a-binary-xyz\"); } catch (e) { console.log(e.code === \"ENOENT\"); }\n```",
    "options": [
      "false",
      "Throws synchronously uncatchable",
      "Process exits 127 silently",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Missing executables make execFileSync throw an ENOENT-coded error.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "error-handling"
    ]
  },
  {
    "id": 1551,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Worker, isMainThread, workerData } = require(\"node:worker_threads\");\nconsole.log(isMainThread, workerData);\n```",
    "options": [
      "true undefined on the main thread",
      "false object",
      "Throws workerData main",
      "undefined true"
    ],
    "correctIndex": 0,
    "explanation": "On the main thread isMainThread is true and workerData is undefined.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1552,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst code = \"const {parentPort}=require('node:worker_threads'); parentPort.on('message', n => parentPort.postMessage(n+1));\";\nconst w = new Worker(code, { eval: true });\nw.on(\"message\", (m) => { console.log(m); w.terminate(); });\nw.postMessage(41);\n```",
    "options": [
      "41",
      "42",
      "undefined",
      "Throws eval workers"
    ],
    "correctIndex": 1,
    "explanation": "The worker increments the posted message and replies 42.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "event-emitter"
    ]
  },
  {
    "id": 1553,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst w = new Worker(\"\", { eval: true });\nconsole.log(typeof w.postMessage, typeof w.terminate);\nw.terminate();\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws terminate before start"
    ],
    "correctIndex": 2,
    "explanation": "Worker handles expose postMessage and terminate functions immediately.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1554,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst code = \"const {workerData, parentPort}=require('node:worker_threads'); parentPort.postMessage(workerData);\";\nconst w = new Worker(code, { eval: true, workerData: { tag: \"cfg\" } });\nw.on(\"message\", (m) => { console.log(m.tag); w.terminate(); });\n```",
    "options": [
      "undefined",
      "[object Object]",
      "Throws workerData clone",
      "cfg"
    ],
    "correctIndex": 3,
    "explanation": "workerData is structured-cloned into the worker and echoed back.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1555,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst sab = new SharedArrayBuffer(4);\nconst ints = new Int32Array(sab);\nAtomics.store(ints, 0, 7);\nconsole.log(Atomics.load(ints, 0));\n```",
    "options": [
      "7",
      "0",
      "undefined",
      "Throws Atomics without workers"
    ],
    "correctIndex": 0,
    "explanation": "Atomics operate on shared arrays even on the main thread, storing and loading 7.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1556,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { MessageChannel } = require(\"node:worker_threads\");\nconst { port1, port2 } = new MessageChannel();\nconsole.log(typeof port1.postMessage, typeof port2.on);\nport1.close(); port2.close();\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws MessageChannel main thread"
    ],
    "correctIndex": 1,
    "explanation": "MessagePorts expose postMessage and event registration on both ends.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "events"
    ]
  },
  {
    "id": 1557,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst code = \"throw new Error('worker-boom')\";\nconst w = new Worker(code, { eval: true });\nw.on(\"error\", (e) => console.log(e.message));\n```",
    "options": [
      "No output, crash swallowed",
      "Throws synchronously at construct",
      "worker-boom",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Uncaught worker exceptions surface as error events on the Worker handle.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "error-handling"
    ]
  },
  {
    "id": 1558,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst buf = new ArrayBuffer(8);\nconst w = new Worker(\"const {parentPort}=require('node:worker_threads'); parentPort.on('message', (b)=>parentPort.postMessage(b.byteLength));\", { eval: true });\nw.on(\"message\", (m) => { console.log(m, buf.byteLength); w.terminate(); });\nw.postMessage(buf, [buf]);\n```",
    "options": [
      "0 8",
      "undefined",
      "Throws transfer list",
      "8, then 0 at main after transfer in handler timing"
    ],
    "correctIndex": 3,
    "explanation": "Transferring the buffer detaches it on the sender (byteLength 0 when the reply arrives), while the worker measured 8 before transfer.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "buffers"
    ]
  },
  {
    "id": 1559,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(require(\"node:worker_threads\").isMainThread);\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws isMainThread access"
    ],
    "correctIndex": 0,
    "explanation": "Top-level snippets run on the main thread.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1560,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst w = new Worker(\"require('node:worker_threads').parentPort.postMessage(1+2)\", { eval: true });\nw.once(\"message\", async (m) => { console.log(m); console.log(await w.terminate()); });\n```",
    "options": [
      "Syntax eval worker error",
      "3 then exit code number",
      "undefined then 0",
      "Throws terminate promise"
    ],
    "correctIndex": 1,
    "explanation": "The worker posts 3, and terminate() resolves with its exit code (normally 0 but printed as the resolved value).",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1561,
    "type": "practical",
    "question": "What does this print in the primary process?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.isPrimary, cluster.isWorker);\n```",
    "options": [
      "false true",
      "true true",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "The entry process is the primary; workers report the reverse.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1562,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(typeof cluster.fork, typeof cluster.setupPrimary);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws setupPrimary needs worker",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Both fork and setupPrimary are functions on the cluster module.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1563,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cluster = require(\"node:cluster\");\nconst w = cluster.fork();\nconsole.log(typeof w.send, typeof w.kill, typeof w.disconnect);\n```",
    "options": [
      "function function function",
      "undefined undefined undefined",
      "object object object",
      "Throws fork outside primary guard"
    ],
    "correctIndex": 0,
    "explanation": "Forked Worker handles expose IPC send, kill and graceful disconnect methods.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 1564,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.schedulingPolicy);\n```",
    "options": [
      "undefined",
      "cluster.SCHED_RR value (numeric)",
      "Always SCHED_NONE name string",
      "Throws policy access"
    ],
    "correctIndex": 1,
    "explanation": "Default scheduling policy is round-robin, exposed as a numeric constant on the module.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1565,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.SCHED_RR === 0 || typeof cluster.SCHED_RR === \"number\");\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws constants"
    ],
    "correctIndex": 2,
    "explanation": "Scheduling policies are numeric constants, round-robin commonly 0 platform-dependent check via type.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1566,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cluster = require(\"node:cluster\");\ncluster.setupPrimary({ silent: true });\nconsole.log(cluster.isPrimary);\n```",
    "options": [
      "false",
      "Throws silent setup",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "setupPrimary configures subsequent forks; the process remains primary.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "logging"
    ]
  },
  {
    "id": 1567,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(Object.keys(cluster.workers).length);\n```",
    "options": [
      "0 before any fork",
      "1 before any fork",
      "Throws workers access",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "No workers have been forked yet in the primary, so the map is empty.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1568,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(typeof cluster.Worker);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws Worker private"
    ],
    "correctIndex": 1,
    "explanation": "cluster.Worker is the constructor/class for worker handles.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1569,
    "type": "practical",
    "question": "What does this print? (primary forks one worker that exits immediately)\n\n```\nconst cluster = require(\"node:cluster\");\nif (cluster.isPrimary) { const w = cluster.fork(); w.on(\"exit\", (code) => console.log(\"exited\", code)); } else { process.exit(0); }\n```",
    "options": [
      "No output",
      "exited 1",
      "exited 0",
      "Throws exit event"
    ],
    "correctIndex": 2,
    "explanation": "The primary observes the worker exit event with its 0 code.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 1570,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.isPrimary === !cluster.isWorker || cluster.isPrimary !== cluster.isWorker);\n```",
    "options": [
      "false",
      "undefined",
      "Throws comparing roles",
      "true (exactly one role holds)"
    ],
    "correctIndex": 3,
    "explanation": "A process is either primary or worker, so exactly one flag is true.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1571,
    "type": "practical",
    "question": "What does this print under node --test?\n\n```\nconst test = require(\"node:test\");\nconst describe = test.describe;\nconsole.log(typeof describe, typeof test.it);\n```",
    "options": [
      "function function",
      "undefined undefined",
      "object object",
      "Throws describe in CJS"
    ],
    "correctIndex": 0,
    "explanation": "node:test exports describe and it suite functions.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1572,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst test = require(\"node:test\");\nconsole.log(typeof test.mock?.fn);\n```",
    "options": [
      "undefined mock missing",
      "function",
      "object",
      "Throws mock access"
    ],
    "correctIndex": 1,
    "explanation": "The mock namespace provides fn for stub functions.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1573,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { mock } = require(\"node:test\");\nconst f = mock.fn((x) => x * 2);\nconsole.log(f(21), f.mock.calls.length);\n```",
    "options": [
      "42 0",
      "undefined 1",
      "42 1",
      "Throws mock.fn"
    ],
    "correctIndex": 2,
    "explanation": "mock.fn wraps the implementation and records call metadata.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1574,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst test = require(\"node:test\");\ntest(\"sample\", (t) => { console.log(typeof t.after, typeof t.diagnostic); });\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws context arg",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Test contexts expose after cleanup registration and diagnostic logging helpers.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1575,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { mock } = require(\"node:test\");\nconst timers = mock.timers;\nconsole.log(typeof timers.enable, typeof timers.tick);\n```",
    "options": [
      "function function",
      "undefined undefined",
      "object object",
      "Throws timers mock"
    ],
    "correctIndex": 0,
    "explanation": "Mock timers provide enable/tick controls for deterministic time tests.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "timers"
    ]
  },
  {
    "id": 1576,
    "type": "practical",
    "question": "What does this print when the test body calls t.skip?\n\n```\nconst test = require(\"node:test\");\ntest(\"skipped case\", (t) => { t.skip(\"needs service\"); });\n```",
    "options": [
      "Fails the suite",
      "Reports skipped with reason, not failed",
      "Throws skip error",
      "Runs remaining assertions"
    ],
    "correctIndex": 1,
    "explanation": "t.skip marks the test skipped rather than failed.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1577,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst test = require(\"node:test\");\nconsole.log(typeof test.before, typeof test.after, typeof test.beforeEach);\n```",
    "options": [
      "undefined undefined undefined",
      "object object object",
      "function function function",
      "Throws hooks missing"
    ],
    "correctIndex": 2,
    "explanation": "Lifecycle hook registrars are exported functions.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1578,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.deepStrictEqual({ a: [1, 2] }, { a: [1, 2] });\nconsole.log(\"deep passed\");\n```",
    "options": [
      "ERR_ASSERTION",
      "undefined",
      "Throws in test runner only",
      "deep passed"
    ],
    "correctIndex": 3,
    "explanation": "Identical nested structures pass deepStrictEqual.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 1579,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof require(\"node:test\").test);\n```",
    "options": [
      "function",
      "undefined",
      "object",
      "Throws test import"
    ],
    "correctIndex": 0,
    "explanation": "The main test registration function is exported.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1580,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { describe, it } = require(\"node:test\");\ndescribe(\"suite\", () => { it(\"works\", () => {}); });\nconsole.log(\"registered\");\n```",
    "options": [
      "Nothing until runner executes file",
      "registered (runner then reports the suite)",
      "Throws describe nested",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Registration is synchronous; the runner later executes the declared suite when run under node --test.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1581,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.stringify({ level: \"info\", msg: \"started\", port: 3000 }));\n```",
    "options": [
      "started (msg only)",
      "Throws logging JSON",
      "{\"level\":\"info\",\"msg\":\"started\",\"port\":3000}",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "A structured log line is one JSON object preserving fields for parsers.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1582,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst lines = [];\nconst orig = console.log;\nconsole.log = (m) => lines.push(\"entry:\" + m);\nconsole.log(\"saved\");\nconsole.log = orig;\nconsole.log(lines.join(\",\"));\n```",
    "options": [
      "saved (direct, wrapper ignored)",
      "Throws console assignment",
      "undefined",
      "entry:saved"
    ],
    "correctIndex": 3,
    "explanation": "A temporary console.log replacement captures the formatted line into an array, then the restored original prints it.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 1583,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst util = require(\"node:util\");\nconst ts = new Date(0).toISOString();\nconsole.log(JSON.stringify({ ts, level: \"warn\", code: \"SLOW\" }));\n```",
    "options": [
      "{\"ts\":\"1970-01-01T00:00:00.000Z\",\"level\":\"warn\",\"code\":\"SLOW\"}",
      "warn only",
      "Throws ISO in logs",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Timestamped structured fields serialize in insertion order.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1584,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst levels = [\"debug\", \"info\", \"warn\", \"error\"];\nconsole.log(levels.indexOf(\"warn\"));\n```",
    "options": [
      "1",
      "2",
      "3",
      "-1"
    ],
    "correctIndex": 1,
    "explanation": "warn is the third level (index 2) in ascending severity lists.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1585,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof console.info, typeof console.debug);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws levels"
    ],
    "correctIndex": 2,
    "explanation": "info and debug are console methods writing to stdout by default.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 1586,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.env.LOG_LEVEL = \"debug\";\nconsole.log(process.env.LOG_LEVEL === \"debug\");\n```",
    "options": [
      "false",
      "undefined",
      "Throws env level",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Level selection commonly reads a string env var compared literally.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "environment-variables"
    ]
  },
  {
    "id": 1587,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst entry = { requestId: \"r-1\", user: \"[redacted]\" };\nconsole.log(JSON.stringify(entry));\n```",
    "options": [
      "{\"requestId\":\"r-1\",\"user\":\"[redacted]\"}",
      "{\"requestId\":\"r-1\"}",
      "Throws redaction",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Redacted fields are replaced before serialization so secrets never reach log sinks.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "security"
    ]
  },
  {
    "id": 1588,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.error(JSON.stringify({ level: \"error\", err: \"boom\" }));\n```",
    "options": [
      "Stdout plain boom",
      "A JSON error line on stderr",
      "Throws JSON in error",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "console.error routes the structured line to stderr, keeping errors separable by stream.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 1589,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst child = { base: \"app\", requestId: \"9\" };\nconsole.log(Object.keys(child).length);\n```",
    "options": [
      "1",
      "0",
      "2",
      "Throws child logger keys"
    ],
    "correctIndex": 2,
    "explanation": "A child logger context carries base fields plus the bound request id.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1590,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(\"info\".toUpperCase());\n```",
    "options": [
      "info",
      "undefined",
      "Throws case in logs",
      "INFO"
    ],
    "correctIndex": 3,
    "explanation": "Level names are often normalized to uppercase tokens for scanning.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1591,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { timingSafeEqual } = require(\"node:crypto\");\nconsole.log(timingSafeEqual(Buffer.from(\"token\"), Buffer.from(\"token\")));\n```",
    "options": [
      "true",
      "false",
      "Throws equal tokens",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Constant-time comparison confirms identical equal-length token buffers.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 1592,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst path = require(\"node:path\");\nconst root = path.posix.resolve(\"/srv/app\");\nconst target = path.posix.resolve(root, \"../secret.txt\");\nconsole.log(target.startsWith(root));\n```",
    "options": [
      "true (still inside)",
      "false (escapes root via ..)",
      "Throws resolve traversal",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Resolving ../secret.txt lands in /srv, outside the /srv/app root check.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "path"
    ]
  },
  {
    "id": 1593,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst crypto = require(\"node:crypto\");\nconst stored = crypto.randomBytes(16).toString(\"hex\");\nconsole.log(stored.length);\n```",
    "options": [
      "16",
      "24",
      "32",
      "Throws hex length"
    ],
    "correctIndex": 2,
    "explanation": "Sixteen random bytes render as thirty-two hex characters.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 1594,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst qs = require(\"node:querystring\");\nconst o = qs.parse(\"__proto__Polluted=1\");\nconsole.log(Object.prototype.polluted);\n```",
    "options": [
      "\"1\" prototype polluted",
      "Throws parse proto key",
      "polluted object",
      "undefined (parse uses null-prototype result)"
    ],
    "correctIndex": 3,
    "explanation": "querystring.parse returns a null-prototype object, so a __proto__-like key does not pollute Object.prototype.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "querystring"
    ]
  },
  {
    "id": 1595,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.stringify({ q: \"1; DROP TABLE users\" }).includes(\"DROP\"));\n```",
    "options": [
      "true (string content preserved for inspection)",
      "false (JSON escapes)",
      "Throws SQL in JSON",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON merely contains the text; danger arises only if interpolated into SQL unparameterized.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "json"
    ]
  },
  {
    "id": 1596,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { createHash, timingSafeEqual } = require(\"node:crypto\");\nconst h = (s) => createHash(\"sha256\").update(s).digest();\nconsole.log(timingSafeEqual(h(\"a\"), h(\"a\")));\n```",
    "options": [
      "false",
      "true",
      "Throws hash compare",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Hashing both inputs equalizes lengths so timingSafeEqual can compare digests safely.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 1597,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.getuid === undefined || typeof process.getuid === \"function\");\n```",
    "options": [
      "false always",
      "Throws getuid",
      "true (Windows lacks uid, POSIX provides it)",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "getuid is POSIX-only; the guard pattern works cross-platform.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "process",
      "os"
    ]
  },
  {
    "id": 1598,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst body = \"a\".repeat(100000);\nconsole.log(body.length > 65536);\n```",
    "options": [
      "false",
      "Throws repeat",
      "undefined",
      "true (exceeds a 64KiB body cap)"
    ],
    "correctIndex": 3,
    "explanation": "A size check against a cap correctly flags this payload as too large.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "http"
    ]
  },
  {
    "id": 1599,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst crypto = require(\"node:crypto\");\ntry { crypto.timingSafeEqual(Buffer.from(\"a\"), Buffer.from(\"ab\")); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "Returns false",
      "TypeError requires hex",
      "No output"
    ],
    "correctIndex": 0,
    "explanation": "Unequal lengths throw the documented timingSafeEqual length error code.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 1600,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst escapeHtml = (s) => s.replaceAll(\"&\", \"&amp;\").replaceAll(\"<\", \"&lt;\");\nconsole.log(escapeHtml(\"<b>&\"));\n```",
    "options": [
      "<b>& unchanged",
      "&lt;b&gt;&amp;",
      "&lt;b&gt;&",
      "Throws replaceAll"
    ],
    "correctIndex": 1,
    "explanation": "Escaping & first then < neutralizes markup injection in rendered output.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 1601,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.env.NODE_ENV ?? \"development\");\n```",
    "options": [
      "production always",
      "undefined",
      "development when unset",
      "Throws env read"
    ],
    "correctIndex": 2,
    "explanation": "With NODE_ENV unset in a plain shell, the fallback applies (deployments set it explicitly).",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1602,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.exitCode = 2;\nconsole.log(\"code set\" + process.exitCode);\n```",
    "options": [
      "code setundefined",
      "Process already exited",
      "Throws exitCode assignment",
      "code set2"
    ],
    "correctIndex": 3,
    "explanation": "Setting exitCode does not terminate immediately; the log still runs with value 2.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1603,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(Number(process.env.PORT ?? \"8080\"));\n```",
    "options": [
      "8080 numeric fallback",
      "NaN when unset",
      "Throws PORT parse",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "The platform PORT convention falls back to a local default port number.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1604,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.argv.includes(\"--production\"));\n```",
    "options": [
      "true always",
      "false unless the flag was passed on the command line",
      "Throws argv scan",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "argv reflects exactly the flags supplied at launch; none are invented by Node.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1605,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst prod = process.env.NODE_ENV === \"production\";\nconsole.log(prod ? \"quiet\" : \"verbose\");\n```",
    "options": [
      "quiet always in this shell",
      "Throws ternary env",
      "verbose when NODE_ENV is not production",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Frameworks branch logging and optimizations on this literal comparison.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1606,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof process.memoryUsage().rss);\n```",
    "options": [
      "string",
      "undefined",
      "Throws memoryUsage",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "rss is reported as a byte count number.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "memory-management"
    ]
  },
  {
    "id": 1607,
    "type": "practical",
    "question": "What does this print?\n\n```\nprocess.on(\"SIGTERM\", () => console.log(\"shutting down\"));\nconsole.log(typeof process.listeners(\"SIGTERM\")[0]);\n```",
    "options": [
      "function",
      "undefined",
      "Throws signal registration",
      "object"
    ],
    "correctIndex": 0,
    "explanation": "Registering the handler stores it in process listeners.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1608,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(require(\"node:os\").availableParallelism() > 0 ? \"scale-out-ok\" : \"no-cores\");\n```",
    "options": [
      "no-cores always",
      "scale-out-ok",
      "Throws parallelism",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Sizing workers from available parallelism yields a positive count on real hosts.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "os",
      "cluster"
    ]
  },
  {
    "id": 1609,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(JSON.stringify({ env: process.env.NODE_ENV ?? \"development\", pid: typeof process.pid }));\n```",
    "options": [
      "Always production/number object",
      "Throws env in JSON",
      "An env descriptor object with pid type string field",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Deploy descriptors commonly log the resolved environment mode and pid type.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "logging"
    ]
  },
  {
    "id": 1610,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.title.length >= 0);\n```",
    "options": [
      "false",
      "undefined",
      "Throws title length",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "title is always a string (default invocation), so a length comparison holds.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1611,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst m = process.memoryUsage();\nconsole.log(m.heapTotal >= m.heapUsed, typeof m.external);\n```",
    "options": [
      "true number",
      "false string",
      "true undefined",
      "Throws memoryUsage shape"
    ],
    "correctIndex": 0,
    "explanation": "heapTotal is at least heapUsed, and external is a numeric byte count.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 1612,
    "type": "practical",
    "question": "What does this print?\n\n```\nlet target = { v: 1 };\nconst ref = new WeakRef(target);\nconsole.log(ref.deref() === target);\ntarget = null;\nconsole.log(typeof ref.deref());\n```",
    "options": [
      "false, then undefined immediately",
      "true, then object (not yet collected synchronously)",
      "Throws WeakRef main thread",
      "undefined first"
    ],
    "correctIndex": 1,
    "explanation": "While strongly referenced deref returns the target; dropping the strong ref does not collect synchronously in this print, so the second deref type is object at this instant (collection timing is implementation-bound, the first identity check is the stable assertion).",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1613,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst wm = new WeakMap();\nconst key = {};\nwm.set(key, 42);\nconsole.log(wm.get(key));\n```",
    "options": [
      "undefined (WeakMap needs primitives)",
      "Throws object keys",
      "42",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "Object keys are exactly what WeakMap stores metadata under.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1614,
    "type": "practical",
    "question": "What does this print when GC is not exposed?\n\n```\nconsole.log(typeof globalThis.gc);\n```",
    "options": [
      "function always",
      "object",
      "Throws gc access",
      "undefined without --expose-gc"
    ],
    "correctIndex": 3,
    "explanation": "Plain node does not expose gc() unless --expose-gc is passed.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 1615,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst before = process.memoryUsage().heapUsed;\nconst arr = new Array(1000).fill(0);\nconsole.log(arr.length, process.memoryUsage().heapUsed >= 0);\n```",
    "options": [
      "1000 true",
      "0 false",
      "undefined true",
      "Throws heapUsed after alloc"
    ],
    "correctIndex": 0,
    "explanation": "The array holds 1000 slots, and heapUsed remains a non-negative measure.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1616,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(typeof FinalizationRegistry);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws registry in Node"
    ],
    "correctIndex": 1,
    "explanation": "FinalizationRegistry is a global constructor in modern Node.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1617,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst big = Buffer.alloc(1024 * 1024);\nconsole.log(big.length > 0, process.memoryUsage().external >= 0);\n```",
    "options": [
      "false false",
      "true string",
      "true true",
      "Throws alloc 1MiB"
    ],
    "correctIndex": 2,
    "explanation": "A 1 MiB Buffer allocates successfully and external accounting stays numeric.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "buffers"
    ]
  },
  {
    "id": 1618,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst cache = new Map();\nfor (let i = 0; i < 3; i++) cache.set(i, i * i);\nconsole.log(cache.size, cache.get(2));\n```",
    "options": [
      "2 4",
      "3 9",
      "Throws Map size",
      "3 4"
    ],
    "correctIndex": 3,
    "explanation": "Three entries are stored; key 2 maps to 4.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1619,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst slice = Buffer.from(\"hello world\").subarray(0, 5);\nconsole.log(slice.toString(), slice.length);\n```",
    "options": [
      "hello 5",
      "world 5",
      "hello 11",
      "Throws subarray"
    ],
    "correctIndex": 0,
    "explanation": "subarray(0,5) views the first five bytes \"hello\" sharing the parent store.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "buffers"
    ]
  },
  {
    "id": 1620,
    "type": "practical",
    "question": "What does this print?\n\n```\nconsole.log(process.memoryUsage().rss > process.memoryUsage().heapUsed);\n```",
    "options": [
      "false always",
      "true typically (RSS includes heap plus other resident memory)",
      "Throws comparing metrics",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Resident set normally exceeds the V8 heap-used subset because it includes code, stacks and external buffers.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 1621,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst start = performance.now();\nlet s = 0; for (let i = 0; i < 10000; i++) s += i;\nconsole.log(performance.now() >= start, s > 0);\n```",
    "options": [
      "false false",
      "true false",
      "true true",
      "undefined true"
    ],
    "correctIndex": 2,
    "explanation": "Monotonic now() never goes backwards and the loop sum is positive.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1622,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst perf_hooks = require(\"node:perf_hooks\");\nconsole.log(typeof perf_hooks.performance.now, typeof perf_hooks.PerformanceObserver);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws perf_hooks namespace",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Both the clock function and observer class are exposed.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1623,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.mark(\"start\");\nperformance.mark(\"end\");\nperformance.measure(\"span\", \"start\", \"end\");\nconst entry = performance.getEntriesByName(\"span\")[0];\nconsole.log(entry.name, entry.duration >= 0);\n```",
    "options": [
      "span true",
      "start false",
      "end true",
      "Throws measure names"
    ],
    "correctIndex": 0,
    "explanation": "measure records a named span between marks with non-negative duration.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1624,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(typeof performance.timeOrigin, performance.timeOrigin > 0);\n```",
    "options": [
      "string false",
      "number true",
      "undefined false",
      "Throws timeOrigin"
    ],
    "correctIndex": 1,
    "explanation": "timeOrigin is the positive epoch timestamp when the timeline began.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "process"
    ]
  },
  {
    "id": 1625,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { monitorEventLoopDelay } = require(\"node:perf_hooks\");\nconst h = monitorEventLoopDelay({ resolution: 20 });\nh.enable();\nconsole.log(typeof h.mean, typeof h.percentile);\nh.reset();\nh.disable();\n```",
    "options": [
      "undefined undefined",
      "string function",
      "number function",
      "Throws histogram"
    ],
    "correctIndex": 2,
    "explanation": "Histograms expose numeric statistics and a percentile function.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1626,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { performance, timerify } = require(\"node:perf_hooks\");\nconst timed = timerify((a, b) => a + b);\nconsole.log(timed(20, 22));\n```",
    "options": [
      "undefined wrapped loses args",
      "NaN",
      "Throws timerify",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "timerify preserves the wrapped function behavior while recording timing entries.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1627,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(performance.now() - performance.now() <= 0);\n```",
    "options": [
      "true (later minus earlier is never negative)",
      "false always (time travel)",
      "undefined",
      "Throws subtraction"
    ],
    "correctIndex": 0,
    "explanation": "The second now() is at or after the first, so the difference is <= 0 only in the written order: earlier expression evaluated as written left-to-right yields a non-positive result.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1628,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { eventLoopUtilization } = require(\"node:perf_hooks\");\nconst u = eventLoopUtilization();\nconsole.log(typeof u.utilization, u.utilization >= 0 && u.utilization <= 1);\n```",
    "options": [
      "string false",
      "number true",
      "undefined true",
      "Throws ELU"
    ],
    "correctIndex": 1,
    "explanation": "Utilization is a ratio between 0 and 1.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1629,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.clearMarks();\nconsole.log(performance.getEntriesByType(\"mark\").length);\n```",
    "options": [
      "1 (marks cannot clear)",
      "Throws clearMarks",
      "0 after clearing in this process snippet if none added",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "With no marks added in this snippet, clearing leaves an empty mark list.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1630,
    "type": "practical",
    "question": "What does this print?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(typeof performance.getEntriesByType, Array.isArray(performance.getEntriesByType(\"measure\")));\n```",
    "options": [
      "undefined false",
      "object true",
      "Throws entries API",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "Entry retrieval is a function returning an array (filtered by type).",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  }
];
