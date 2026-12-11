// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 31,
    "type": "theoretical",
    "question": "在 JavaScript 中，const 绑定保证了什么？",
    "options": [
      "它防止初始化后对该绑定重新赋值",
      "它使绑定值深度不可变",
      "它保证该值是原始值",
      "它阻止声明被提升"
    ],
    "correctIndex": 0,
    "explanation": "const 创建的是不能重新赋值的绑定，但不会使对象值不可变。const 对象仍可以改变其属性。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "在 JavaScript 中，typeof null 的结果是什么？",
    "options": [
      "undefined",
      "null",
      "object",
      "boolean"
    ],
    "correctIndex": 2,
    "explanation": "出于历史兼容性，typeof null 返回 object。要测试是否为 null，请使用 value === null。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "哪种比较将 null 和 undefined 视为相等？",
    "options": [
      "===",
      "==",
      "Object.is",
      "Math.equal"
    ],
    "correctIndex": 1,
    "explanation": "宽松相等将 null 和 undefined 视为彼此相等。严格相等则不会。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "在同一作用域中于声明之前读取 let 或 const 绑定时，会发生什么？",
    "options": [
      "返回 undefined",
      "返回 null",
      "由于暂时性死区而抛出 ReferenceError",
      "创建全局变量"
    ],
    "correctIndex": 2,
    "explanation": "let 和 const 绑定在声明之前就已存在于作用域中，但在初始化之前不能访问。在此期间访问会抛出 ReferenceError。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "哪种语法正确地将函数的其余参数收集到数组中？",
    "options": [
      "function f(...args) { return args; }",
      "function f(args...) { return args; }",
      "function f([...args]) { return args; }",
      "function f(args*) { return args; }"
    ],
    "correctIndex": 0,
    "explanation": "剩余参数语法在最后一个参数名前使用三个点，将其余参数收集到数组中。展开语法则在调用或字面量位置展开可迭代对象。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Array.prototype.map() 返回什么？",
    "options": [
      "原数组本身（被修改后）",
      "包含回调结果的新数组",
      "第一个匹配的元素",
      "表示成功与否的布尔值"
    ],
    "correctIndex": 1,
    "explanation": "map 对每个元素调用回调，并根据返回值构建新数组。它不会修改原数组。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "哪个表达式的求值为 true？",
    "options": [
      "NaN === NaN",
      "Object.is(0, -0)",
      "null instanceof Object",
      "Object.is(NaN, NaN)"
    ],
    "correctIndex": 3,
    "explanation": "Object.is 将 NaN 视为与 NaN 相等，并区分 0 和 -0。严格相等则认为 NaN 与自身不相等。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "什么是闭包？",
    "options": [
      "在外层函数返回后仍能保留对其词法环境的访问的函数",
      "仅由 async 函数创建的特殊对象",
      "由嵌套函数引起的语法错误",
      "冻结对象的内置方法"
    ],
    "correctIndex": 0,
    "explanation": "当函数保留对其定义作用域中变量的访问时，就形成了闭包。被捕获的绑定在外层函数返回后仍可使用。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "在 Node.js 和 JavaScript 中，回调函数是什么？",
    "options": [
      "传递给另一个函数供其稍后调用的函数",
      "一种 Promise 拒绝处理程序",
      "使用 export default 声明的模块导出",
      "停止事件循环的命令行标志"
    ],
    "correctIndex": 0,
    "explanation": "回调函数是作为参数提供的函数，供另一个函数在工作完成或事件发生时调用。Node.js 的许多异步 API 都使用回调函数。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "在 Node.js 错误优先回调约定中，第一个参数为 null 表示什么？",
    "options": [
      "操作失败但没有错误对象",
      "操作成功",
      "回调从未被调用",
      "必须重试回调"
    ],
    "correctIndex": 1,
    "explanation": "错误优先回调将错误对象放在第一个参数中，没有错误时使用 null。结果值随后出现在后面的参数中。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "与嵌套回调相比，Promise 和 async 函数主要解决什么问题？",
    "options": [
      "它们消除了所有异步行为",
      "它们保证同步执行顺序",
      "它们禁用了事件循环",
      "它们使异步流程更易于组合和处理错误"
    ],
    "correctIndex": 3,
    "explanation": "嵌套回调可能产生深度缩进的代码和重复的错误检查。Promise 和 async 函数提供了更清晰的组合方式和集中的错误处理。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "当 Node.js API 调用异步回调时，该回调何时运行？",
    "options": [
      "在当前同步调用栈结束之前",
      "立即在调用处",
      "在当前同步代码完成且事件循环到达它之后",
      "仅在调用 process.exit 时"
    ],
    "correctIndex": 2,
    "explanation": "异步回调会被安排到事件循环的稍后一轮中运行。当前同步代码先结束，之后这些回调才运行。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "同步辅助函数调用了回调但不捕获错误。如果回调抛出异常，会发生什么？",
    "options": [
      "除非调用者捕获，否则异常会从辅助函数调用处向上冒泡",
      "异常会变成已解决的 Promise",
      "异常会被转换为 null 错误参数",
      "运行时会忽略该异常"
    ],
    "correctIndex": 0,
    "explanation": "同步回调在当前调用栈上运行。如果辅助函数不捕获该异常，它会传播到调用辅助函数的调用者。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "哪一组表示 Promise 的标准状态？",
    "options": [
      "idle、running、stopped",
      "open、closed、cancelled",
      "resolved、rejected、skipped",
      "pending、fulfilled、rejected"
    ],
    "correctIndex": 3,
    "explanation": "Promise 开始时为 pending，之后变为带值的 fulfilled 或带原因的 rejected。一旦定型，它不会再改变状态。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "当一个输入 Promise 被拒绝时，Promise.all 会做什么？",
    "options": [
      "它等待所有 Promise 并返回每次拒绝",
      "它以第一个拒绝值解决",
      "它立即以该原因被拒绝，其他操作可能继续",
      "它将拒绝转换为 fulfilled 值"
    ],
    "correctIndex": 2,
    "explanation": "只要有一个 Promise 被拒绝，Promise.all 就以该拒绝原因被拒绝。其他操作不会被取消，但其结果不会被 Promise.all 使用。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "哪个 Promise 组合器等待每个输入 Promise 定型，并同时报告 fulfilled 与 rejected？",
    "options": [
      "Promise.all",
      "Promise.race",
      "Promise.any",
      "Promise.allSettled"
    ],
    "correctIndex": 3,
    "explanation": "Promise.allSettled 等待所有输入 Promise 定型，并返回包含 status 以及 value 或 reason 的对象。它不会因输入被拒绝而被拒绝。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "在 Promise 链中，当 catch 处理程序返回普通值时会发生什么？",
    "options": [
      "链保持被拒绝状态",
      "原始 Promise 被取消",
      "抛出 SyntaxError",
      "链以该值变为 fulfilled"
    ],
    "correctIndex": 3,
    "explanation": "从 catch 返回普通值可以从拒绝中恢复。catch 返回的 Promise 会以该值变为 fulfilled。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "关于 Promise.prototype.finally，以下说法准确的是？",
    "options": [
      "它把 fulfilled 值作为参数接收",
      "它只在被拒绝后运行",
      "它在定型时运行，并且通常保留原始结果",
      "它总是将 Promise 转换为 fulfilled 状态"
    ],
    "correctIndex": 2,
    "explanation": "finally 回调在 Promise 定型时运行，且不接收任何值。返回的 Promise 会保留原始定型结果，除非回调抛出异常或返回被拒绝的 Promise。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "then 和 catch 等 Promise 反应任务被安排到哪个队列？",
    "options": [
      "微任务队列",
      "定时器队列",
      "I/O 轮询队列",
      "immediate 队列"
    ],
    "correctIndex": 0,
    "explanation": "Promise 反应以微任务形式运行。微任务会在下一个宏任务（例如定时器回调）之前被排空。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "当 async 函数执行到 return 语句时，它返回什么？",
    "options": [
      "同步返回原始返回值",
      "总是 undefined",
      "解决为返回值的 Promise",
      "回调注册对象"
    ],
    "correctIndex": 2,
    "explanation": "async 函数总是返回 Promise。返回的值会成为该 Promise 的 fulfilled 值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 51,
    "type": "theoretical",
    "question": "在 async 函数内部，await 关键字做什么？",
    "options": [
      "阻塞整个 Node.js 进程直到 Promise 定型",
      "将每个值转换为被拒绝的 Promise",
      "在工作线程中运行该函数",
      "暂停该 async 函数，并在恢复时获得 fulfilled 值或抛出拒绝原因"
    ],
    "correctIndex": 3,
    "explanation": "await 只暂停当前 async 函数，直到被等待的值定型。fulfilled 值会返回给函数，拒绝则在 await 表达式处被抛出。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 52,
    "type": "theoretical",
    "question": "哪种结构捕获 async 函数内被 await 的被拒绝 Promise？",
    "options": [
      "用 try/catch 包围 await 表达式",
      "没有 catch 的 finally 块",
      "Promise.resolve 包装",
      "setTimeout 包装"
    ],
    "correctIndex": 0,
    "explanation": "await 的拒绝会被抛入 async 函数。包围它的 try/catch 像处理同步异常一样捕获它。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 53,
    "type": "theoretical",
    "question": "如何 await 相互独立的 Promise，使其异步工作并发运行？",
    "options": [
      "在独立的顺序语句中逐个 await 每个 Promise",
      "在 for 循环内调用 await",
      "将它们放进 Promise.all 并 await 组合后的 Promise",
      "将每个 Promise 包裹在回调中"
    ],
    "correctIndex": 2,
    "explanation": "先创建这些 Promise 而不逐个 await，将它们传给 Promise.all，然后 await 组合后的 Promise。这样异步工作可以同时进行。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 54,
    "type": "theoretical",
    "question": "在 Node.js 20 中，顶层 await 受支持的位置是哪里？",
    "options": [
      "仅在 ES 模块中",
      "仅在 CommonJS 模块中",
      "在包括经典浏览器脚本在内的每个脚本中",
      "仅在类主体内部"
    ],
    "correctIndex": 0,
    "explanation": "Node.js 在 ES 模块中支持顶层 await。CommonJS 文件不能在顶层使用 await。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "es-modules"
    ]
  },
  {
    "id": 55,
    "type": "theoretical",
    "question": "为什么要在 async 函数的 try/catch 中使用 return await promise？",
    "options": [
      "它使函数变为同步",
      "它防止 Promise 被采纳（采用）",
      "它保证微任务不会运行",
      "它允许 catch 块处理该 Promise 的拒绝"
    ],
    "correctIndex": 3,
    "explanation": "使用 return await 时，拒绝会在 try 块内部抛出，从而可在本地捕获。使用 return promise 时，拒绝会绕过该 catch 块。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 56,
    "type": "theoretical",
    "question": "无论是否抛出错误，哪个块都会在 try 和 catch 之后运行？",
    "options": [
      "finally",
      "else",
      "switch",
      "default"
    ],
    "correctIndex": 0,
    "explanation": "finally 块在 try 和 catch 完成之后执行。finally 中的 return 或 throw 可以覆盖之前的完成方式。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 57,
    "type": "theoretical",
    "question": "在 Node.js 中，Error 对象的哪个属性通常包含堆栈跟踪？",
    "options": [
      "message",
      "code",
      "name",
      "stack"
    ],
    "correctIndex": 3,
    "explanation": "stack 属性记录 Error 被创建的位置。message 属性保存错误文本，name 则标识错误类型。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 58,
    "type": "theoretical",
    "question": "在 JavaScript 中定义自定义错误类型的常见方法是什么？",
    "options": [
      "创建一个普通字符串并抛出它",
      "从函数返回一个名为 error 的对象",
      "继承 Error，用 super 传入消息，并设置 name",
      "对 Error 使用 JSON.stringify"
    ],
    "correctIndex": 2,
    "explanation": "自定义错误通常继承 Error，用消息调用父构造函数，并赋予有意义的 name。这样便保留了 message 和 stack 的行为。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 59,
    "type": "theoretical",
    "question": "在 Node.js 20 中，当 Promise 拒绝没有处理程序时，默认行为是什么？",
    "options": [
      "它被静默忽略",
      "它只在进程退出时打印",
      "它作为未捕获异常引发未处理拒绝",
      "它重启事件循环"
    ],
    "correctIndex": 2,
    "explanation": "Node.js 20 默认对未处理拒绝使用 throw 模式。除非另行配置处理方式，否则未处理拒绝会变成未捕获异常。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 60,
    "type": "theoretical",
    "question": "当 async 函数内部发生同步抛出时，会发生什么？",
    "options": [
      "它立即退出进程",
      "它变成 SyntaxError",
      "它只由 finally 块报告",
      "它作为该 async 函数返回的被拒绝 Promise 被交付"
    ],
    "correctIndex": 3,
    "explanation": "async 函数会将抛出的异常转换为被拒绝的返回 Promise。调用者用 catch 或包围 await 的 try/catch 来处理失败。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 61,
    "type": "theoretical",
    "question": "当调试器附加时，debugger 语句做什么？",
    "options": [
      "记录堆栈跟踪并继续运行",
      "在严格模式下抛出 SyntaxError",
      "在该处创建断点暂停",
      "删除所有断点"
    ],
    "correctIndex": 2,
    "explanation": "调试工具处于活动状态时，debugger 语句会充当断点。如果没有调试器附加，它没有可见效果。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 62,
    "type": "theoretical",
    "question": "node --inspect-brk app.js 做什么？",
    "options": [
      "在没有调试支持的情况下运行 app.js",
      "将 app.js 编译成二进制文件",
      "只打印语法错误",
      "启动检查器并在用户代码运行之前暂停"
    ],
    "correctIndex": 3,
    "explanation": "--inspect-brk 标志启用 Node.js 检查器，并在用户代码的第一行之前中断。这让调试器有时间在执行继续之前附加。",
    "docUrl": "https://nodejs.org/api/cli.html",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 63,
    "type": "theoretical",
    "question": "哪个 console 方法打印堆栈跟踪以帮助定位调用处？",
    "options": [
      "console.log",
      "console.table",
      "console.trace",
      "console.clear"
    ],
    "correctIndex": 2,
    "explanation": "console.trace 会连同堆栈跟踪一起打印一条消息。它有助于识别执行是如何到达某一特定行的。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 64,
    "type": "theoretical",
    "question": "JSON.parse 在收到无效 JSON 文本时会做什么？",
    "options": [
      "返回 undefined",
      "返回 null",
      "抛出 SyntaxError",
      "创建空对象"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse 会验证文本，不是合法 JSON 时抛出 SyntaxError。合法的 JSON 文本则产生对应的 JavaScript 值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 65,
    "type": "theoretical",
    "question": "JSON.stringify 如何处理对象中值为 undefined 的属性？",
    "options": [
      "它将其转换为 null",
      "它输出字符串 undefined",
      "它省略该属性",
      "它抛出 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "值为 undefined、函数或 Symbol 的对象属性会从 JSON 输出中省略。在数组内部，这些值会变成 null。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 66,
    "type": "theoretical",
    "question": "传给 JSON.stringify 的 Date 实例会发生什么？",
    "options": [
      "它被序列化为 ISO 日期字符串",
      "它被序列化为数字时间戳",
      "它被序列化为空对象",
      "由于日期不受支持而抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "Date 提供了返回 ISO 格式字符串的 toJSON 方法。因此 JSON.stringify 输出的是该字符串，而不是 Date 对象。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 67,
    "type": "theoretical",
    "question": "关于 ES 模块导出，以下哪项说法正确？",
    "options": [
      "命名导出只被复制一次且永不更新",
      "每个模块都会自动导出所有变量",
      "导出只能是字符串",
      "导出是声明值的实时绑定"
    ],
    "correctIndex": 3,
    "explanation": "ES 模块导出是实时绑定，因此导入方能观察到导出绑定的后续更新。导入方不能重新赋值由导出模块拥有的绑定。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 68,
    "type": "theoretical",
    "question": "如何导入默认导出？",
    "options": [
      "必须使用确切的导出名称",
      "只能使用 require 导入",
      "可以使用任意本地名称导入",
      "必须用命名空间对象导入"
    ],
    "correctIndex": 2,
    "explanation": "默认导出没有外部名称，因此导入模块可任选本地绑定。命名导出除非在导入时重命名，否则需要名称匹配。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 69,
    "type": "theoretical",
    "question": "关于静态 import 声明，以下说法准确的是？",
    "options": [
      "它们在模块求值前被解析，并且不能是条件式的",
      "它们可以在运行时放在 if 块中",
      "它们总是返回 Promise",
      "它们只在 CommonJS 文件中有效"
    ],
    "correctIndex": 0,
    "explanation": "静态 import 声明属于模块结构的一部分，在求值前被解析。条件加载需要改用动态 import。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 70,
    "type": "theoretical",
    "question": "在 Node.js 20 中，哪种配置使 .js 文件被视为 ES 模块？",
    "options": [
      "在文件顶部添加 module 语句",
      "将文件重命名为 .cjs",
      "将其放在 node_modules 中",
      "在最近的 package.json 中将 type 字段设置为 module"
    ],
    "correctIndex": 3,
    "explanation": "Node.js 使用最近 package.json 的 type 字段来决定 .js 文件的模块语法。.mjs 文件总是 ES 模块，而 .cjs 是 CommonJS。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "es-modules",
      "package-json"
    ]
  },
  {
    "id": 71,
    "type": "theoretical",
    "question": "在 ES 模块中，import.meta.url 提供什么？",
    "options": [
      "作为 URL 的包版本",
      "npm 注册表的 URL",
      "当前模块的文件 URL",
      "指向默认导出的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.url 是指向当前模块文件的文件 URL。Node.js 代码常用 node:url 的 fileURLToPath 将它转换为路径。",
    "docUrl": "https://nodejs.org/api/esm.html",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 72,
    "type": "theoretical",
    "question": "动态 import() 返回什么？",
    "options": [
      "解决为模块命名空间对象的 Promise",
      "同步的模块对象",
      "指示文件是否存在的布尔值",
      "Node.js 流"
    ],
    "correctIndex": 0,
    "explanation": "动态 import 返回一个 Promise，它解决为已加载的模块命名空间对象。它可以条件式使用，也可以用在函数内部。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 73,
    "type": "theoretical",
    "question": "加载 CommonJS 模块时，require() 返回什么？",
    "options": [
      "module.exports 值",
      "总是默认导出",
      "指向模块的 Promise",
      "作为字符串的源代码"
    ],
    "correctIndex": 0,
    "explanation": "require 是同步的，返回 module.exports 上找到的值。ES 模块的默认导出不是同一种机制。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 74,
    "type": "theoretical",
    "question": "在 CommonJS 中将新对象赋给 exports 会有什么效果？",
    "options": [
      "它会自动替换 module.exports",
      "它抛出 TypeError",
      "它只改变本地 exports 变量，不改变导出的值",
      "它将文件转换为 ES 模块"
    ],
    "correctIndex": 2,
    "explanation": "exports 开始时引用 module.exports，但给 exports 赋值只是重新绑定本地变量。要替换导出的值，应给 module.exports 赋值。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 75,
    "type": "theoretical",
    "question": "Node.js 如何处理对同一个已解析 CommonJS 文件的重复 require 调用？",
    "options": [
      "它每次都重新执行该文件",
      "第一次调用后返回 undefined",
      "它在工作线程中创建新副本",
      "它返回缓存的 module.exports 对象"
    ],
    "correctIndex": 3,
    "explanation": "CommonJS 模块在第一次加载后按解析后的文件名缓存。后续 require 调用返回同一个 module.exports 值，除非缓存被改动。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 76,
    "type": "theoretical",
    "question": "哪个 package.json 字段传统上标识包的主要入口点？",
    "options": [
      "main",
      "start",
      "browser",
      "engines"
    ],
    "correctIndex": 0,
    "explanation": "main 字段在未使用 exports 时命名默认入口文件。现代包常用 exports 来定义公共入口点。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 77,
    "type": "theoretical",
    "question": "package.json 的 exports 字段提供什么？",
    "options": [
      "要安装的依赖列表",
      "编译器目标设置",
      "锁文件格式",
      "已定义的公共入口点以及对深度导入的限制"
    ],
    "correctIndex": 3,
    "explanation": "exports 字段控制包的消费者可以导入什么。即使文件在包中存在，未列入的路径也可能被阻止访问。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 78,
    "type": "theoretical",
    "question": "对于依赖范围 ^1.2.3，npm 语义化版本允许哪次更新？",
    "options": [
      "1.2.2",
      "2.0.0",
      "1.9.0",
      "0.9.0"
    ],
    "correctIndex": 2,
    "explanation": "主版本为 1 的脱字符号范围允许从 1.2.3 到不包含 2.0.0 的版本。它保持主版本固定，同时允许兼容的次版本和修补版本更新。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 79,
    "type": "theoretical",
    "question": "Node.js 如何解析像 require('left-pad') 这样的裸说明符？",
    "options": [
      "它在各层 node_modules 目录中搜索，并解析包入口点",
      "它总是只从当前文件读取",
      "它在运行时从 npm 下载该包",
      "它将其视为名为 left-pad 的内置模块"
    ],
    "correctIndex": 0,
    "explanation": "裸说明符通过从导入位置向上搜索 node_modules 目录来解析。包的元数据随后决定入口点或 exports 目标。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 80,
    "type": "theoretical",
    "question": "关于 Node.js 模块中的 globalThis，以下说法准确的是？",
    "options": [
      "它只在浏览器中可用",
      "它是 require 的别名",
      "它包含每个模块的所有顶层变量",
      "它引用全局对象，并提供对 setTimeout 等全局量的访问"
    ],
    "correctIndex": 3,
    "explanation": "globalThis 提供了一种在跨环境下统一访问全局对象的标准方式。CommonJS 和 ES 模块中的顶层声明保持模块作用域，不会成为全局属性。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 81,
    "type": "theoretical",
    "question": "在 Node.js 中，哪个标准标识符引用全局对象，并且也可在浏览器中使用？",
    "options": [
      "globalThis",
      "window",
      "self",
      "root"
    ],
    "correctIndex": 0,
    "explanation": "globalThis 是全局对象的标准名称，在 Node.js 和浏览器中都可用。Node.js 还提供了旧别名 global，而 window 和 self 是浏览器专有的。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 82,
    "type": "theoretical",
    "question": "注入 CommonJS 模块的哪对标识符用于暴露模块目录和文件路径？",
    "options": [
      "dirname 和 filename",
      "process.cwd() 和 process.argv",
      "__dirname 和 __filename",
      "module.dir 和 module.file"
    ],
    "correctIndex": 2,
    "explanation": "CommonJS 模块会收到本地全局量 __dirname 和 __filename，分别保存模块文件的目录和完整路径。ES 模块中没有它们，应改用 import.meta.url。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "globals",
      "commonjs"
    ]
  },
  {
    "id": 83,
    "type": "theoretical",
    "question": "运行 node app.js --port 3000 时，process.argv[1] 包含什么？",
    "options": [
      "Node.js 可执行文件路径",
      "app.js 路径",
      "字符串 --port",
      "数字 3000"
    ],
    "correctIndex": 1,
    "explanation": "process.argv[0] 是 Node.js 可执行文件路径，process.argv[1] 是正在运行的脚本路径。用户参数（如 --port）从 process.argv[2] 开始。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 84,
    "type": "theoretical",
    "question": "哪个 process 方法以指定退出码立即终止当前 Node.js 进程？",
    "options": [
      "process.quit(code)",
      "process.stop(code)",
      "process.kill(code)",
      "process.exit(code)"
    ],
    "correctIndex": 3,
    "explanation": "process.exit(code) 以给定的数字代码（默认为 0）立即结束进程。它可能截断尚未完成的异步工作，因此设置 process.exitCode 并让事件循环排空通常更安全。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 85,
    "type": "theoretical",
    "question": "当异常未经捕获地传播到事件循环时，会触发哪个 process 事件？",
    "options": [
      "uncaughtException",
      "unhandledRejection",
      "beforeExit",
      "warning"
    ],
    "correctIndex": 0,
    "explanation": "当同步调用栈中的任何地方都没有捕获异常时，会发出 uncaughtException 事件。它是用于清理和记录的最后手段挂钩，之后通常应重启进程。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "error-handling"
    ]
  },
  {
    "id": 86,
    "type": "theoretical",
    "question": "如何在 Node.js 程序内部读取环境变量？",
    "options": [
      "通过全局 env 对象",
      "通过 process.config.env",
      "通过 process.env，以字符串属性形式",
      "通过 require 一个 env 模块"
    ],
    "correctIndex": 2,
    "explanation": "process.env 以键值对形式保存环境变量，且所有值都是字符串。读取或设置 process.env.PORT 等属性会影响当前进程及其生成的子进程。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 87,
    "type": "theoretical",
    "question": "在 Node.js 应用中使用 NODE_ENV 环境变量的常见约定是什么？",
    "options": [
      "它在运行时设置 Node.js 版本",
      "它指示执行环境，例如开发或生产",
      "它强制停止事件循环",
      "它直接配置垃圾回收器"
    ],
    "correctIndex": 1,
    "explanation": "NODE_ENV 是一种约定而非 Node.js 内置功能，用于表明运行时环境，如开发、测试或生产。库和框架会读取它来调整日志、缓存及其他行为。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 88,
    "type": "theoretical",
    "question": "在 Node.js 中，console.log 和 console.error 默认分别写入哪种流？",
    "options": [
      "console.log 写入 stdout，console.error 写入 stderr",
      "两者都写入 stdout",
      "console.log 写入 stderr，console.error 写入 stdout",
      "两者都写入 stderr"
    ],
    "correctIndex": 0,
    "explanation": "console.log 写入标准输出，console.error 写入标准错误。这种分离使 shell 和日志工具可以独立路由普通输出和诊断信息。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 89,
    "type": "theoretical",
    "question": "哪对 console 方法可以测量并打印操作耗时？",
    "options": [
      "console.start(label) 和 console.stop(label)",
      "console.begin(label) 和 console.finish(label)",
      "console.timer(label) 和 console.timerEnd(label)",
      "console.time(label) 和 console.timeEnd(label)"
    ],
    "correctIndex": 3,
    "explanation": "console.time(label) 启动命名计时器，console.timeEnd(label) 停止它并打印耗时。标签必须匹配，多个计时器可以用不同标签同时运行。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "debugging"
    ]
  },
  {
    "id": 90,
    "type": "theoretical",
    "question": "在脚本顶层，setTimeout(fn, 0) 与 setImmediate(fn) 相比，以下哪项描述最准确？",
    "options": [
      "它们总是以固定顺序执行",
      "setTimeout 保证先运行",
      "从主模块调度时，它们的相对顺序不保证",
      "setImmediate 是延迟为零的 setTimeout 的同义词"
    ],
    "correctIndex": 2,
    "explanation": "在顶层，零延迟 setTimeout 与 setImmediate 回调的顺序不确定，不同运行可能不同。但在 I/O 回调内部，setImmediate 总是先于零延迟定时器运行。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 91,
    "type": "theoretical",
    "question": "哪个函数取消先前用 setInterval 创建的定时器？",
    "options": [
      "cancelInterval(timer)",
      "clearInterval(timer)",
      "stopInterval(timer)",
      "仅 clearTimeout(timer)"
    ],
    "correctIndex": 1,
    "explanation": "clearInterval(timer) 停止 setInterval 返回的重复定时器。内部而言 clearTimeout 与 clearInterval 可以互换，但使用匹配的函数能更清楚地表达意图。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 92,
    "type": "theoretical",
    "question": "Node.js 的 timers/promises 模块提供什么？",
    "options": [
      "阻塞线程的同步休眠函数",
      "暂停事件循环的方法",
      "自动取消所有定时器",
      "setTimeout、setInterval 和 setImmediate 的基于 Promise 的版本"
    ],
    "correctIndex": 3,
    "explanation": "timers/promises 模块导出 Promise 版本，例如 setTimeout、setInterval、setImmediate 和 setIdle。返回的 Promise 可以被 await，底层定时器支持 ref 和 unref。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 93,
    "type": "theoretical",
    "question": "以下哪一序列按顺序正确列出了 Node.js 事件循环的主要阶段？",
    "options": [
      "timers、pending callbacks、poll、check、close callbacks",
      "poll、timers、check、microtasks、close",
      "check、timers、poll、pending callbacks、close",
      "timers、check、poll、pending callbacks、close callbacks"
    ],
    "correctIndex": 0,
    "explanation": "每轮事件循环依次运行 timers，然后 pending callbacks，然后 poll，然后 check，最后是 close callbacks。process.nextTick 和已解决 Promise 的微任务会在各阶段之间以及各回调之间排空。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 94,
    "type": "theoretical",
    "question": "process.nextTick 与 queueMicrotask 在 Node.js 中的关键区别是什么？",
    "options": [
      "nextTick 在定时器之后运行，而 queueMicrotask 在它们之前运行",
      "queueMicrotask 是同步的，而 nextTick 是异步的",
      "nextTick 回调先于 Promise 微任务运行，并且 nextTick 递归可能使事件循环饿死",
      "它们只是名称不同，完全相同"
    ],
    "correctIndex": 2,
    "explanation": "nextTick 队列在 Promise 微任务队列之前排空，递归调度 nextTick 回调可能阻止事件循环前进。queueMicrotask 与 Promise 回调共用同一个微任务队列。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 95,
    "type": "theoretical",
    "question": "libuv 线程池在 Node.js 中起什么作用？",
    "options": [
      "它并行执行所有 JavaScript 回调",
      "它分担文件系统工作和 DNS 查询等操作，使事件循环保持空闲",
      "它在事件循环之前调度定时器",
      "它只在后台线程上进行垃圾回收"
    ],
    "correctIndex": 1,
    "explanation": "libuv 使用工作线程池处理无法在操作系统层面非阻塞完成的操作，例如许多文件系统调用和 DNS 解析。JavaScript 回调仍在单一主事件循环线程上运行。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv"
    ]
  },
  {
    "id": 96,
    "type": "theoretical",
    "question": "为什么同步的 CPU 密集循环会阻塞 Node.js 服务器处理其他请求？",
    "options": [
      "因为每个请求都有自己的线程且必须等待",
      "因为 libuv 在计算期间禁用线程池",
      "因为服务器空闲时定时器停止触发",
      "因为 Node.js 在单个主线程上运行 JavaScript，在当前任务结束前不能切换"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript 回调在单个主线程上执行，因此长时间的同步计算会占用该线程，阻止事件循环排空其他回调。CPU 密集型工作通常转移到工作线程或子进程。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "event-loop"
    ]
  },
  {
    "id": 97,
    "type": "theoretical",
    "question": "哪个 Node.js API 实现了用于分发和监听事件的 EventTarget 接口？",
    "options": [
      "全局作用域中的 EventTarget",
      "仅 events.EventEmitter",
      "stream.Readable",
      "util.types"
    ],
    "correctIndex": 0,
    "explanation": "Node.js 提供了与浏览器 API 兼容的全局 EventTarget，AbortSignal 等核心对象也实现了它。EventEmitter 是较早的 Node 专有事件 API，属于不同的接口。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 98,
    "type": "theoretical",
    "question": "在 Node.js 中使用 EventTarget 时，向 addEventListener 传递 { once: true } 有什么作用？",
    "options": [
      "立即发出一个事件",
      "移除某事件的所有监听器",
      "添加一个在第一次调用后被移除的监听器",
      "将发射器转换为流"
    ],
    "correctIndex": 2,
    "explanation": "once 选项注册的监听器最多触发一次，之后自动移除。EventEmitter 通过其 once 方法提供相同行为。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 99,
    "type": "theoretical",
    "question": "哪个 EventEmitter 方法注册一个在命名事件每次发出时都运行的监听器？",
    "options": [
      "emitter.listen(fn)",
      "emitter.on(event, fn)",
      "emitter.subscribe(fn)",
      "emitter.add(fn)"
    ],
    "correctIndex": 1,
    "explanation": "emitter.on 为事件名注册持久监听器，emitter.emit 则同步调用所有已注册监听器。once 方法注册的监听器在一次调用后被移除。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 100,
    "type": "theoretical",
    "question": "在 Node.js 中调用 EventEmitter.emit 会返回什么？",
    "options": [
      "Promise",
      "最后一个监听器的返回值",
      "总是 undefined",
      "指示该事件是否有监听器的布尔值"
    ],
    "correctIndex": 3,
    "explanation": "emit 若至少有一个监听器为该事件注册则返回 true，否则返回 false。监听器的返回值会被忽略，监听器本身按注册顺序同步调用。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "当 EventEmitter 在没有注册错误监听器的情况下发出 error 事件时会发生什么？",
    "options": [
      "抛出异常",
      "被静默忽略",
      "稍后再发出一次",
      "写入 stdout"
    ],
    "correctIndex": 0,
    "explanation": "error 事件很特殊：在没有注册监听器的情况下发出它会抛出未捕获异常。因此，当发射器可能失败时，必须注册错误监听器。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "emitter.setMaxListeners(n) 在 Node.js 中的用途是什么？",
    "options": [
      "它限制不同事件名的数量",
      "它限制每秒的发出次数",
      "它调整单个事件监听器过多时的警告阈值",
      "它移除重复的监听器"
    ],
    "correctIndex": 2,
    "explanation": "EventEmitter 默认在单个事件附加超过十个监听器时发出警告，因为这通常表明存在泄漏。setMaxListeners 会为某个发射器调高或调低该警告阈值。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "AsyncLocalStorage 在 Node.js 中主要用于什么？",
    "options": [
      "将数据存储在文件系统中",
      "在不显式传递的情况下跨异步调用携带上下文",
      "创建工作线程",
      "将对象序列化为 JSON"
    ],
    "correctIndex": 1,
    "explanation": "AsyncLocalStorage 存储跟随异步执行链（穿过回调和 Promise）传播的上下文。它常用于请求标识符和链路追踪，无需把值层层传递给每个函数。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "async_hooks 模块允许你在 Node.js 中观察什么？",
    "options": [
      "仅定时器时长",
      "HTTP 状态码",
      "每个函数的内存分配",
      "异步资源的生命周期及其触发关系"
    ],
    "correctIndex": 3,
    "explanation": "async_hooks 提供了 init、before、after 和 destroy 等钩子，它们在异步资源的生命周期中触发。每个资源都会记录触发它的资源的 asyncId。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "vm.runInNewContext 在 Node.js 中做什么？",
    "options": [
      "在新创建的 V8 上下文中编译并运行代码",
      "仅在当前全局上下文中运行代码",
      "启动一个新的 Node.js 进程",
      "创建一个工作线程"
    ],
    "correctIndex": 0,
    "explanation": "vm.runInNewContext 编译脚本并在拥有自己全局对象的新 V8 上下文中执行它。可选的沙箱对象提供该上下文可见的全局量。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "关于 Node.js vm 上下文，以下说法准确的是？",
    "options": [
      "它们是对不可信代码的强安全边界",
      "它们不能访问任何 JavaScript 内置类型",
      "它们提供隔离，但不是针对不可信代码的安全沙箱",
      "它们总是在单独的操作系统进程中运行"
    ],
    "correctIndex": 2,
    "explanation": "vm 模块隔离执行上下文，但明确不是针对恶意代码的安全机制。不可信代码应改在权限受限的单独进程中运行。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "在 Node.js REPL 中，特殊变量 _ 保存什么？",
    "options": [
      "当前工作目录",
      "上一个已求值表达式的结果",
      "process 对象",
      "空字符串"
    ],
    "correctIndex": 1,
    "explanation": "REPL 会将最近表达式的结果赋给下划线变量。显式给它赋值会禁用该会话中的这一特殊行为。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "哪个 REPL 点命令打印可用点命令的列表？",
    "options": [
      ".exit",
      ".clear",
      ".save",
      ".help"
    ],
    "correctIndex": 3,
    "explanation": "在 Node.js REPL 中输入 .help 会列出可用的点命令。其他命令包括用于离开 REPL 的 .exit 和用于重置上下文的 .clear。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "util.promisify 在 Node.js 中转换什么？",
    "options": [
      "将错误优先回调风格的函数转变为返回 Promise 的函数",
      "将 Promise 转变为回调",
      "将流转变为 Buffer",
      "将 JSON 字符串转变为对象"
    ],
    "correctIndex": 0,
    "explanation": "util.promisify 包装一个以错误优先回调为最后一个参数的函数，使它改为返回 Promise。拒绝时携带的错误就是原本会作为回调第一个参数传递的错误。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "util.inspect 在 Node.js 中主要用于什么？",
    "options": [
      "解析 JSON 输入",
      "按标识比较对象",
      "为调试创建对象的可读字符串表示",
      "测量耗时"
    ],
    "correctIndex": 2,
    "explanation": "util.inspect 返回值的字符串表示，可配置深度、颜色和循环引用处理。console.log 在格式化对象时内部使用它。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "util.format 在 Node.js 中返回什么？",
    "options": [
      "Buffer",
      "使用类 printf 占位符的格式化字符串",
      "Promise",
      "解析后的 JSON 对象"
    ],
    "correctIndex": 1,
    "explanation": "util.format 通过将 %s 和 %d 等占位符替换为传入的参数来构建字符串。多余的参数会追加到结果字符串之后。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "util.debuglog(name) 提供什么？",
    "options": [
      "总是写入 stdout 的函数",
      "调试器断点辅助",
      "HTTP 调试端点",
      "仅当 NODE_DEBUG 包含 name 时才写入 stderr 的函数"
    ],
    "correctIndex": 3,
    "explanation": "util.debuglog 返回一个日志记录函数，仅当 NODE_DEBUG 环境变量包含给定分区名时才活动。非活动调用变成空操作，开销极小。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "util.types 模块在 Node.js 中提供什么？",
    "options": [
      "用于内部 V8 类型（如 isDate 和 isPromise）的判定函数",
      "将值转换为字符串的辅助函数",
      "JSON 模式验证器",
      "TypeScript 编译器"
    ],
    "correctIndex": 0,
    "explanation": "util.types 暴露了识别内部 V8 对象类型的判定函数，例如 isDate、isPromise 和 isMap。当 instanceof 无法可靠检测某种值类型时，它们会很有用。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "传入 Promise 数组时，Promise.all 做什么？",
    "options": [
      "任一 Promise 解决时它就立即解决",
      "它按顺序运行这些 Promise",
      "全部解决时它以值的数组解决，任一被拒绝时它被拒绝",
      "它忽略被拒绝的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all 一起启动这些 Promise，每个都 fulfilled 后按输入顺序以结果数组 fulfilled。若任一 Promise 被拒绝，组合 Promise 就以该原因被拒绝。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "在 JavaScript 中，async 函数总是返回什么？",
    "options": [
      "同步值",
      "Promise",
      "回调函数",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "async 函数总是返回 Promise，即使它返回普通值或什么都不返回。返回的 Promise 会解决为函数结果，若函数抛出则被拒绝。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "关于 ES 模块导入，以下说法正确的是？",
    "options": [
      "导入是在调用时求值的复制值",
      "import 只在 CommonJS 文件中有效",
      "模块从不提升声明",
      "导入绑定是实时的，并且导入会被提升"
    ],
    "correctIndex": 3,
    "explanation": "ES 模块导入会被提升，并创建能反映导出模块后续变化的实时绑定。这与 CommonJS 不同，后者中 require 读取的是加载时导出的对象快照。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "在 Node.js 中多次 require 同一模块时会发生什么？",
    "options": [
      "它只加载一次，后续调用返回缓存的导出",
      "它每次调用都被重新执行",
      "它抛出错误",
      "它每次调用都创建单独实例"
    ],
    "correctIndex": 0,
    "explanation": "Node.js 按解析后的文件名缓存已加载的 CommonJS 模块，因此后续 require 调用返回同一个导出对象而不重跑模块体。删除缓存项才能强制重新执行。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "哪个方法将 JavaScript 对象转换为 JSON 字符串？",
    "options": [
      "JSON.parse",
      "Object.toJSON",
      "JSON.stringify",
      "JSON.convert"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify 将值序列化为 JSON 字符串，JSON.parse 执行相反的操作。函数和 undefined 属性会从序列化输出中省略。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "JavaScript 中哪个子句捕获 try 块内抛出的错误？",
    "options": [
      "finally",
      "catch",
      "then",
      "except"
    ],
    "correctIndex": 1,
    "explanation": "当 try 块中发生异常时，catch 子句接收抛出的值并运行。finally 子句随后运行，无论是否抛出错误。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Node.js 错误优先回调的约定参数顺序是什么？",
    "options": [
      "callback(result, error)",
      "callback(error)",
      "callback(success, result)",
      "callback(error, result)"
    ],
    "correctIndex": 3,
    "explanation": "按照约定，回调的第一个参数是错误或 null，后面的参数携带结果。这种模式使核心 API 能一致地报告失败，而不会异步抛出异常。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "哪一列表列出了 Node.js 的四种主要流类型？",
    "options": [
      "Readable、Writable、Duplex、Transform",
      "Input、Output、Error、Debug",
      "Sync、Async、Buffered、Unbuffered",
      "File、Network、Memory、Console"
    ],
    "correctIndex": 0,
    "explanation": "Node.js 定义了用于读取的 Readable 流、用于写入的 Writable 流、兼顾两者的 Duplex 流，以及数据流经时会对其进行修改的 Transform 流。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "什么是 Node.js Buffer？",
    "options": [
      "JSON 解析器",
      "Promise 队列",
      "在 V8 堆外分配的固定大小原始二进制数据缓冲区",
      "一种 HTTP 头"
    ],
    "correctIndex": 2,
    "explanation": "Buffer 表示固定长度的字节序列，由 V8 堆外分配的内存支持。它用于文件内容和网络负载等二进制数据。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "fs/promises 模块在 Node.js 中提供什么？",
    "options": [
      "仅同步文件 API",
      "文件系统方法的基于 Promise 的版本",
      "仅监听（watch）的 API",
      "仅包含流"
    ],
    "correctIndex": 1,
    "explanation": "fs/promises 模块暴露返回 Promise 而不是接受回调的文件系统方法。它们与 async 和 await 集成，并在文件系统错误时被拒绝。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "promises"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "哪个 path 方法在规范化分隔符的同时拼接路径片段？",
    "options": [
      "path.basename",
      "path.parse",
      "path.resolve",
      "path.join"
    ],
    "correctIndex": 3,
    "explanation": "path.join 拼接路径片段并将它们规范化为单一路径。path.resolve 也会规范化，但总是基于当前工作目录产生绝对路径。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "哪个 http 模块函数在 Node.js 中创建 HTTP 服务器？",
    "options": [
      "http.createServer",
      "http.createClient",
      "http.listen",
      "http.newServer"
    ],
    "correctIndex": 0,
    "explanation": "http.createServer 接受请求监听器并返回 http.Server 实例。服务器在调用其 listen 方法后开始接受连接。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "哪个 crypto 函数生成密码学随机的 RFC 4122 UUID？",
    "options": [
      "crypto.createHash",
      "crypto.randomBytes",
      "crypto.randomUUID",
      "crypto.uuid"
    ],
    "correctIndex": 2,
    "explanation": "crypto.randomUUID 返回由密码学随机数生成器生成的随机第 4 版 UUID。crypto.randomBytes 返回原始随机字节，需要手动格式化才能形成 UUID。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "os 模块在 Node.js 中提供什么？",
    "options": [
      "HTTP 路由辅助函数",
      "与操作系统相关的实用工具和信息",
      "DOM 操作 API",
      "图像处理函数"
    ],
    "correctIndex": 1,
    "explanation": "os 模块暴露平台、架构、CPU 详细信息、可用内存和临时目录路径等信息。它不提供 Web 或 DOM 功能。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "child_process.spawn 与 child_process.exec 的一个关键区别是什么？",
    "options": [
      "spawn 返回缓冲输出，而 exec 流式输出",
      "exec 只能运行 shell 内置命令",
      "spawn 是同步的，而 exec 是异步的",
      "spawn 通过事件流式输出，而 exec 缓冲输出并将其传给回调"
    ],
    "correctIndex": 3,
    "explanation": "spawn 启动进程，并将其 stdout 和 stderr 暴露为流以便增量处理。exec 缓冲全部输出，待命令结束后将其交给回调。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "工作线程默认如何与主线程通信？",
    "options": [
      "通过 postMessage 和 MessagePort 的消息传递，可选使用 SharedArrayBuffer",
      "直接共享所有变量",
      "通过全局变量",
      "它们完全无法通信"
    ],
    "correctIndex": 0,
    "explanation": "工作线程具有独立的 V8 隔离区，通过 MessagePort 通道使用 postMessage 交换数据。当两个线程都需要访问同一共享内存时，可使用 SharedArrayBuffer。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "哪个 V8 堆空间保存新分配的短生命周期对象？",
    "options": [
      "Old space",
      "Code space",
      "Young generation，也称为 new space",
      "Large object space"
    ],
    "correctIndex": 2,
    "explanation": "新对象在年轻代中分配，该区域的频繁小回收能廉价地回收短生命周期值。存活足够多轮回收的对象会被提升到 old space。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "关于 Promise，以下哪项说法正确？",
    "options": [
      "Promise 创建后总是立即被解决。",
      "Promise 只能表示同步工作。",
      "Promise 必须恰好有两个 then 处理程序。",
      "Promise 从 pending 开始，只能定型一次，为 fulfilled 或 rejected。"
    ],
    "correctIndex": 3,
    "explanation": "Promise 从 pending 状态开始，只会变为 fulfilled 或 rejected 一次。定型之后，其状态不会再改变。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "当传入 Promise.all 的任意输入 Promise 被拒绝时，会发生什么？",
    "options": [
      "返回的 Promise 以该拒绝原因被拒绝。",
      "返回的 Promise 等待所有其他 Promise fulfilled。",
      "返回的 Promise 以只包含 fulfilled 值的数组 fulfilled。",
      "被拒绝的输入 Promise 会自动重试。"
    ],
    "correctIndex": 0,
    "explanation": "只要有一个输入 Promise 被拒绝，Promise.all 就会被拒绝。其他操作可能继续进行，但组合 Promise 不会等待它们。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Promise.prototype.finally 的主要用途是什么？",
    "options": [
      "将拒绝替换为 fulfilled。",
      "仅当 Promise 被拒绝时运行清理。",
      "创建一个永不定型的 Promise。",
      "在 Promise 定型后运行回调，且不改变定型值。"
    ],
    "correctIndex": 3,
    "explanation": "无论何种定型方式，finally 都会运行。从回调返回普通值会保留原始 fulfilled 值或拒绝原因。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "在 async 函数中，当被 await 的 Promise 被拒绝时会发生什么？",
    "options": [
      "拒绝被转换成已解决的 undefined 值。",
      "拒绝在 await 表达式处抛出，可用 try 和 catch 捕获。",
      "函数跳过 await 表达式后的代码继续运行。",
      "事件循环停止，直到进程重启。"
    ],
    "correctIndex": 1,
    "explanation": "await 会解包 fulfilled 的 Promise 值，或将拒绝原因抛入 async 函数。包围它的 try 和 catch 可以处理该被抛出的原因。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "async 函数抛出异常（而不是返回值）时会返回什么？",
    "options": [
      "异常会同步传播给调用方",
      "一个以抛出的值为拒绝原因的 promise",
      "undefined，错误被忽略",
      "只有当函数还 await 了某些东西时才返回被拒绝的 promise"
    ],
    "correctIndex": 1,
    "explanation": "async 函数总是返回一个 promise。在其中抛出异常不会同步传播：返回的 promise 会以抛出的值为拒绝原因被拒绝，调用方可用 try/catch 里的 await 或 .catch() 处理。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Node.js 错误优先回调约定将回调的第一个参数用于什么？",
    "options": [
      "仅操作结果。",
      "超时时长。",
      "错误值，没有错误时为 null。",
      "事件循环阶段。"
    ],
    "correctIndex": 2,
    "explanation": "Node 核心回调通常将错误作为第一个参数传递。成功的回调通常在此处传 null，在后面的参数中提供结果。",
    "docUrl": "https://nodejs.org/api/errors.html",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Node.js 代码中常被称为回调地狱的是哪个问题？",
    "options": [
      "异步程序中回调太少。",
      "恰好被调用一次的回调。",
      "返回 Promise 的同步函数。",
      "使控制流难以阅读的深度嵌套回调。"
    ],
    "correctIndex": 3,
    "explanation": "回调地狱指的是深度嵌套的异步回调，往往伴随重复的错误检查。Promise 和 async 函数能将这种结构扁平化。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "哪种调度方法在当前操作完成后、setTimeout 定时器之前运行其回调？",
    "options": [
      "setImmediate",
      "process.nextTick",
      "setInterval",
      "fs.readFile"
    ],
    "correctIndex": 1,
    "explanation": "process.nextTick 回调在当前 JavaScript 调用栈展开之后、事件循环转到定时器之前运行。过度使用可能使 I/O 饿死。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "哪一列表按顺序对应 Node.js 事件循环的主要阶段？",
    "options": [
      "Timers、pending callbacks、poll、check、close callbacks。",
      "Poll、timers、microtasks、close callbacks、check。",
      "Check、timers、pending callbacks、poll、microtasks。",
      "Microtasks、timers、check、poll、pending callbacks。"
    ],
    "correctIndex": 0,
    "explanation": "一轮循环依次处理 timers，然后 pending callbacks，然后 poll，然后 check，最后是 close callbacks。微任务和 nextTick 回调会在各回调之间排空。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "在 I/O 回调内部，哪个 API 为事件循环的 check 阶段调度工作？",
    "options": [
      "setImmediate",
      "延迟 0 的 setTimeout",
      "process.nextTick",
      "Promise.resolve"
    ],
    "correctIndex": 0,
    "explanation": "setImmediate 回调在 poll 阶段之后、check 阶段运行。在 I/O 回调内部，它通常先于延迟为零的 setTimeout 运行。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "setInterval 在 Node.js 中返回什么？",
    "options": [
      "总是为 1 的整数标识符。",
      "每次 tick 都解决的 Promise。",
      "EventEmitter 实例。",
      "可传给 clearInterval 的 Timeout 对象。"
    ],
    "correctIndex": 3,
    "explanation": "setInterval 返回 Timeout 对象。将该对象传给 clearInterval 可取消定时的后续执行。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "哪个 EventEmitter 方法添加一个在第一次调用后被移除的监听器？",
    "options": [
      "addListener",
      "once",
      "on",
      "emit"
    ],
    "correctIndex": 1,
    "explanation": "once 注册的监听器对该事件至多运行一次。运行之后，发射器会将其从监听器数组中移除。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "EventEmitter.emit 默认如何调用监听器？",
    "options": [
      "在新的工作线程中异步调用。",
      "按监听器注册顺序同步调用。",
      "仅在下一个 timers 阶段之后调用。",
      "为避免饿死而随机排序调用。"
    ],
    "correctIndex": 1,
    "explanation": "emit 按注册顺序同步调用监听器。因此长时间运行的监听器会延迟当前调用栈和事件循环。",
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
    "question": "当 EventEmitter 发出 \"error\" 而没有注册的错误监听器时会发生什么？",
    "options": [
      "该事件被静默忽略。",
      "发射器会重试该事件。",
      "抛出 Error，若无人处理可能导致进程崩溃。",
      "监听器数组被清空。"
    ],
    "correctIndex": 2,
    "explanation": "\"error\" 事件在 Node.js 中很特殊。若没有监听器处理它，错误会被抛出。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "哪项描述了流动模式下的 Readable 流？",
    "options": [
      "数据只能在调用 pause 后通过 read 获取。",
      "该流永远无法暂停。",
      "该流自动写入套接字。",
      "消费者附加后数据立即通过 data 事件发出。"
    ],
    "correctIndex": 3,
    "explanation": "在流动模式下，Readable 向消费者发出 data 事件。在暂停模式下，数据用 read 或异步迭代器显式读取。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "当 write 返回 false 时，可写流的消费者应该怎么做？",
    "options": [
      "暂停产生数据，等待 drain 事件后再继续写入。",
      "在紧循环中立即再次调用 write。",
      "忽略该值，因为它只报告格式。",
      "销毁进程。"
    ],
    "correctIndex": 0,
    "explanation": "内部缓冲区达到其 highWaterMark 时，write 返回 false。生产者通过等待 drain 来尊重背压，然后再继续。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "event-loop"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "为什么 stream.pipeline 比手动拼接多个流更受青睐？",
    "options": [
      "当某个流失败或完成时，它转发错误并清理各个流。",
      "它将每个流转换为 Promise 对象。",
      "它为更快传输而禁用背压。",
      "它只适用于 HTTP 响应。"
    ],
    "correctIndex": 0,
    "explanation": "pipeline 连接多个流，并处理错误传播和清理。手动 pipe 链需要额外工作避免出现泄漏或半关闭的流。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "error-handling"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Node.js Buffer 主要用于什么？",
    "options": [
      "表示固定长度的字节序列。",
      "存储带自动序列化的 JSON 对象。",
      "创建 CSS 样式表。",
      "调度异步回调。"
    ],
    "correctIndex": 0,
    "explanation": "Buffer 在常规 JavaScript 字符串模型之外保存原始字节数据。它适用于文件、网络和二进制协议数据。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Buffer.from(string, encoding) 创建什么？",
    "options": [
      "包含十进制位数字节的字符串。",
      "解决为可写流的 Promise。",
      "包含该字符串编码字节的 Buffer。",
      "整个进程内存的深克隆。"
    ],
    "correctIndex": 2,
    "explanation": "Buffer.from 使用所要求的字符编码（例如 utf8）对给定字符串编码。对于字符串，它将编码后的字节复制到新的 Buffer 中。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "为什么 try 和 catch 块可能捕获不到定时器回调内部抛出的错误？",
    "options": [
      "回调稍后运行，此时包围它的同步 try 和 catch 已经结束。",
      "定时器从不抛出错误。",
      "Node.js 不允许回调内部抛异常。",
      "try 和 catch 只适用于 Promise。"
    ],
    "correctIndex": 0,
    "explanation": "try 和 catch 捕获其同步块运行期间抛出的异常。定时器回调在之后的一轮事件循环中执行，因此需要自己的错误处理。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 151,
    "type": "theoretical",
    "question": "为什么不能用进程级 uncaughtException 处理程序代替正确的错误处理？",
    "options": [
      "它只能捕获语法错误。",
      "意外异常之后进程可能处于不一致状态。",
      "它在每个回调之前运行。",
      "它会自动重试失败的操作。"
    ],
    "correctIndex": 1,
    "explanation": "未捕获异常意味着正常控制流被中断。在此之后继续运行可能留下部分更新的状态，因此首选的响应是记录日志并干净重启。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 152,
    "type": "theoretical",
    "question": "Node.js async_hooks 模块的主要用途是什么？",
    "options": [
      "创建额外的事件循环阶段。",
      "跟踪异步资源的生命周期，并将回调与其发起者关联。",
      "加密所有异步调用。",
      "用回调替换 Promise。"
    ],
    "correctIndex": 1,
    "explanation": "async_hooks 为异步资源提供 init、before、after 和 destroy 等钩子。它帮助诊断工具跨异步操作追踪上下文。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "debugging"
    ]
  },
  {
    "id": 153,
    "type": "theoretical",
    "question": "AsyncHook 的 init 钩子何时被调用？",
    "options": [
      "仅在进程退出时。",
      "当 Promise 被垃圾回收时。",
      "当异步资源被创建时。",
      "仅对同步函数调用。"
    ],
    "correctIndex": 2,
    "explanation": "创建新的异步资源（例如定时器或套接字操作）时运行 init。其他钩子报告回调执行和资源销毁。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "event-loop"
    ]
  },
  {
    "id": 154,
    "type": "theoretical",
    "question": "哪项描述了 Transform 流？",
    "options": [
      "它只实现可读接口。",
      "它只实现可写接口。",
      "它是一种双工流，可在数据从可写侧流向可读侧时对其进行修改。",
      "它总是先将全部输入保存在内存中，然后才输出。"
    ],
    "correctIndex": 2,
    "explanation": "Transform 流同时实现 Readable 和 Writable。其 transform 函数处理数据块并将输出推送到可读侧。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 155,
    "type": "theoretical",
    "question": "Promise.race 对多个 Promise 做什么？",
    "options": [
      "等待每个 Promise 都 fulfilled。",
      "以最先定型的 Promise 定型，无论 fulfilled 还是 rejected。",
      "总是解决为第一个 fulfilled 值，并忽略较早的拒绝。",
      "为每个 Promise 创建新定时器。"
    ],
    "correctIndex": 1,
    "explanation": "Promise.race 采纳其输入中最先发生的定型。若最早的定型是拒绝，返回的 Promise 就被拒绝。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers"
    ]
  },
  {
    "id": 156,
    "type": "theoretical",
    "question": "哪种模式并发启动多个独立的异步操作？",
    "options": [
      "先创建所有 Promise，然后对它们 await Promise.all。",
      "在循环中逐一 await 每个 Promise。",
      "只使用嵌套的 setTimeout 调用。",
      "在创建任何 Promise 之前就返回。"
    ],
    "correctIndex": 0,
    "explanation": "先调用这些 async 函数即可启动其工作。随后 await Promise.all 会等待所有已启动操作完成，而不会将其串行化。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 157,
    "type": "theoretical",
    "question": "Promise 回调微任务在 Node.js 中何时运行？",
    "options": [
      "仅在进程启动时。",
      "每个 timers 阶段恰好一次。",
      "仅在所有套接字关闭之后。",
      "在当前 JavaScript 调用栈清空之后、下一个宏任务继续之前。"
    ],
    "correctIndex": 3,
    "explanation": "Promise 回调在微任务队列中运行。当前操作完成后、继续后面的事件循环工作之前，Node 会排空该队列。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 158,
    "type": "theoretical",
    "question": "setTimeout 的 delay 参数保证什么？",
    "options": [
      "回调恰好在该毫秒时刻运行。",
      "回调在一个单独进程中运行。",
      "回调不会早于大约该延迟运行，但事件循环繁忙时可能更晚运行。",
      "回调在 setTimeout 返回之前同步运行。"
    ],
    "correctIndex": 2,
    "explanation": "定时器指定的是最小延迟而非精确执行时间。阻塞的 JavaScript 或其他排队工作都可能延迟回调。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 159,
    "type": "theoretical",
    "question": "Buffer.alloc 与 Buffer.allocUnsafe 有什么区别？",
    "options": [
      "alloc 将缓冲区清零填充，而 allocUnsafe 可能包含旧内存内容。",
      "alloc 从字符串创建，而 allocUnsafe 只从数字创建。",
      "alloc 是异步的，而 allocUnsafe 是同步的。",
      "alloc 可自动增长，而 allocUnsafe 不能。"
    ],
    "correctIndex": 0,
    "explanation": "Buffer.alloc 将内存初始化为零。Buffer.allocUnsafe 为速度跳过初始化，因此调用者必须在使用前覆盖该缓冲区。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "security"
    ]
  },
  {
    "id": 160,
    "type": "theoretical",
    "question": "fs.readFile 回调的通常第一个参数是什么？",
    "options": [
      "文件内容。",
      "写入的字节数。",
      "文件路径。",
      "错误值，成功时为 null。"
    ],
    "correctIndex": 3,
    "explanation": "fs.readFile 遵循错误优先回调模式。没有错误时，第二个参数包含文件数据。",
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
    "question": "highWaterMark 在 Node.js 流中控制什么？",
    "options": [
      "流上的监听器最大数量。",
      "事件循环阶段的数量。",
      "在所有情况下 Buffer 对象的最大大小。",
      "用于发出背压信号的缓冲区阈值。"
    ],
    "correctIndex": 3,
    "explanation": "highWaterMark 是可读流和可写流的内部缓冲区目标值。达到它时，write 可能返回 false，或者可读缓冲受到限制。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 162,
    "type": "theoretical",
    "question": "unhandledRejection 事件指示什么？",
    "options": [
      "一个 Promise 被拒绝了，但在事件循环报告之前没有拒绝处理程序。",
      "回调被调用了两次。",
      "流达到了其 highWaterMark。",
      "定时器在触发前被清除。"
    ],
    "correctIndex": 0,
    "explanation": "一轮结束时若被拒绝的 Promise 没有附上处理程序，Node 会发出 unhandledRejection。对它的处理可记录或报告失败，但单个 Promise 仍应妥善处理。",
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
    "question": "哪个 Promise 组合器等待每个输入 Promise，并报告每个结果？",
    "options": [
      "Promise.allSettled",
      "Promise.all",
      "Promise.race",
      "Promise.any"
    ],
    "correctIndex": 0,
    "explanation": "Promise.allSettled 等待所有输入定型，并为每个输入返回 status 以及 value 或 reason。它不会因拒绝而短路。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 164,
    "type": "theoretical",
    "question": "await 会阻塞 Node.js 事件循环吗？",
    "options": [
      "会，它停止所有其他 JavaScript 直到被 await 的 Promise 定型。",
      "仅在 await 被拒绝的 Promise 时会。",
      "不会，它只暂停当前 async 函数，让其他工作继续。",
      "仅在 CommonJS 模块中会。"
    ],
    "correctIndex": 2,
    "explanation": "await 暂停 async 函数，同时将控制权返回给调用者。在 await 的操作 pending 期间，事件循环可运行其他回调。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 165,
    "type": "theoretical",
    "question": "哪个方法是 EventEmitter 上 removeListener 的别名？",
    "options": [
      "detach",
      "delete",
      "off",
      "unsubscribe"
    ],
    "correctIndex": 2,
    "explanation": "EventEmitter.off 被添加为 removeListener 的别名。两者都会移除先前为某个事件注册的监听器。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 166,
    "type": "theoretical",
    "question": "对可读流使用异步迭代器提供什么？",
    "options": [
      "迭代开始前创建好全部数据块的同步数组。",
      "永不解决的 Promise。",
      "通过 await 一次提供一个数据块，并具有背压感知。",
      "仅事件名列表。"
    ],
    "correctIndex": 2,
    "explanation": "可读流实现了异步迭代，使 for await 循环能顺序消费数据块。这种风格将流消费与背压和错误传播结合起来。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 167,
    "type": "theoretical",
    "question": "Buffer.concat 做什么？",
    "options": [
      "按字典序比较两个缓冲区。",
      "仅将缓冲区转换为 JSON 字符串。",
      "通过拼接缓冲区列表创建一个新缓冲区。",
      "手动释放缓冲区。"
    ],
    "correctIndex": 2,
    "explanation": "Buffer.concat 将 Buffer 对象数组拼接为一个新的 Buffer。可提供可选的总长度，以避免反复计算大小的工作。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 168,
    "type": "theoretical",
    "question": "Node.js 中长时间同步 CPU 循环的主要后果是什么？",
    "options": [
      "所有 Promise 都会被自动取消。",
      "进程会启动一个新的事件循环线程。",
      "定时器和 I/O 回调会一直被延迟，直到循环结束。",
      "Buffer 会被转换为字符串。"
    ],
    "correctIndex": 2,
    "explanation": "JavaScript 回调运行在事件循环线程上。长时间的同步工作会阻止定时器、网络事件和其他回调运行，直到它完成为止。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "performance"
    ]
  },
  {
    "id": 169,
    "type": "theoretical",
    "question": "对定时器调用 unref 会有什么作用？",
    "options": [
      "让定时器立即触发。",
      "阻止该定时器单独保持事件循环处于活动状态。",
      "把定时器改为 setImmediate。",
      "移除所有其他定时器。"
    ],
    "correctIndex": 1,
    "explanation": "unref 后的定时器在进程因其他原因保持运行时仍会触发。如果没有其他东西保持循环活动，Node 可能会在定时器触发前退出。",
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
    "question": "在 async_hooks 中，executionAsyncId 标识的是什么？",
    "options": [
      "进程标识符。",
      "活动工作线程的数量。",
      "当前套接字的文件描述符。",
      "当前正在执行的异步资源上下文。"
    ],
    "correctIndex": 3,
    "explanation": "executionAsyncId 返回当前正在执行的资源的 asyncId。诊断代码用它将回调与创建它们的异步工作关联起来。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "debugging"
    ]
  },
  {
    "id": 171,
    "type": "theoretical",
    "question": "fs.promises.readFile 返回什么？",
    "options": [
      "仅返回一个同步的 Buffer。",
      "返回一个 Promise，其解析结果为文件内容。",
      "返回一个带 data 事件的 EventEmitter。",
      "返回已打开文件描述符的数量。"
    ],
    "correctIndex": 1,
    "explanation": "fs.promises API 提供了基于 Promise 的文件系统方法。除非指定编码，否则 readFile 会解析为一个 Buffer。",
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
    "question": "http.Server 对每个传入请求会发出哪个事件？",
    "options": [
      "request",
      "connection",
      "response",
      "close"
    ],
    "correctIndex": 0,
    "explanation": "当收到完整请求时，http.Server 会发出 request 事件。处理函数会接收到 IncomingMessage 和 ServerResponse 对象。",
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
    "question": "在同一 Node.js 进程中稍后再次 require 同一个模块时会发生什么？",
    "options": [
      "模块总是从头重新执行。",
      "Node 会为该模块启动一个子进程。",
      "返回缓存的 module.exports 对象。",
      "模块会被转换为 JSON。"
    ],
    "correctIndex": 2,
    "explanation": "CommonJS 模块在首次加载后会被缓存。后续的 require 调用通常返回同一 exports 对象，而不会再次运行模块主体。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 174,
    "type": "theoretical",
    "question": "关于 Node.js 中的 ES 模块，哪项说法正确？",
    "options": [
      "导入在模块主体运行时动态解析。",
      "每个 ES 模块与所有其他模块共享同一个全局作用域。",
      "ES 模块总是使用 require 加载依赖。",
      "导入和导出在执行前可静态分析。"
    ],
    "correctIndex": 3,
    "explanation": "ES 模块的导入和导出声明是静态的，从而可在求值前进行链接。各模块有自己的作用域，不依赖 CommonJS 的 require。",
    "docUrl": "https://nodejs.org/api/esm.html",
    "topics": [
      "es-modules",
      "commonjs"
    ]
  },
  {
    "id": 175,
    "type": "theoretical",
    "question": "Node.js 工作线程默认如何共享应用状态？",
    "options": [
      "它们直接共享所有 JavaScript 对象。",
      "它们始终使用同一 EventEmitter 实例。",
      "它们完全无法通信。",
      "它们使用消息传递，并且仅在显式配置时使用共享内存。"
    ],
    "correctIndex": 3,
    "explanation": "工作线程的 JavaScript 堆是隔离的。它们通过消息通信，需要共享内存时可以使用 SharedArrayBuffer。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "event-loop"
    ]
  },
  {
    "id": 176,
    "type": "theoretical",
    "question": "child_process.fork 与 child_process.spawn 的主要区别是什么？",
    "options": [
      "fork 总是创建工作线程而不是进程。",
      "fork 创建一个子 Node 进程，并带有用于消息传递的 IPC 通道。",
      "spawn 不能运行 Node.js 脚本。",
      "fork 不能传递环境变量。"
    ],
    "correctIndex": 1,
    "explanation": "fork 是针对 Node 脚本的特殊 spawn，会建立 IPC 通道。spawn 是启动任意命令的通用 API。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 177,
    "type": "theoretical",
    "question": "为什么 process.exit 会中断待处理的异步工作？",
    "options": [
      "它会暂停事件循环，并在退出后恢复。",
      "它把异步操作转换为同步操作。",
      "它只影响工作线程。",
      "它会立即终止进程，而不是等待待处理回调和写入完成。"
    ],
    "correctIndex": 3,
    "explanation": "process.exit 会在不排空待处理异步操作的情况下停止进程。设置 process.exitCode 则可让事件循环自然结束后再终止。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "error-handling"
    ]
  },
  {
    "id": 178,
    "type": "theoretical",
    "question": "内置的 node:test 模块用于什么？",
    "options": [
      "启动生产环境 HTTP 服务器。",
      "用 Node.js 编写和运行测试。",
      "仅编译 TypeScript。",
      "管理 npm 包。"
    ],
    "correctIndex": 1,
    "explanation": "node:test 提供了内置测试运行器和对断言友好的测试定义。无需安装外部测试框架即可报告结果。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 179,
    "type": "theoretical",
    "question": "哪个 crypto API 生成随机的 RFC 4122 第 4 版 UUID？",
    "options": [
      "crypto.createHash",
      "crypto.randomUUID",
      "无参数的 crypto.randomBytes",
      "crypto.getHashes"
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomUUID 返回随机生成的第 4 版 UUID 字符串。它适用于需要强随机性的标识符。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 180,
    "type": "theoretical",
    "question": "Node.js 中全局 URL 类提供了什么功能？",
    "options": [
      "仅文件系统路径规范化工具。",
      "毫秒精度的定时器。",
      "Web URL 的解析器和构造器。",
      "HTTP 服务器工厂。"
    ],
    "correctIndex": 2,
    "explanation": "URL 按 WHATWG URL 标准解析和构造 URL。它的属性可以结构化访问协议、主机、路径名、查询和哈希。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 181,
    "type": "theoretical",
    "question": "当目标文件已存在时，fs.writeFile 的默认行为是什么？",
    "options": [
      "写入新数据前截断已有文件。",
      "除非标志为 wx，否则抛出 EEXIST 错误。",
      "将新数据追加到已有文件。",
      "仅当文件没有内容时才写入。"
    ],
    "correctIndex": 0,
    "explanation": "默认情况下，fs.writeFile 在需要时创建文件，已有时替换其内容。若需要追加新数据，应使用 append 标志。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 182,
    "type": "theoretical",
    "question": "path.resolve 对路径段序列的主要作用是什么？",
    "options": [
      "连接各段而不改变相对路径。",
      "解析文件系统上的符号链接。",
      "将各段解析为绝对路径并规范化结果。",
      "始终返回相对于主目录的路径。"
    ],
    "correctIndex": 2,
    "explanation": "path.resolve 从右到左处理各段，直到形成绝对路径。如果未提供绝对路径段，则使用当前工作目录。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 183,
    "type": "theoretical",
    "question": "哪个文件监视 API 是定期检查文件状态，而不是依赖操作系统通知？",
    "options": [
      "fs.watch",
      "fs.watchFile",
      "fs.readdir",
      "fs.createReadStream"
    ],
    "correctIndex": 1,
    "explanation": "fs.watchFile 按间隔轮询文件状态，检测到变化时调用回调。fs.watch 改用平台通知机制。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 184,
    "type": "theoretical",
    "question": "Buffer.from(text, encoding) 如何从 JavaScript 字符串生成结果？",
    "options": [
      "生成包含转义字节值的新字符串。",
      "生成每次只发出一个字符的流。",
      "生成该字符串的 Unicode 码点列表。",
      "生成包含该字符串编码字节的 Buffer。"
    ],
    "correctIndex": 3,
    "explanation": "Buffer.from 用给定字符编码对字符串进行编码，并将结果字节存入固定长度的 Buffer。它不会把字符串以 JavaScript 文本值的形式存储。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 185,
    "type": "theoretical",
    "question": "Buffer.byteLength 对于字符串返回什么？",
    "options": [
      "该字符串编码时所需的字节数。",
      "该字符串中的 UTF-16 代码单元数量。",
      "Buffer 中允许的最大字符数。",
      "该字符串的行数。"
    ],
    "correctIndex": 0,
    "explanation": "Buffer.byteLength 返回编码后的字节长度，它可能与 string.length 不同。结果取决于使用的字符编码。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 186,
    "type": "theoretical",
    "question": "crypto.createHash(algorithm).update(data).digest(hex) 返回什么？",
    "options": [
      "包含原始输入数据的 Buffer。",
      "消息摘要的十六进制表示。",
      "输入数据的签名证书。",
      "与输入长度相同的随机密钥。"
    ],
    "correctIndex": 1,
    "explanation": "Hash 对象通过 update 消耗输入，并通过 digest 产生最终摘要。指定 hex 会把摘要字节编码为十六进制字符串。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "encoding"
    ]
  },
  {
    "id": 187,
    "type": "theoretical",
    "question": "对象中某属性值为 undefined 时，JSON.stringify 如何处理？",
    "options": [
      "写入字符串 undefined。",
      "将值转换为 null。",
      "从输出中省略该属性。",
      "抛出 TypeError。"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify 会省略值为 undefined、函数或符号的对象属性。在数组中，undefined 值会被转换为 null。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 188,
    "type": "theoretical",
    "question": "assert.deepStrictEqual 与 assert.deepEqual 有何区别？",
    "options": [
      "只有 deepStrictEqual 能比较数组。",
      "只有 deepEqual 检查原始类型。",
      "deepStrictEqual 对每个值都使用强制转换比较。",
      "deepStrictEqual 使用严格比较，并检查原型等细节。"
    ],
    "correctIndex": 3,
    "explanation": "assert.deepStrictEqual 按严格相等规则递归比较值，并检查结构细节。旧的 assert.deepEqual 在许多情况下使用宽松相等。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 189,
    "type": "theoretical",
    "question": "os.totalmem 返回什么？",
    "options": [
      "以字节为单位的系统空闲内存。",
      "以字节为单位的系统总内存。",
      "以千字节为单位的当前进程所用内存。",
      "逻辑 CPU 的数量。"
    ],
    "correctIndex": 1,
    "explanation": "os.totalmem 以整数形式返回系统内存总量（字节）。os.freemem 返回当前空闲部分。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 190,
    "type": "theoretical",
    "question": "readline Interface 何时发出 line 事件？",
    "options": [
      "每次输入流提供一整行文本时。",
      "仅在接口关闭后。",
      "仅当用户按下功能键时。",
      "只要向终端写入输出时。"
    ],
    "correctIndex": 0,
    "explanation": "line 事件会对从输入流接收到的每一行触发。这是逐行处理交互式输入的常用方式。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 191,
    "type": "theoretical",
    "question": "process.stdout.isTTY 的值为 true 表示什么？",
    "options": [
      "标准输出已连接到文件。",
      "标准输出已连接到终端。",
      "标准输出已完全缓冲。",
      "标准输出已关闭。"
    ],
    "correctIndex": 1,
    "explanation": "该流连接到终端时，isTTY 属性为 true。它常用于决定是否输出颜色或其他终端专用内容。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "process"
    ]
  },
  {
    "id": 192,
    "type": "theoretical",
    "question": "在 Node 流中，可写流的 write 方法返回 false 表示什么信号？",
    "options": [
      "该流已被销毁。",
      "数据因太小被拒绝。",
      "该流已结束，无法再接受新块。",
      "内部缓冲区已超过其 highWaterMark，写入方应暂停。"
    ],
    "correctIndex": 3,
    "explanation": "返回 false 表示存在背压，而非失败。生产者应等到 drain 事件后再写入更多数据。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 193,
    "type": "theoretical",
    "question": "EventEmitter.once 与 EventEmitter.on 有何不同？",
    "options": [
      "once 会忽略所有错误事件。",
      "once 在第一个匹配事件后会移除其监听器。",
      "once 只能与同步触发器一起使用。",
      "once 会按逆序运行监听器。"
    ],
    "correctIndex": 1,
    "explanation": "用 once 注册的监听器对指定事件至多调用一次。调用后，触发器会移除该监听器。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 194,
    "type": "theoretical",
    "question": "为什么设置 process.exitCode 通常比立即调用 process.exit 更安全？",
    "options": [
      "exitCode 只能设置为零。",
      "process.exit 不接受状态码。",
      "设置 exitCode 可让待处理工作和缓冲输出在进程自然退出前完成。",
      "process.exit 仅在工作线程中可用。"
    ],
    "correctIndex": 2,
    "explanation": "process.exit 会立即终止进程，可能中断异步工作或缓冲写入。设置 process.exitCode 则告诉 Node 在事件循环清空时使用的状态码。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 195,
    "type": "theoretical",
    "question": "关于 process.nextTick、Promise 回调和 setImmediate 的顺序，哪项说法通常正确？",
    "options": [
      "setImmediate 回调总是先于 nextTick 回调运行。",
      "Promise 回调总是先于 nextTick 回调运行。",
      "三者都使用 Node 中的同一队列。",
      "nextTick 回调先于 Promise 微任务运行，而 setImmediate 在检查阶段运行。"
    ],
    "correctIndex": 3,
    "explanation": "Node 在 Promise 微任务队列之前排空 nextTick 队列。setImmediate 被安排在事件循环的检查阶段。",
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
    "question": "将 fs.mkdir 的 recursive 选项设为 true 有什么作用？",
    "options": [
      "沿所请求路径创建缺失的父目录。",
      "创建目录前先删除该目录。",
      "创建符号链接而不是目录。",
      "允许在没有任何目录权限的情况下写入文件。"
    ],
    "correctIndex": 0,
    "explanation": "recursive 选项让 fs.mkdir 按需创建父目录。若最终路径已存在为目录，recursive 模式不会将其视为错误。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 197,
    "type": "theoretical",
    "question": "path.join 对路径段做了什么处理？",
    "options": [
      "总是把结果转换为绝对路径。",
      "用平台分隔符连接各段并规范化结果。",
      "在文件系统中搜索匹配的路径。",
      "移除除最后一段外的所有点段。"
    ],
    "correctIndex": 1,
    "explanation": "path.join 使用平台正确的分隔符组合各段，并规范化点段。它不会把相对路径改为绝对路径。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 198,
    "type": "theoretical",
    "question": "关于 fs.watch 事件，哪项说法准确？",
    "options": [
      "每个平台报告的事件类型和文件名都相同。",
      "它只报告 rename 事件，从不报告 change 事件。",
      "它依赖平台通知，因此事件细节可能因操作系统而异。",
      "它一次只能监视单个文件。"
    ],
    "correctIndex": 2,
    "explanation": "fs.watch 在可用时使用操作系统通知机制。事件类型和文件名参数在不同平台上并不完全一致。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 199,
    "type": "theoretical",
    "question": "Buffer.concat 对一组 Buffer 的结果是什么？",
    "options": [
      "按顺序包含所有输入字节的新 Buffer。",
      "改变第一个输入 Buffer 的单个 Buffer。",
      "对每个 Buffer 解码得到的字符串数组。",
      "稍后发出原始 Buffer 的流。"
    ],
    "correctIndex": 0,
    "explanation": "Buffer.concat 返回一个新分配的 Buffer，其中包含所提供 Buffer 的所有字节。它不会修改原始 Buffer。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 200,
    "type": "theoretical",
    "question": "默认情况下，TextDecoder 遇到无效字节序列时会怎样？",
    "options": [
      "对每个无效字节都立即抛出错误。",
      "跳过整个解码后的字符串。",
      "用替换字符替换无效数据。",
      "把字节转换为十六进制文本。"
    ],
    "correctIndex": 2,
    "explanation": "除非启用 fatal 模式，否则 TextDecoder 会用 U+FFFD 替换无效字节序列。fatal 设为 true 时，解码会改为抛出错误。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/TextDecoder",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "crypto.randomBytes(size) 返回什么？",
    "options": [
      "解析为随机数的 Promise。",
      "填满密码学强随机字节的 Buffer。",
      "包含随机十六进制时钟哈希的字符串。",
      "用于公钥加密的密钥对对象。"
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomBytes 使用平台随机源返回所请求长度的 Buffer。它适用于令牌、盐以及其他需要强随机性的值。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "传给 JSON.parse 的 reviver 函数有什么用途？",
    "options": [
      "按模式验证 JSON。",
      "在返回最终对象前转换每个已解析的键和值。",
      "对已解析对象进行美化打印。",
      "把 JSON 文本转换成流。"
    ],
    "correctIndex": 1,
    "explanation": "可选的 reviver 会为 JSON.parse 生成的每个键和值被调用。返回不同值会替换对应属性，根节点的最后一次调用使用空字符串键。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "assert.throws 验证什么？",
    "options": [
      "函数调用是否返回 Promise。",
      "两个对象在结构上是否相等。",
      "函数是否抛出错误，可选地匹配预期的错误类型或消息。",
      "是否没有待处理的异步操作。"
    ],
    "correctIndex": 2,
    "explanation": "assert.throws 运行所提供的函数并检查它是否抛出错误。可选的第二个参数可约束错误构造器、消息、正则表达式或验证函数。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "os.EOL 是什么？",
    "options": [
      "当前操作系统的行结束字符串。",
      "存储区域设置的环境变量。",
      "fs 流使用的文件结束标记。",
      "path.join 使用的路径分隔符。"
    ],
    "correctIndex": 0,
    "explanation": "os.EOL 是包含平台特定行结束序列的字符串。在为当前系统生成文本文件时常用。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "readline.question 在写入查询后会做什么？",
    "options": [
      "立即关闭接口。",
      "等待一行输入，然后以该行调用回调。",
      "把整个输入流读作一个字符串。",
      "把查询写入文件而不是输出流。"
    ],
    "correctIndex": 1,
    "explanation": "readline.question 先写出提示，然后恢复输入直到收到一行。它把该行传给所提供的回调。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "callbacks"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "在 tty.ReadStream 上启用原始模式会改变什么？",
    "options": [
      "禁用所有输入事件。",
      "把输入重定向到标准错误。",
      "让输入逐字符提供，而不是逐行提供。",
      "把输入字节转换为 JSON。"
    ],
    "correctIndex": 2,
    "explanation": "原始模式绕过正常的终端行缓冲和处理。它适用于对单个按键即时响应的交互式工具。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "readline"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "在 HTTP ServerResponse 上，statusCode 与 statusMessage 有何区别？",
    "options": [
      "statusCode 是数字代码，statusMessage 是其原因短语。",
      "statusCode 是头对象，statusMessage 是响应体。",
      "statusMessage 仅用于客户端请求。",
      "两者是别名，值相同。"
    ],
    "correctIndex": 0,
    "explanation": "statusCode 保存如 404 这样的数字 HTTP 状态。statusMessage 保存如 Not Found 这样人类可读的原因短语。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "URLSearchParams 为何对具有重复键的查询字符串有用？",
    "options": [
      "它只为每个键存储第一个值。",
      "它提供 getAll 来取回某个键的全部值。",
      "它自动把查询字符串转换成 JSON 数字。",
      "它为安全禁用了百分号编码。"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams 解析和序列化查询字符串，同时保留同一键的多个值。getAll 返回与某个键关联的所有值。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "querystring.parse 对具有重复键的查询字符串返回什么？",
    "options": [
      "只包含第一个值的 Map。",
      "带 searchParams 属性的 URL 对象。",
      "重复键存放值数组的对象。",
      "每个键一个属性的 JSON 字符串。"
    ],
    "correctIndex": 2,
    "explanation": "querystring.parse 返回一个原型为 null 的对象。当某键出现多次时，其值是已解析值的数组。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "关于 fs.promises API，哪项说法正确？",
    "options": [
      "它只能读文件，不能写文件。",
      "它返回 Promise，而不是接受完成回调。",
      "它必须在工作线程中使用。",
      "它对每个操作都阻塞事件循环。"
    ],
    "correctIndex": 1,
    "explanation": "fs.promises API 提供文件系统方法的返回 Promise 的版本。它与 fs 模块中的回调风格方法彼此独立。",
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
    "question": "highWaterMark 选项对 fs.createReadStream 控制什么？",
    "options": [
      "进程中打开文件的最大数量。",
      "该流可被读取的次数。",
      "读取数据时使用的内部缓冲区大小阈值。",
      "文件名的字符编码。"
    ],
    "correctIndex": 2,
    "explanation": "highWaterMark 设置流缓冲区阈值，影响读取大小和背压信号时机。对二进制流它以字节为单位表示。",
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
    "question": "对于 archive.tar.gz 这样的路径，path.extname 返回什么？",
    "options": [
      "gz",
      ".gz",
      "tar.gz",
      "archive"
    ],
    "correctIndex": 1,
    "explanation": "path.extname 返回从基名最后一个点到末尾的扩展名，包括前导点。对于此路径结果是 .gz。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "与 fs.watch 一起使用 persistent false 有什么效果？",
    "options": [
      "监视器只报告文件创建事件。",
      "监视器停止接收 rename 事件。",
      "监视器不会单独保持事件循环处于活动状态。",
      "监视器被强制每秒轮询一次。"
    ],
    "correctIndex": 2,
    "explanation": "persistent 选项控制监视器是否保持进程存活。persistent 为 false 时，若没有其他活动句柄，Node 可以退出。",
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
    "question": "哪个 Buffer 方法测试两个 Buffer 是否恰好包含相同字节？",
    "options": [
      "Buffer.includes",
      "Buffer.equals",
      "Buffer.indexOf",
      "Buffer.allocUnsafe"
    ],
    "correctIndex": 1,
    "explanation": "当两个 Buffer 字节长度相同且字节值完全一致时，Buffer.equals 返回 true。Buffer.indexOf 是搜索某个值，而不是比较整个 Buffer。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "将 Buffer 转回文本时，为何必须使用相同编码？",
    "options": [
      "Buffer 实例在元数据中存储其原始编码。",
      "Node 仅支持解码由字符串创建的 Buffer。",
      "编码选择会影响字节到字符的映射，不匹配会产生不正确文本。",
      "解码会自动修复所有字节序列。"
    ],
    "correctIndex": 2,
    "explanation": "Buffer 存储的是字节而非字符。传给 toString 的编码决定如何把这些字节解释为文本。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "crypto.createHash 与 crypto.createHmac 的本质区别是什么？",
    "options": [
      "createHash 是异步的，而 createHmac 是同步的。",
      "createHmac 需要密钥，而 createHash 不需要。",
      "createHash 仅支持 SHA-256，而 createHmac 支持所有算法。",
      "createHmac 总是返回 JSON，而 createHash 总是返回 Buffer。"
    ],
    "correctIndex": 1,
    "explanation": "createHash 仅计算消息的摘要。createHmac 计算基于密钥的消息认证码，因此需要密钥。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "JSON.parse 读取非常大的整数时应预期发生什么？",
    "options": [
      "它总是以 BigInt 形式精确保留该整数。",
      "它拒绝超过 32 位的数字。",
      "由于值表示为 JavaScript Number，可能丢失精度。",
      "它自动把数字转换为字符串。"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse 使用 JavaScript Number 类型表示数值。超过安全整数范围的整数在解析时会丢失精度。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "assert.match 检查什么？",
    "options": [
      "两个数组是否包含相同项目且顺序相同。",
      "字符串是否匹配正则表达式。",
      "Promise 是否以特定错误拒绝。",
      "值是否为 Object 的实例。"
    ],
    "correctIndex": 1,
    "explanation": "assert.match 用正则表达式测试输入字符串。当正则表达式与输入不匹配时它会失败。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "os.freemem 测量什么？",
    "options": [
      "系统当前以字节为单位的空闲内存。",
      "所有 Node 进程使用的总内存。",
      "主卷上的可用磁盘空间。",
      "仅事件循环使用的内存。"
    ],
    "correctIndex": 0,
    "explanation": "os.freemem 以字节返回系统空闲内存量。它是某一时刻的值，可能快速变化。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "调用 readline.createInterface 时必需什么？",
    "options": [
      "文件描述符和回调。",
      "输入流，如 process.stdin。",
      "提示字符串和超时值。",
      "JSON 配置文件。"
    ],
    "correctIndex": 1,
    "explanation": "readline.createInterface 需要要读取的输入流。输出流是可选的，但在写出提示或回显时会使用。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "tty.isatty(fileDescriptor) 报告什么？",
    "options": [
      "该描述符是否与终端关联。",
      "该描述符是否指向常规文件。",
      "该描述符是否到达文件末尾。",
      "该描述符是否使用原始模式。"
    ],
    "correctIndex": 0,
    "explanation": "tty.isatty 检查所提供的文件描述符是否引用终端设备。它也是相关 TTY 帮手函数所用的底层检查。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "SharedArrayBuffer 与工作线程配合使用有何用处？",
    "options": [
      "它自动把消息序列化为 JSON。",
      "它在主线程和工作线程之间共享内存区域。",
      "它阻止工作线程访问事件循环。",
      "它默认让每个 Array 操作都是原子的。"
    ],
    "correctIndex": 1,
    "explanation": "SharedArrayBuffer 提供多个线程可访问的共享内存。需要协调访问时应使用 Atomics 操作。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "buffers"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "cluster 模块允许多个 Node 进程做什么？",
    "options": [
      "直接共享单个事件循环。",
      "通过主进程协调连接来共享服务器端口。",
      "用单个全局模块缓存替代工作线程。",
      "毫无隔离地加载 CommonJS 模块。"
    ],
    "correctIndex": 1,
    "explanation": "cluster 模块让多个 Node 进程协同处理工作并共享服务器端口。主进程协调到所派生工作进程的连接。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "哪项说法比较了 child_process.spawn 与 child_process.exec？",
    "options": [
      "spawn 通过流返回输出，而 exec 缓冲输出并传给回调。",
      "exec 只能启动 shell 内置命令，而 spawn 不能启动可执行文件。",
      "spawn 总是经 shell 运行，而 exec 从不这样。",
      "exec 没有最大输出缓冲区，而 spawn 有。"
    ],
    "correctIndex": 0,
    "explanation": "spawn 面向流，适合长时间运行或输出较大的进程。exec 缓冲完整输出，并在命令结束时调用回调。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "streams"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "node:test 模块提供了什么？",
    "options": [
      "内置模块缓存检查器。",
      "同步文件监视器。",
      "带 test、describe、it 等函数的测试运行器。",
      "TypeScript 源文件编译器。"
    ],
    "correctIndex": 2,
    "explanation": "node:test 模块支持用 Node 本身编写和运行测试。它包含单个测试和分组测试套件的 API。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "vm.createContext 的用途是什么？",
    "options": [
      "启动新工作线程。",
      "创建可作为 vm 脚本全局对象的上下文对象。",
      "把 CommonJS 模块转换为 ES 模块。",
      "打开安全网络套接字。"
    ],
    "correctIndex": 1,
    "explanation": "vm.createContext 准备一个对象，用作 vm 模块运行代码的全局环境。脚本随后可在该独立上下文中执行。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "console.error 默认写入哪个流？",
    "options": [
      "标准输入。",
      "标准输出。",
      "标准错误。",
      "临时文件。"
    ],
    "correctIndex": 2,
    "explanation": "console.error 把格式化消息写入 stderr。console.log 默认写入 stdout。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "process"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "performance.now 返回什么？",
    "options": [
      "当前进程启动以来以毫秒为单位的高精度数值。",
      "以秒为单位的当前 Unix 时间戳。",
      "进程退出前剩余的时间。",
      "已完成的事件循环迭代次数。"
    ],
    "correctIndex": 0,
    "explanation": "performance.now 返回以毫秒测量的单调高精度时间戳。它适合测量经过的时间。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "timers"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "dns.promises.lookup 解析什么？",
    "options": [
      "把主机名解析为地址。",
      "把文件路径解析为 DNS 区域文件。",
      "把套接字解析为原始字节的 Promise。",
      "把证书解析为其公钥。"
    ],
    "correctIndex": 0,
    "explanation": "dns.promises.lookup 使用操作系统解析器把主机名解析为地址。结果包含地址及其地址族。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "文件系统代码如何降低用户提供名称造成路径遍历的风险？",
    "options": [
      "总是把用户输入直接拼接到基准路径。",
      "解析候选路径并验证访问前它仍在允许的根目录内。",
      "把所有点替换为空格并跳过其他检查。",
      "写文件后才使用 path.basename。"
    ],
    "correctIndex": 1,
    "explanation": "当输入能逃出目标目录时发生路径遍历。在进行文件系统操作前解析完整路径并与允许的根目录比较。",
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
    "question": "Node.js http 模块中哪个函数创建新的 HTTP 服务器实例？",
    "options": [
      "http.createServer()",
      "http.createClient()",
      "http.connectServer()",
      "http.listenServer()"
    ],
    "correctIndex": 0,
    "explanation": "http.createServer() 返回新的 http.Server，对每个传入请求，其 \"request\" 事件都会触发。对返回的实例调用 server.listen() 可绑定端口并开始接受连接。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "在 Node.js http 服务器中，哪个对象表示处理函数发送回客户端的 HTTP 响应？",
    "options": [
      "传给 request 监听器的第一个参数",
      "名为 response 的全局变量",
      "传给 request 监听器的第二个参数",
      "server.listen() 的返回值"
    ],
    "correctIndex": 2,
    "explanation": "request 监听器把 http.IncomingMessage 作为第一个参数、http.ServerResponse 作为第二个参数接收。该 ServerResponse 对象用于设置状态码和头，并写入响应体。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "在 Node.js http 服务器中，已调用 response.writeHead() 后再调用 response.setHeader() 会发生什么？",
    "options": [
      "新头静默替换先前的值",
      "抛出 ERR_HTTP_HEADERS_SENT 错误",
      "Node.js 把该头排入下一个响应",
      "什么也不发生，因为头是不可变的"
    ],
    "correctIndex": 1,
    "explanation": "头一旦发送给客户端就无法修改。头已提交后再调用 setHeader() 会抛出 ERR_HTTP_HEADERS_SENT 错误。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "用 Node.js https 模块创建 HTTPS 服务器需要、而普通 http 服务器不需要的是什么？",
    "options": [
      "监听端口号",
      "请求监听器回调",
      "已配置的 DNS 解析器",
      "TLS 证书和私钥"
    ],
    "correctIndex": 3,
    "explanation": "https.createServer() 接受包含 key 和 cert（以及可选的 ca）的选项对象，用于建立 TLS 握手。普通 http 服务器不需要这些凭据。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Node.js TLS 和 HTTPS 客户端中的 rejectUnauthorized 选项控制什么？",
    "options": [
      "是否按 CA 列表验证服务器证书",
      "连接是否在一次请求后关闭",
      "是否缓存 DNS 查询",
      "是否协商 HTTP/2"
    ],
    "correctIndex": 0,
    "explanation": "rejectUnauthorized 为 true（默认值）时，Node.js 按所提供的 CA 证书验证服务器证书，失败时中止连接。设为 false 会禁用证书验证，应避免在生产环境使用。",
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
    "question": "HTTP/2 用哪种基于头的机制替代 HTTP/1.1 请求行？",
    "options": [
      "二进制请求令牌",
      "仅 Connection 头",
      "如 :method 和 :path 的伪头",
      "分块传输编码"
    ],
    "correctIndex": 2,
    "explanation": "HTTP/2 删除了文本请求行，并用 :method、:scheme、:authority 和 :path 等伪头表示。在 Node.js 中，它们出现在兼容 API 请求的 headers 对象中，键以冒号为前缀。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "哪个 HTTP/2 功能允许单个 TCP 连接上并发传输多个请求和响应消息？",
    "options": [
      "流水线",
      "仅头压缩",
      "连接保活",
      "流多路复用"
    ],
    "correctIndex": 3,
    "explanation": "HTTP/2 在一条连接上复用许多独立的双向流，因此慢响应不会阻塞其他流。这避免了 HTTP/1.1 流水线所遭受的队头阻塞。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "关于现代 Node.js 中全局 fetch() API，哪项说法正确？",
    "options": [
      "它立即返回 Node.js 流",
      "它返回解析为 Response 对象的 Promise",
      "它仅支持 HTTP，不支持 HTTPS",
      "它要求先导入实验性的 http2 模块"
    ],
    "correctIndex": 1,
    "explanation": "Node.js 把 WHATWG Fetch API 作为全局函数提供，返回解析为 Response 的 Promise。它同时适用于 HTTP 和 HTTPS，基于 undici 实现。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "哪个方法取得 fetch() 返回的 Response 的已解析 JSON 主体？",
    "options": [
      "response.json()",
      "response.body()",
      "response.data()",
      "response.parse()"
    ],
    "correctIndex": 0,
    "explanation": "Response 对象提供 json()、text() 和 arrayBuffer() 等读取主体的方法，各返回一个 Promise。调用 response.json() 会解析为已解析的 JSON 值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response",
    "topics": [
      "fetch",
      "promises"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "哪个 Node.js dns 模块函数默认使用系统解析器异步把主机名解析为 IP 地址？",
    "options": [
      "dns.resolveSync()",
      "dns.getServers()",
      "dns.setServers()",
      "dns.lookup()"
    ],
    "correctIndex": 3,
    "explanation": "dns.lookup() 使用如 /etc/hosts 的操作系统名称服务，把主机解析为地址和地址族。相比之下 dns.resolve*() 函数总是执行实际 DNS 查询。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "在 Node.js 中特别需要查询 MX 或 TXT 等 DNS 记录类型时，应使用哪个函数？",
    "options": [
      "dns.lookup()",
      "带记录类型的 dns.resolve()",
      "dns.reverse()",
      "net.getAddresses()"
    ],
    "correctIndex": 1,
    "explanation": "dns.resolve(hostname, rrtype, callback) 执行真实 DNS 查询，支持 A、MX、TXT 和 NS 等记录类型。dns.lookup() 仅返回地址并遵循 OS 解析器行为。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "哪个 Node.js 模块提供异步 TCP 套接字 API 和 net.createServer() 函数？",
    "options": [
      "dgram",
      "tls",
      "net",
      "http"
    ],
    "correctIndex": 2,
    "explanation": "net 模块公开 net.Socket 和 net.createServer()，用于原始 TCP 和本地 IPC 通信。dgram 模块则用于 UDP。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "新的 TCP 客户端连接时，net.Server 发出哪个事件？",
    "options": [
      "connection",
      "data",
      "message",
      "listening"
    ],
    "correctIndex": 0,
    "explanation": "net.Server 在客户端连接时发出带 net.Socket 的 \"connection\" 事件，而 \"listening\" 在服务器开始接受连接时触发。\"data\" 事件属于单个套接字。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "streams"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Node.js tls 模块中哪个方法新建 TLS 服务器？",
    "options": [
      "tls.connect()",
      "tls.createSecureContext()",
      "tls.createSocket()",
      "tls.createServer()"
    ],
    "correctIndex": 3,
    "explanation": "tls.createServer() 使用所提供的凭据创建接受加密连接的服务器。tls.connect() 是对应的客户端函数。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "哪个 Node.js 类可对绝对和相对 URL 进行符合标准的解析并具有可写属性？",
    "options": [
      "url.parse()",
      "new URL()",
      "querystring.parse()",
      "path.resolve()"
    ],
    "correctIndex": 1,
    "explanation": "url 模块中及全局可用的 WHATWG URL 类可解析和操作 URL，其属性可变。旧的 url.parse() 返回普通对象，对新代码而言已弃用。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "现代 Node.js 中读写 URL 查询字符串推荐使用哪个 API？",
    "options": [
      "仅 querystring.parse()",
      "path.query()",
      "URLSearchParams",
      "JSON.parse(location.query)"
    ],
    "correctIndex": 2,
    "explanation": "URLSearchParams 为查询参数提供 get、set、append 和迭代方法，可通过 url.searchParams 访问。旧的 querystring 模块主要保留用于向后兼容。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Node.js querystring 模块中 querystring.stringify() 的返回类型是什么？",
    "options": [
      "如 \"a=1&b=2\" 的查询字符串",
      "URL 对象",
      "键到值的 Map",
      "Buffer"
    ],
    "correctIndex": 0,
    "explanation": "querystring.stringify() 把对象序列化为不带前导问号的 URL 编码查询字符串。其对应函数 querystring.parse() 把这种字符串转回对象。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "哪个 HTTP 头表示客户端请求将连接升级到 WebSocket 协议？",
    "options": [
      "Content-Type: application/json",
      "Transfer-Encoding: chunked",
      "Accept-Encoding: gzip",
      "Upgrade: websocket"
    ],
    "correctIndex": 3,
    "explanation": "WebSocket 握手以带 Connection: Upgrade 和 Upgrade: websocket 头以及 Sec-WebSocket-Key 的 HTTP 请求开始。服务器以 101 状态码响应来完成升级。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Protocol_upgrade_mechanism",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "在 Node.js 中，客户端请求 WebSocket 等协议升级时，http.Server 上的哪个事件被触发？",
    "options": [
      "request",
      "upgrade",
      "connect",
      "socket"
    ],
    "correctIndex": 1,
    "explanation": "存在 Upgrade 头时，\"upgrade\" 事件会带 request、socket 和 head 缓冲区触发。ws 等库用此事件建立 WebSocket 连接，而 \"connect\" 用于 HTTP CONNECT 隧道。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "哪种做法最能保护 Node.js Web 应用免受跨站脚本（XSS）攻击？",
    "options": [
      "禁用所有 HTTP 头",
      "信任所有用户输入为 HTML",
      "在渲染前转义或清理不可信输出",
      "以 root 身份运行应用"
    ],
    "correctIndex": 2,
    "explanation": "当不可信数据被浏览器解释为可执行脚本时发生 XSS，因此必须转义或清理输出。再结合内容安全策略可进一步降低风险。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 251,
    "type": "theoretical",
    "question": "为何密码应用 bcrypt 或 scrypt 等慢速加盐哈希存储，而不是单次 SHA-256 哈希？",
    "options": [
      "因为慢速加盐哈希能抵抗暴力破解和彩虹表攻击",
      "因为 SHA-256 输出太长",
      "因为 Node.js 中不能计算 SHA-256",
      "因为盐使哈希更短"
    ],
    "correctIndex": 0,
    "explanation": "盐确保相同密码产生不同哈希并击败彩虹表，而刻意设计的工作因子使离线猜测成本高昂。Node.js 提供 crypto.scrypt() 和 randomBytes() 来实现此功能。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 252,
    "type": "theoretical",
    "question": "Node.js 中通常用哪个环境变量选择运行时模式，如开发与生产？",
    "options": [
      "PORT",
      "NODE_MODE",
      "APP_DEBUG",
      "NODE_ENV"
    ],
    "correctIndex": 3,
    "explanation": "框架和工具检查 process.env.NODE_ENV，以启用或禁用详细错误和缓存等行为。将其设为 production 是常见的部署步骤。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 253,
    "type": "theoretical",
    "question": "Node.js 进程的哪个方法以给定退出码立即终止进程？",
    "options": [
      "process.abort()",
      "process.exit()",
      "process.kill()",
      "process.stop()"
    ],
    "correctIndex": 1,
    "explanation": "process.exit(code) 立即结束进程，0 表示成功、非零表示失败。由于它立即停止，待处理异步工作可能被中断。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 254,
    "type": "theoretical",
    "question": "请求语法有效但所请求的资源不存在时，Node.js API 应返回哪个 HTTP 状态码？",
    "options": [
      "200",
      "301",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "404 Not Found 表示服务器理解请求但找不到资源。500 则表示服务器端意外故障。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Status",
    "topics": [
      "http"
    ]
  },
  {
    "id": 255,
    "type": "theoretical",
    "question": "在 Node.js 服务器中如何读取传入 HTTP 请求的主体？",
    "options": [
      "监听 IncomingMessage 的 \"data\" 和 \"end\" 事件",
      "直接读取 request.body",
      "调用 response.read()",
      "使用 console.input()"
    ],
    "correctIndex": 0,
    "explanation": "http.IncomingMessage 是可读流，因此要累积其 \"data\" 事件中的数据块，并在 \"end\" 事件中完成。没有内置的 request.body 属性。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 256,
    "type": "theoretical",
    "question": "哪个流方法向可写流写入数据，并在该块刷新时调用回调？",
    "options": [
      "stream.push()",
      "stream.read()",
      "无参数的 stream.end()",
      "stream.write()"
    ],
    "correctIndex": 3,
    "explanation": "writable.write(chunk, callback) 把数据排队，并在块处理后调用可选回调。write() 返回 false 表示背压信号。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 257,
    "type": "theoretical",
    "question": "关于 Node.js Buffer，哪项说法正确？",
    "options": [
      "Buffer 像数组一样可调整大小",
      "Buffer 实例是分配在 V8 堆外的固定大小原始内存",
      "Buffer 只能保存 UTF-8 文本",
      "二进制数据方面已弃用 Buffer 而用字符串替代"
    ],
    "correctIndex": 1,
    "explanation": "Buffer 是由外部内存支持的固定长度字节序列，适合二进制数据。其大小在分配时确定且无法更改。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 258,
    "type": "theoretical",
    "question": "哪个 fs 函数异步把整个文件读入内存？",
    "options": [
      "fs.readFileSync()",
      "fs.createReadStream()",
      "fs.readFile()",
      "fs.open()"
    ],
    "correctIndex": 2,
    "explanation": "fs.readFile() 异步读取整个文件，并把内容传给回调或 Promise。对于非常大的文件，流可避免把全部内容载入内存。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 259,
    "type": "theoretical",
    "question": "哪个 path 模块函数以跨平台方式把路径段组合为规范化路径？",
    "options": [
      "path.join()",
      "path.basename()",
      "path.extname()",
      "path.relative()"
    ],
    "correctIndex": 0,
    "explanation": "path.join() 用平台分隔符拼接各段，并解析 \".\" 和 \"..\" 组件。path.resolve() 类似，但总是产生绝对路径。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 260,
    "type": "theoretical",
    "question": "哪个 EventEmitter 方法注册首次调用后即被移除的监听器？",
    "options": [
      "emitter.on()",
      "emitter.addListener()",
      "emitter.emit()",
      "emitter.once()"
    ],
    "correctIndex": 3,
    "explanation": "emitter.once() 添加一次性监听器，事件发射单次后 Node.js 将其移除。emitter.on() 让监听器在每次发射时都保持注册。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 261,
    "type": "theoretical",
    "question": "Node.js 事件循环的哪个阶段执行 setImmediate() 调度的回调？",
    "options": [
      "Timers 阶段",
      "Check 阶段",
      "Poll 阶段",
      "Close 回调阶段"
    ],
    "correctIndex": 1,
    "explanation": "setImmediate() 回调在检查阶段运行，发生在轮询阶段之后。定时器回调在每次循环迭代开始的定时器阶段运行。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 262,
    "type": "theoretical",
    "question": "哪个定时器函数安排回调在至少指定的毫秒延迟后运行？",
    "options": [
      "setImmediate()",
      "setInterval()",
      "setTimeout()",
      "process.nextTick()"
    ],
    "correctIndex": 2,
    "explanation": "setTimeout() 在最小延迟后运行一次回调，而非保证精确时刻。setImmediate() 在 I/O 后运行，setInterval() 会重复运行。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 263,
    "type": "theoretical",
    "question": "Node.js process 对象的哪个属性包含传给脚本的命令行参数？",
    "options": [
      "process.argv",
      "process.args",
      "process.params",
      "process.env"
    ],
    "correctIndex": 0,
    "explanation": "process.argv 是数组，第一个元素是 Node.js 可执行文件，第二个是脚本路径，其余是用户提供的参数。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 264,
    "type": "theoretical",
    "question": "在 Node.js 中如何读取名为 API_TOKEN 的环境变量？",
    "options": [
      "process.getenv('API_TOKEN')",
      "global.API_TOKEN",
      "process.config.API_TOKEN",
      "process.env.API_TOKEN"
    ],
    "correctIndex": 3,
    "explanation": "process.env 以字符串值为对象的形式公开进程环境，因此 process.env.API_TOKEN 返回其值或 undefined。应始终验证必需变量是否存在。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 265,
    "type": "theoretical",
    "question": "在 CommonJS 中，哪个变量引用从模块导出的属性所在对象？",
    "options": [
      "exports.default",
      "module.exports",
      "this.module",
      "global.exports"
    ],
    "correctIndex": 1,
    "explanation": "module.exports 是通过 require() 为模块返回的对象。在被重新赋值前，exports 变量是对同一对象的简写引用。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 266,
    "type": "theoretical",
    "question": "在 Node.js 中，哪个关键字从另一 ES 模块导入绑定？",
    "options": [
      "require",
      "include",
      "import",
      "load"
    ],
    "correctIndex": 2,
    "explanation": "ES 模块使用静态导入声明，Node.js 通过 .mjs 文件或 package.json 中的 \"type\": \"module\" 启用。require() 属于 CommonJS。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 267,
    "type": "theoretical",
    "question": "哪个 package.json 字段告诉 Node.js 默认把 .js 文件视为 ES 模块？",
    "options": [
      "\"type\": \"module\"",
      "\"module\": true",
      "\"esm\": true",
      "\"format\": \"esm\""
    ],
    "correctIndex": 0,
    "explanation": "\"type\" 字段设为 \"module\" 会使该包中的 .js 文件以 ES 模块加载；省略则默认为 CommonJS。.mjs 扩展名无论此字段如何都表示 ESM。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "es-modules"
    ]
  },
  {
    "id": 268,
    "type": "theoretical",
    "question": "哪个 npm 命令安装包并记录到 package.json 的 dependencies 部分？",
    "options": [
      "npm install --save-dev <pkg>",
      "npm link <pkg>",
      "npm uninstall <pkg>",
      "npm install <pkg>"
    ],
    "correctIndex": 3,
    "explanation": "npm install 默认把包加入 dependencies；--save-dev 标志改将其放入 devDependencies。已安装的包位于 node_modules 中。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 269,
    "type": "theoretical",
    "question": "在 async 函数中使用 await 关键字有什么作用？",
    "options": [
      "它阻塞整个 Node.js 进程直到 promise 完成",
      "它暂停该 async 函数直到 promise 完成，但不阻塞事件循环",
      "它自动把回调转换为 promise",
      "如果 promise 用时太久，它会取消该 promise"
    ],
    "correctIndex": 1,
    "explanation": "await 使外层 async 函数的执行挂起，直到被等待的 promise 完成，然后用其值恢复。函数挂起期间，其他事件循环工作继续进行。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 270,
    "type": "theoretical",
    "question": "哪个 Promise 方法在可迭代对象中的所有 promise 都解析后返回已解析的 promise？",
    "options": [
      "Promise.race()",
      "Promise.any()",
      "Promise.all()",
      "Promise.resolve()"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all() 在每个输入 promise 都兑现后解析为结果数组，任一拒绝则立即拒绝。Promise.any() 则以第一个兑现的 promise 解析。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 271,
    "type": "theoretical",
    "question": "JavaScript 中如何捕获 try 块内同步抛出的异常？",
    "options": [
      "用 catch 子句",
      "仅用 finally 子句",
      "用 switch 语句",
      "用事件监听器"
    ],
    "correctIndex": 0,
    "explanation": "try...catch 语句拦截同步错误，并用抛出值执行 catch 块。可选的 finally 块随后总是运行以清理。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 272,
    "type": "theoretical",
    "question": "哪个 Node.js API 在并行线程中运行 JavaScript，并通过 SharedArrayBuffer 共享部分内存？",
    "options": [
      "child_process.fork()",
      "cluster",
      "vm 模块",
      "worker_threads"
    ],
    "correctIndex": 3,
    "explanation": "worker_threads 模块在同一进程的不同线程中运行代码，启用 SharedArrayBuffer 和 MessageChannel 通信。子进程则内存彼此独立。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 273,
    "type": "theoretical",
    "question": "Node.js cluster 模块的主要用途是什么？",
    "options": [
      "把单个文件拆成多个模块",
      "创建共享服务器端口并跨 CPU 核扩展的子进程",
      "压缩 HTTP 响应",
      "管理 npm 依赖"
    ],
    "correctIndex": 1,
    "explanation": "cluster 让多个 Node.js 进程共享监听端口并分发传入连接，通常每个 CPU 核一个工作进程。底层使用 child_process.fork()。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 274,
    "type": "theoretical",
    "question": "哪个 child_process 函数以特定命令派生新进程，并提供 stdin、stdout 和 stderr 的流？",
    "options": [
      "child_process.execFileSync()",
      "child_process.execSync()",
      "child_process.spawn()",
      "仅 child_process.fork()"
    ],
    "correctIndex": 2,
    "explanation": "spawn() 启动命令并返回 ChildProcess，其 stdout 和 stderr 是可读流。exec() 系列缓冲输出，并在进程退出时调用回调。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 275,
    "type": "theoretical",
    "question": "哪个内置 Node.js 模块提供 node --test 命令的测试运行器？",
    "options": [
      "node:test",
      "assert",
      "node:bench",
      "node:check"
    ],
    "correctIndex": 0,
    "explanation": "node:test 模块通过 node --test 调用，发现并运行测试，并通过 TAP 协议报告结果。它可与 assert 模块一起使用。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 276,
    "type": "theoretical",
    "question": "Node.js vm 模块允许你做什么？",
    "options": [
      "创建操作系统虚拟机",
      "静态加密数据",
      "安排重复任务",
      "在隔离的 V8 上下文中编译和运行 JavaScript 代码"
    ],
    "correctIndex": 3,
    "explanation": "vm 创建带自身全局变量的 V8 上下文，使代码可在隔离中编译执行。它不是安全边界，不应用来安全运行不可信代码。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 277,
    "type": "theoretical",
    "question": "util 模块哪个函数把对象转换成适合调试的字符串？",
    "options": [
      "仅 util.format()",
      "util.inspect()",
      "util.promisify()",
      "util.callbackify()"
    ],
    "correctIndex": 1,
    "explanation": "util.inspect() 返回对象的可打印表示，遵循自定义 inspect 钩子和深度选项。它是 console.log 内部处理对象时使用的函数。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 278,
    "type": "theoretical",
    "question": "crypto 模块哪个函数在 Node.js 中生成密码学强的伪随机字节？",
    "options": [
      "crypto.createHash()",
      "crypto.createCipher()",
      "crypto.randomBytes()",
      "仅 crypto.randomInt()"
    ],
    "correctIndex": 2,
    "explanation": "crypto.randomBytes(size) 异步产生安全随机字节的 Buffer，适合盐和令牌。也提供同步和回调变体。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 279,
    "type": "theoretical",
    "question": "perf_hooks 中哪个函数返回以毫秒为单位的高分辨率时间戳，用于测量经过时间？",
    "options": [
      "performance.now()",
      "Date.now()",
      "process.uptime()",
      "performance.timeOrigin()"
    ],
    "correctIndex": 0,
    "explanation": "performance.now() 返回单调递增的高分辨率时间戳，适合测量时长。Date.now() 可能受系统时钟调整影响。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 280,
    "type": "theoretical",
    "question": "哪个 Node.js 诊断功能捕获 JavaScript 堆快照以分析内存泄漏？",
    "options": [
      "仅 --heap-prof 标志",
      "node --check",
      "仅 process.memoryUsage()",
      "inspector 或 heapdump 生成的 V8 堆快照"
    ],
    "correctIndex": 3,
    "explanation": "堆快照记录所有对象及其引用，便于比较快照并找出保留内存。process.memoryUsage() 仅报告汇总统计。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "performance"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconsole.log(typeof require);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "它抛出 ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "在 CommonJS 中，require 是注入每个模块作用域的函数，因此 typeof 返回字符串 function。在 ES 模块中它会是 undefined。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconsole.log(typeof module, typeof exports);\n```",
    "options": [
      "object object",
      "undefined undefined",
      "function object",
      "object function"
    ],
    "correctIndex": 0,
    "explanation": "每个 CommonJS 模块都会收到 module 对象和 exports 对象。两者都是普通对象，因此 typeof 对每个都报告 object。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log(globalThis === global);\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "它抛出 ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "Node.js 以 global 公开其全局对象，而 globalThis 是同一对象的标准名称。因此严格相等检查为 true。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconst x = 5;\nconsole.log(\"value:\", x, { a: 1 });\n```",
    "options": [
      "value: 5 { a: 1 }",
      "value: undefined { a: 1 }",
      "value: 5 [object Object]",
      "仅 value: 5"
    ],
    "correctIndex": 0,
    "explanation": "console.log 用空格连接所有参数，并用 util.inspect 检查对象。因此字面对象显示为 { a: 1 }，而非 [object Object]。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "以下代码的输出由哪个流接收？\n\n```\nconsole.error(\"oops\");\n```",
    "options": [
      "stdout",
      "没有流；它返回 Promise",
      "stdout 和 stderr 两者",
      "stderr"
    ],
    "correctIndex": 3,
    "explanation": "console.error 写入 process.stderr，而 console.log 和 console.info 写入 process.stdout。这使错误消息可与正常程序输出分离。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "用 node app.js alpha beta 运行脚本 app.js。这段代码打印什么？\n\n```\nconsole.log(process.argv.slice(2).join(\",\"));\n```",
    "options": [
      "alpha,beta",
      "node,app.js,alpha,beta",
      "app.js,alpha,beta",
      "（空字符串）"
    ],
    "correctIndex": 0,
    "explanation": "process.argv 以 Node 可执行文件和脚本路径开头。用户参数从索引 2 开始，因此在此切片后剩下 alpha 和 beta。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log(process.version.startsWith(\"v\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "它抛出 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "process.version 保存以小写 v 为前缀的 semver 版本字符串，如 v20.0.0。因此 startsWith 检查返回 true。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "globals"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");\n```",
    "options": [
      "A B C",
      "A C B",
      "B A C",
      "C A B"
    ],
    "correctIndex": 1,
    "explanation": "同步语句立即运行，因此先打印 A 和 C。定时器回调被排入之后的事件循环阶段，因此 B 最后打印。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "从主模块看，关于这段代码哪项说法正确？\n\n```\nsetTimeout(() => console.log(\"timeout\"), 0);\nsetImmediate(() => console.log(\"immediate\"));\n```",
    "options": [
      "timeout 总是先打印",
      "两个回调都不会运行",
      "immediate 总是先打印",
      "顺序可能在各次运行间变化"
    ],
    "correctIndex": 3,
    "explanation": "在顶层，0 毫秒定时器可能在当前定时器阶段触发，也可能推迟到下一循环迭代。因此两个回调的相对顺序不确定。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "sync promise tick",
      "tick promise sync",
      "sync tick promise",
      "promise tick sync"
    ],
    "correctIndex": 2,
    "explanation": "同步代码先运行。之后 nextTick 队列在 promise 微任务队列之前排空，因此 tick 先于 promise。",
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
    "question": "输出顺序是什么？\n\n```\nconsole.log(\"A\");\nnew Promise((resolve) => { console.log(\"B\"); resolve(); }).then(() => console.log(\"C\"));\nconsole.log(\"D\");\n```",
    "options": [
      "A B C D",
      "A D B C",
      "A D C B",
      "A B D C"
    ],
    "correctIndex": 3,
    "explanation": "Promise 执行器同步运行，因此 B 在构造期间打印。then 回调是微任务，在同步的 D 打印后运行。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "event-loop"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nPromise.all([\n  Promise.reject(new Error(\"bad\")),\n  Promise.resolve(1)\n]).catch((e) => console.log(e.message));\n```",
    "options": [
      "bad",
      "1",
      "undefined",
      "catch 回调从不被调用"
    ],
    "correctIndex": 0,
    "explanation": "任一输入 promise 拒绝时，Promise.all 立即以该拒绝原因拒绝。catch 处理函数收到 Error 并打印其 message。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nPromise.allSettled([\n  Promise.resolve(1),\n  Promise.reject(\"x\")\n]).then((r) => console.log(r.map((v) => v.status).join(\",\")));\n```",
    "options": [
      "rejected",
      "fulfilled",
      "fulfilled,rejected",
      "then 回调从不被调用"
    ],
    "correctIndex": 2,
    "explanation": "Promise.allSettled 在每个输入都完成后始终以结果对象数组兑现。每个对象的 status 按输入顺序为 fulfilled 或 rejected。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nPromise.race([\n  new Promise((r) => setTimeout(() => r(\"slow\"), 50)),\n  Promise.resolve(\"fast\")\n]).then((v) => console.log(v));\n```",
    "options": [
      "slow",
      "undefined",
      "fast",
      "它抛出 Error"
    ],
    "correctIndex": 2,
    "explanation": "Promise.race 以第一个完成的输入 promise 完成。已解析的 promise 立即胜出，远早于 50 毫秒定时器触发。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nasync function f() { return 42; }\nconsole.log(f() instanceof Promise);\nf().then((v) => console.log(v));\n```",
    "options": [
      "true 然后 42",
      "42 然后 true",
      "false 然后 42",
      "true 然后 undefined"
    ],
    "correctIndex": 0,
    "explanation": "async 函数总是返回 Promise，即使返回普通值。该 Promise 以 42 兑现，因此 then 回调随后打印 42。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nasync function f() {\n  console.log(\"A\");\n  await null;\n  console.log(\"B\");\n}\nf();\nconsole.log(\"C\");\n```",
    "options": [
      "A B C",
      "C A B",
      "B A C",
      "A C B"
    ],
    "correctIndex": 3,
    "explanation": "async 函数同步运行到 await，因此先打印 A。即使等待非 promise 值也会把其余部分作为微任务挂起，让 C 在 B 之前打印。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nasync function a() { console.log(\"a1\"); await Promise.resolve(); console.log(\"a2\"); }\nasync function b() { console.log(\"b\"); }\na();\nb();\n```",
    "options": [
      "a1 a2 b",
      "b a1 a2",
      "a1 然后 b；a2 从不运行",
      "a1 b a2"
    ],
    "correctIndex": 3,
    "explanation": "调用 a 使其运行到 await 并打印 a1。控制权返回调用方，因此接着运行 b，恢复的 a2 微任务最后打印。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nasync function f() { throw new Error(\"boom\"); }\nf().catch((e) => console.log(e.message));\n```",
    "options": [
      "Uncaught Error: boom",
      "undefined",
      "catch 回调从不被调用",
      "boom"
    ],
    "correctIndex": 3,
    "explanation": "async 函数内的 throw 变成被拒绝的 Promise，而非同步异常。catch 处理函数收到 Error 并打印其 message。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\ntry {\n  throw new Error(\"stop\");\n} catch (err) {\n  console.log(err.message);\n} finally {\n  console.log(\"done\");\n}\n```",
    "options": [
      "stop 然后 done",
      "done 然后 stop",
      "仅 stop",
      "Uncaught Error: stop"
    ],
    "correctIndex": 0,
    "explanation": "捕获的 Error 通过 err.message 公开其消息，因此先打印 stop。finally 块随后总是运行，打印 done。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "这段脚本运行时会发生什么？\n\n```\ntry {\n  setTimeout(() => { throw new Error(\"late\"); }, 0);\n} catch (err) {\n  console.log(\"caught\");\n}\n```",
    "options": [
      "它打印 caught",
      "它什么也不打印并干净退出",
      "throw 被静默忽略",
      "未捕获的 Error: late 终止进程"
    ],
    "correctIndex": 3,
    "explanation": "try 块仅覆盖定时器的调度，不覆盖其回调的运行。之后的 throw 逃出调用栈，变成未捕获异常。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "timers"
    ]
  },
  {
    "id": 301,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nfunction load(cb) { cb(new Error(\"fail\")); }\nload((err, data) => console.log(err ? err.message : data));\n```",
    "options": [
      "undefined",
      "fail",
      "null",
      "它抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "这是错误优先回调约定：失败时第一个参数是 Error。由于 err 为真值，三元表达式打印 err.message。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 302,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconst r = [1, 2, 3].forEach((n) => n * 2);\nconsole.log(r);\n```",
    "options": [
      "[ 2, 4, 6 ]",
      "[ 1, 2, 3 ]",
      "undefined",
      "它抛出 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Array.prototype.forEach 为每个元素调用回调，但刻意返回 undefined。计算出的双倍值被丢弃。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 303,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log([1, 2, 3].map((n) => n * 2));\n```",
    "options": [
      "[ 2, 4, 6 ]",
      "[ 1, 2, 3 ]",
      "6",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Array.prototype.map 根据回调返回值构建新数组。每个元素被加倍，而原数组保持不变。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 304,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log([0, 1, false, 2, \"\", 3].filter(Boolean));\n```",
    "options": [
      "[ 0, 1, false, 2, 3 ]",
      "[ 1, 2, 3 ]",
      "[ 0, false, \"\" ]",
      "[]"
    ],
    "correctIndex": 1,
    "explanation": "filter 仅保留回调返回真值的元素。用 Boolean 作回调会移除 0、false 和空字符串。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 305,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log([1, 2, 3].reduce((sum, n) => sum + n, 10));\n```",
    "options": [
      "6",
      "16",
      "13",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "第二个 reduce 参数是初始累加器值。从 10 开始加 1、2、3 得到 16。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 306,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log(f());\nfunction f() { return \"ok\"; }\n```",
    "options": [
      "ok",
      "undefined",
      "它抛出 ReferenceError",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "函数声明连同实现一并提升，因此 f 在其文本定义前即可调用。调用它返回字符串 ok。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 307,
    "type": "practical",
    "question": "这段脚本运行时会发生什么？\n\n```\nconsole.log(typeof x);\nlet x = 1;\n```",
    "options": [
      "undefined",
      "number",
      "\"undefined\"",
      "ReferenceError: Cannot access x before initialization"
    ],
    "correctIndex": 3,
    "explanation": "let 绑定被提升，但在声明执行前停留在暂时性死区。即使 typeof 触及此类绑定也会抛出 ReferenceError。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "javascript-fundamentals",
      "error-handling"
    ]
  },
  {
    "id": 308,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log(x);\nvar x = 1;\n```",
    "options": [
      "1",
      "undefined",
      "null",
      "它抛出 ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "var 声明被提升并初始化为 undefined。赋值为 1 只在之后那行执行时发生。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 309,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log(\"5\" == 5, \"5\" === 5);\n```",
    "options": [
      "false false",
      "true true",
      "false true",
      "true false"
    ],
    "correctIndex": 3,
    "explanation": "宽松相等把字符串转换为数字，因此第一个比较为 true。严格相等不转换地比较类型，因此第二个为 false。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Equality",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 310,
    "type": "practical",
    "question": "以 NODE_ENV=test 运行时，这段代码打印什么？\n\n```\nconsole.log(process.env.NODE_ENV ?? \"unset\");\n```",
    "options": [
      "unset",
      "undefined",
      "它抛出 TypeError",
      "test"
    ],
    "correctIndex": 3,
    "explanation": "环境变量以字符串属性的形式公开在 process.env 上。由于 NODE_ENV 设为 test，空值合并运算符保留该值。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 311,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log(JSON.stringify({ a: 1, b: undefined, c: () => 2 }));\n```",
    "options": [
      "{\"a\":1}",
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify 省略值为 undefined 或函数的对象属性。只有数字属性 a 留在 JSON 文本中。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 312,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\ntry { JSON.parse(\"{bad}\"); } catch (e) { console.log(e.name); }\n```",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "什么也不打印"
    ],
    "correctIndex": 1,
    "explanation": "格式错误的 JSON 使 JSON.parse 抛出 SyntaxError。catch 块拦截它并打印错误名称。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "error-handling"
    ]
  },
  {
    "id": 313,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconst b = Buffer.from([0xC3, 0xA9]);\nconsole.log(b.length, b.toString(\"utf8\").length);\n```",
    "options": [
      "2 2",
      "1 1",
      "1 2",
      "2 1"
    ],
    "correctIndex": 3,
    "explanation": "Buffer.length 按字节计数，因此该两字节缓冲区长度为 2。按 UTF-8 解码得到单个字符，因此字符串长度为 1。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 314,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.log(Buffer.concat([Buffer.from(\"a\"), Buffer.from(\"b\")]).toString());\n```",
    "options": [
      "a b",
      "97,98",
      "ab",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Buffer.concat 把两个单字节缓冲区合并为两字节缓冲区。不带编码调用 toString 使用 UTF-8，得到文本 ab。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 315,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst path = require(\"path\");\nconsole.log(path.basename(\"/a/b/c.txt\"));\n```",
    "options": [
      "/a/b/c.txt",
      "c.txt",
      "c",
      "/a/b"
    ],
    "correctIndex": 1,
    "explanation": "path.basename 返回路径的最后一部分。对此输入即文件名 c.txt，包括其扩展名。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path",
      "commonjs"
    ]
  },
  {
    "id": 316,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst path = require(\"path\");\nconsole.log(path.posix.join(\"/a\", \"b\", \"..\", \"c\"));\n```",
    "options": [
      "/a/b/../c",
      "/a/b/c",
      "a/c",
      "/a/c"
    ],
    "correctIndex": 3,
    "explanation": "path.posix.join 按 POSIX 规则拼接各段并解析点段。b 与 .. 相互抵消，剩下 /a/c。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 317,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconst u = new URL(\"https://example.com/p?q=1\");\nconsole.log(u.hostname, u.searchParams.get(\"q\"));\n```",
    "options": [
      "example.com 1",
      "example.com/p ?q=1",
      "https://example.com q=1",
      "example.com null"
    ],
    "correctIndex": 0,
    "explanation": "URL 对象公开不带协议或路径的 hostname。searchParams.get 返回指定查询参数的已解码值。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 318,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst qs = require(\"querystring\");\nconsole.log(qs.parse(\"a=1&b=2\").b);\n```",
    "options": [
      "undefined",
      "1",
      "2",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "querystring.parse 把查询文本转换成字符串值对象。键 b 映射到字符串 2。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 319,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => console.log(\"first\"));\ne.on(\"go\", () => console.log(\"always\"));\ne.emit(\"go\"); e.emit(\"go\");\n```",
    "options": [
      "first always，然后 always",
      "always，然后 always",
      "first always，然后 first always",
      "什么也不打印"
    ],
    "correctIndex": 0,
    "explanation": "监听器按注册顺序触发，因此第一次发射打印 first 然后 always。once 监听器在首次调用后被移除，第二次发射只剩 always。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 320,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.on(\"x\", () => {});\nconsole.log(e.emit(\"x\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "它抛出 Error"
    ],
    "correctIndex": 1,
    "explanation": "当至少一个监听器处理了事件时 emit 返回 true，否则返回 false。这里已注册监听器，因此结果为 true。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 321,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst os = require(\"os\");\nconsole.log(os.platform().length > 0, typeof os.freemem());\n```",
    "options": [
      "false string",
      "true string",
      "false number",
      "true number"
    ],
    "correctIndex": 3,
    "explanation": "os.platform 在每个受支持系统上都返回非空平台标识符字符串。os.freemem 以字节数返回可用内存。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 322,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst util = require(\"util\");\nconsole.log(util.format(\"%s:%d\", \"a\", 5));\n```",
    "options": [
      "%s:%d",
      "a:5",
      "a:%d",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "util.format 用字符串替换 %s，用数字替换 %d。生成的格式化字符串是 a:5。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 323,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst assert = require(\"assert\");\ntry { assert.strictEqual(\"1\", 1); console.log(\"ok\"); }\ncatch (e) { console.log(e.code); }\n```",
    "options": [
      "ok",
      "ERR_ASSERTION",
      "TypeError",
      "什么也不打印"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual 用 Object.is 比较，因此字符串与数字不相等。抛出的 AssertionError 带代码 ERR_ASSERTION。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 324,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst crypto = require(\"crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"abc\").digest(\"hex\").length);\n```",
    "options": [
      "32",
      "40",
      "128",
      "64"
    ],
    "correctIndex": 3,
    "explanation": "SHA-256 摘要为 32 字节，十六进制编码每字节用两个字符。因此结果字符串长度为 64。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 325,
    "type": "practical",
    "question": "在 CommonJS 模块中，这段代码打印什么？\n\n```\nconst fs = require(\"fs\");\nconst data = fs.readFileSync(__filename, \"utf8\");\nconsole.log(typeof data);\n```",
    "options": [
      "object",
      "string",
      "buffer",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "提供编码时，readFileSync 把文件内容解码为 JavaScript 字符串，而不是返回 Buffer。typeof 检查报告 string。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "commonjs"
    ]
  },
  {
    "id": 326,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 10);\nclearTimeout(id);\nconsole.log(\"done\");\n```",
    "options": [
      "never 然后 done",
      "done 然后 never",
      "什么也不打印",
      "done"
    ],
    "correctIndex": 3,
    "explanation": "clearTimeout 在定时器触发前取消待处理定时器。只有同步的 console.log 运行，打印 done。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 327,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nlet n = 0;\nconst id = setInterval(() => {\n  console.log(++n);\n  if (n === 2) clearInterval(id);\n}, 1);\n```",
    "options": [
      "仅 1",
      "1 然后 2",
      "1 然后 2 然后 3",
      "什么也不打印"
    ],
    "correctIndex": 1,
    "explanation": "每个周期递增并打印 n。当计数器到达 2 时，在其自身回调内取消该间隔，因此不会有第三个周期。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "callbacks"
    ]
  },
  {
    "id": 328,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nsetImmediate(() => console.log(\"immediate\"));\nprocess.nextTick(() => console.log(\"tick\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "sync immediate tick",
      "tick sync immediate",
      "immediate tick sync",
      "sync tick immediate"
    ],
    "correctIndex": 3,
    "explanation": "同步代码总是先完成。nextTick 回调在事件循环继续前运行，而 setImmediate 在之后的检查阶段处理。",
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
    "question": "这段脚本产生哪个退出码？\n\n```\nprocess.exitCode = 3;\nconsole.log(\"bye\");\n```",
    "options": [
      "3",
      "0",
      "1",
      "它在打印前立即退出"
    ],
    "correctIndex": 0,
    "explanation": "设置 process.exitCode 记录 Node 在事件循环清空时使用的代码。它不会立即退出，因此 bye 仍会在进程以代码 3 结束前打印。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 330,
    "type": "practical",
    "question": "这段代码打印什么？\n\n```\nconsole.count(\"x\");\nconsole.count(\"x\");\n```",
    "options": [
      "x: 1 然后 x: 2",
      "x: 1 然后 x: 1",
      "x: 2 然后 x: 1",
      "什么也不打印"
    ],
    "correctIndex": 0,
    "explanation": "console.count 按标签保存计数器，并在每次调用时打印当前计数。共享标签 x 因此依次产生计数 1 和 2。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 331,
    "type": "practical",
    "question": "打印的是什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"x.txt\", \"Hi\");\nconsole.log(fs.readFileSync(\"x.txt\", \"utf8\"));\n```",
    "options": [
      "Hi",
      "x.txt",
      "<Buffer 48 69>",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "writeFileSync 把字符串 Hi 存入 x.txt。带 utf8 编码的 readFileSync 返回 JavaScript 字符串，因此 console.log 打印 Hi。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "encoding"
    ]
  },
  {
    "id": 332,
    "type": "practical",
    "question": "打印的是什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"a.txt\", \"12345\");\nconst s = fs.statSync(\"a.txt\");\nconsole.log(s.isFile(), s.size);\n```",
    "options": [
      "false 5",
      "true 5",
      "true 0",
      "undefined 5"
    ],
    "correctIndex": 1,
    "explanation": "stats.isFile() 对常规文件为 true。该文件包含五个单字节字符，因此 stats.size 为 5。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 333,
    "type": "practical",
    "question": "打印的是什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.mkdirSync(\"sub\", { recursive: true });\nfs.writeFileSync(\"sub/a.txt\", \"x\");\nconsole.log(fs.readdirSync(\"sub\").includes(\"a.txt\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "sub/a.txt"
    ],
    "correctIndex": 2,
    "explanation": "mkdirSync 创建目录，writeFileSync 在其中创建 a.txt。readdirSync 返回条目名称数组，因此 includes 返回 true。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 334,
    "type": "practical",
    "question": "打印的是什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.join(\"/a\", \"b/\", \"../c\", \"d.txt\"));\n```",
    "options": [
      "/a/b/c/d.txt",
      "/a/b/../c/d.txt",
      "/a/c/../d.txt",
      "/a/c/d.txt"
    ],
    "correctIndex": 3,
    "explanation": "path.posix.join 组合各段并规范化。b/ 段后跟 ../c，两者抵消，剩下 /a/c/d.txt。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 335,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst path = require(\"node:path\");\nconst p = \"/data/report.tar.gz\";\nconsole.log(path.posix.basename(p, \".gz\"), path.posix.extname(p));\n```",
    "options": [
      "report.tar .gz",
      "report.gz .tar",
      "report.tar.gz .gz",
      "report .gz"
    ],
    "correctIndex": 0,
    "explanation": "带后缀的 basename 会从路径的最后一个片段中移除完全匹配的后缀。extname 返回最后一个扩展名，即 .gz。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 336,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.resolve(\"/a/b\", \"../c\", \"./d\"));\n```",
    "options": [
      "/a/b/c/d",
      "/a/c/d",
      "/a/b/../c/d",
      "c/d"
    ],
    "correctIndex": 1,
    "explanation": "resolve 从右向左处理各片段，直到得到一个绝对路径为止。从 /a/b 出发，../c 得到 /a/c，./d 得到 /a/c/d。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 337,
    "type": "practical",
    "question": "文件更改后会打印什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"poll.txt\", \"a\");\nfs.watchFile(\"poll.txt\", { interval: 50 }, (curr, prev) => {\n  console.log(curr.size > prev.size);\n  fs.unwatchFile(\"poll.txt\");\n});\nsetTimeout(() => fs.writeFileSync(\"poll.txt\", \"ab\"), 20);\n```",
    "options": [
      "false",
      "undefined",
      "NaN",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "watchFile 会轮询文件状态，并用当前和之前的 stat 对象调用监听器。第二次写入使大小从 1 增大到 2，因此比较结果为 true。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 338,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst b = Buffer.from(\"A\", \"utf8\");\nconsole.log(b.length, b.toString(\"hex\"), b[0]);\n```",
    "options": [
      "1 41 41",
      "1 65 41",
      "1 41 65",
      "2 41 65"
    ],
    "correctIndex": 2,
    "explanation": "A 的 UTF-8 编码占一个字节，十六进制为 41，十进制为 65。对 Buffer 按索引访问会以数字形式返回字节值。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 339,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst b = Buffer.alloc(3, 7);\nconsole.log(b.length, b.toString(\"hex\"));\n```",
    "options": [
      "3 070707",
      "3 000000",
      "7 070707",
      "3 777"
    ],
    "correctIndex": 0,
    "explanation": "Buffer.alloc 分配三个字节，并将每个字节填充为 7。十六进制输出将每个字节显示为 07，结果为 070707。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 340,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst a = Buffer.from([1, 2]);\nconst b = Buffer.from([3]);\nconsole.log(Buffer.concat([a, b]).toString(\"hex\"));\n```",
    "options": [
      "0102",
      "010203",
      "030201",
      "10203"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.concat 按数组顺序连接这些 Buffer。结果字节为 1、2 和 3，以十六进制字符串表示为 010203。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 341,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst b = Buffer.from(\"abcd\");\nconst s = b.subarray(1, 3);\ns[0] = 90;\nconsole.log(b.toString(\"hex\"), s.toString());\n```",
    "options": [
      "61626364 Zc",
      "615a6364 Zd",
      "61626364 Zd",
      "615a6364 Zc"
    ],
    "correctIndex": 3,
    "explanation": "子数组与原 Buffer 共享同一块内存。写入字节 90 会把 b[1] 改为 Z，因此原始十六进制为 615a6364，视图读取到 Zc。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 342,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst b = Buffer.from(\"Tg==\", \"base64\");\nconsole.log(b.toString(), b.length);\n```",
    "options": [
      "N 1",
      "Tg== 4",
      "N 2",
      "null 1"
    ],
    "correctIndex": 0,
    "explanation": "base64 值 Tg== 解码为代表 N 的一个字节。因此 Buffer 长度为 1，转为 utf8 后打印 N。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 343,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconsole.log(Buffer.from(\"a\").compare(Buffer.from(\"b\")));\n```",
    "options": [
      "0",
      "-1",
      "1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "当第一个 Buffer 排在第二个之前时，Buffer.compare 返回 -1。字节 a 小于字节 b。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 344,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst b = Buffer.from(\"abcabc\");\nconsole.log(b.indexOf(\"bc\"), b.lastIndexOf(\"bc\"));\n```",
    "options": [
      "1 1",
      "0 4",
      "1 4",
      "2 4"
    ],
    "correctIndex": 2,
    "explanation": "indexOf 找到 bc 第一次出现的位置，字节偏移为 1。lastIndexOf 找到最后一次出现的位置，字节偏移为 4。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 345,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst b = Buffer.alloc(4);\nconst n = b.write(\"ABC\", 1, \"utf8\");\nconsole.log(n, b.toString(\"hex\"));\n```",
    "options": [
      "3 41424300",
      "4 01414243",
      "3 414243",
      "3 00414243"
    ],
    "correctIndex": 3,
    "explanation": "write 从偏移 1 开始写入三个字节，因此返回 3。第一个字节仍为零，结果为 00414243。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 346,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst s = String.fromCharCode(233);\nconst e = new TextEncoder();\nconsole.log(e.encode(s).length);\n```",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "TextEncoder 始终将文本编码为 UTF-8。字符 233 需要两个 UTF-8 字节，因此编码后的数组长度为 2。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 347,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconsole.log(btoa(\"hi\"), atob(\"aGk=\"));\n```",
    "options": [
      "aGk= aGk=",
      "aGk= hi",
      "hi aGk=",
      "hi hi"
    ],
    "correctIndex": 1,
    "explanation": "btoa 将二进制字符串编码为 base64，hi 编码后为 aGk=。atob 再将该 base64 字符串解码回 hi。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 348,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst b = Buffer.from(String.fromCharCode(233), \"utf8\");\nconsole.log(b.length, b.toString(\"hex\"));\n```",
    "options": [
      "1 e9",
      "1 c3a9",
      "2 c3a9",
      "2 e9"
    ],
    "correctIndex": 2,
    "explanation": "UTF-8 将字符 233 编码为两个字节 c3 a9。Buffer 长度为 2，其十六进制表示为 c3a9。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 349,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst d = new TextDecoder();\nconsole.log(d.decode(new Uint8Array([0xc3, 0xa9])).length);\n```",
    "options": [
      "0",
      "2",
      "c3a9",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "TextDecoder 将 UTF-8 字节对 c3 a9 转换为一个 JavaScript 字符。结果字符串长度为 1。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 350,
    "type": "practical",
    "question": "流结束后会打印什么？\n\n```\nconst { Readable } = require(\"node:stream\");\nconst s = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\ns.on(\"data\", c => out += c);\ns.on(\"end\", () => console.log(out));\n```",
    "options": [
      "ab",
      "a",
      "ba",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Readable.from 按顺序发出可迭代对象的每一项。data 处理程序追加两个数据块，end 处理程序打印 ab。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst { Writable } = require(\"node:stream\");\nlet out = \"\";\nconst w = new Writable({ write(c, e, cb) { out += c; cb(); } });\nw.end(\"x\");\nw.on(\"finish\", () => console.log(out));\n```",
    "options": [
      "undefined",
      "x",
      "TypeError",
      "cb"
    ],
    "correctIndex": 1,
    "explanation": "在调用 end 并刷新所有写入之后会触发 finish 事件。write 实现先把 x 追加到 out，然后才触发该事件。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst { Readable, Transform } = require(\"node:stream\");\nconst up = new Transform({ transform(c, e, cb) { cb(null, c.toString().toUpperCase()); } });\nReadable.from([\"hi\"]).pipe(up).on(\"data\", c => console.log(c.toString()));\n```",
    "options": [
      "hi",
      "Hi",
      "undefined",
      "HI"
    ],
    "correctIndex": 3,
    "explanation": "transform 将每个接收到的数据块转换为大写字符串。将可读流通过它管道传输后，data 事件收到 HI。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst o = { a: 1, b: undefined, c: () => 2 };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":1}",
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify 会省略值为 undefined 或函数的对象属性。JSON 输出中只剩下 a。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst o = { a: 1, b: 2 };\nconsole.log(JSON.stringify(o, [\"b\"]));\n```",
    "options": [
      "{\"a\":1,\"b\":2}",
      "{\"b\":2}",
      "[\"b\"]",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "数组形式的 replacer 充当属性名的白名单。序列化后的 JSON 中只包含 b。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst j = JSON.stringify({ n: 2, m: 3 });\nconsole.log(JSON.parse(j, (k, v) => k === \"n\" ? v * 10 : v).n);\n```",
    "options": [
      "2",
      "3",
      "20",
      "30"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse 会为每个键调用 reviver。当键为 n 时，值 2 乘以 10，因此最终属性为 20。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst o = { b: 1, a: 2 };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":2,\"b\":1}",
      "{\"b\":1}",
      "undefined",
      "{\"b\":1,\"a\":2}"
    ],
    "correctIndex": 3,
    "explanation": "不是整数形式的字符串键按插入顺序序列化。由于 b 先插入，它出现在 a 之前。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconsole.log(JSON.stringify([[1, 2], [3]]));\n```",
    "options": [
      "[[1,2],[3]]",
      "[1,2,3]",
      "[[1, 2], [3]]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify 保留嵌套数组，默认不添加空格。输出是紧凑数组 [[1,2],[3]]。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "会发生什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.strictEqual(1, \"1\");\nconsole.log(\"ok\");\n```",
    "options": [
      "会打印 ok",
      "会抛出 AssertionError，因为这些值不严格相等",
      "会抛出 TypeError",
      "会把字符串静默转换为 1"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual 使用 Object.is，因此数字 1 与字符串 1 不同。断言在 console.log 运行之前就失败了。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "会发生什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.deepStrictEqual({ a: 1 }, { a: \"1\" });\n```",
    "options": [
      "会通过，因为两个对象都有键 a",
      "会抛出 SyntaxError",
      "会抛出 AssertionError，因为嵌套值的类型不同",
      "会返回 false"
    ],
    "correctIndex": 2,
    "explanation": "deepStrictEqual 比较可枚举的自身属性及其类型。数字 1 与字符串 \"1\" 不严格相等，因此会抛出错误。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.throws(() => JSON.parse(\"nope\"), SyntaxError);\nconsole.log(\"passed\");\n```",
    "options": [
      "SyntaxError",
      "nope",
      "nothing",
      "passed"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse(\"nope\") 抛出 SyntaxError。assert.throws 验证了这种错误类型，因此执行继续并打印 passed。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "json"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.match(\"abc123\", /\\d+$/);\nconsole.log(\"yes\");\n```",
    "options": [
      "yes",
      "abc123",
      "false",
      "no"
    ],
    "correctIndex": 0,
    "explanation": "该正则表达式检查字符串是否以数字结尾。它匹配 123，因此 assert.match 通过并打印 yes。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.rejects(Promise.reject(new Error(\"x\")), /x/).then(() => console.log(\"done\"));\n```",
    "options": [
      "x",
      "done",
      "Error: x",
      "nothing"
    ],
    "correctIndex": 1,
    "explanation": "assert.rejects 返回一个 Promise：当传入的 Promise 以匹配的错误拒绝时，它即兑现。随后 then 回调打印 done。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "promises"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "会发生什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.ok(0, \"zero\");\nconsole.log(\"end\");\n```",
    "options": [
      "会打印 end",
      "会打印 zero",
      "会抛出带有消息 zero 的 AssertionError",
      "会返回 false"
    ],
    "correctIndex": 2,
    "explanation": "当值为假值时，assert.ok 抛出错误。值 0 为假值，因此抛出带有给定消息的 AssertionError。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconsole.log(\"%s %d\", \"n\", 5);\n```",
    "options": [
      "n 5",
      "%s %d",
      "n %d",
      "5 n"
    ],
    "correctIndex": 0,
    "explanation": "console.log 支持 printf 风格的格式说明符。%s 格式化字符串参数，%d 格式化数字参数。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "会打印什么？\n\n```\nprocess.env.NODE_ENV = \"test\";\nconsole.log(process.env.NODE_ENV);\n```",
    "options": [
      "undefined",
      "test",
      "null",
      "NODE_ENV"
    ],
    "correctIndex": 1,
    "explanation": "process.env 以字符串形式公开环境变量，并且可以赋新值。赋入的值 test 会被读回并打印。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconsole.log(process.version[0]);\n```",
    "options": [
      "node",
      "v",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "process.version 是诸如 v20.0.0 这样的版本字符串。因此索引 0 是字母 v。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "globals"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "会打印什么？\n\n```\nlet x = 0;\nconst t = setTimeout(() => x++, 0);\nclearTimeout(t);\nsetTimeout(() => console.log(x), 10);\n```",
    "options": [
      "1",
      "5",
      "undefined",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "clearTimeout 阻止第一个定时器回调运行。后面的定时器打印原始值 0。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nprocess.nextTick(() => console.log(\"C\"));\n```",
    "options": [
      "A C B",
      "A B C",
      "C A B",
      "B A C"
    ],
    "correctIndex": 0,
    "explanation": "同步日志先运行。Node 会先排空 nextTick 队列，再排空 Promise 微任务队列，因此 C 在 B 之前打印。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "process"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "会打印什么？\n\n```\nPromise.resolve(1).then(v => v + 1).then(console.log);\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "Promise"
    ],
    "correctIndex": 1,
    "explanation": "第一个 then 接收 1 并返回 2。链式 then 接收该已解决的值并记录 2。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "会打印什么？\n\n```\nasync function f() { return await Promise.resolve(3); }\nf().then(v => console.log(v));\n```",
    "options": [
      "undefined",
      "Promise",
      "3",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "async 函数返回一个以其返回值解决的 Promise。等待已解决的 Promise 得到 3，then 处理程序打印该值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"go\", v => console.log(v));\ne.emit(\"go\", 7);\n```",
    "options": [
      "undefined",
      "go",
      "0",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "emit 同步调用监听器，并将额外参数传给它们。监听器接收到 7 并打印它。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ a: 1 }));\n```",
    "options": [
      "{ a: 1 }",
      "{ \"a\": 1 }",
      "[object Object]",
      "a=1"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect 为值创建可读的字符串表示。对该对象返回 { a: 1 }，键外没有 JSON 引号。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "console"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0);\n```",
    "options": [
      "false",
      "true",
      "0",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "os.totalmem 以字节为单位返回系统内存大小。在运行中的系统上该值大于零，因此比较结果为 true。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"a\").digest(\"hex\").length);\n```",
    "options": [
      "16",
      "32",
      "64",
      "128"
    ],
    "correctIndex": 2,
    "explanation": "SHA-256 摘要为 32 字节。编码为十六进制时每字节占用两个字符，因此字符串长度为 64。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "encoding"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst { URL } = require(\"node:url\");\nconst u = new URL(\"https://example.com/a?x=1\");\nconsole.log(u.pathname, u.searchParams.get(\"x\"));\n```",
    "options": [
      "/a?x=1 1",
      "/a x=1",
      "/a null",
      "/a 1"
    ],
    "correctIndex": 3,
    "explanation": "URL.pathname 不包括查询字符串，等于 /a。URLSearchParams.get 以字符串 1 返回 x 的值。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.parse(\"a=1&b=2\").b);\n```",
    "options": [
      "2",
      "null",
      "undefined",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "querystring.parse 返回一个将键映射到值的对象。b 的值是字符串 2，console.log 打印时不带引号。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst readline = require(\"node:readline\");\nconsole.log(typeof readline.createInterface);\n```",
    "options": [
      "object",
      "function",
      "undefined",
      "class"
    ],
    "correctIndex": 1,
    "explanation": "readline 模块将 createInterface 导出为可调用的函数。因此 typeof 运算符返回 function。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.runInNewContext(\"1 + 2\"));\n```",
    "options": [
      "undefined",
      "1 + 2",
      "3",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "runInNewContext 在全新上下文中求值源字符串。该表达式求值为 3，并返回该值。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconsole.log(execFileSync(process.execPath, [\"-p\", \"2+3\"], { encoding: \"utf8\" }).trim());\n```",
    "options": [
      "2+3",
      "undefined",
      "0",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "execFileSync 以 -p 运行当前 Node 可执行文件，它求值 2+3 并打印结果。trim 后返回的 stdout 字符串为 5。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "会打印什么？\n\n```\nconst test = require(\"node:test\");\nconsole.log(typeof test);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "test"
    ],
    "correctIndex": 0,
    "explanation": "node:test 模块导出一个带有辅助属性的可调用 test 函数。对于可调用值，typeof 报告 function。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport http from \"node:http\";\nconsole.log(http.STATUS_CODES[404], http.METHODS.includes(\"PATCH\"));\n```",
    "options": [
      "Not Found false",
      "OK true",
      "Not Found true",
      "Moved Permanently true"
    ],
    "correctIndex": 2,
    "explanation": "http.STATUS_CODES 将 404 映射为 Not Found。http.METHODS 是支持的请求方法列表，其中包括 PATCH。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport http from \"node:http\";\ntry {\n  http.validateHeaderName(\"X Test\");\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_HTTP_TOKEN",
      "ERR_INVALID_CHAR",
      "TypeError",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "标头名称必须是有效的 HTTP 标记。空格不允许，因此 validateHeaderName 抛出的错误代码为 ERR_INVALID_HTTP_TOKEN。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport http from \"node:http\";\ntry {\n  http.validateHeaderValue(\"x-test\", \"a\" + String.fromCharCode(10) + \"b\");\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_HTTP_TOKEN",
      "undefined",
      "ERR_INVALID_ARG_TYPE",
      "ERR_INVALID_CHAR"
    ],
    "correctIndex": 3,
    "explanation": "标头值不能包含诸如换行符之类的控制字符。validateHeaderValue 抛出的错误代码为 ERR_INVALID_CHAR，这有助于防止标头注入。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport https from \"node:https\";\nconst a = new https.Agent({ keepAlive: true });\nconsole.log(a.options.keepAlive, a.maxSockets);\n```",
    "options": [
      "false Infinity",
      "true Infinity",
      "true 50",
      "false 50"
    ],
    "correctIndex": 1,
    "explanation": "传给 Agent 的选项存储在 options 上，因此 keepAlive 为 true。在现代 Node.js 中，默认 maxSockets 为 Infinity。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport https from \"node:https\";\nconsole.log(https.globalAgent.keepAlive, new https.Agent().keepAlive);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "在 Node.js 20+ 中，https.globalAgent 默认使用 keep-alive。直接构造的 https.Agent 在未传入选项时仍为 keepAlive false。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport http2 from \"node:http2\";\nconsole.log(http2.constants.HTTP2_HEADER_STATUS, http2.constants.NGHTTP2_NO_ERROR);\n```",
    "options": [
      ":status 0",
      ":status 1",
      ":method 0",
      ":path 8"
    ],
    "correctIndex": 0,
    "explanation": "HTTP2_HEADER_STATUS 是伪标头名称 :status。NGHTTP2_NO_ERROR 是值为零的 nghttp2 错误代码。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport http2 from \"node:http2\";\nconsole.log(http2.constants.HTTP2_HEADER_METHOD, http2.constants.HTTP2_HEADER_SCHEME);\n```",
    "options": [
      ":scheme :authority",
      ":path :status",
      ":method :path",
      ":method :scheme"
    ],
    "correctIndex": 3,
    "explanation": "这些常量以字符串形式给出 HTTP/2 伪标头名称。HTTP2_HEADER_METHOD 是 :method，HTTP2_HEADER_SCHEME 是 :scheme。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconst r = new Response(\"hi\", { status: 201 });\nconsole.log(r.status, r.ok, await r.text());\n```",
    "options": [
      "200 false hi",
      "201 true hi",
      "201 false hi",
      "204 true hi"
    ],
    "correctIndex": 1,
    "explanation": "Response 状态为 201。Response.ok 对 2xx 状态为 true，text 返回正文字符串 hi。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconst h = new Headers({ \"X-Test\": \"a\" });\nh.append(\"x-test\", \"b\");\nconsole.log(h.get(\"X-TEST\"));\n```",
    "options": [
      "a",
      "b",
      "a, b",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "标头名称不区分大小写，因此 append 向同一标头追加第二个值。Headers.get 以逗号加空格连接多个值返回。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会抛出哪个错误？\n\n```\nconst r = new Request(\"https://example.com\", { body: \"x\" });\nconsole.log(r.method, await r.text());\n```",
    "options": [
      "TypeError: Request with GET/HEAD method cannot have body.",
      "TypeError: Body is unusable.",
      "SyntaxError: Unexpected token",
      "无错误；会打印 POST x"
    ],
    "correctIndex": 0,
    "explanation": "省略 method 时 Request 默认使用 GET 方法。Fetch 标准禁止 GET 和 HEAD 请求带正文，因此构造时抛出 TypeError。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Request",
    "topics": [
      "fetch",
      "error-handling"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconsole.log(new URL(\"https://Example.COM:443/a/../b?q=1#f\").href);\n```",
    "options": [
      "https://example.com:443/a/../b?q=1#f",
      "https://Example.COM/b?q=1#f",
      "https://example.com/a/b?q=1#f",
      "https://example.com/b?q=1#f"
    ],
    "correctIndex": 3,
    "explanation": "URL 解析器将主机转为小写、移除默认端口 443，并解析点片段。因此序列化后的 href 为 https://example.com/b?q=1#f。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconst u = new URL(\"https://x.test/p?a=1&a=2\");\nu.searchParams.set(\"a\", \"3\");\nconsole.log(u.search, u.searchParams.get(\"a\"));\n```",
    "options": [
      "?a=1&a=2 3",
      "?a=3 3",
      "?a=3 null",
      "?a=1&a=2&a=3 3"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams.set 替换该参数的全部已有值。序列化后的查询变为 ?a=3，get 返回 3。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/URLSearchParams",
    "topics": [
      "url"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(querystring.stringify({ a: \"1 2\", b: [\"x\", \"y\"] }));\n```",
    "options": [
      "a=1+2&b=x&b=y",
      "a=1%202&b=%5Bx%2Cy%5D",
      "a=1%202&b=x&b=y",
      "a=1%202&b=x%2Cy"
    ],
    "correctIndex": 2,
    "explanation": "querystring.stringify 将空格编码为 %20。数组值以重复的键发出，每个元素一对。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(JSON.stringify(querystring.parse(\"a=1&a=2&b=\")));\n```",
    "options": [
      "{\"a\":[\"1\",\"2\"],\"b\":\"\"}",
      "{\"a\":\"1,2\",\"b\":\"\"}",
      "{\"a\":[\"1\",\"2\"],\"b\":null}",
      "{\"a\":[\"1\",\"2\"]}"
    ],
    "correctIndex": 0,
    "explanation": "重复的键变为字符串值组成的数组。空值解析为空字符串，因此 JSON.stringify 将 b 显示为 \"\"。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "json"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport dns from \"node:dns\";\nconsole.log(dns.ADDRCONFIG, dns.V4MAPPED, dns.ALL);\n```",
    "options": [
      "1 2 4",
      "1024 256 2048",
      "1 2 256",
      "1024 2048 256"
    ],
    "correctIndex": 3,
    "explanation": "dns 模块导出查找选项的数字标志。在 Node.js 中它们是 ADDRCONFIG 1024、V4MAPPED 2048 和 ALL 256。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport dns from \"node:dns\";\ndns.setDefaultResultOrder(\"ipv4first\");\nconsole.log(dns.getDefaultResultOrder());\n```",
    "options": [
      "verbatim",
      "ipv4first",
      "ipv6first",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "setDefaultResultOrder 改变 dns.lookup 的结果排序方式。getDefaultResultOrder 返回新设置的值，此处为 ipv4first。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport net from \"node:net\";\nconsole.log(net.isIP(\"127.0.0.1\"), net.isIP(\"::1\"), net.isIP(\"999.1.1.1\"));\n```",
    "options": [
      "6 4 0",
      "4 0 6",
      "4 6 0",
      "0 6 4"
    ],
    "correctIndex": 2,
    "explanation": "net.isIP 对 IPv4 返回 4，对 IPv6 返回 6，对无效地址返回 0。第三个地址无效，因为 999 超出 IPv4 字节范围。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport net from \"node:net\";\nconsole.log(net.isIPv4(\"10.0.0.1\"), net.isIPv6(\"fe80::1\"));\n```",
    "options": [
      "true true",
      "false true",
      "true false",
      "4 6"
    ],
    "correctIndex": 0,
    "explanation": "isIPv4 和 isIPv6 返回布尔值而不是地址族编号。两个地址都有效，因此输出为 true true。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport tls from \"node:tls\";\nconsole.log(tls.DEFAULT_MIN_VERSION, tls.DEFAULT_MAX_VERSION);\n```",
    "options": [
      "TLSv1.0 TLSv1.3",
      "TLSv1.2 TLSv1.3",
      "TLSv1.2 TLSv1.2",
      "TLSv1.3 TLSv1.2"
    ],
    "correctIndex": 1,
    "explanation": "这些常量描述默认支持的 TLS 范围。在 Node.js 20+ 中，最小值为 TLSv1.2，最大值为 TLSv1.3。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport tls from \"node:tls\";\nconsole.log(typeof tls.createSecureContext().context);\n```",
    "options": [
      "string",
      "undefined",
      "number",
      "object"
    ],
    "correctIndex": 3,
    "explanation": "createSecureContext 返回一个 SecureContext 对象。其 context 属性是一个内部对象，因此 typeof 报告 object。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 401,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport crypto from \"node:crypto\";\nconst key = \"dGhlIHNhbXBsZSBub25jZQ==\";\nconst guid = \"258EAFA5-E914-47DA-95CA-C5AB0DC85B11\";\nconsole.log(crypto.createHash(\"sha1\").update(key + guid).digest(\"base64\"));\n```",
    "options": [
      "s3pPLMBiTxaQ9kYGzzhZRbK+xO=",
      "s3pPLMBiTxaQ9kYGzzhZRbK+xOo",
      "s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
      "dGhlIHNhbXBsZSBub25jZQ=="
    ],
    "correctIndex": 2,
    "explanation": "WebSocket 握手将客户端键与固定 GUID 拼接，用 SHA-1 哈希，再将摘要编码为 base64。期望的 Sec-WebSocket-Accept 值为 s3pPLMBiTxaQ9kYGzzhZRbK+xOo=。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 402,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport http from \"node:http\";\nconsole.log(http.STATUS_CODES[101]);\n```",
    "options": [
      "Switching Protocols",
      "Upgrade Required",
      "OK",
      "Not Found"
    ],
    "correctIndex": 0,
    "explanation": "WebSocket 握手从 HTTP 升级请求开始。服务器以 101 响应，其标准理由短语为 Switching Protocols。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 403,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport crypto from \"node:crypto\";\nconsole.log(crypto.timingSafeEqual(Buffer.from(\"abc\"), Buffer.from(\"abc\")));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH"
    ],
    "correctIndex": 1,
    "explanation": "timingSafeEqual 以恒定时间比较等长 Buffer。相同的 Buffer 返回 true。",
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
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport crypto from \"node:crypto\";\ntry {\n  crypto.timingSafeEqual(Buffer.from(\"a\"), Buffer.from(\"ab\"));\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_ARG_TYPE",
      "ERR_CRYPTO_INVALID_DIGEST",
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "无错误；会打印 false"
    ],
    "correctIndex": 2,
    "explanation": "timingSafeEqual 要求两个 Buffer 的字节长度相同。长度不同会抛出代码为 ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH 的错误。",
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
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport crypto from \"node:crypto\";\nconst hex = crypto.createHash(\"sha256\").update(\"node\").digest(\"hex\");\nconsole.log(hex.length, hex.slice(0, 8));\n```",
    "options": [
      "32 545ea538",
      "64 545ea539",
      "64 545ea53",
      "64 545ea538"
    ],
    "correctIndex": 3,
    "explanation": "SHA-256 摘要为 32 字节，即 64 个十六进制字符。输入 node 的前八个十六进制字符为 545ea538。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 406,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport path from \"node:path\";\nconsole.log(path.posix.normalize(\"/srv/../etc/./passwd\"));\n```",
    "options": [
      "/etc/passwd",
      "/srv/etc/passwd",
      "/etc/./passwd",
      "/srv/../etc/passwd"
    ],
    "correctIndex": 0,
    "explanation": "posix.normalize 解析点片段并折叠冗余的分隔符。它将路径变为 /etc/passwd。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "security",
      "path"
    ]
  },
  {
    "id": 407,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport { Readable } from \"node:stream\";\nconsole.log(JSON.stringify(await Readable.from([\"a\", \"b\"]).toArray()));\n```",
    "options": [
      "a,b",
      "[\"a\", \"b\"]",
      "[\"a\",\"b\"]",
      "[ \"a\", \"b\" ]"
    ],
    "correctIndex": 2,
    "explanation": "Readable.toArray 将所有数据块收集成一个数组。JSON.stringify 去掉空格，生成 [\"a\",\"b\"]。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 408,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconst b = Buffer.from(\"abc\");\nconsole.log(b.length, b.toString(\"hex\"), b.subarray(1).toString());\n```",
    "options": [
      "3 616263 abc",
      "3 616263 bc",
      "3 626361 bc",
      "2 616263 bc"
    ],
    "correctIndex": 1,
    "explanation": "该 Buffer 保存三个 UTF-8 字节。它们的十六进制形式为 616263，从索引 1 开始的子数组解码为 bc。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 409,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport path from \"node:path\";\nconsole.log(path.posix.extname(\"/a/b.tar.gz\"), path.posix.basename(\"/a/b.txt\", \".txt\"));\n```",
    "options": [
      ".txt b",
      ".gz b.txt",
      ".gz /a/b",
      ".gz b"
    ],
    "correctIndex": 3,
    "explanation": "extname 返回最后一个扩展名 .gz。带后缀参数的 basename 会移除该后缀，只留下 b。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 410,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印哪些行？\n\n```\nimport { EventEmitter } from \"node:events\";\nconst e = new EventEmitter();\ne.on(\"x\", () => console.log(\"one\"));\ne.once(\"x\", () => console.log(\"two\"));\ne.emit(\"x\");\ne.emit(\"x\");\n```",
    "options": [
      "先 one，再 two，然后再 one",
      "先 one，再 two，然后再 two",
      "先 two，再 one，然后再 one",
      "先 one，再 one，然后再 two"
    ],
    "correctIndex": 0,
    "explanation": "监听器按注册顺序运行。once 监听器只在第一次 emit 时触发，而 on 监听器在两次 emit 时都会触发。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 411,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconsole.log(typeof process.exitCode, Array.isArray(process.argv));\n```",
    "options": [
      "number true",
      "undefined false",
      "undefined true",
      "object true"
    ],
    "correctIndex": 2,
    "explanation": "在代码设置它之前，process.exitCode 为 undefined。process.argv 始终是字符串数组。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 412,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconsole.log(\"%s=%d\", \"count\", 5);\n```",
    "options": [
      "count %d 5",
      "count=5",
      "%s=5",
      "count=undefined"
    ],
    "correctIndex": 1,
    "explanation": "console.log 使用 util.format 的替换：%s 变为 count，%d 变为 5，因此该行为 count=5。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 413,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nlet x = 0;\nsetTimeout(() => { x += 1; console.log(x); }, 0);\nqueueMicrotask(() => { x += 2; console.log(x); });\n```",
    "options": [
      "先 0，然后 2",
      "先 2，然后 2",
      "先 3，然后 2",
      "先 2，然后 3"
    ],
    "correctIndex": 3,
    "explanation": "在事件循环中，微任务先于定时器运行。queueMicrotask 先使 x 等于 2，然后定时器使其变为 3。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 414,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport util from \"node:util\";\nconsole.log(util.inspect({ a: 1, b: undefined }, { depth: 0 }));\n```",
    "options": [
      "{ a: 1, b: undefined }",
      "{\"a\":1,\"b\":undefined}",
      "{ a: 1 }",
      "{ a: 1, b: null }"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect 生成类似 JavaScript 的表示，并保留 undefined 属性。这与会丢弃 undefined 值的 JSON.stringify 不同。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "json"
    ]
  },
  {
    "id": 415,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport assert from \"node:assert\";\ntry {\n  assert.strictEqual(1, \"1\");\n} catch (e) {\n  console.log(e.code, e.name);\n}\n```",
    "options": [
      "ERR_ASSERTION Error",
      "ERR_ASSERTION AssertionError",
      "ERR_INVALID_ARG_TYPE AssertionError",
      "无错误；会打印 undefined"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual 使用 Object.is，对不同类型会失败。断言错误携带代码 ERR_ASSERTION 和名称 AssertionError。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 416,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport vm from \"node:vm\";\nconsole.log(vm.runInNewContext(\"1 + 2\"));\n```",
    "options": [
      "undefined",
      "NaN",
      "3",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "runInNewContext 在全新上下文中将字符串作为 JavaScript 求值。该表达式求值为 3。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 417,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconsole.log(JSON.stringify({ a: undefined, b: 1, c: () => 2 }));\n```",
    "options": [
      "{\"b\":1}",
      "{\"a\":null,\"b\":1,\"c\":null}",
      "{\"a\":undefined,\"b\":1,\"c\":()=>2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify 会省略值为 undefined 或函数的对象属性。序列化后的对象中只剩下 b。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 418,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconst ps = [Promise.resolve(1), 2];\nconsole.log(await Promise.all(ps));\n```",
    "options": [
      "[1, 2]",
      "[ 2, 1 ]",
      "Promise { <pending> }",
      "[ 1, 2 ]"
    ],
    "correctIndex": 3,
    "explanation": "Promise.all 用 Promise.resolve 包装非 Promise 值，并保留输入顺序。等待的结果经 console.log 打印为 [ 1, 2 ]。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "async-await"
    ]
  },
  {
    "id": 419,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nasync function f() { throw new Error(\"bad\"); }\ntry {\n  await f();\n} catch (e) {\n  console.log(e.message);\n}\n```",
    "options": [
      "Error: bad",
      "bad",
      "undefined",
      "ERR_BAD"
    ],
    "correctIndex": 1,
    "explanation": "async 函数抛出时会返回一个被拒绝的 Promise。await 将拒绝转化为抛出的异常，因此 catch 块记录消息 bad。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 420,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\ntry {\n  JSON.parse(\"nope\");\n} catch (e) {\n  console.log(e instanceof SyntaxError);\n}\n```",
    "options": [
      "false",
      "TypeError",
      "true",
      "SyntaxError: Unexpected token"
    ],
    "correctIndex": 2,
    "explanation": "无效的 JSON 使 JSON.parse 抛出 SyntaxError。因此 instanceof 检查返回 true。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "json"
    ]
  },
  {
    "id": 421,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconst m = await import(\"node:path\");\nconsole.log(typeof m.posix.join);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "动态 import 返回模块命名空间对象。posix.join 是 node:path 导出的函数，因此 typeof 报告 function。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 422,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport { createRequire } from \"node:module\";\nconst require = createRequire(import.meta.url);\nconsole.log(typeof require(\"node:path\").join);\n```",
    "options": [
      "object",
      "undefined",
      "TypeError",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "createRequire 使 ES 模块中可以使用 CommonJS 风格的 require。path 模块将 join 导出为函数。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 423,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport url from \"node:url\";\nconsole.log(url.domainToASCII(\"b\" + String.fromCharCode(252) + \"cher.example\"));\n```",
    "options": [
      "bcher.example",
      "xn--bcher-kva.example",
      "xn--cher-zra.example",
      "xn--bcher.example"
    ],
    "correctIndex": 1,
    "explanation": "domainToASCII 将 Unicode 域名转换为其 punycode 形式。带变音符号的 bucher 域名变为 xn--bcher-kva.example。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "encoding"
    ]
  },
  {
    "id": 424,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport http from \"node:http\";\nconsole.log(http.globalAgent.keepAlive, new http.Agent().keepAlive);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "在现代 Node.js 中，http.globalAgent 默认启用 keep-alive。普通 http.Agent 实例未经配置时仍为 keepAlive false。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 425,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconst r = new Response(null, { status: 302, headers: { Location: \"/x\" } });\nconsole.log(r.status, r.headers.get(\"location\"), r.ok);\n```",
    "options": [
      "302 /x false",
      "302 /x true",
      "200 /x false",
      "302 null false"
    ],
    "correctIndex": 0,
    "explanation": "Response 保留状态 302 及 Location 标头。由于状态不在 200 到 299 范围内，Response.ok 为 false。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Response",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 426,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport http2 from \"node:http2\";\nconsole.log(typeof http2.createServer, typeof http2.createSecureServer);\n```",
    "options": [
      "function undefined",
      "function function",
      "object function",
      "function object"
    ],
    "correctIndex": 1,
    "explanation": "http2 模块提供两个服务器工厂。createServer 用于明文 HTTP/2，createSecureServer 用于 TLS 保护的 HTTP/2。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "https"
    ]
  },
  {
    "id": 427,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport tls from \"node:tls\";\nconsole.log(tls.getCiphers().length > 0, tls.getCiphers().every((c) => typeof c === \"string\"));\n```",
    "options": [
      "false true",
      "true false",
      "false false",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "getCiphers 返回支持的 SSL 密码名称数组。该数组非空，且每一项都是字符串。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 428,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(querystring.escape(\"<script>&\"));\n```",
    "options": [
      "%3Cscript%3E%26",
      "<script>%26",
      "%3Cscript%3E&",
      "%3Cscript%3E%26%3B"
    ],
    "correctIndex": 0,
    "explanation": "querystring.escape 对非保留字符集中的字符进行百分号编码。尖括号和与号分别变为 %3C、%3E 和 %26。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 429,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nconst h = new Headers({ a: \"1\" });\nconsole.log(JSON.stringify([...h.keys()]));\n```",
    "options": [
      "[]",
      "[\"X-TEST\"]",
      "[\"a\"]",
      "[\"a\",\"a\"]"
    ],
    "correctIndex": 2,
    "explanation": "Headers.keys 遍历规范化为小写的标头名称。JSON.stringify 将单个名称序列化为 [\"a\"]。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 430,
    "type": "practical",
    "question": "这个 Node.js 20+ ESM 代码片段会打印什么？\n\n```\nimport http2 from \"node:http2\";\nconst u = new URL(\"https://x.test:8443/p\");\nconsole.log(http2.constants.HTTP2_HEADER_AUTHORITY, u.host);\n```",
    "options": [
      ":authority x.test",
      ":authority x.test:8443",
      ":host x.test:8443",
      ":path x.test:8443"
    ],
    "correctIndex": 1,
    "explanation": "HTTP2_HEADER_AUTHORITY 是 :authority 伪标头。URL.host 包含主机和非默认端口，即 x.test:8443。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "url"
    ]
  },
  {
    "id": 431,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nimport path from \"node:path\";\nconsole.log(path.basename(\"/a/b.txt\"), path.extname(\"b.txt\"));\n```",
    "options": [
      "b .txt",
      "b.txt .txt",
      "/a/b.txt .txt",
      "b.txt txt"
    ],
    "correctIndex": 1,
    "explanation": "path.basename 返回最后一个路径片段，path.extname 返回包括点号在内的扩展名。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 432,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path === require(\"path\"), typeof path.join);\n```",
    "options": [
      "false function",
      "true string",
      "true function",
      "false string"
    ],
    "correctIndex": 2,
    "explanation": "CommonJS 会缓存模块，node: 前缀解析到与 \"path\" 相同的内置 path 模块。typeof path.join 为 function。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 433,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst p = JSON.parse('{\"name\":\"x\",\"type\":\"module\"}');\nconsole.log(p.type, p.main);\n```",
    "options": [
      "module undefined",
      "module commonjs",
      "undefined module",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "解析后的对象将 type 设为 \"module\"，且没有 main 属性，因此读取 p.main 得到 undefined。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "json"
    ]
  },
  {
    "id": 434,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst p = JSON.parse('{\"scripts\":{\"test\":\"node --test\",\"start\":\"node app.js\"}}');\nconsole.log(Object.keys(p.scripts).join(\",\"), p.scripts.start);\n```",
    "options": [
      "start,test node --test",
      "test node --test",
      "start node app.js",
      "test,start node app.js"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys 在此处保留插入顺序，得到 test,start，p.scripts.start 为 node app.js。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 435,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconsole.log(require.resolve(\"node:fs\"), require.resolve(\"path\"));\n```",
    "options": [
      "fs path",
      "node:fs path",
      "node:fs /usr/lib/node/path.js",
      "fs /path.js"
    ],
    "correctIndex": 1,
    "explanation": "对核心模块，require.resolve 返回内置说明符本身，因此结果为 node:fs 和 path。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "commonjs"
    ]
  },
  {
    "id": 436,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconsole.log(execFileSync(process.execPath, [\"-p\", \"2+3\"], { encoding: \"utf8\" }).trim());\n```",
    "options": [
      "5",
      "2+3",
      "undefined",
      "an Error"
    ],
    "correctIndex": 0,
    "explanation": "子进程运行 node -p 2+3，它求值表达式并写出 5，末尾换行由 trim 去除。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 437,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst { spawnSync } = require(\"node:child_process\");\nconst r = spawnSync(process.execPath, [\"-e\", \"process.exit(7)\"], { encoding: \"utf8\" });\nconsole.log(r.status, r.error === undefined);\n```",
    "options": [
      "7 false",
      "null true",
      "7 true",
      "error 7"
    ],
    "correctIndex": 2,
    "explanation": "子进程以代码 7 退出且没有生成失败，因此 status 为 7，error 为 undefined。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 438,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst w = new Worker(\"const { parentPort } = require('node:worker_threads'); parentPort.postMessage(21*2);\", { eval: true });\nw.once('message', m => { console.log(m); w.terminate(); });\n```",
    "options": [
      "0",
      "null",
      "84",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "工作线程求值该字符串，发送 21 * 2，父进程在消息处理程序中接收到 42。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 439,
    "type": "practical",
    "question": "这在主进程中会打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.isPrimary, typeof cluster.fork, typeof cluster.setupPrimary);\n```",
    "options": [
      "false function function",
      "true function function",
      "true undefined function",
      "true function undefined"
    ],
    "correctIndex": 1,
    "explanation": "主进程的 isPrimary 为 true，并将 fork 与 setupPrimary 都公开为函数。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 440,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst ah = require(\"node:async_hooks\");\nconst id = ah.executionAsyncId();\nconsole.log(typeof id, id > 0);\n```",
    "options": [
      "number true",
      "number false",
      "string true",
      "undefined true"
    ],
    "correctIndex": 0,
    "explanation": "executionAsyncId 返回数字型的异步资源 id，活动执行上下文的 id 为正数。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "globals"
    ]
  },
  {
    "id": 441,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({ x: 2 });\nconsole.log(vm.runInContext(\"x + 40\", ctx), typeof ctx.x);\n```",
    "options": [
      "42 string",
      "0 number",
      "42 number",
      "undefined number"
    ],
    "correctIndex": 2,
    "explanation": "runInContext 针对沙盒值 2 求值 x + 40，沙盒属性仍为数字。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 442,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst repl = require(\"node:repl\");\nconsole.log(typeof repl.start, typeof repl.REPLServer);\n```",
    "options": [
      "object function",
      "function object",
      "undefined function",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "repl 模块导出 start 函数和 REPLServer 类，二者都是函数。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 443,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.throws(() => { null.x; }, TypeError);\nconsole.log(\"ok\");\n```",
    "options": [
      "nothing",
      "ok",
      "TypeError",
      "ERR_ASSERTION"
    ],
    "correctIndex": 1,
    "explanation": "读取 null 的属性会抛出 TypeError，assert.throws 接受它，然后记录 ok。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 444,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst base = console.log;\nconsole.log = (...args) => base(\"LOG:\", ...args);\nconsole.log(\"hi\");\nconsole.log = base;\n```",
    "options": [
      "LOG: hi",
      "hi",
      "LOG: LOG: hi",
      "nothing"
    ],
    "correctIndex": 0,
    "explanation": "包装函数向保存的日志函数转发一个额外的前缀参数，因此该行为 LOG: hi。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 445,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst a = [1, 2, 3];\nconsole.log(a.map(x => x * 2).join(\"-\"), typeof null);\n```",
    "options": [
      "1-2-3 object",
      "2-4-6 null",
      "2-4-6 object",
      "2-4-6 number"
    ],
    "correctIndex": 2,
    "explanation": "map 将每个元素加倍，join 生成 2-4-6，而 typeof null 是遗留值 object。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 446,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nPromise.resolve(3).then(x => x + 1).then(console.log);\n```",
    "options": [
      "3",
      "undefined",
      "Promise",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "第一个 then 接收 3 并返回 4，下一个 then 将其传给 console.log。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 447,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nasync function f() { return await Promise.resolve(5); }\nf().then(v => console.log(v + 1));\n```",
    "options": [
      "5",
      "6",
      "undefined",
      "Promise"
    ],
    "correctIndex": 1,
    "explanation": "async 函数解决为 5，然后兑现回调打印 5 + 1。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 448,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nfunction apply(x, cb) { return cb(x); }\nconsole.log(apply(4, n => n * 3));\n```",
    "options": [
      "12",
      "4",
      "7",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "apply 以 4 调用回调，回调返回 12，并被记录下来。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 449,
    "type": "practical",
    "question": "这会打印什么？\n\n```\ntry { throw new Error(\"bad\"); } catch (e) { console.log(e.name, e.message); }\n```",
    "options": [
      "bad Error",
      "TypeError bad",
      "Error bad",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "抛出的 Error 的 name 为 Error，message 为 bad，二者都传给 console.log。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 450,
    "type": "practical",
    "question": "未连接检查器时，这会打印什么？\n\n```\nlet x = 1;\ndebugger;\nx += 1;\nconsole.log(x);\n```",
    "options": [
      "1",
      "undefined",
      "debugger",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "未连接调试器时，debugger 语句不起作用，因此 x 在记录前变为 2。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst s = JSON.stringify({ a: 1, b: undefined, c: [null] });\nconsole.log(s);\n```",
    "options": [
      "{\"a\":1,\"b\":undefined,\"c\":[null]}",
      "{\"a\":1,\"c\":[null]}",
      "{\"a\":1,\"c\":[]}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JSON.stringify 会省略值为 undefined 的对象属性，但保留数组内的 null。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconsole.log(typeof globalThis, globalThis === global, typeof Buffer);\n```",
    "options": [
      "object true function",
      "object false function",
      "undefined true function",
      "object true object"
    ],
    "correctIndex": 0,
    "explanation": "globalThis 是一个对象，它在 Node.js 中与 global 是同一对象，Buffer 是构造函数函数。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "在普通 Node.js 进程中，这会打印什么？\n\n```\nconsole.log(process.version.startsWith(\"v\"), typeof process.argv, process.exitCode);\n```",
    "options": [
      "false object undefined",
      "true array undefined",
      "true object undefined",
      "true object 0"
    ],
    "correctIndex": 2,
    "explanation": "Node 版本以 v 开头，process.argv 是数组但数组的 typeof 为 object，exitCode 在设置前为 undefined。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nprocess.env.QUIZ = \"7\";\nconsole.log(typeof process.env.QUIZ, Number(process.env.QUIZ) + 1);\n```",
    "options": [
      "number 8",
      "string 7",
      "undefined 8",
      "string 8"
    ],
    "correctIndex": 3,
    "explanation": "环境变量的值为字符串，Number 将 \"7\" 转为 7 后再加 1。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconsole.log(\"%s=%d\", \"x\", 5);\n```",
    "options": [
      "%s=%d",
      "x=5",
      "x 5",
      "x=NaN"
    ],
    "correctIndex": 1,
    "explanation": "console.log 使用格式占位符，将 %s 替换为 x，将 %d 替换为 5。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "这会立即打印什么？\n\n```\nlet n = 0;\nconst t = setTimeout(() => n++, 0);\nconsole.log(n, typeof t);\n```",
    "options": [
      "0 object",
      "1 object",
      "0 number",
      "0 undefined"
    ],
    "correctIndex": 0,
    "explanation": "定时器回调在当前代码之后运行，因此 n 仍为 0，Node.js 中 setTimeout 返回 Timeout 对象。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nsetImmediate(() => console.log(\"C\"));\nconsole.log(\"D\");\n```",
    "options": [
      "A B C D",
      "A C B D",
      "A D B C",
      "A D C B"
    ],
    "correctIndex": 2,
    "explanation": "同步日志先出现，然后是微任务，然后是 setImmediate 的检查阶段回调。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.cpus, os.availableParallelism() > 0);\n```",
    "options": [
      "object true",
      "function false",
      "object false",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "os.cpus 是一个函数，availableParallelism 返回可用并行度的正数估计。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "os"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst EventEmitter = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"x\", v => console.log(v * 2));\ne.emit(\"x\", 4);\n```",
    "options": [
      "4",
      "8",
      "undefined",
      "error"
    ],
    "correctIndex": 1,
    "explanation": "emit 以 4 调用监听器，监听器记录 4 * 2。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst EventEmitter = require(\"node:events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => console.log(\"once\"));\ne.emit(\"go\"); e.emit(\"go\");\n```",
    "options": [
      "once",
      "once once",
      "nothing",
      "error"
    ],
    "correctIndex": 0,
    "explanation": "once 监听器只在第一次 emit 时运行，因此只打印一行。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"a:%s n:%d\", \"x\", 3), typeof util.promisify);\n```",
    "options": [
      "a:x n:3 object",
      "a:%s n:%d function",
      "a:x n:3 function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "util.format 应用字符串和数字占位符，util.promisify 是一个函数。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "logging"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\nr.on(\"data\", c => out += c);\nr.on(\"end\", () => console.log(out));\n```",
    "options": [
      "a",
      "b",
      "ba",
      "ab"
    ],
    "correctIndex": 3,
    "explanation": "Readable.from 按顺序发出这些字符串，data 处理程序将它们拼接为 ab。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "events"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst b = Buffer.from(\"héllo\");\nconsole.log(b.length, b.toString(\"utf8\"));\n```",
    "options": [
      "5 héllo",
      "6 héllo",
      "6 h?llo",
      "7 héllo"
    ],
    "correctIndex": 1,
    "explanation": "Buffer 长度是字节长度，é 占用两个 UTF-8 字节，总共为六个字节。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(typeof fs.readFileSync, typeof fs.promises.readFile);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "回调风格的模块方法和基于 Promise 的方法都是函数。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.join(\"/a\", \"b\", \"../c\"), path.posix.basename(\"/x/y.txt\"));\n```",
    "options": [
      "/a/b/c y.txt",
      "/a/c x.txt",
      "/a/c y.txt",
      "/b/c y.txt"
    ],
    "correctIndex": 2,
    "explanation": "posix.join 将父目录片段规范化为 /a/c，basename 返回 y.txt。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconst cb = () => {};\nfs.watchFile(\"x.txt\", cb);\nconsole.log(typeof cb, typeof fs.unwatchFile);\nfs.unwatchFile(\"x.txt\");\n```",
    "options": [
      "object function",
      "function undefined",
      "undefined function",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "cb 是一个箭头函数，fs.unwatchFile 被导出为移除监视的函数。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst http = require(\"node:http\");\nconsole.log(http.STATUS_CODES[200], http.STATUS_CODES[404]);\n```",
    "options": [
      "OK 404",
      "OK Not Found",
      "200 Not Found",
      "undefined undefined"
    ],
    "correctIndex": 1,
    "explanation": "http.STATUS_CODES 将数字状态代码映射为其标准理由短语。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst https = require(\"node:https\");\nconsole.log(typeof https.createServer, typeof https.request);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "https 模块将 createServer 和 request 都导出为函数。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(typeof http2.createServer, typeof http2.constants);\n```",
    "options": [
      "function function",
      "object object",
      "function object",
      "undefined object"
    ],
    "correctIndex": 2,
    "explanation": "http2.createServer 是一个函数，而 http2.constants 是由协议常量组成的对象。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst u = new URL(\"https://example.com/a?x=1\");\nconsole.log(u.pathname, u.searchParams.get(\"x\"));\n```",
    "options": [
      "/a?x=1 1",
      "/a null",
      "/a?x=1 null",
      "/a 1"
    ],
    "correctIndex": 3,
    "explanation": "URL pathname 不包括查询字符串，searchParams.get 以字符串形式返回 x 的值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "url"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.lookup, typeof dns.promises.resolve4);\n```",
    "options": [
      "function object",
      "function function",
      "object function",
      "undefined function"
    ],
    "correctIndex": 1,
    "explanation": "dns.lookup 和 dns.promises.resolve4 都是可调用的函数。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst net = require(\"node:net\");\nconsole.log(typeof net.createServer, typeof net.Socket);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "net.createServer 是工厂函数，net.Socket 是构造函数函数。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.createServer, typeof tls.connect);\n```",
    "options": [
      "function object",
      "object function",
      "function function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "tls 模块将 createServer 和 connect 公开为函数。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst { URL } = require(\"node:url\");\nconst u = new URL(\"../b\", \"https://x.test/a/c\");\nconsole.log(u.pathname);\n```",
    "options": [
      "/a/b",
      "/a/c/b",
      "https://x.test/b",
      "/b"
    ],
    "correctIndex": 3,
    "explanation": "相对于 /a/c 解析 ../b 时，先从 /a/c 上移到 /a，再到 /b。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.stringify({ a: 1, b: \"x y\" }));\n```",
    "options": [
      "a=1&b=x+y",
      "a=1&b=x%20y",
      "a=1&b=x%2520y",
      "a=1,b=x y"
    ],
    "correctIndex": 1,
    "explanation": "querystring.stringify 用与号连接各对，并将空格百分号编码为 %20。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst u = new URL(\"ws://example.com/chat\");\nconsole.log(u.protocol, u.hostname);\n```",
    "options": [
      "ws: example.com",
      "ws example.com",
      "http: example.com",
      "ws: chat"
    ],
    "correctIndex": 0,
    "explanation": "URL 的 protocol 保留带尾随冒号的方案，hostname 只存储主机。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"a\").digest(\"hex\").length);\n```",
    "options": [
      "32",
      "128",
      "64",
      "sha256"
    ],
    "correctIndex": 2,
    "explanation": "SHA-256 摘要为 32 字节，变为 64 个十六进制字符。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconsole.log(Buffer.from(\"A\").toString(\"base64\"), Buffer.from(\"QQ==\", \"base64\").toString());\n```",
    "options": [
      "QQ A",
      "QQ== QQ==",
      "A A",
      "QQ== A"
    ],
    "correctIndex": 3,
    "explanation": "字节 65 在 base64 中编码为 QQ==，解码 QQ== 得到 UTF-8 文本 A。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.equal(1, \"1\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "AssertionError",
      "ERR_ASSERTION",
      "ERR_ASSERT",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "严格模式 assert.equal 拒绝不同类型，并抛出代码为 ERR_ASSERTION 的 AssertionError。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "testing"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "这会打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(typeof performance.now(), typeof performance.mark);\n```",
    "options": [
      "number function",
      "number number",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "performance.now 返回数字型的高精度时间戳，performance.mark 是一个函数。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { createHash } = require(\"node:crypto\");\nconsole.log(createHash(\"sha256\").update(\"abc\").digest(\"hex\").slice(0, 4));\n```",
    "options": [
      "ba78",
      "9001",
      "a999",
      "e3b0"
    ],
    "correctIndex": 0,
    "explanation": "createHash(\"sha256\").update(\"abc\").digest(\"hex\") 返回 \"abc\" 的完整 SHA-256 十六进制摘要，以 ba7816bf 开头。截取前四个字符得到 \"ba78\"。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印的长度是多少？\n\n```\nconst { randomUUID } = require(\"node:crypto\");\nconsole.log(randomUUID().length);\n```",
    "options": [
      "32",
      "36",
      "40",
      "16"
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomUUID() 以规范的 8-4-4-4-12 格式返回 RFC 4122 版本 4 UUID 字符串。包括连字符在内，该格式恰好为 36 个字符。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(Array.isArray(os.cpus()), typeof os.hostname());\n```",
    "options": [
      "false string",
      "true number",
      "true string",
      "true object"
    ],
    "correctIndex": 2,
    "explanation": "os.cpus() 返回描述每个逻辑 CPU 核心的对象数组。os.hostname() 以字符串形式返回操作系统主机名。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.homedir() === os.tmpdir(), typeof os.userInfo().username);\n```",
    "options": [
      "true string",
      "false number",
      "false string",
      "false undefined"
    ],
    "correctIndex": 2,
    "explanation": "os.homedir() 与 os.tmpdir() 指向不同目录，因此严格相等为 false。os.userInfo().username 在受支持的平台上始终为字符串。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst readline = require(\"node:readline\");\nconst rl = readline.createInterface({ input: process.stdin });\nconsole.log(typeof rl.question, typeof rl.on);\nrl.close();\n```",
    "options": [
      "undefined function",
      "function function",
      "function object",
      "object function"
    ],
    "correctIndex": 1,
    "explanation": "readline.createInterface() 返回一个 Interface 实例，其中带用于提示用户的 question() 方法。它也是 EventEmitter，因此继承了 on() 方法。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "process"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst readline = require(\"node:readline\");\nconst rl = readline.createInterface({ input: process.stdin });\nlet seen = 0;\nrl.on(\"line\", () => seen++);\nrl.emit(\"line\", \"x\");\nconsole.log(seen);\nrl.close();\n```",
    "options": [
      "0",
      "2",
      "1",
      "会抛出一个错误"
    ],
    "correctIndex": 2,
    "explanation": "Interface 是一个 EventEmitter，因此手动 emit \"line\" 会同步调用已注册的监听器。计数器递增一次并打印 1。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "event-loop"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(99), tty.isatty(-1));\n```",
    "options": [
      "false false",
      "true false",
      "false true",
      "会抛出 RangeError"
    ],
    "correctIndex": 0,
    "explanation": "tty.isatty(fd) 仅当给定文件描述符连接到终端时返回 true。诸如 99 和 -1 这样的无效描述符只返回 false，不会抛出错误。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst t = performance.now();\nconsole.log(typeof t, performance.now() >= t, typeof performance.timeOrigin);\n```",
    "options": [
      "string true number",
      "number false number",
      "number true string",
      "number true number"
    ],
    "correctIndex": 3,
    "explanation": "performance.now() 返回浮点数毫秒；较晚的调用不可能更小。performance.timeOrigin 也是以毫秒计的数字时间戳。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.mark(\"a\");\nperformance.mark(\"b\");\nperformance.measure(\"m\", \"a\", \"b\");\nconsole.log(performance.getEntriesByName(\"m\")[0].name, performance.getEntriesByType(\"mark\").length);\n```",
    "options": [
      "a 2",
      "m 2",
      "m 1",
      "b 3"
    ],
    "correctIndex": 1,
    "explanation": "performance.measure() 在两个标记之间创建名为 \"m\" 的 PerformanceMeasure 条目。getEntriesByType(\"mark\") 返回之前创建的两个标记。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst m = process.memoryUsage();\nconsole.log(Object.keys(m).includes(\"rss\"), m.heapTotal >= m.heapUsed);\n```",
    "options": [
      "false true",
      "true false",
      "true true",
      "会抛出 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "process.memoryUsage() 始终包含报告常驻集大小的 rss 字段。V8 堆总量始终至少与当前使用的堆一样大。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "假设脚本以普通 node（不带标志）启动，这个 Node.js 20+ 脚本会打印什么？\n\n```\nconsole.log(typeof global.gc, typeof globalThis.gc);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "function undefined",
      "object object"
    ],
    "correctIndex": 0,
    "explanation": "垃圾回收辅助函数 global.gc 只在以 --expose-gc 启动 Node 时公开。没有该标志，global.gc 和 globalThis.gc 都不存在。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "假设未设置 NODE_DEBUG，这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst util = require(\"node:util\");\nconst debug = util.debuglog(\"MYAPP\");\nconsole.log(typeof debug, debug(\"hello\"));\n```",
    "options": [
      "object undefined",
      "function string",
      "undefined undefined",
      "function undefined"
    ],
    "correctIndex": 3,
    "explanation": "util.debuglog() 始终返回一个函数，但只有当 NODE_DEBUG 包含给定的区段名称时才写入 stderr。调用该函数返回 undefined。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "debugging",
      "util"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst e = {};\nError.captureStackTrace(e);\nconsole.log(e.stack.startsWith(\"Error\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "会抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Error.captureStackTrace() 向目标对象附加格式化的堆栈字符串。堆栈以 Error 名称和消息行开头，因此以 \"Error\" 开头。",
    "docUrl": "https://nodejs.org/api/errors.html",
    "topics": [
      "debugging",
      "error-handling"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\ntry {\n  JSON.parse(\"nope\");\n} catch (e) {\n  console.log(e instanceof SyntaxError, e.name);\n}\n```",
    "options": [
      "false SyntaxError",
      "true TypeError",
      "true SyntaxError",
      "不会打印任何内容"
    ],
    "correctIndex": 2,
    "explanation": "当输入不是有效的 JSON 时，JSON.parse() 抛出 SyntaxError。捕获到的错误是 SyntaxError 的实例，其 name 属性为 \"SyntaxError\"。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "对于 err instanceof Error 和 data === undefined，这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(\"/no/such/file/xyz\", (err, data) => {\n  console.log(err instanceof Error, data === undefined);\n});\n```",
    "options": [
      "true undefined",
      "false undefined",
      "true true",
      "会同步抛出"
    ],
    "correctIndex": 2,
    "explanation": "fs.readFile() 通过错误优先回调报告缺失的路径：err 是 Error，data 为 undefined。坏路径不会从调用本身同步抛出。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "error-handling",
      "fs"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\nr.on(\"data\", c => out += c);\nr.on(\"end\", () => console.log(out));\n```",
    "options": [
      "a",
      "b",
      "ab undefined",
      "ab"
    ],
    "correctIndex": 3,
    "explanation": "在流动模式下，这个可读流发出每个字符串块，因此在 end 事件触发前，累加器变为 \"ab\"。Readable.from() 按顺序遍历该数组。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { Readable, Writable } = require(\"node:stream\");\nconst { pipeline } = require(\"node:stream/promises\");\nconst chunks = [];\nconst w = new Writable({ write(c, e, cb) { chunks.push(c.toString()); cb(); } });\npipeline(Readable.from([\"x\", \"y\"]), w).then(() => console.log(chunks.join(\"\")));\n```",
    "options": [
      "x",
      "xy",
      "yx",
      "不会打印任何内容"
    ],
    "correctIndex": 1,
    "explanation": "stream.promises.pipeline() 将可读流连接到可写流，并在所有数据块刷新后解决。可写流先收到 \"x\" 再收到 \"y\"，拼接为 \"xy\"。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本的精确输出顺序是什么？\n\n```\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "tick, promise, sync",
      "sync, promise, tick",
      "sync, tick, promise",
      "promise, tick, sync"
    ],
    "correctIndex": 2,
    "explanation": "同步代码先运行，然后排空 nextTick 队列，再排空 Promise 微任务队列。因此 \"sync\" 出现在 \"tick\" 和 \"promise\" 之前。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本的精确输出顺序是什么？\n\n```\nsetImmediate(() => console.log(\"immediate\"));\nprocess.nextTick(() => console.log(\"tick\"));\nqueueMicrotask(() => console.log(\"micro\"));\n```",
    "options": [
      "tick, micro, immediate",
      "micro, tick, immediate",
      "immediate, tick, micro",
      "tick, immediate, micro"
    ],
    "correctIndex": 0,
    "explanation": "process.nextTick 回调先于微任务队列运行，二者都会在事件循环到达运行 setImmediate 回调的检查阶段之前被排空。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本中，哪一行保证最先被记录？\n\n```\nsetTimeout(() => console.log(\"a\"), 0);\nsetImmediate(() => console.log(\"b\"));\nconsole.log(\"c\");\n```",
    "options": [
      "a",
      "b",
      "a 和 b 不相上下",
      "只有 c 保证最先被记录"
    ],
    "correctIndex": 3,
    "explanation": "同步的 console.log(\"c\") 始终先于任何回调运行。在顶层，0 毫秒定时器与 setImmediate 的相对顺序并不确定。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 501,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 10);\nclearTimeout(id);\nconsole.log(typeof id, id.hasRef());\n```",
    "options": [
      "number true",
      "object true",
      "object false",
      "undefined false"
    ],
    "correctIndex": 1,
    "explanation": "setTimeout() 返回 Timeout 对象，因此 typeof 为 \"object\"。clearTimeout() 取消定时器，但不取消引用该对象，因此 hasRef() 仍为 true。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 502,
    "type": "practical",
    "question": "保存为脚本文件并运行后，这个 Node.js 20+ 脚本会打印什么？\n\n```\nconsole.log(process.argv.length >= 2, typeof process.argv[0], typeof process.argv[1]);\n```",
    "options": [
      "true string undefined",
      "false string string",
      "true number string",
      "true string string"
    ],
    "correctIndex": 3,
    "explanation": "process.argv 始终至少包含 Node 可执行文件路径和脚本路径。当代码作为文件运行时，两项都是字符串。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 503,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nprocess.exitCode = 3;\nconsole.log(process.exitCode, typeof process.exitCode);\n```",
    "options": [
      "3 number",
      "3 string",
      "undefined number",
      "0 number"
    ],
    "correctIndex": 0,
    "explanation": "赋值 process.exitCode 存储进程自然退出时使用的数字代码。立即读取会返回数字 3。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 504,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"%s-%d\", \"a\", 5));\n```",
    "options": [
      "%s-%d",
      "a-%d",
      "a-5.0",
      "a-5"
    ],
    "correctIndex": 3,
    "explanation": "util.format() 按 Node 格式化规则将 %s 替换为字符串、%d 替换为数字。结果字符串为 \"a-5\"。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 505,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ a: 1 }, { colors: false, depth: 0 }));\n```",
    "options": [
      "{ a: 1 }",
      "[object Object]",
      "\"{ a: 1 }\"",
      "{ a: undefined }"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect() 生成该对象的可读表示。对于单个原始属性且禁用颜色时，输出为 { a: 1 }。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 506,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst util = require(\"node:util\");\nconst f = util.promisify(cb => cb(null, 42));\nf().then(v => console.log(v));\n```",
    "options": [
      "null",
      "undefined",
      "42",
      "会以错误拒绝"
    ],
    "correctIndex": 2,
    "explanation": "util.promisify() 把 Node 风格回调函数的包装成返回 Promise 的函数。原回调收到 (null, 42)，因此 Promise 以 42 解决。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 507,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { createHmac } = require(\"node:crypto\");\nconsole.log(createHmac(\"sha256\", \"key\").update(\"msg\").digest(\"hex\").length);\n```",
    "options": [
      "64",
      "32",
      "40",
      "128"
    ],
    "correctIndex": 0,
    "explanation": "HMAC-SHA256 摘要为 32 字节，十六进制编码每字节使用两个字符。因此打印的长度为 64。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 508,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { timingSafeEqual } = require(\"node:crypto\");\nconst a = Buffer.from(\"aa\");\nconst b = Buffer.from(\"ab\");\ntry {\n  console.log(timingSafeEqual(a, b));\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "true",
      "undefined",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "timingSafeEqual() 只在两个 Buffer 字节长度不同时抛出。此处二者均为两个字节，因此它比较并返回 false，不抛出错误。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 509,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst os = require(\"node:os\");\nconst n = os.networkInterfaces();\nconsole.log(typeof n, Object.values(n).every(Array.isArray));\n```",
    "options": [
      "object false",
      "object true",
      "array true",
      "string true"
    ],
    "correctIndex": 1,
    "explanation": "os.networkInterfaces() 返回一个将接口名称映射到地址记录数组的对象。因此该对象中每个值都是数组。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 510,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.uptime(), os.uptime() >= 0, os.constants.signals.SIGHUP > 0);\n```",
    "options": [
      "number false true",
      "string true true",
      "number true true",
      "number true false"
    ],
    "correctIndex": 2,
    "explanation": "os.uptime() 返回非负的秒数。信号编号位于 os.constants.signals 之下，其中 SIGHUP 是正整数。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "process"
    ]
  },
  {
    "id": 511,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.on(\"line\", l => console.log(l.toUpperCase()));\ninput.write(\"hi\\n\");\n```",
    "options": [
      "HI",
      "hi",
      "undefined",
      "不会打印任何内容"
    ],
    "correctIndex": 0,
    "explanation": "向输入流写入以换行结尾的字符串，会使 readline 以 \"hi\" 触发 \"line\" 事件。监听器将其转为大写并打印 HI。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 512,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst tty = require(\"node:tty\");\nconst { Readable } = require(\"node:stream\");\nconst r = new Readable({ read() {} });\nconsole.log(tty.isatty(r), r.isTTY === undefined);\n```",
    "options": [
      "true false",
      "false false",
      "true true",
      "false true"
    ],
    "correctIndex": 3,
    "explanation": "普通 Readable 不是终端，因此 tty.isatty() 返回 false。与 tty.ReadStream 不同，它没有 isTTY 属性，因此与 undefined 的严格相等成立。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "streams"
    ]
  },
  {
    "id": 513,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst f = performance.timerify(function add(a, b) { return a + b; });\nconsole.log(f(2, 3), typeof f);\n```",
    "options": [
      "5 object",
      "5 function",
      "NaN function",
      "undefined function"
    ],
    "correctIndex": 1,
    "explanation": "performance.timerify() 返回一个在记录计时的同时保留原始返回值的包装函数。用 2 和 3 调用它返回 5，typeof 为 \"function\"。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 514,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nlet obj = { x: 1 };\nconst ref = new WeakRef(obj);\nconsole.log(ref.deref() === obj, typeof FinalizationRegistry);\n```",
    "options": [
      "false function",
      "true object",
      "true function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "当 obj 仍被强引用时，WeakRef.prototype.deref() 返回同一对象。FinalizationRegistry 是内置构造函数，因此 typeof 为 \"function\"。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 515,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst util = require(\"node:util\");\nconst o = { [util.inspect.custom]() { return \"SECRET\"; } };\nconsole.log(util.inspect(o));\n```",
    "options": [
      "SECRET",
      "{ [Symbol(nodejs.util.inspect.custom)]: [Function] }",
      "undefined",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect() 尊重存储在 util.inspect.custom 符号下的自定义检查函数。其返回值原样用作检查字符串。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 516,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nfunction f() {\n  try { return \"try\"; }\n  finally { return \"finally\"; }\n}\nconsole.log(f());\n```",
    "options": [
      "try",
      "undefined",
      "try finally",
      "finally"
    ],
    "correctIndex": 3,
    "explanation": "finally 块中的 return 语句会覆盖 try 块中待完成的 return。因此 f() 返回 \"finally\"。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 517,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { Readable } = require(\"node:stream\");\nconsole.log(new Readable({ read() {} }).readableHighWaterMark);\n```",
    "options": [
      "8192",
      "16384",
      "65536",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "对字节模式的 Readable，默认 highWaterMark 为 16 KiB，即 16384 字节。readableHighWaterMark 属性公开该已配置的阈值。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 518,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本的精确输出顺序是什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(__filename, () => {\n  setTimeout(() => console.log(\"timeout\"), 0);\n  setImmediate(() => console.log(\"immediate\"));\n});\n```",
    "options": [
      "timeout, immediate",
      "保留注册顺序",
      "immediate, timeout",
      "只记录 timeout"
    ],
    "correctIndex": 2,
    "explanation": "在 I/O 回调内部，setImmediate 被安排到当前循环迭代的检查阶段，而 0 毫秒定时器要到下一次迭代才可运行。因此先打印 \"immediate\"。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "event-loop",
      "fs"
    ]
  },
  {
    "id": 519,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst id = setInterval(() => {}, 1000);\nid.unref();\nconsole.log(id.hasRef());\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "会抛出 TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Timeout.prototype.unref() 将定时器从活动句柄集中移除，使其不再保持事件循环存活。因此 hasRef() 返回 false。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 520,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本的精确输出顺序是什么？\n\n```\nprocess.on(\"exit\", () => console.log(\"exit\"));\nconsole.log(\"main\");\n```",
    "options": [
      "exit, main",
      "main, exit",
      "只有 main",
      "只有 exit"
    ],
    "correctIndex": 1,
    "explanation": "只有在所有同步脚本代码结束后才会发出 \"exit\" 事件。因此同步记录的 \"main\" 始终最先发生。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "event-loop"
    ]
  },
  {
    "id": 521,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.types.isDate(new Date()), util.types.isDate({}));\n```",
    "options": [
      "false true",
      "true undefined",
      "true false",
      "false false"
    ],
    "correctIndex": 2,
    "explanation": "util.types 提供能跨域（realm）对象仍有效的类型检查。isDate() 对 Date 实例返回 true，对普通对象返回 false。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 522,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { randomBytes } = require(\"node:crypto\");\nconsole.log(randomBytes(4).length, randomBytes(4).toString(\"hex\").length);\n```",
    "options": [
      "4 4",
      "8 8",
      "4 8",
      "8 16"
    ],
    "correctIndex": 2,
    "explanation": "randomBytes(4) 创建一个四字节的 Buffer。十六进制编码每字节使用两个字符，生成八字符字符串。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 523,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0, os.freemem() <= os.totalmem());\n```",
    "options": [
      "true true",
      "true false",
      "false true",
      "false false"
    ],
    "correctIndex": 0,
    "explanation": "os.totalmem() 以字节报告系统总内存，为正数。os.freemem() 报告未使用的内存，它不可能超过总量。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 524,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nlet n = 0;\nrequire(\"node:readline\").createInterface({ input, terminal: false }).on(\"line\", () => n++);\ninput.end(\"a\\nb\\nc\\n\");\nsetImmediate(() => console.log(n));\n```",
    "options": [
      "0",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Readline 每个以换行结尾的输入行触发一个 \"line\" 事件。输入包含三行，到 setImmediate 运行时已处理队列中的数据。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 525,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(-1), typeof tty.ReadStream.prototype.setRawMode);\n```",
    "options": [
      "true function",
      "false function",
      "false undefined",
      "true undefined"
    ],
    "correctIndex": 1,
    "explanation": "诸如 -1 的无效文件描述符不是终端，因此 isatty() 返回 false。tty.ReadStream.prototype 将 setRawMode 定义为函数。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 526,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { monitorEventLoopDelay } = require(\"node:perf_hooks\");\nconst h = monitorEventLoopDelay({ resolution: 10 });\nh.enable();\nconsole.log(typeof h.mean, typeof h.disable);\nh.disable();\n```",
    "options": [
      "number false",
      "string function",
      "number function",
      "object function"
    ],
    "correctIndex": 2,
    "explanation": "monitorEventLoopDelay() 返回 IntervalHistogram，其 mean 是延迟的数字估计。该直方图公开 enable() 与 disable() 方法，因此 typeof h.disable 为 \"function\"。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 527,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconsole.log(typeof process.memoryUsage.rss(), process.memoryUsage.rss() > 0);\n```",
    "options": [
      "number true",
      "number false",
      "string true",
      "object true"
    ],
    "correctIndex": 0,
    "explanation": "process.memoryUsage.rss() 是轻量访问器，以字节数返回常驻集大小。运行中的进程始终占用一些内存。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 528,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconsole.log(typeof process.report.getReport, Object.keys(process.report.getReport().header).length > 0);\n```",
    "options": [
      "object true",
      "function false",
      "undefined true",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "process.report.getReport() 是一个同步生成结构化诊断报告的函数。其 header 区段包含 reportVersion 与 nodeVersion 等元数据字段。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 529,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nprocess.on(\"uncaughtException\", e => console.log(\"caught\", e.message));\nthrow new Error(\"boom\");\nconsole.log(\"after\");\n```",
    "options": [
      "先 caught boom，然后 after",
      "只有 caught boom",
      "只有 after",
      "未处理的错误总会终止进程"
    ],
    "correctIndex": 1,
    "explanation": "uncaughtException 监听器处理抛出的错误并记录 \"caught boom\"。当前脚本执行不会在抛出后恢复，因此 \"after\" 永不被打印。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 530,
    "type": "practical",
    "question": "这个 Node.js 20+ 脚本会打印什么？\n\n```\nconst { Transform } = require(\"node:stream\");\nconst t = new Transform({\n  transform(c, e, cb) { cb(null, c.toString().toUpperCase()); }\n});\nt.on(\"data\", d => console.log(d.toString()));\nt.end(\"hi\");\n```",
    "options": [
      "hi",
      "Hi",
      "HI",
      "不会打印任何内容"
    ],
    "correctIndex": 2,
    "explanation": "Transform 流将每个接收到的数据块转换为大写字符串，并推向可读一侧。因此 \"data\" 监听器收到 \"HI\"。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  }
];
