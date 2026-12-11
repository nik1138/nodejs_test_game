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
  }
];
