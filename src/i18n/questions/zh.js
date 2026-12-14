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
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "哪个陈述正确区分了 JavaScript 中 var 与 let 的作用域？",
    "options": [
      "var 是函数作用域，而 let 是块作用域",
      "var 是块作用域，而 let 是函数作用域",
      "两者在模块中都是块作用域",
      "let 声明会被提升并初始化，var 则不会"
    ],
    "correctIndex": 0,
    "explanation": "var 声明属于其所属的函数或模块作用域，而 let 和 const 属于其所属的块，这限制了在循环和条件语句之外意外泄漏。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "空值合并运算符（??）与逻辑或（||）有何不同？",
    "options": [
      "?? 在返回 null 之前将其转为空字符串",
      "?? 只在值为 null 或 undefined 时继续求值，而 || 对任何假值（例如 0 或空字符串）都会继续求值",
      "|| 只对 null 继续求值，?? 对每个假值都有效",
      "除运算符优先级外，两者完全相同"
    ],
    "correctIndex": 1,
    "explanation": "使用 ?? 可以保留 0 或 \"\" 等合法的假值默认值，而 || 会替换它们，因此 ?? 对数值和字符串默认值更安全。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "可选链 ?. 何时会停止求值链？",
    "options": [
      "当值为 0 或 false 时",
      "当属性不可写时",
      "当 ?. 前面的值为 null 或 undefined 时",
      "仅当表达式语句结束时"
    ],
    "correctIndex": 2,
    "explanation": "当基准值为 null 或 undefined 时，可选链会短路，将链的其余部分求值为 undefined，从而避免深度属性访问时抛出 TypeError。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals",
      "error-handling"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "当源属性缺失时，带有默认值的对象解构会做什么？",
    "options": [
      "它立即抛出 TypeError",
      "它赋值 undefined 并忽略默认值",
      "它在源对象上创建一个属性",
      "它将默认值赋给新绑定"
    ],
    "correctIndex": 3,
    "explanation": "解构中的默认值在提取出的值为 undefined 时使用，使调用方无需额外的条件代码即可提供备选值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "哪个使用展开语法的复制仍是浅复制？",
    "options": [
      "展开语法创建新的外层对象，但嵌套对象仍是共享引用",
      "复制对象内部的嵌套对象会得到深度副本",
      "展开语法会冻结复制后的对象",
      "展开语法会将嵌套对象转换为原始值"
    ],
    "correctIndex": 0,
    "explanation": "展开语法只复制一层自身可枚举属性，因此通过副本修改嵌套对象也会影响原始嵌套对象。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "除 false 和 undefined 外，JavaScript 中哪些值是假值？",
    "options": [
      "空数组和空对象",
      "0、NaN、空字符串、null 和 0n",
      "字符串 \"false\" 和 NaN",
      "只有 null 和 undefined"
    ],
    "correctIndex": 1,
    "explanation": "假值集合是 false、0、0n、\"\"、null、undefined 和 NaN；空数组和空对象是真值，即使它们看起来为空。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "对于任意键，Map 与普通对象有何关键区别？",
    "options": [
      "对象在所有情况下对符号键都更快",
      "Map 不能存储对象作为值",
      "Map 可以使用任何值作为键并保持插入顺序，且不会发生原型键冲突",
      "普通对象对所有字符串键都保持插入顺序，Map 则不然"
    ],
    "correctIndex": 2,
    "explanation": "Map 的键可以是对象、函数或原始值，迭代顺序遵循插入顺序；而普通对象会将键强制转换为字符串，并继承 \"toString\" 等原型名称。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "当调用方显式传入 undefined 时，默认参数如何表现？",
    "options": [
      "参数保持 undefined，默认值被忽略",
      "因缺少值抛出 TypeError",
      "默认值仅在完全不传参数时生效",
      "使用默认值，因为 undefined 会触发默认值"
    ],
    "correctIndex": 3,
    "explanation": "当参数为 undefined 时会求值默认参数，无论它是被省略还是显式传入，这使默认值成为可靠的回退机制。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "块作用域对在 if 块内声明的 let 变量意味着什么？",
    "options": [
      "它仅在该块及其嵌套块内可见",
      "它在整个所属函数内可见",
      "它被提升到模块顶部，值为 undefined",
      "它在脚本中成为全局对象的属性"
    ],
    "correctIndex": 0,
    "explanation": "let 和 const 被限制在其块内，因此块结束之后该绑定便不存在，随后的引用会抛出 ReferenceError。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "为什么箭头函数没有自己的 this 绑定？",
    "options": [
      "它们总是将 this 绑定到全局对象",
      "它们按词法从周围作用域捕获 this，而不是接收调用点的绑定",
      "它们拒绝函数体内对 this 的任何使用",
      "它们像 Object.freeze 一样始终复制 this"
    ],
    "correctIndex": 1,
    "explanation": "箭头函数从所属上下文继承 this，这使得它们在调用点 this 本会变化的回调中很方便。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals",
      "callbacks"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "当传入多个输入 Promise 时，Promise.any 会以什么值兑现？",
    "options": [
      "除非每个输入都兑现，否则它会拒绝",
      "按输入顺序排列的所有兑现值组成的数组",
      "第一个兑现的值，仅当每个输入都拒绝时才拒绝",
      "最后一个完成决断的输入的值"
    ],
    "correctIndex": 2,
    "explanation": "只要有一个输入兑现，Promise.any 就会成功，这适合跨镜像或跨来源的回退策略；只有当所有输入都拒绝时，它才会以 AggregateError 拒绝。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "当每个输入 Promise 都拒绝时，Promise.any 产生哪种错误？",
    "options": [
      "关于可迭代对象的 TypeError",
      "第一个拒绝原因原样不变",
      "SyntaxError",
      "包含各个拒绝原因的 AggregateError"
    ],
    "correctIndex": 3,
    "explanation": "完全失败时，Promise.any 以 AggregateError 拒绝，其 errors 属性列出每个拒绝原因，从而保留所有失败信息。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "已决断的 Promise 之后还能改变其兑现值吗？",
    "options": [
      "不能，决断是不可逆的，后续的 resolve 调用会被忽略",
      "可以，如果用新值再次调用 resolve",
      "只有拒绝可以被覆写",
      "可以，用一个变换回调调用 then"
    ],
    "correctIndex": 0,
    "explanation": "Promise 只决断一次，后续的 resolve 或 reject 调用没有任何效果，这使 Promise 可以安全地由多个消费者共享。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "如果 then 处理函数返回另一个 Promise，会发生什么？",
    "options": [
      "该链以 TypeError 拒绝",
      "派生的 Promise 采纳该 Promise 并等待其决断",
      "后续处理函数立即运行，并以该 Promise 对象为值",
      "返回的 Promise 被丢弃，链以 undefined 兑现"
    ],
    "correctIndex": 1,
    "explanation": "从处理函数返回 Promise 会使派生的 Promise 跟随它，这正是顺序异步步骤可以链接的原因。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "关于未处理拒绝，哪种说法准确？",
    "options": [
      "附加了 then 但没有拒绝处理函数永远不算未处理",
      "拒绝创建后永远不能被视为已处理",
      "只有在拒绝被报告之前附加了拒绝处理函数，拒绝才会被视为已处理",
      "只有 async 函数内部的 catch 块才算处理函数"
    ],
    "correctIndex": 2,
    "explanation": "任何已附加的拒绝处理函数（例如 .catch 或 then 的第二个参数）都会将拒绝标记为已处理；若没有处理函数，Node 会报告 unhandledRejection。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "当 x 已经是一个 Promise 时，Promise.resolve(x) 返回什么？",
    "options": [
      "它总是将 x 包裹在一个新的 Promise 中，并以 x 本身兑现",
      "它抛出 TypeError",
      "它以 x 为原因拒绝",
      "它返回一个跟随 x 的 Promise，而不是以该 Promise 对象兑现"
    ],
    "correctIndex": 3,
    "explanation": "Promise.resolve 会采纳 thenable，因此传入已有的 Promise 会得到一个等效的、跟随其决断的 Promise，而不会将其嵌套在内部。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "为什么 Promise 的执行函数不应执行耗时的同步工作？",
    "options": [
      "它像任何同步代码一样阻塞事件循环并延迟所有其他工作",
      "执行函数会自动将其工作转移到工作线程",
      "执行函数只能在严格模式下运行",
      "长时间的执行函数工作会丢失 resolve 函数"
    ],
    "correctIndex": 0,
    "explanation": "执行函数在构造期间同步运行，因此其中的繁重计算会阻塞主线程，无论 Promise 机制如何，都会使定时器和 I/O 停滞。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "event-loop"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "finally 回调接收什么参数？",
    "options": [
      "兑现值",
      "根本不接收参数",
      "拒绝原因",
      "事件对象"
    ],
    "correctIndex": 1,
    "explanation": "finally 回调不接收参数；它们用于清理，并且除非抛出错误或返回被拒绝的 Promise，否则原始决断会原样传递。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "附加到同一个 Promise 的多个 then 处理函数如何运行？",
    "options": [
      "只有第一个处理函数运行",
      "处理函数会相互覆写",
      "每个处理函数作为独立的反应作业独立运行",
      "需要兑现两次才能运行两个处理函数"
    ],
    "correctIndex": 2,
    "explanation": "多次附加 then 会注册独立的反应，因此多个消费者可以观察同一个共享 Promise，而不会将其消费掉。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "处理函数不断返回值的一条链最终会发生什么？",
    "options": [
      "原始决断值原样传递给最后一个处理函数",
      "第一步之后每一步都接收 undefined",
      "各值会自动合并成数组",
      "每一步接收上一个兑现值，最终值是最后返回值"
    ],
    "correctIndex": 3,
    "explanation": "Promise 链接将每个返回值传递给下一个兑现处理函数，形成一条流水线，最终处理函数看到的是累积结果。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "在 async 函数中 await 一个非 Promise 值会做什么？",
    "options": [
      "它包裹该值，并在微任务中以该值恢复运行",
      "它抛出 TypeError，因为只能 await Promise",
      "它阻塞线程，直到该值发生变化",
      "它同步返回该值，不暂停运行"
    ],
    "correctIndex": 0,
    "explanation": "await 通过 Promise.resolve 包裹任意值来接受它们，因此 await 一个普通值仍会先让出到微任务队列再恢复。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "为什么循环中的顺序 await 经常成为性能瓶颈？",
    "options": [
      "模块中禁止在循环内使用 await",
      "每次迭代都等待上一个操作，而不是让相互独立的工作重叠",
      "循环会禁用微任务队列",
      "顺序 await 会在每一步后强制垃圾回收"
    ],
    "correctIndex": 1,
    "explanation": "逐个 await 会把本可重叠的工作串行化；收集这些 Promise 并一起 await 可以恢复并发。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "performance"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "当 async 函数 await 一个永不决断的 Promise 时，调用方会如何？",
    "options": [
      "调用方在忙等待中被阻塞",
      "async 函数在运行途中被垃圾回收",
      "返回的 Promise 就一直挂起，函数保持暂停状态",
      "Node 在一个事件循环回合后强制拒绝它"
    ],
    "correctIndex": 2,
    "explanation": "async 函数在不占用线程的情况下暂停，其返回的 Promise 若永远挂起，就永远不会通知它的消费者。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "在 Node.js 中，await 表达式在 async 函数之外可以出现在哪里？",
    "options": [
      "任何 CommonJS 文件的顶层",
      "仅在生成器函数内",
      "经典脚本元素内",
      "ES 模块的顶层"
    ],
    "correctIndex": 3,
    "explanation": "顶层 await 在 ES 模块中是允许的，它让模块初始化可以在模块求值完成前等待异步设置。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "es-modules"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "async 箭头函数与返回 Promise 的普通函数有何区别？",
    "options": [
      "在返回值的类型或拒绝行为上没有区别",
      "async 箭头函数总是同步兑现",
      "普通函数不能返回 Promise",
      "async 箭头函数不能抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "两者都会为返回值产生 Promise，并将同步抛出的错误转换为拒绝；async 只是让这种约定成为语法。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "为什么尽管有警告，return await 有时仍然有用？",
    "options": [
      "它能更快地将普通值变成 Promise",
      "它让外围的 try/catch 能观察到返回 Promise 的拒绝",
      "函数要成为 async 就必须使用它",
      "它可以阻止 Promise 决断"
    ],
    "correctIndex": 1,
    "explanation": "在 try/catch 内，return await 会将拒绝路由到同一函数的 catch 块，而不是传播给调用方。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "在数组上用 for...of 循环 await 时，是什么限制了并行执行？",
    "options": [
      "循环体不能包含 await",
      "for...of 会自动并行化各次迭代",
      "每次迭代在下一次开始前完成，因此操作一个接一个运行",
      "数组迭代器只在并行时产生 Promise"
    ],
    "correctIndex": 2,
    "explanation": "带有 await 的普通 for...of 循环本质上是顺序的；要实现并发，需要对映射出的 Promise 使用 Promise.all。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "如果没人捕获被遗弃的 await 拒绝，它会怎样？",
    "options": [
      "Node 会静默丢弃所有拒绝",
      "它会被转换为兑现的 undefined",
      "它会暂停事件循环",
      "它成为返回 Promise 上的 unhandledRejection"
    ],
    "correctIndex": 3,
    "explanation": "在 await 处抛出的拒绝会拒绝 async 函数的 Promise；如果调用方从未处理它，Node 会报告 unhandledRejection。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "await 如何处理一个不是原生 Promise 的 thenable？",
    "options": [
      "它通过调用其 then 方法来采纳该 thenable",
      "除非对象是 Promise 实例，否则以 TypeError 拒绝",
      "它完全忽略 thenable",
      "它要求该 thenable 也是可迭代的"
    ],
    "correctIndex": 0,
    "explanation": "await 通过 Promise.resolve 语义同化任何 thenable，因此外部的类 Promise 对象可以与 async 函数互操作。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "说 async 函数同步运行到第一个 await，意味着什么？",
    "options": [
      "整个函数总是会在返回给调用方之前完成",
      "第一个 await 之前的代码在函数被调用时立即执行",
      "await 表达式会被完全编译掉",
      "该函数不能从回调中调用"
    ],
    "correctIndex": 1,
    "explanation": "async 函数同步开始执行，只在第一个 await 处暂停，这对副作用相对于调用方的顺序很重要。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "为什么在 Node.js API 中恰好调用回调一次很重要？",
    "options": [
      "回调只能从严格模式中调用",
      "Node 会自动在第一次调用后冻结回调",
      "第二次调用可能触发重复写入、重复响应或状态损坏",
      "多次调用无害，因为结果会被缓存"
    ],
    "correctIndex": 2,
    "explanation": "消费者假定只有一个完成信号，因此加了防重复保护的 once 包装可以防止罕见的错误路径将操作完成两次。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "在异步代码中，回调作为高阶函数参数意味着什么？",
    "options": [
      "它以错误对象为其 this 值",
      "它必须用 async 关键字声明",
      "它永远存储在全局注册表中",
      "它在操作完成后以结果被调用，而不是被返回"
    ],
    "correctIndex": 3,
    "explanation": "异步 API 接受一个函数，并在稍后以结果调用它，与阻塞式返回值相比，这反转了控制流。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "用 setImmediate 延迟回调与同步调用它有何不同？",
    "options": [
      "延迟可以避免栈增长和重排序意外，因为它在当前阶段之后运行",
      "延迟的回调不能接收错误",
      "同步回调被运行时禁止",
      "延迟会使回调在工作线程上运行"
    ],
    "correctIndex": 0,
    "explanation": "异步安排完成可以保持控制流可预测，并防止当调用方重试或链接操作时出现深度递归。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "回调式 API 中的 zalgo 问题是什么？",
    "options": [
      "同一事件注册了两次回调",
      "回调有时同步触发、有时异步触发，从而破坏调用方的假设",
      "错误优先回调的错误是字符串",
      "回调永远泄漏其闭包"
    ],
    "correctIndex": 1,
    "explanation": "若完成时机不一致，假设回调是异步的调用方代码可能行为异常，因此 API 应始终延迟调用回调。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "为什么错误优先回调应在检查错误之后再使用结果？",
    "options": [
      "错误存在时结果参数可能为 undefined",
      "错误对象会阻塞事件循环",
      "Node 只在两个回调之后填充结果",
      "错误发生时结果总是字符串"
    ],
    "correctIndex": 2,
    "explanation": "失败时操作没有有意义的结果，未经检查使用它可能因次生 TypeError 崩溃并掩盖真正的错误。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Promise 化对回调 API 的消费者改变了什么？",
    "options": [
      "API 仍必须把回调作为最后一个参数接收",
      "错误必须同步抛出，而不是被拒绝",
      "批量结果会多次调用回调",
      "消费者接收 Promise 而不是提供回调，错误则成为拒绝"
    ],
    "correctIndex": 3,
    "explanation": "Promise 化的包装将错误优先回调翻译为 Promise 决断，从而可用 await 和 try/catch 替代嵌套回调。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "promises"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "为什么将匿名回调传给 forEach 不适合异步迭代？",
    "options": [
      "其回调返回值会被忽略，因此异步工作不会被 await",
      "forEach 返回一个必须 await 的 Promise",
      "forEach 不能接受箭头函数",
      "forEach 会强制同步完成回调"
    ],
    "correctIndex": 0,
    "explanation": "forEach 等数组迭代辅助方法会忽略返回的 Promise，因此除非用 for...of 或 Promise.all 重构循环，否则 async 回调会以即发即弃方式运行。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "在异步 API 内抛错的回调通常会变成什么？",
    "options": [
      "API 返回的一个被拒绝的 Promise",
      "由事件循环传播的异常，不会被 API 调用方直接捕获",
      "传给同一回调错误参数的值",
      "回调注册表静默终止"
    ],
    "correctIndex": 1,
    "explanation": "当 Node 从其内部调用你的回调时，抛出错误会作为未捕获异常逃逸到事件循环，而不是返回到你的调用点。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "回调命名约定如何帮助阅读 Node.js 代码的人？",
    "options": [
      "名称表明该函数是否是构造函数",
      "回调的名称纯属装饰",
      "名为 err 的错误优先参数使约定一目了然",
      "只有名为 callback 的函数才能接收错误"
    ],
    "correctIndex": 2,
    "explanation": "常见的 (err, result) 签名让读者立刻看到错误处理，这在深度嵌套的遗留回调代码中很重要。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "回调式编程中的“延续（continuation）”是什么？",
    "options": [
      "一个重复执行直到回调返回的循环",
      "抛出错误后保留的栈帧",
      "一个已经决断的 Promise",
      "异步步骤完成后被调用以继续流程的函数"
    ],
    "correctIndex": 3,
    "explanation": "每一步都将下一步作为延续交给当前操作，这是在无返回值情况下按顺序执行异步工作的机制。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "在现代 Node.js 中构造 Error 时，cause 选项的用途是什么？",
    "options": [
      "它保留触发该错误的一个底层错误",
      "它抑制堆栈跟踪",
      "它将错误转换为字符串",
      "它将该错误标记为警告"
    ],
    "correctIndex": 0,
    "explanation": "传入 { cause } 可以链接错误，使调用方在捕获带有上下文的更高层错误时仍可检查原始失败。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "为什么应在能采取行动的边界处理错误，而不是吞掉它？",
    "options": [
      "空 catch 块仍会自动记录日志",
      "静默忽略失败会隐藏缺陷并使状态不一致",
      "被吞掉的错误以后不能再被重新抛出",
      "Node 在严格模式下会禁用空 catch 块"
    ],
    "correctIndex": 1,
    "explanation": "捕获并忽略错误会丢弃诊断信息，并可能留下部分状态，而处理或重新抛出则保留了失败信号。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Error.captureStackTrace 做了什么普通抛错做不到的事？",
    "options": [
      "它从错误上删除堆栈",
      "它将错误转换为 Promise 拒绝",
      "它在不抛错的情况下为任意对象捕获堆栈跟踪",
      "它将抛错延迟到下一个 tick"
    ],
    "correctIndex": 2,
    "explanation": "captureStackTrace 将格式化的堆栈附加到任意对象上，这对希望在不具备值语义的情况下获得 V8 级别跟踪的自定义错误类型很有用。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "finally 块应在何时重新抛出或返回？",
    "options": [
      "总是要重新抛出或返回，以保证清理运行",
      "仅在 async 函数中",
      "永不，因为 finally 不能包含 return 语句",
      "应很少这样做，因为 finally 中的 return 会覆写 try 中待定的 return 或异常"
    ],
    "correctIndex": 3,
    "explanation": "finally 中的 return 或 throw 会替换原始结果，可能静默吞掉错误，因此 finally 通常只应做清理。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "JavaScript 中 RangeError 与 TypeError 有何区别？",
    "options": [
      "RangeError 用于超出允许范围的值，TypeError 用于无效类型或操作",
      "RangeError 只发生在循环中",
      "TypeError 仅由引擎抛出",
      "两者是同一类的不同名称"
    ],
    "correctIndex": 0,
    "explanation": "RangeError 表示数值范围问题，例如无效的数组长度，而 TypeError 表示对不合适的类型应用操作。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "为什么检查 err.code 优于匹配 err.message 文本？",
    "options": [
      "代码输入起来更短",
      "消息是本地化的且可能在不同版本间变化，代码是稳定的标识符",
      "Error 对象上没有消息",
      "只有代码能在 JSON 中序列化后保留"
    ],
    "correctIndex": 1,
    "explanation": "系统错误会暴露 ENOENT 等稳定代码供程序化处理，而面向人的消息在哪个发行版都可能改写。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "fs"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "只记录日志然后继续的 process.on(\"uncaughtException\") 处理函数有何风险？",
    "options": [
      "没有风险，进程会自动重启",
      "该处理函数只能运行一次",
      "执行会在操作中途恢复，内存状态可能已损坏",
      "Node 会将该异常转换为被拒绝的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "文档建议把 uncaughtException 仅作为最后手段：记录日志、清理并退出，因为处理函数运行时的不变式可能已被破坏。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "抛出非 Error 值如何影响 catch 块？",
    "options": [
      "JavaScript 会自动将其包裹为 Error",
      "抛出原始值会被忽略",
      "只能捕获 Error 实例",
      "catch 会原样接收抛出的值，因此处理函数不能假设 .message 或 .stack 存在"
    ],
    "correctIndex": 3,
    "explanation": "任何值都可以抛出，因此防御性处理函数在读取字符串或数字抛出所没有的属性之前，会先检查 instanceof Error。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "API 对于自己无法在本地合理处理的错误应如何处理？",
    "options": [
      "在适当时向调用方传播并附带额外上下文",
      "吞掉它并返回默认值",
      "记录它并静默返回 undefined",
      "将其转换为已兑现的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "将错误传播到知道如何恢复、报告或中止的层，可以保持失败可见，避免假装失败的操作已成功。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "为什么堆栈跟踪在频繁的错误路径上可能开销昂贵？",
    "options": [
      "错误总会触发垃圾回收暂停",
      "V8 中堆栈格式化在被访问前是惰性的，但捕获深堆栈仍需时间和内存",
      "每次抛出时堆栈跟踪都会复制到磁盘",
      "捕获错误会禁用事件循环"
    ],
    "correctIndex": 1,
    "explanation": "V8 在抛出时捕获栈帧，因此在紧循环中频繁抛错会增加开销；对预期失败使用代码或哨兵返回值可能更便宜。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "performance"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "给 node 命令添加 --inspect 会启用什么？",
    "options": [
      "为所有模块启用严格模式",
      "打印入口文件的 AST",
      "打开 V8 Inspector 协议，使调试器可通过 WebSocket 附加",
      "启用内置测试运行器的监听模式"
    ],
    "correctIndex": 2,
    "explanation": "--inspect 在 127.0.0.1:9229 上启动检查器而不暂停，使 DevTools 或 IDE 可以在运行中的代码设置断点。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "调试时，node --trace-warnings 如何有所帮助？",
    "options": [
      "它抑制所有弃用输出",
      "它自动将警告转换为抛出的异常",
      "它将警告记录到堆快照中",
      "当进程警告发出时，它打印堆栈跟踪"
    ],
    "correctIndex": 3,
    "explanation": "使用 --trace-warnings 后，弃用或监听器上限等警告会带上堆栈跟踪，从而揭示是哪个调用点产生的。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "NODE_DEBUG 环境变量做什么？",
    "options": [
      "为列出的模块启用 Node 内部调试输出，并写入 stderr",
      "强制每个模块进入严格模式",
      "自动启动远程调试器",
      "全局禁用 console.log"
    ],
    "correctIndex": 0,
    "explanation": "设置 NODE_DEBUG=http,fs 会显示这些子系统的内部 libuv 和核心诊断，在隔离运行时层面的故障时非常有价值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "environment-variables"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "为什么在假定应用逻辑是服务器缓慢的原因之前，应先检查网络或 GC 日志？",
    "options": [
      "应用代码在 Node.js 中从来不是瓶颈",
      "事件循环延迟和 GC 暂停等外部因素会伪装成逻辑缺陷，却需要不同的修复",
      "没有浏览器就打不开堆快照",
      "日志总是指向入口文件的第一行"
    ],
    "correctIndex": 1,
    "explanation": "事件循环延迟直方图和堆性能剖析可以区分 CPU 饱和、内存压力和 I/O 等待，从而指导是优化代码、添加工作线程还是扩展进程数量。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "断点条件有什么用？",
    "options": [
      "它在首次命中后删除断点",
      "它强制进程在命中时退出",
      "它仅当被监视的表达式在该位置求值为真时才暂停",
      "它会自动将断点转换为日志点"
    ],
    "correctIndex": 2,
    "explanation": "条件断点避免在循环中暂停成千上万次，只在内部状态真正与缺陷匹配的那次迭代时触发。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "在调试器中步过（step over）一次函数调用会做什么？",
    "options": [
      "它在被调用函数的第一行暂停",
      "它从调用栈中删除该函数",
      "它重启进程",
      "它执行该调用直至完成，而不进入其函数体"
    ],
    "correctIndex": 3,
    "explanation": "步过会运行被调用函数而不停在内部，当缺陷在调用方而非被调用方时，这最理想。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "为什么有时需要在调试器中检查闭包变量？",
    "options": [
      "回调捕获的词法变量无法仅从源文本读出",
      "闭包按设计对所有调试器不可见",
      "调试器作用域只显示全局变量",
      "闭包状态存储在单独的堆快照文件中"
    ],
    "correctIndex": 0,
    "explanation": "当回调行为异常时，其捕获变量可以解释失败，而调试器的作用域视图能暴露它们，即使它们在源码中不可访问。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "node --cpu-prof 产生什么？",
    "options": [
      "保留对象的堆快照",
      "描述采样栈活动的 .cpuprofile JSON 文件",
      "每次函数调用的文本日志",
      "仅本地 libuv 请求的跟踪"
    ],
    "correctIndex": 1,
    "explanation": "内置 CPU 性能剖析器会定期采样栈，使你无需外部工具就能在 DevTools 中找出热点函数。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Node.js 进程开始消耗不断增长的内存时，第一个有用的步骤是什么？",
    "options": [
      "立即提高堆上限",
      "每分钟盲目重启进程",
      "随时间捕获堆快照并比较保留对象",
      "用标志禁用垃圾回收"
    ],
    "correctIndex": 2,
    "explanation": "比较快照可以揭示哪些对象在累积、被谁保留，从而把模糊的泄漏症状转化为具体的保留路径。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "memory-management"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "日志点与断点有何不同？",
    "options": [
      "日志点暂停执行，断点只记录日志",
      "日志点不能求值表达式",
      "日志点只在浏览器中可用",
      "日志点不暂停执行而打印一条消息"
    ],
    "correctIndex": 3,
    "explanation": "日志点在某位置输出格式化值而不停止程序，从而在跟踪状态的同时保持时序。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "logging"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "JSON.stringify 的 replacer 数组形式控制什么？",
    "options": [
      "包含哪些属性名，并按列表顺序排列",
      "嵌套对象的缩进宽度",
      "键是否按字母排序",
      "序列化数字的数值精度"
    ],
    "correctIndex": 0,
    "explanation": "传入属性名数组会将这些属性列入白名单（递归应用），并按列表顺序排列，这是裁剪载荷的便捷方式。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "JSON.stringify 对 BigInt 值做什么？",
    "options": [
      "它自动将其转换为字符串",
      "它抛出 TypeError",
      "它将其序列化为 JSON 数字",
      "它像未定义值在对象中那样将其省略"
    ],
    "correctIndex": 1,
    "explanation": "JSON 没有 BigInt 表示，因此 stringify 会抛出 TypeError；API 必须显式将 BigInt 转为字符串或数字。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "JSON.stringify 如何处理对象的 toJSON 方法？",
    "options": [
      "它忽略它们并枚举自身属性",
      "除非不存在 toJSON，否则它会抛错",
      "它调用 toJSON(key) 并序列化返回值",
      "它把 toJSON 当作普通属性包含进来"
    ],
    "correctIndex": 2,
    "explanation": "如果对象定义了 toJSON，stringify 会把序列化委托给它，Date 正是通过这种方式产生 ISO 字符串。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "哪种 JSON.parse reviver 行为常用于恢复 ISO 日期字符串？",
    "options": [
      "reviver 不能改变值的类型",
      "删除看起来像日期的键",
      "将数字包裹为字符串",
      "对值匹配 ISO 模式的键返回 new Date(value)"
    ],
    "correctIndex": 3,
    "explanation": "由于 JSON 没有日期类型，reviver 将匹配的字符串转换回 Date 对象即可在解析后恢复丰富类型。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "NaN 和 Infinity 传给 JSON.stringify 时会如何？",
    "options": [
      "它们被序列化为 null",
      "它们变为字符串 \"NaN\" 和 \"Infinity\"",
      "它们引起 TypeError",
      "它们在对象中被省略，在数组中变为 null"
    ],
    "correctIndex": 0,
    "explanation": "JSON 数字必须是有限的，因此 stringify 将 NaN 和无穷大映射为 null，这可能使期望数值往返的 API 感到意外。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "为什么 JSON.parse 拒绝尾随逗号和单引号字符串？",
    "options": [
      "它们仅在严格模式下有效",
      "JSON 语法只允许双引号字符串且不允许尾随逗号",
      "Node 解析时会自动添加它们",
      "只有 reviver 才能允许它们"
    ],
    "correctIndex": 1,
    "explanation": "JSON 是 JavaScript 字面量语法的严格子集；偏离它会产生 SyntaxError，不像宽容的 JavaScript 对象字面量那样。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "JSON.stringify 的 space 参数影响什么？",
    "options": [
      "它修剪字符串值中的空白",
      "它替换键内部的空格",
      "它是用于美化输出的缩进（空格数或字符串）",
      "它向每行追加尾随换行"
    ],
    "correctIndex": 2,
    "explanation": "第三个参数为便于人类阅读而缩进嵌套层级；它不会改变编码后的字符串值本身。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "默认情况下，JSON.stringify 如何处理循环对象图？",
    "options": [
      "它将环替换为 null",
      "它只序列化一次该环然后停止",
      "它忽略闭合环的属性",
      "它抛出关于循环结构的 TypeError"
    ],
    "correctIndex": 3,
    "explanation": "JSON 是树形格式，因此自引用对象无法表示，stringify 会抛错而不是无限循环。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "关于 JSON 文本中重复键的说法，哪项正确？",
    "options": [
      "解析为对象时最后一个出现的值胜出",
      "JSON.parse 在重复时抛错",
      "所有重复项会合并成数组",
      "重复项会作为独立属性保留"
    ],
    "correctIndex": 0,
    "explanation": "解析会构建普通对象，因此重复键只是覆写先前的值，静默丢弃第一个。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "在 JSON.parse 中 reviver 返回 undefined 能达到什么效果？",
    "options": [
      "它将值替换为 null",
      "它从结果对象中删除该属性",
      "它以异常中止解析",
      "它从根节点重新开始解析"
    ],
    "correctIndex": 1,
    "explanation": "从 reviver 返回 undefined 会丢弃该键（或使数组每个槽位概念上缺席），这是一种剪枝解析结构的方法。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "导入时，命名 ES 模块导出与默认导出有何不同？",
    "options": [
      "命名导入必须与导出名完全匹配，默认导入可以使用任意本地名",
      "命名导出是惰性加载的，默认导出是急切加载的",
      "命名导入语法需要花括号，默认导入不需要",
      "默认导出不能再导出"
    ],
    "correctIndex": 2,
    "explanation": "声明样式传递意图：多个命名值使用花括号，而单一默认导出无需匹配名称即可附加。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "使用 export ... from 从另一模块重新导出能达到什么效果？",
    "options": [
      "它复制模块文件",
      "它求值目标模块两次",
      "它对加载器隐藏原始模块",
      "它使当前模块暴露源自其他地方的绑定"
    ],
    "correctIndex": 3,
    "explanation": "桶模块（barrel module）重新导出选定的绑定，使消费者从一个公共接口导入，而实现仍在内部保持条理。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "为什么在严格模式模块代码中给 ES 模块导入的绑定赋值可能失败？",
    "options": [
      "导入的绑定是导出方实时值的只读视图",
      "模块禁止所有赋值",
      "加载器在解析时将导入快照为常量",
      "赋值只允许在函数内部"
    ],
    "correctIndex": 0,
    "explanation": "导入是实时的，但从导入方不可变；只有导出方模块能重新赋值自己的绑定。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "当两个 ES 模块相互导入时会发生什么？",
    "options": [
      "加载器拒绝所有循环导入",
      "若在初始化求值期间访问绑定，它们可能处于暂时性死区",
      "求值顺序按文件名顺序",
      "每个模块得到另一模块导出的一份独立副本"
    ],
    "correctIndex": 1,
    "explanation": "ESM 允许环，但模块初始化期间运行的代码可能触碰未初始化的绑定而抛错。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "在最近的 Node.js ESM 代码中，import.meta.dirname 提供什么？",
    "options": [
      "模块 URL 的协议",
      "一个解析为 __dirname 等价物的 Promise",
      "当前模块文件所在的目录路径",
      "最近的 package.json 名称"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.dirname 是现代替代方案，可取代用 fileURLToPath 加 dirname 从 import.meta.url 推导路径的方式。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "为什么 Node.js ESM 对相对文件的导入通常必须包含 .js 扩展名？",
    "options": [
      "扩展名只在 Windows 上需要",
      "加载器为缓存会剥离扩展名",
      "打包器只在浏览器中拒绝无扩展名的导入",
      "ESM 解析是精确的，不会自动补扩展名"
    ],
    "correctIndex": 3,
    "explanation": "与 CommonJS 的探测不同，ESM 把说明符当作完整路径，因此 util.js 等相对文件或目录索引目标必须写明。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "node-modules"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "命名空间导入（import * as ns）绑定什么？",
    "options": [
      "一个不可变的模块命名空间对象，暴露模块绑定",
      "所有导出的一份可变普通对象副本",
      "以生成的名称绑定的默认导出",
      "一个按需加载模块的函数"
    ],
    "correctIndex": 0,
    "explanation": "命名空间导入将每个命名导出（及作为 .default 的默认导出）分组到一个对象中，其属性反映实时绑定。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "动态 import() 与静态导入声明有何不同？",
    "options": [
      "动态 import 是同步的，直接返回命名空间",
      "动态 import 可使用计算得到的说明符并返回 Promise",
      "静态导入也可以是条件表达式",
      "动态 import 只允许在浏览器中使用"
    ],
    "correctIndex": 1,
    "explanation": "由于 import() 是表达式，说明符可以在运行时构建，加载也可以延迟，这与被提升的静态声明不同。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "ESM 导出的实时绑定特性使导入方能观察到什么？",
    "options": [
      "只能看到导入时冻结的初始值",
      "从未导出的导出方本地变量",
      "导出方的重新赋值通过导入名可见",
      "对未导出闭包计数变量的修改"
    ],
    "correctIndex": 2,
    "explanation": "导入方引用的是导出方绑定本身，因此被导出的 let 更新会传播，与 CommonJS 对原始值的值拷贝不同。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "为什么 ESM 加载器要避免多次求值同一模块？",
    "options": [
      "求值结果缓存在 package.json 中",
      "只有入口模块可以包含状态",
      "静态导入会按导入方复制模块状态",
      "模块按解析后的 URL 为键，重新导入复用同一实例和状态"
    ],
    "correctIndex": 3,
    "explanation": "每个 URL 单例的语义意味着所有导入方共享模块状态，这就是模块级计数器会跨导入方全局递增的原因。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Node.js 在每个 CommonJS 模块文件周围放置哪组包装参数？",
    "options": [
      "(exports, require, module, __filename, __dirname)",
      "(global, process, Buffer)",
      "(import.meta, exports, require)",
      "(module, dirname, filename)"
    ],
    "correctIndex": 0,
    "explanation": "CommonJS 文件运行在一个函数包装器内，该包装器提供这五个局部变量，这解释了 require、module 和 __dirname 为何无需导入即可出现。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "为什么修改 exports 有效而重新赋值它无效？",
    "options": [
      "require 在每次调用时都克隆 exports 对象",
      "exports 最初是 module.exports 的引用，因此属性修改可被导入方看到，但重新绑定该局部变量则不会",
      "加载后 Object.freeze 被应用于 module.exports",
      "包装器每 tick 都从 exports 重新赋值 module.exports"
    ],
    "correctIndex": 1,
    "explanation": "module.exports 是 require 返回的权威值；exports 只是别名，直到有人重新绑定它从而打破别名。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "require.cache 允许程序做什么？",
    "options": [
      "出于安全禁用模块缓存",
      "在进程之间存储 HTTP 响应",
      "按解析后的文件名检查或驱逐已加载模块",
      "自动将模块持久化到磁盘"
    ],
    "correctIndex": 2,
    "explanation": "删除 require.cache 条目会强制下一次 require 重新求值该文件，测试和热重载工具中常用此技巧。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "CommonJS 如何处理两个模块之间的循环 require？",
    "options": [
      "它抛出 ERR_MODULE_NOT_FOUND",
      "它并行加载两个文件两次",
      "它按字母重排文件以打破循环",
      "它返回进行中模块的部分填充 module.exports"
    ],
    "correctIndex": 3,
    "explanation": "缓存条目在求值完成前创建，因此循环会收到不完整的导出，这就是循环 CommonJS 图中加载顺序重要的原因。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "CommonJS 模块中的 module.filename 包含什么？",
    "options": [
      "模块完全解析后的绝对文件名",
      "仅不带目录的基本名",
      "package.json main 选择的入口点",
      "文件 URL 字符串"
    ],
    "correctIndex": 0,
    "explanation": "module.filename 是用作缓存键的解析路径，而包装器中的 __filename 以局部变量形式携带相同值。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "为什么 CommonJS 模块可以直接导出一个函数？",
    "options": [
      "导出只能是普通对象",
      "因为 module.exports 可以是任何值，包括函数或类",
      "require 会自动将对象转换为可调用值",
      "只有箭头函数能以这种方式导出"
    ],
    "correctIndex": 1,
    "explanation": "赋值 module.exports = fn 会替换整个导出值，因此 require 返回该可调用对象本身，而不是属性包。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "在替换 module.exports 之前设置 exports.foo 时，module.exports 的身份会如何？",
    "options": [
      "替换会自动继承 foo",
      "由于两者永远引用同一对象，foo 会被带过来",
      "替换 module.exports 会丢弃先前 exports 的属性",
      "Node 在 require 时合并它们"
    ],
    "correctIndex": 2,
    "explanation": "一旦 module.exports 指向新对象，先前的 exports 对象（含 foo）就会被孤立，导入方只能看到替换后的对象。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "\"exports\" 字段如何与未在其中列出的包子路径 require 交互？",
    "options": [
      "Node 会回退到向上搜索 node_modules",
      "子路径只加载以 .cjs 结尾的文件",
      "main 字段会静默接管",
      "对于封装的包会阻止这种导入，深层导入抛出 ERR_PACKAGE_PATH_NOT_EXPORTED"
    ],
    "correctIndex": 3,
    "explanation": "exports 映射是公共子路径的允许列表；未列出的深层路径是封装违规，而不是可用探测的解析失败。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "package-json"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "为什么纯 ES 模块中 __dirname 不可用？",
    "options": [
      "ESM 包装器不注入 __dirname 和 require 等 CommonJS 局部变量",
      "ES 模块在浏览器中运行，那里没有目录",
      "Node 在 20 版移除了 __dirname",
      "__dirname 是为 TypeScript 文件保留的"
    ],
    "correctIndex": 0,
    "explanation": "ESM 作用域没有包装器局部变量，因此路径从 import.meta.url 推导，如需互操作，require 则需要 createRequire。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "与 require 相比，require.resolve 返回什么？",
    "options": [
      "module.exports 值",
      "不执行模块的解析后文件名字符串",
      "文件名的 Promise",
      "最近 package.json 的内容"
    ],
    "correctIndex": 1,
    "explanation": "require.resolve 只执行解析，在需要将文件作为路径而非值定位时很有用。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "package.json 中的 \"private\": true 字段可防止什么？",
    "options": [
      "将该包安装为依赖",
      "npm 脚本读取该文件",
      "意外将该包发布到注册表",
      "将该包名用作作用域名称"
    ],
    "correctIndex": 2,
    "explanation": "将包标记为私有会使 npm publish 拒绝上传它，从而保护内部应用不被意外发布。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "package.json 中的 \"engines\" 字段传达了什么？",
    "options": [
      "生产构建的打包器配置",
      "要运行的测试框架",
      "各环境的入口点",
      "该包支持的 Node.js 和 npm 版本范围"
    ],
    "correctIndex": 3,
    "explanation": "engines 声明运行时兼容性，使工具和 CI 能在已安装的 Node.js 版本超出支持范围时发出警告。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "package.json 中的条件导出允许什么？",
    "options": [
      "根据 import、require 或 node 等条件使用不同入口点",
      "导出在限时后过期",
      "仅在开发中惰性加载",
      "由环境变量控制的导出"
    ],
    "correctIndex": 0,
    "explanation": "条件使一个包能从同一个 exports 映射同时服务 ESM 导入方、CommonJS require 调用方和浏览器构建。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "es-modules"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "\"types\" 条件或 \"types\" 字段通常指向什么？",
    "options": [
      "编译后的 JavaScript 入口文件",
      "描述公共 API 的 TypeScript 声明文件",
      "同构包的 CSS 捆绑文件",
      "测试文件列表"
    ],
    "correctIndex": 1,
    "explanation": "声明入口点使 TypeScript 消费者无需阅读实现文件即可对包做类型检查。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "显式设置 \"type\": \"commonjs\" 时会发生什么？",
    "options": [
      "包括 .mjs 在内的所有文件都成为 CommonJS",
      "该包不能从 ESM 中 require",
      ".js 文件默认是 CommonJS，.mjs 仍是 ESM",
      "Node 完全忽略最近的 package.json"
    ],
    "correctIndex": 2,
    "explanation": "type 字段设定该包作用域内 .js 文件的默认解释方式，而显式的 .mjs 和 .cjs 扩展名始终优先。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "commonjs"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "运行 npm start 时，像 \"prestart\" 这样的 npm 脚本条目做什么？",
    "options": [
      "它们只在 CI 环境运行",
      "它们完全替换 start 脚本",
      "它们与 start 并行执行",
      "它们在命名脚本之前自动运行"
    ],
    "correctIndex": 3,
    "explanation": "npm 生命周期 pre/post 钩子包裹匹配的命令，因此 prestart 可以在应用本身启动前构建资源。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "为什么应用应通过 package-lock.json 固定确切版本，而不是手工编辑版本范围？",
    "options": [
      "范围被 npm ci 忽略，锁定的解析版本保证可复现的安装",
      "锁文件存储离线构建的源代码",
      "手工编辑使安装更快",
      "锁文件在运行时取代 package.json"
    ],
    "correctIndex": 0,
    "explanation": "锁文件记录确切解析出的依赖树，因此 npm ci 到处安装完全相同的制品，而不是每次重新解析范围。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "\"bin\" 字段定义了什么？",
    "options": [
      "打包进 tarball 的二进制资源",
      "包安装时暴露为命令的可执行文件",
      "服务器默认端口",
      "要编译的本地插件列表"
    ],
    "correctIndex": 1,
    "explanation": "bin 中的条目会链接到 node_modules/.bin（或全局位置）作为可运行命令，并指向声明的文件。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "package.json 中 \"files\" 允许列表的用途是什么？",
    "options": [
      "它列出测试运行器可打开的文件",
      "它在运行时将 require 限制为这些文件",
      "它决定 npm pack 纳入已发布 tarball 的文件",
      "它定义模块解析搜索路径"
    ],
    "correctIndex": 2,
    "explanation": "files 允许列表使已发布 tarball 保持精简，并把测试、源码和本地草稿排除在消费者下载内容之外。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "\"sideEffects\": false 声明向打包器信号什么？",
    "options": [
      "该包没有运行时依赖",
      "该包可以在浏览器中安全运行",
      "包内函数都是纯函数",
      "对它的导入在求值无可观察副作用时可被摇树删除"
    ],
    "correctIndex": 3,
    "explanation": "声明无副作用模块可使打包器安全丢弃未用导入，缩小应用而不改变行为。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "npm ci 保证了 npm install 所不能保证的什么？",
    "options": [
      "它删除 node_modules 并严格按 package-lock.json 安装，不更新该文件",
      "它自动跳过 devDependencies",
      "它在安装后发布该包",
      "锁文件不同步时它忽略锁文件"
    ],
    "correctIndex": 0,
    "explanation": "npm ci 用于干净的持续集成安装：锁文件出现漂移时它会大声失败，而不是静默重写。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "用 --save-dev 安装包会改变什么？",
    "options": [
      "它下载开发构建而非发行版",
      "它将依赖记录在 devDependencies 中供仅开发工具使用",
      "它阻止在运行时 require 该包",
      "它为当前用户全局安装"
    ],
    "correctIndex": 1,
    "explanation": "开发依赖支持测试、打包器和代码检查工具；生产安装使用 --omit=dev 会跳过它们，保持运行时镜像精简。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "对于脱字符范围 ^0.2.3，哪个版本符合语义化版本脱字符规则？",
    "options": [
      "0.9.0",
      "1.2.3",
      "0.2.9",
      "0.3.0"
    ],
    "correctIndex": 2,
    "explanation": "在 1.0.0 之前，脱字符固定最左边的非零分量，因此 ^0.2.3 只允许补丁级变化，而拒绝对 0.3.0 这类次版本升级。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "npm audit 主要报告什么？",
    "options": [
      "node_modules 中的未用依赖",
      "package.json 的过时格式",
      "各包之间重复的许可证",
      "已安装依赖树中的已知漏洞及修复指导"
    ],
    "correctIndex": 3,
    "explanation": "audit 对照咨询数据库检查已安装版本，区分运行时修复与仅开发的问题，使团队能够确定优先级。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "security"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "为什么 npm prune 会移除多余的包？",
    "options": [
      "它删除未列在 package.json 中的包，使依赖树与声明的依赖一致",
      "它删除超过一个月的旧文件",
      "它把 node_modules 压缩为 tarball",
      "它卸载每个 devDependency"
    ],
    "correctIndex": 0,
    "explanation": "修剪在手工安装或切换分支后将物理依赖树与清单对齐，防止幻影依赖。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "像 \"1.2.3\"（无运算符）这样的确切版本固定可防止什么？",
    "options": [
      "在其他平台使用该包",
      "安装除 1.2.3 之外的任何补丁版本",
      "生成锁文件",
      "在 ci 时从注册表更新"
    ],
    "correctIndex": 1,
    "explanation": "裸版本是确切要求，适合可复现地部署应用，但对库来说限制过多。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "npm pack 做什么？",
    "options": [
      "为缓存压缩 node_modules",
      "对照注册表验证该包",
      "按 files 字段将项目打包为 tarball，但不发布",
      "从源码全局安装该包"
    ],
    "correctIndex": 2,
    "explanation": "pack 预览发布将上传的准确内容，使维护者能在发布前核验 tarball 内容。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "为什么库倾向于用脱字符范围，而应用则常用锁文件固定的安装？",
    "options": [
      "库规范禁止使用锁文件",
      "应用在运行时完全忽略范围",
      "锁文件不能提交到版本控制",
      "范围对库消费者是浮动的，而锁文件为应用冻结经测试的确切依赖树"
    ],
    "correctIndex": 3,
    "explanation": "库发布的是范围，每个消费者自行解析；而已部署的应用应复现经测试的确切依赖树。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "deployment"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "波浪号范围 ~1.2.3 允许什么？",
    "options": [
      "仅 1.2.x 补丁级变化",
      "1.3.0 及以后次版本",
      "1.2.3 以下任何版本",
      "恰好 1.2.3，无任何变化"
    ],
    "correctIndex": 0,
    "explanation": "波浪号允许在指定次版本内进行补丁级更新，这是确切固定与脱字符灵活性之间的中间地带。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "npm 安装中 preinstall 等生命周期脚本起什么作用？",
    "options": [
      "它们纯属信息性，永不执行",
      "它们在安装期间运行依赖提供的任意命令",
      "它们只在发布时运行",
      "它们替换 package.json 字段"
    ],
    "correctIndex": 1,
    "explanation": "依赖的生命周期脚本在安装时执行，这就是安装应来自可信来源、且存在 --ignore-scripts 的原因。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "security"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Node.js 如何解析一个既是核心模块别名又装在 node_modules 中的包名？",
    "options": [
      "node_modules 总是优先于核心模块",
      "解析因二义性错误而失败",
      "对 fs 或 path 等名称，核心模块优先，包括 node: 前缀形式",
      "最近的 package.json type 字段决定结果"
    ],
    "correctIndex": 2,
    "explanation": "解析时先检查内置模块再查文件系统，而 node: 前缀在混合图中明确指向核心模块。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "globals"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "node_modules 下的符号链接依赖对解析意味着什么？",
    "options": [
      "它在安装时逐字节复制",
      "链接会禁用 exports 封装",
      "符号链接只在 ESM 中解析",
      "真实路径通常默认保留，去重遵循真实位置"
    ],
    "correctIndex": 3,
    "explanation": "在 --preserve-symlinks 关闭（默认）时，Node 解析真实路径，因此链接的工作区包与已安装包一样共享解析后的文件。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "为什么发布 Node API 模块时在说明符中使用 node: 协议会有益？",
    "options": [
      "它保证选中的是核心模块而非同名用户包",
      "它缩短堆栈跟踪中的 URL",
      "它将导入标记为打包器的外部依赖",
      "它强制模块惰性加载"
    ],
    "correctIndex": 0,
    "explanation": "node: 前缀消除了下游解析中内置模块与同名第三方包之间的二义性。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "发布 Node 模块时，稳定公共 API 接口的用途是什么？",
    "options": [
      "内部文件从 tarball 中删除",
      "消费者通过文档化的入口点导入，而不是内部文件路径",
      "exports 映射变得不必要",
      "版本范围不再重要"
    ],
    "correctIndex": 1,
    "explanation": "精选的接口（通常通过 exports）使维护者可以重构内部实现，而不破坏避免深层导入的消费者。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "package-json"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Node 如何为 .js 文件找到最近的 package.json type？",
    "options": [
      "它只用项目根目录的 package.json",
      "它只检查入口文件所在目录",
      "它从文件目录向上逐级读取 package.json，直到找到一个为止",
      "它要求每个 ESM 文件都有显式 .mjs 扩展名"
    ],
    "correctIndex": 2,
    "explanation": "包作用域通过向上遍历目录确定，因此嵌套包甚至可以在同一仓库中混用模块系统。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "package-json"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "没有 --preserve-symlinks 时，通过符号链接路径求值模块有何风险？",
    "options": [
      "符号链接目标被复制到缓存中成为第二个实例",
      "解析抛出 ERR_PACKAGE_PATH_NOT_EXPORTED",
      "只有入口模块可以是符号链接",
      "Node 解析真实路径，因此模块身份跟随目标文件"
    ],
    "correctIndex": 3,
    "explanation": "真实路径解析统一了被链接文件的身份，避免同一物理模块出现重复单例。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "为什么单仓（monorepo）工具将工作区包链接到 node_modules？",
    "options": [
      "为复用一份解析副本，并更新链接源而无需重新安装",
      "为不经注册表发布包",
      "为绕过 exports 封装规则",
      "为自动编译本地插件"
    ],
    "correctIndex": 0,
    "explanation": "链接的工作区使跨包编辑立即生效，同时仍演练正常的包解析和入口点。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "npm"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "当裸说明符匹配像 @scope/pkg 这样的作用域包时会发生什么？",
    "options": [
      "查找前去掉 @",
      "Node 在 node_modules 下查找字面名为 @scope/pkg 的目录",
      "作用域包只能从全局文件夹解析",
      "解析需要自定义加载器"
    ],
    "correctIndex": 1,
    "explanation": "作用域名称映射到 node_modules/@scope/pkg，然后在其中选择该包的 exports 或 main 入口。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "为什么已发布模块应避免依赖其 exports 映射之外的文件？",
    "options": [
      "Node 在安装时删除未列出的文件",
      "exports 映射只是文档",
      "深层路径可能对消费者被阻止，更新后破坏未文档化的导入",
      "未列出的文件加载更慢"
    ],
    "correctIndex": 2,
    "explanation": "封装是契约：未导出的任何东西都可能变化或消失，因此消费者只应使用文档化的入口点。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "package-json"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "NODE_PATH 环境变量历史上提供什么？",
    "options": [
      "入口脚本的默认入口点",
      "package.json exports 的更快替代品",
      "禁用核心模块的方法",
      "node_modules 查找之后搜索模块的额外目录列表"
    ],
    "correctIndex": 3,
    "explanation": "NODE_PATH 为遗留部署增加了回退搜索目录；现代代码更倾向显式依赖和 node_modules 布局。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "environment-variables"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "哪个全局是 CommonJS 模块包装器特有的，而非真正的全局？",
    "options": [
      "__filename",
      "globalThis",
      "Buffer",
      "setTimeout"
    ],
    "correctIndex": 0,
    "explanation": "__filename 和 __dirname 是每个模块的包装器局部变量，而 globalThis、Buffer 和定时器函数从任何作用域都可达。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "commonjs"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "globalThis 与较旧的 global 标识符有何区别？",
    "options": [
      "globalThis 在模块中为 undefined",
      "globalThis 是跨环境指向全局对象的标准名称",
      "global 只存在于浏览器中",
      "两者是完全不相关的对象"
    ],
    "correctIndex": 1,
    "explanation": "globalThis 是 ECMAScript 标准下持有全局对象的属性，而 global 是 Node 特有的同一对象的别名。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "全局 clearInterval 函数接受哪个值？",
    "options": [
      "仅数字毫秒延迟",
      "字符串间隔标识符",
      "setInterval 返回的 Timeout 对象",
      "定时器数组"
    ],
    "correctIndex": 2,
    "explanation": "Node 定时器函数返回不透明的 Timeout 对象，供匹配的清除函数消费，这与浏览器中返回数字不同。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "timers"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "给 globalThis 赋值属性能达到什么效果？",
    "options": [
      "它声明一个模块作用域变量",
      "它冻结全局对象",
      "它在顶层严格模式下被静默忽略",
      "它创建一个真正全局的绑定，任何模块都可读"
    ],
    "correctIndex": 3,
    "explanation": "全局对象上的属性随处可见，这对填充（polyfill）方便，但对应用状态不建议使用。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "哪个全局在 Node.js 中无需导入即可提供面向字节的数据处理？",
    "options": [
      "Buffer",
      "URL",
      "TextEncoder",
      "queueMicrotask"
    ],
    "correctIndex": 0,
    "explanation": "Buffer 是 Node 的全局对象，是 Uint8Array 的子类，用于原始字节；而 URL 和 TextEncoder 是 ECMAScript 或 web 标准全局，同样存在。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "buffers"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "为什么在模块中依赖隐式全局是危险的？",
    "options": [
      "隐式全局创建后总是被冻结",
      "在严格模式模块代码中给未声明的名称赋值会抛出 ReferenceError",
      "全局不能持有函数",
      "隐式全局会按模块复制"
    ],
    "correctIndex": 1,
    "explanation": "ES 模块默认是严格模式，因此意外创建全局会大声失败，而不是静默污染共享状态。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "es-modules"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "全局 queueMicrotask 函数安排什么？",
    "options": [
      "定时器阶段中的宏任务",
      "I/O 完成回调",
      "在当前同步代码之后、下个宏任务之前运行的微任务",
      "工作线程消息"
    ],
    "correctIndex": 2,
    "explanation": "queueMicrotask 入队到 Promise 使用的同一微任务队列，使其相对于 .then 回调的顺序是确定的。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "event-loop"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "哪组正确标识了 CommonJS 和 ESM 中当前模块文件？",
    "options": [
      "两者都是 module.filename",
      "ESM 中用 __dirname；CommonJS 中用 import.meta.dirname",
      "两者都是 process.argv[1]",
      "CommonJS 中用 __filename；ESM 中用 import.meta.url"
    ],
    "correctIndex": 3,
    "explanation": "CommonJS 直接暴露 __filename，而 ESM 从 import.meta.url 推导文件位置，这反映了不同的包装器模型。",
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
    "question": "在 Node.js 中，typeof globalThis.setTimeout 的结果是什么？",
    "options": [
      "function",
      "undefined",
      "object",
      "number"
    ],
    "correctIndex": 0,
    "explanation": "定时器函数是复制到全局对象上的全局变量，因此它们是可通过 globalThis 到达的普通函数值。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "timers"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "为什么库应避免用自身状态修改 globalThis？",
    "options": [
      "加载器禁止给 globalThis 赋值",
      "全局是进程级共享的，库之间容易冲突",
      "全局对象不能持有对象",
      "globalThis 上的状态会自动存储到磁盘"
    ],
    "correctIndex": 1,
    "explanation": "全局对象由进程中每个模块共享，因此用命名空间隔离模块状态可避免跨库干扰。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "process.pid 标识什么？",
    "options": [
      "父进程标识符",
      "上次退出码的值",
      "操作系统分配给当前进程的标识符",
      "已加载模块的数量"
    ],
    "correctIndex": 2,
    "explanation": "pid 是操作系统进程 id，适用于日志、锁文件以及工具向同一进程发送信号。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "process.ppid 在受支持的平台上提供什么？",
    "options": [
      "process.pid 的第二份副本",
      "该进程的优先级",
      "该进程监听的端口",
      "父进程标识符，不支持时为 undefined"
    ],
    "correctIndex": 3,
    "explanation": "ppid 报告生成它的父进程，在不支持的平台上为 undefined。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "什么是 process.execPath？",
    "options": [
      "运行此进程的 Node.js 可执行文件的绝对路径",
      "第一个用户参数",
      "入口脚本所在的目录",
      "当前工作目录"
    ],
    "correctIndex": 0,
    "explanation": "execPath 指向 node 二进制本身，使进程能可靠地通过 child_process 重新生成同一运行时。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "child-process"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "process.cwd() 返回什么？",
    "options": [
      "脚本文件所在的目录",
      "进程启动时的当前工作目录，相对路径按此解析",
      "用户的主目录",
      "最近 package.json 所在的目录"
    ],
    "correctIndex": 1,
    "explanation": "相对文件系统操作按 cwd 解析，而不是脚本位置，因此服务器不应假定文件与代码相邻。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "path"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "process 的 \"beforeExit\" 事件信号什么？",
    "options": [
      "终端发来信号",
      "发生了未处理的拒绝",
      "事件循环没有更多预定工作，进程将自然退出",
      "显式调用了 process.exit"
    ],
    "correctIndex": 2,
    "explanation": "beforeExit 在循环排空时触发；处理函数可安排更多工作，使进程多存活一会儿。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "event-loop"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "哪个进程属性包含运行进程的操作系统平台？",
    "options": [
      "process.title",
      "process.arch",
      "process.release",
      "process.platform"
    ],
    "correctIndex": 3,
    "explanation": "process.platform 报告 linux、win32 或 darwin 等值，与 arch（CPU 架构）、title（命令名称）不同。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "os"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "process.title 控制什么？",
    "options": [
      "进程列表中显示的进程名称",
      "http 服务器提供的 HTML 标题",
      "控制台输出的第一行",
      "错误堆栈中的包名"
    ],
    "correctIndex": 0,
    "explanation": "给 process.title 赋值会改变进程在 ps 输出中的显示方式，便于区分同一应用的不同工作进程。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "process.hrtime.bigint() 提供 Date.now() 所没有的什么？",
    "options": [
      "供日志使用的墙钟日历时间",
      "适合精确测量经过时间的单调高分辨率时长",
      "请求的随机标识符",
      "基于 Promise 的定时器"
    ],
    "correctIndex": 1,
    "explanation": "hrtime 以纳秒 BigInt 精度测量经过时间，不受时钟调整影响，适合对区间做基准测试。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "performance"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "服务器应如何响应 SIGTERM 以优雅关闭？",
    "options": [
      "忽略它并继续接受请求",
      "在冲刷之前立即调用 process.exit(0)",
      "停止接受工作，完成在途请求，关闭资源，然后退出",
      "自动重启自身"
    ],
    "correctIndex": 2,
    "explanation": "优雅关闭会排空连接，使客户端看不到重置，然后在退出前关闭数据库和监听器。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "deployment"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "process.memoryUsage().rss 代表什么？",
    "options": [
      "V8 已保留但未使用的堆",
      "仅外部缓冲区",
      "web 路径上分配的 ArrayBuffer",
      "常驻集大小：物理上为该进程保留的内存"
    ],
    "correctIndex": 3,
    "explanation": "rss 近似以操作系统术语表示的工作集，与描述 V8 管理内存的 heapUsed/heapTotal 互补。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "memory-management"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "关于存储在 process.env 中的值，哪项正确？",
    "options": [
      "它们总是字符串，数字在赋值时会被强制转换",
      "它们可以原生持有 Buffer",
      "它们在进程间保持原始 JavaScript 类型",
      "嵌套对象会自动序列化为 JSON"
    ],
    "correctIndex": 0,
    "explanation": "操作系统环境是字符串映射，因此赋数字会存储其字符串形式，秘密或端口必须显式解析。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "为什么应在应用模块读取配置之前加载 .env 文件？",
    "options": [
      ".env 文件在启动时被引擎自动读取",
      "模块顶层读取在导入时发生，因此 dotenv 必须更早填充 process.env",
      "环境值被加载器缓存",
      "配置文件不能在导入后 require"
    ],
    "correctIndex": 1,
    "explanation": "由于模块按导入顺序求值，配置库先导入，使后面的模块能观察到已填充的变量。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "从 process.env 删除一个键会做什么？",
    "options": [
      "它将其重置为空字符串",
      "它重启进程环境",
      "它移除该变量，使读取结果为 undefined",
      "它在严格模式下被禁止"
    ],
    "correctIndex": 2,
    "explanation": "delete process.env.KEY 会移除底层条目，这与赋 undefined 存储字符串 \"undefined\" 不同。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "为什么应在启动时验证环境变量，而不是首次使用时？",
    "options": [
      "验证会自动改变变量类型",
      "深层代码不能读 process.env",
      "启动验证使变量不可变",
      "无效配置随后以清晰错误快速失败，而不是深入请求处理中失败"
    ],
    "correctIndex": 3,
    "explanation": "在缺少必需设置时快速失败，可防止服务器半初始化，并给运维人员一个部署时可操作的错误。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "十二要素应用对配置使用何种约定？",
    "options": [
      "配置来自环境，代码在各次部署间保持相同",
      "配置按环境以代码常量存放",
      "配置存放在 package.json 脚本中",
      "秘密提交在默认 .env 模板中"
    ],
    "correctIndex": 0,
    "explanation": "从环境读取配置可使同一个构建仅通过改变变量就在开发、预发布和生产之间切换。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "给 process.env 键赋 undefined 会存储什么？",
    "options": [
      "什么都不存储，该键被移除",
      "字符串 \"undefined\"",
      "空字符串",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "环境值用 String(value) 强制转换，因此 undefined 变成字面文本，除非显式删除该键。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "为什么从环境读取的秘密绝不应在启动时记录？",
    "options": [
      "process.env 值不能打印",
      "记录会冻结环境变量",
      "日志会逃逸到聚合器并持久化，从而把凭证泄漏到进程之外",
      "秘密由 console 自动掩码"
    ],
    "correctIndex": 2,
    "explanation": "启动时倾倒配置常会进入 CI 日志和错误报告，因此若要回显，只应回显非敏感键。",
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
    "question": "布尔类的环境标志通常如何安全解析？",
    "options": [
      "process.env 会自动将 \"true\" 转为布尔值 true",
      "与 == true 比较就足够",
      "空字符串按约定表示 true",
      "任何非空字符串（包括 \"false\"）都是真值，因此须按预期值显式解析"
    ],
    "correctIndex": 3,
    "explanation": "由于每个值都是字符串，代码必须与 \"true\" 等字面字符串比较，而不是依赖真值性。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "PORT 约定为托管的 Node.js 应用提供了什么？",
    "options": [
      "平台供应的端口，服务器必须监听它而不是写死端口",
      "内部数据库端口",
      "操作系统选择的随机空闲端口",
      "管理调试器的端口"
    ],
    "correctIndex": 0,
    "explanation": "托管平台注入 PORT，使同一个制品能绑定到平台路由流量的任何位置，本地则以默认值回退。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "为什么 process.env.NODE_ENV=production 可能在库中启用优化？",
    "options": [
      "Node 在生产模式下拒绝加载 devDependencies",
      "库据此分支，跳过仅开发的检查和冗余日志",
      "它将模块系统切换为 ESM",
      "它禁用事件循环优化"
    ],
    "correctIndex": 1,
    "explanation": "许多框架读取 NODE_ENV 以选择压缩构建和更安静的日志，因此部署时应显式设置它，而不是依赖默认值。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "当条件为假时，console.assert(condition, message) 做什么？",
    "options": [
      "它抛出 AssertionError 并停止执行",
      "它以代码 1 退出进程",
      "它向 stderr 写一条断言消息而不抛错",
      "它向调用方返回 false"
    ],
    "correctIndex": 2,
    "explanation": "console.assert 是诊断辅助：失败会被记录但执行继续，这与会抛错的 node:assert 不同。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "assert"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "console.dir 打印什么与 console.log 可能不同？",
    "options": [
      "只有没有值的对象键",
      "序列化为 JSON 的对象",
      "不打印任何东西，dir 是写文件的别名",
      "遵循 util.inspect 选项（如 depth）的格式化检查结果"
    ],
    "correctIndex": 3,
    "explanation": "console.dir 委托给 util.inspect，可配置深度和颜色，适合 log 会截断的深度嵌套状态。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "util"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "从未计数过的标签调用 console.countReset(label) 会做什么？",
    "options": [
      "它警告该标签在 Node.js 中不存在",
      "它静默将计数器从零开始",
      "它抛出 ReferenceError",
      "它创建一个值为一的计数器"
    ],
    "correctIndex": 0,
    "explanation": "重置未知标签会发出警告，有助于发现 count 与 countReset 调用之间不匹配的标签。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "哪个控制台方法以完整深度检查方式写入对人可读的对象？",
    "options": [
      "console.table",
      "console.dir",
      "console.info",
      "console.debug"
    ],
    "correctIndex": 1,
    "explanation": "console.dir 是显式的检查入口，与 log 对嵌套结构的输出格式化互补。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "util"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "console.timeLog(label, ...data) 发出什么？",
    "options": [
      "只向文件写标签名",
      "标签存在时报错",
      "标签的时间戳记录加上任何额外值，且不结束计时器",
      "以数字返回值报告的测量时长"
    ],
    "correctIndex": 2,
    "explanation": "timeLog 报告到目前为止的经过时间（带可选上下文），同时让计时器继续运行以便之后 timeEnd。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "performance"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "为什么用 console.group 创建的组应以 groupEnd 关闭？",
    "options": [
      "组打开时保持事件循环打开",
      "一个组之后进程会警告",
      "groupEnd 重置所有计数器",
      "未关闭的组会继续缩进之后所有输出，并误导日志读者"
    ],
    "correctIndex": 3,
    "explanation": "缩进是控制台对象上的累积状态，因此平衡 group 与 groupEnd 可保持无关日志行对齐。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "用相同标签两次调用 console.time 会发生什么？",
    "options": [
      "它警告标签已存在并保留最初的起始时间",
      "第二次调用静默覆写第一次的起始时间",
      "它抛出错误",
      "计时器会叠加，两者都在 timeEnd 时报告"
    ],
    "correctIndex": 0,
    "explanation": "重复标签会被警告，使测量不被静默重启，timeEnd 仍从第一次调用测量。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "信息性与诊断性输出方面，哪个控制台方法映射到 stdout 与 stderr？",
    "options": [
      "Node.js 中所有方法都写 stdout",
      "log 和 info 写 stdout；warn 和 error 写 stderr",
      "error 写 stdout，warn 写 stderr",
      "debug 写文件，其余写 stdout"
    ],
    "correctIndex": 1,
    "explanation": "分离数据流使外壳可以重定向正常输出同时保留诊断，这是从 Unix 工具继承的约定。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "console.table 擅长渲染什么？",
    "options": [
      "十六进制转储的二进制缓冲区",
      "带行号的堆栈跟踪",
      "对象数组为对齐的列，便于快速浏览",
      "Promise 及其挂起的延续"
    ],
    "correctIndex": 2,
    "explanation": "console.table 以带表头的表格格式呈现数据，使记录集合比原始检查输出更易浏览。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "为什么用 %j 格式化 console.log 对调试对象有用？",
    "options": [
      "它以字节测量对象大小",
      "它将对象转换为 Promise",
      "它静默剥离函数和原型",
      "它在消息中内联打印对象的 JSON"
    ],
    "correctIndex": 3,
    "explanation": "%j 占位符使用 JSON.stringify，给出紧凑的单行视图，但循环结构会抛错。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "json"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Timeout 对象上的 timer.refresh() 做什么？",
    "options": [
      "以原始延迟从现在重新启动该计时器",
      "暂停计时器直到再次刷新",
      "将超时转换为间隔",
      "报告剩余毫秒数"
    ],
    "correctIndex": 0,
    "explanation": "refresh 重新装填一个挂起的计时器，这是一种空闲超时模式：活动发生时即重置。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "调用 unref() 后，Timeout.ref() 做什么？",
    "options": [
      "因计时器已销毁而抛错",
      "重新启用该计时器，使它单独保持事件循环活跃",
      "将其转换为 immediate",
      "清除所有其他计时器"
    ],
    "correctIndex": 1,
    "explanation": "ref 将计时器标记为再次保持循环活跃，这是 unref 的逆操作，因此句柄可随工作重要性切换。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "未提供值参数时，timers/promises 的 setTimeout 以什么兑现？",
    "options": [
      "毫秒延迟",
      "Timeout 对象",
      "undefined",
      "被拒绝的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "Promise 变体在延迟后以可选的提供值兑现，默认值为 undefined。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "当 setInterval 的回调比间隔耗时更久时，它会怎样？",
    "options": [
      "它像工作线程一样并发重叠执行",
      "它抛出 RangeError",
      "它自动切换到工作线程",
      "它将后续调用延迟到先前回调完成之后，永不在主线程重叠"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript 回调不能在单线程上重叠，因此过期的间隔触发会堆积或实际上延迟到循环空闲为止。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "setTimeout 在钳制发生前被保留的最大延迟是多少？",
    "options": [
      "约 2^31 - 1 毫秒，更大的值被钳制为 1",
      "恰好一小时",
      "Node.js 中没有最大值",
      "规范上限 1000 毫秒"
    ],
    "correctIndex": 0,
    "explanation": "超过 32 位有符号范围的延迟会溢出并被钳制，同时发出警告，因此长时间等待需要链式计时器。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "setImmediate 与 process.nextTick 在阶段放置上有何不同？",
    "options": [
      "两者都在定时器阶段运行",
      "nextTick 在当前操作后立即运行，setImmediate 在 check 阶段运行",
      "setImmediate 在微任务前运行，nextTick 在定时器后运行",
      "两者安排相同的回调"
    ],
    "correctIndex": 1,
    "explanation": "nextTick 队列在阶段之间排空，而 immediates 等待 check 阶段，从而有不同的饿死和排序特性。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "timers/promises setTimeout 的 AbortSignal 选项提供什么？",
    "options": [
      "暂停底层计时器线程的方法",
      "以数字报告的剩余毫秒数",
      "以终止错误拒绝 Promise 的自动取消",
      "将超时转换为间隔"
    ],
    "correctIndex": 2,
    "explanation": "给 Promise 计时器传入信号后，AbortController 可干净取消等待，以拒绝而非稍后兑现。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "为什么周期性工作偏好递归 setTimeout 而非 setInterval？",
    "options": [
      "它并行运行回调",
      "它忽略事件循环阻塞",
      "它不能抛出错误",
      "它保证无漂移累积，并在两次运行之间易于停止"
    ],
    "correctIndex": 3,
    "explanation": "在上一次完成后安排下一次，可保持以完成时间为基准的间隔，并避免负载下的堆积。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Timeout.hasRef() 报告什么？",
    "options": [
      "该计时器目前是否保持事件循环活跃",
      "该计时器回调是否至少运行过一次",
      "refresh 被调用的次数",
      "该计时器是否用 setInterval 创建"
    ],
    "correctIndex": 0,
    "explanation": "hasRef 反映 ref/unref 状态，使代码能检查某句柄是否单独保持进程常驻。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "向 setTimeout 传额外参数会发生什么？",
    "options": [
      "它们被静默忽略",
      "它们在回调运行时被转发给回调",
      "它们必须是数字，否则抛错",
      "它们成为计时器选项"
    ],
    "correctIndex": 1,
    "explanation": "延迟之后的额外参数会被传递给回调，这是一种遗留便利，可在简单情况下避免创建闭包。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "callbacks"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "I/O 完成回调主要在哪个事件循环阶段运行？",
    "options": [
      "check 阶段",
      "timers 阶段",
      "poll 阶段",
      "close callbacks 阶段"
    ],
    "correctIndex": 2,
    "explanation": "poll 等待并分发 I/O 完成，因此区分 poll 与 check 可解释为何 I/O 回调中的 setImmediate 胜过 0 毫秒超时。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "阶段之间关于微任务会发生什么？",
    "options": [
      "微任务累积到进程退出为止",
      "只运行 nextTick 回调，Promise 等待退出",
      "微任务只在 poll 阶段运行",
      "Promise 和 nextTick 队列都在阶段之间排空（nextTick 在先）"
    ],
    "correctIndex": 3,
    "explanation": "每次回调后，运行时会耗尽 nextTick 队列再耗尽 Promise 队列，使异步反应在阶段之间及时。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "为什么自续排的 process.nextTick 循环会使定时器和 I/O 饿死？",
    "options": [
      "nextTick 回调垄断队列，循环永远不进入后续阶段",
      "nextTick 永久禁用定时器阶段",
      "I/O 回调被转换为微任务",
      "检测到递归时进程退出"
    ],
    "correctIndex": 0,
    "explanation": "由于 nextTick 队列在推进前完全排空，无尽的 nextTick 递归会阻止定时器和 poll 回调永远运行。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "当没有句柄保持事件循环活跃时，事件循环会做什么？",
    "options": [
      "它忙等待，无限旋转",
      "所有队列排空后它使进程退出",
      "它切换到实时模式",
      "它强制垃圾回收并继续"
    ],
    "correctIndex": 1,
    "explanation": "Node 进程在有引用的句柄、定时器或挂起工作时运行；都没有剩余时循环停止，进程退出。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "process"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "套接字关闭处理等关闭回调在哪里执行？",
    "options": [
      "timers 阶段",
      "poll 阶段",
      "close callbacks 阶段",
      "check 阶段"
    ],
    "correctIndex": 2,
    "explanation": "close 阶段运行先前关闭句柄的拆除回调，使资源清理处在自己确定的槽位。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "长时间同步计算如何影响挂起的定时器？",
    "options": [
      "定时器在另一线程并发触发",
      "定时器被自动取消",
      "循环在阶段边界抢占该计算",
      "过期定时器排队，直到栈清空后迟到运行"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript 在单线程上协作运行，因此定时器不能抢占忙碌的栈，只能在它返回后触发。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "pending callbacks 阶段负责什么？",
    "options": [
      "执行从上一轮 poll 延迟的系统级回调",
      "运行用户 setTimeout 回调",
      "分发 HTTP 请求",
      "收集垃圾"
    ],
    "correctIndex": 0,
    "explanation": "被 OS 层推迟的回调在此运行后 poll 才恢复，从而保持各轮迭代之间有序过渡。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "为什么 I/O 回调内的 setImmediate 胜过 setTimeout(fn, 0)？",
    "options": [
      "immediates 被 libuv 转换为定时器",
      "循环已经在 poll 中，因此 check（immediates）在下一个 timers 阶段之前",
      "I/O 期间禁用超时",
      "setImmediate 回调在工作线程上运行"
    ],
    "correctIndex": 1,
    "explanation": "阶段位置解释了排序：从 poll 出发，下一个停靠点是 check，而 0 毫秒定时器必须等待下一轮循环的 timers 阶段。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "用 JSON.stringify 序列化巨大对象阻塞事件循环会导致什么？",
    "options": [
      "序列化自动转移到线程池",
      "循环暂停接受定时器但 I/O 继续",
      "其他请求等待，因为主线程忙于序列化",
      "对象默认分块流式输出"
    ],
    "correctIndex": 2,
    "explanation": "CPU 密集的同步工作（包括大型 stringify 调用）会使共享该线程的每个处理函数停滞，直到它们返回。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "json"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "queueMicrotask 的排序与 process.nextTick 相比如何？",
    "options": [
      "queueMicrotask 总是在 nextTick 之前运行",
      "两者是同名不同队列",
      "queueMicrotask 在 check 阶段运行",
      "nextTick 回调在 Promise 微任务之前运行，queueMicrotask 加入 Promise 微任务队列"
    ],
    "correctIndex": 3,
    "explanation": "Node 优先其 nextTick 队列而非标准微任务队列，使 nextTick 更早，但可能导致饿死。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "libuv 将哪类工作移出主线程？",
    "options": [
      "通过其线程池进行文件系统、DNS 等 OS 操作",
      "JavaScript 函数执行",
      "Promise 反应回调",
      "垃圾回收暂停"
    ],
    "correctIndex": 0,
    "explanation": "libuv 将阻塞的 OS 调用分发到线程池，使 JavaScript 线程保持响应，然后将完成结果回投给循环。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "UV_THREADPOOL_SIZE 环境变量控制什么？",
    "options": [
      "libuv 工作线程数，默认 4",
      "V8 堆的最大大小",
      "可挂起的 Promise 数",
      "HTTP 保活套接字数"
    ],
    "correctIndex": 0,
    "explanation": "线程池大小限制并发文件和 DNS 操作；调大它有助于 I/O 密集负载，但无法修复 CPU 密集的 JavaScript。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "environment-variables"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "哪些密码操作可能使用 libuv 线程池？",
    "options": [
      "没有，加密总在主线程同步运行",
      "所有哈希更新，无论 API 风格",
      "异步密钥生成、签名和哈希变体",
      "仅 TLS 握手"
    ],
    "correctIndex": 2,
    "explanation": "异步加密 API 将 scrypt 和 PBKDF2 等昂贵派生卸载到线程池，而同步变体则故意阻塞。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "crypto"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "为什么纯 CPU 密集循环不会从更大的 libuv 线程池受益？",
    "options": [
      "libuv 明确拒绝 CPU 工作",
      "CPU 工作自动移入 libuv 工作线程",
      "线程池只用于 DNS",
      "循环从不让出以移交工作，因此线程池线程闲置"
    ],
    "correctIndex": 3,
    "explanation": "同步 JavaScript 连续占用主线程；并行化它需要工作线程或子进程。",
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
    "question": "哪些 Node 操作由 libuv 通过 OS 事件机制原生执行、不用线程池？",
    "options": [
      "通过 OS 事件机制（epoll、kqueue、IOCP）的套接字 I/O",
      "JSON 解析",
      "正则匹配",
      "模板字面量求值"
    ],
    "correctIndex": 0,
    "explanation": "网络直接在 libuv 中使用 OS 就绪通知，而文件系统和 DNS 调用会阻塞，因此需要线程池线程。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "net"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "当许多并发 fs 操作超过线程池时会发生什么？",
    "options": [
      "它们立即以 EMFILE 失败",
      "额外操作在 libuv 内队列等待，直到线程池线程空闲",
      "它们回退到同步执行",
      "Node 自动生成工作线程"
    ],
    "correctIndex": 1,
    "explanation": "额外工作在 libuv 队列中等待，这就是重度并行文件访问下吞吐量饱和、延迟增长的原因。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "fs"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "libuv 如何通知 JavaScript 异步工作已完成？",
    "options": [
      "通过向终端发信号",
      "通过工作线程消息端口",
      "将完成回调回投到事件循环 poll 阶段",
      "通过自动被拒绝的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "完成结果以循环回调形式交付，在阻塞工作于其他处运行的同时保留单线程 JavaScript 语义。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "event-loop"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "哪个症状提示是线程池饱和而非 CPU 饱和？",
    "options": [
      "主线程用户 CPU 高而线程池利用率低",
      "无 I/O 时堆增长",
      "同步循环中定时器迟到触发",
      "主线程大多闲置时有许多挂起的 fs 或 DNS 回调"
    ],
    "correctIndex": 3,
    "explanation": "若 fs.readFile 调用排在小线程池之后，主线程序列等待空转，这是与被占满的 JavaScript 线程不同的模式。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "debugging"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "libuv 在 epoll、kqueue 和 IOCP 之上提供何种抽象？",
    "options": [
      "Node.js 使用的跨平台事件循环和异步 I/O 层",
      "V8 垃圾回收器的替代品",
      "本地插件的打包器",
      "Buffer 的内存分配器"
    ],
    "correctIndex": 0,
    "explanation": "libuv 用一个循环 API 归一化了操作系统的异步机制，Node 的流和句柄就建在其上。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "为什么 dns.resolve 调用可能要进行线程池排队，而 dns.lookup 可能以不同方式使用 OS 解析器？",
    "options": [
      "lookup 从不触碰网络",
      "resolve 在线程外执行完整 DNS 协议查询，lookup 使用 getaddrinfo，可能也会阻塞",
      "resolve 在 promises API 中是同步的",
      "两者都完全绕过 libuv"
    ],
    "correctIndex": 1,
    "explanation": "经典 dns.resolve 自行解析 DNS 响应，而 lookup 委托给系统解析器，但两者都可能涉及由 libuv 排队的阻塞工作。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "dns"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "events.once(emitter, name) 返回什么？",
    "options": [
      "像 emit() 一样的布尔值",
      "返回发射器本身以便链接",
      "一个以事件参数兑现（或在错误事件时拒绝）的 Promise",
      "监听器计数数组"
    ],
    "correctIndex": 2,
    "explanation": "events.once 将事件发射器桥接到 async/await；若发射器先抛出 error 则拒绝，这简化了一次性等待。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "promises"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "EventTarget 通过 AbortSignal 中止时对监听器做了什么？",
    "options": [
      "暂停所有监听器直到再次发信号",
      "将它们转换为 once 监听器",
      "重播错过的事件",
      "信号中止时移除以该信号注册的监听器"
    ],
    "correctIndex": 3,
    "explanation": "给 addEventListener 传 { signal } 会将监听器生命周期绑定到 AbortController，这是 web 式 API 中标准的清理机制。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "dispatchEvent 与 EventEmitter.emit 有何不同？",
    "options": [
      "dispatchEvent 接收 Event 对象并返回默认是否被阻止，emit 接收名称和参数",
      "dispatchEvent 是异步的，emit 仅同步",
      "emit 自动创建 Event 对象",
      "两者是完全别名"
    ],
    "correctIndex": 0,
    "explanation": "EventTarget 遵循带类型事件对象的 DOM 模型，而 Node EventEmitter 以任意载荷参数调用监听器。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "listenerCount 有助于诊断什么？",
    "options": [
      "发射器上挂起的 Promise 数",
      "监听器在长寿发射器上累积导致的内存泄漏",
      "事件是否在本 tick 触发过",
      "事件载荷队列大小"
    ],
    "correctIndex": 1,
    "explanation": "按事件计数监听器可揭示循环中的意外重复订阅，这是重复处理函数和内存增长的常见来源。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "memory-management"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "给 EventTarget 的 addEventListener 传 { once: true } 保证什么？",
    "options": [
      "每进程生命周期恰好运行一次",
      "只在同步分发时触发",
      "监听器在第一次调用后被移除",
      "它成为基于 Promise 的处理函数"
    ],
    "correctIndex": 2,
    "explanation": "once 选项在首次交付后自动移除处理函数，与 AbortSignal 的清理互补，适用于一次性反应。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "静态 EventEmitter.defaultMaxListeners 控制什么？",
    "options": [
      "每 tick 最大事件数",
      "一个进程可创建的发射器数",
      "每次 emit 允许的载荷大小",
      "应用于新创建发射器的警告阈值"
    ],
    "correctIndex": 3,
    "explanation": "默认是全进程起始阈值（10），用于 MaxListenersExceeded 警告，可用 setMaxListeners 按发射器调整。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "何时 DOM 风格的 EventTarget 在 Node.js API 中更可取？",
    "options": [
      "API 遵循 web 标准时，如流和 fetch 信号",
      "对每个内部发射器无例外",
      "仅在工作线程内",
      "需要任意载荷参数时"
    ],
    "correctIndex": 0,
    "explanation": "EventTarget 使 Node API 与 web 平台模式（AbortSignal、流）对齐，而 EventEmitter 适合任意 Node 载荷。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "streams"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "用 removeAllListeners(event) 移除所有监听器影响什么？",
    "options": [
      "进程中每个发射器上的监听器",
      "仅该发射器上该命名事件的监听器",
      "所有事件的未来 emit 调用永久失效",
      "从发射器派生的挂起 Promise"
    ],
    "correctIndex": 1,
    "explanation": "将移除限定到一个发射器和一个事件，可防止一个组件的拆除静默其他无关订阅者。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "为什么当发射器在 awaited 事件前发出 error 时 events.once 会拒绝？",
    "options": [
      "once 将所有事件转换为错误",
      "发射器在错误事件时被销毁",
      "错误事件被视为等待失败而非数据",
      "Promise 不能以事件载荷兑现"
    ],
    "correctIndex": 2,
    "explanation": "以错误拒绝可使 await 的 try/catch 统一处理发射器故障，镜像了无监听器时 error 事件如何抛出。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "error-handling"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "EventTarget 监听器的 { capture } 语义在 Node 服务器中有什么益处？",
    "options": [
      "它按注册时间戳排列监听器",
      "捕获监听器在 HTTP 处理的捕获阶段运行",
      "它自动对相同监听器去重",
      "Node 中没有捕获益处，监听器总按注册顺序运行"
    ],
    "correctIndex": 3,
    "explanation": "Node EventTarget 大体镜像 DOM 注册，但事件传播阶段不适用于服务器发射器，因此 capture 大多不起作用。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "为什么 EventEmitter 在 emit 时复制监听器数组？",
    "options": [
      "使分发期间被添加或移除的监听器不损坏正在进行的迭代",
      "为在调用前按字母排序监听器",
      "把监听器转换为 Promise",
      "因为 emit 必须是异步的"
    ],
    "correctIndex": 0,
    "explanation": "快照语义意味着 emit 中途注册的监听器不会看到当前事件，移除也不会跳过邻居。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "\"newListener\" 事件宣告什么？",
    "options": [
      "发射器已构造",
      "即将为某事件添加一个监听器，并带事件名",
      "一个监听器被移除",
      "错误监听器已自我注册"
    ],
    "correctIndex": 1,
    "explanation": "newListener 在注册前触发（它自己除外），使工具可观察订阅在出现时发生。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "prependListener 如何改变调用顺序？",
    "options": [
      "它在所有异步工作之后运行该监听器",
      "它全局只注册一次该监听器",
      "它将监听器加到最前面，先于先前注册者运行",
      "它先移除现有监听器"
    ],
    "correctIndex": 2,
    "explanation": "前插适用于必须在正常处理函数前观察事件的拦截器，可局部反转默认注册顺序。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "发射器何时应内部监听自己的 \"error\" 事件？",
    "options": [
      "永不，error 事件留给消费者",
      "仅在工作线程中",
      "为抑制 MaxListeners 警告",
      "当发射器代表的资源的失败必须由消费者显式处理时"
    ],
    "correctIndex": 3,
    "explanation": "流和服务器添加内部错误处理，使失败通过其 API 呈现给消费者，而不是在未处理的 error 事件上崩溃。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "emitter.listeners(event) 返回什么？",
    "options": [
      "该事件已注册监听器函数的一份副本",
      "监听器数组的 Promise",
      "以字符串表示的监听器数",
      "迄今看到的事件载荷"
    ],
    "correctIndex": 0,
    "explanation": "listeners() 暴露快照数组供检查和计数，改变返回数组不会改动注册。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "为什么箭头函数监听器仍可通过 EventEmitter 的 off() 移除？",
    "options": [
      "箭头函数在注册时被转换为命名函数",
      "Node 存储监听器引用，传入同一函数值即可移除它",
      "off 按源文本匹配移除",
      "只有命名函数能用 off 移除"
    ],
    "correctIndex": 1,
    "explanation": "移除按标识进行：保留对该确切函数的引用即可使 off() 注销它，无论它是箭头函数还是声明。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "在发射器上指定 setMaxListeners(0) 做什么？",
    "options": [
      "立即移除所有监听器",
      "将上限设为一个监听器",
      "为该发射器禁用监听器上限警告",
      "拒绝进一步的 on() 调用"
    ],
    "correctIndex": 2,
    "explanation": "零在 Node EventEmitter 中表示不限，适合在审查设计后被设计为广泛扇出的发射器。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "若 once 监听器的事件在其自身调用中重入发出，它们如何表现？",
    "options": [
      "它们运行直至 emit 栈展开",
      "它们抛出递归错误",
      "它们转换为常规监听器",
      "它们在调用前被移除，因此重入 emit 不会再次调用它们"
    ],
    "correctIndex": 3,
    "explanation": "once 包装器在调用你的函数前注销，可防止处理函数再次发出同一事件时的自触发循环。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "MaxListenersExceededWarning 的常见原因是什么？",
    "options": [
      "在请求处理函数中给共享的长寿发射器注册监听器",
      "事件发出太快",
      "使用 once 监听器",
      "设了大载荷"
    ],
    "correctIndex": 0,
    "explanation": "对全进程发射器的每请求订阅会累积处理函数，泄漏内存并为每个新请求重复工作。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "memory-management"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "继承 EventEmitter 如何改进领域对象？",
    "options": [
      "它自动使所有方法异步",
      "它使对象能发布（ready、saved 等）生命周期事件供解耦的监听器观察",
      "它将对象序列化为 JSON",
      "它在所有情况下完全取代回调的需要"
    ],
    "correctIndex": 1,
    "explanation": "扩展 EventEmitter 把状态迁移变为可观察事件，分离了变化的生产者与做出反应的消费者。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "在任何 run() 上下文之外，AsyncLocalStorage.getStore() 是什么？",
    "options": [
      "全局对象",
      "空对象",
      "undefined",
      "根 async id"
    ],
    "correctIndex": 2,
    "explanation": "没有活动的上下文运行时，getStore 返回 undefined，因此代码必须显式处理无上下文情况。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "AsyncLocalStorage 如何通过定时器传播上下文？",
    "options": [
      "定时器触发时上下文丢失",
      "定时器共享一个全局存储",
      "定时器后必须手动重新进入上下文",
      "定时器复制创建它们时的活动存储"
    ],
    "correctIndex": 3,
    "explanation": "异步资源捕获创建者的上下文，因此在 run() 内调度的回调执行时观察到同一存储。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "timers"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "调用 disable() 后，AsyncHook.enable() 做什么？",
    "options": [
      "恢复接收 init、before、after 和 destroy 回调",
      "重播错过的生命周期事件",
      "清除所有已存储上下文",
      "切换为仅同步钩子"
    ],
    "correctIndex": 0,
    "explanation": "钩子由 enable/disable 控制；重新启用会恢复对随后创建的异步资源的通知。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "异步钩子 init 回调中的 triggerAsyncId 标识什么？",
    "options": [
      "正在销毁的资源",
      "导致创建新资源的异步资源",
      "当前定时器句柄",
      "工作线程 id"
    ],
    "correctIndex": 1,
    "explanation": "trigger id 链接父子异步资源，形成诊断和上下文传播所依赖的因果图。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "为什么请求上下文首选 AsyncLocalStorage 而非模块级变量？",
    "options": [
      "模块变量不能持有对象",
      "ALS 将上下文存储到磁盘",
      "模块变量在并发请求间共享并竞态，ALS 隔离每条异步流程",
      "全局在定时器之间被清除"
    ],
    "correctIndex": 2,
    "explanation": "并发请求在同一线程上交错，单个全局会被覆写；ALS 使每条逻辑流程保持独立。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "http"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "异步资源的 destroy 钩子信号什么？",
    "options": [
      "该资源永远不会可被 GC",
      "即将以相同 id 创建新资源",
      "执行上下文已切换线程",
      "该资源已销毁，其槽位正在释放"
    ],
    "correctIndex": 3,
    "explanation": "destroy 是最后的生命周期通知，使性能剖析器能释放每资源记账而不是泄漏它。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "memory-management"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "AsyncResource.runInAsyncScope 保证什么？",
    "options": [
      "回调以该资源为当前执行上下文执行",
      "回调在工作线程上运行",
      "回调返回前销毁该资源",
      "异步上下文在进程中被冻结"
    ],
    "correctIndex": 0,
    "explanation": "runInAsyncScope 在回调期间将当前 executionAsyncId 绑定到该资源，这正是自定义异步原语恢复上下文的方式。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "为什么对每个资源启用异步钩子可能损害性能？",
    "options": [
      "钩子禁用线程池",
      "钩子在运行时各处资源生命周期上添加回调，增加开销",
      "钩子强制同步 I/O",
      "钩子序列化所有 Promise"
    ],
    "correctIndex": 1,
    "explanation": "数百万资源细粒度生命周期回调的 CPU 开销可测量，生产环境跟踪因此选择性启用。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "performance"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "AsyncLocalStorage.enterWith 与 run() 有何不同？",
    "options": [
      "enterWith 仅同步且忽略定时器",
      "run() 永久改变全局状态",
      "enterWith 在没有回调作用域的情况下改变当前异步流程其余部分的上下文",
      "两者在每方面完全相同"
    ],
    "correctIndex": 2,
    "explanation": "enterWith 从那一刻起改变当前上下文，适合中间件，但比作用域式 run() 更有风险。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "钩子回调中的 asyncIdSymbol 标识什么？",
    "options": [
      "返回给用户代码手动跟踪的符号",
      "资源的类型字符串",
      "Promise 拒绝原因",
      "诊断通道用于标记异步 id 的全局符号"
    ],
    "correctIndex": 3,
    "explanation": "asyncHooks 符号为对象标记其异步资源身份，供内部工具和诊断通道使用。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "与 runInContext 相比，vm.compileFunction 提供什么？",
    "options": [
      "从源码编译出的可复用函数，带显式参数和上下文",
      "对不可信代码的自动沙箱",
      "脚本完成时兑现的 Promise",
      "将源码翻译为 TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "compileFunction 一次解析源码为可调用函数，避免重复创建脚本，并让宿主绑定微任务或全局行为。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "vm.Script 选项 timeout 可防范什么？",
    "options": [
      "脚本发出的网络调用",
      "vm 内无限或极长的同步执行",
      "脚本调度的异步回调",
      "宿主进程的内存使用"
    ],
    "correctIndex": 1,
    "explanation": "超时会中止上下文中失控的同步代码，但它并不使 vm 成为不可信代码的安全边界。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "vm 上下文中的脚本默认能访问什么？",
    "options": [
      "包括 process 的完整宿主全局对象",
      "通过自动 fs 全局访问文件",
      "仅显式放在上下文对象上的全局及语言内在对象",
      "宿主 require 函数"
    ],
    "correctIndex": 2,
    "explanation": "新上下文获得以沙箱对象为种子的自身全局，因此 require 等宿主能力除非故意注入否则缺席。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "为什么 vm 上下文被记录为不是安全沙箱？",
    "options": [
      "vm 在工作线程上运行代码",
      "上下文完全共享宿主堆",
      "脚本总能调用 process.exit",
      "可通过构造器链触及对象内在对象而逃出上下文"
    ],
    "correctIndex": 3,
    "explanation": "原型链把上下文连接到宿主内在对象，决心逃逸的代码可以逃出；vm 用于全局隔离，而非不可信代码防护。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "vm.runInThisContext 执行什么？",
    "options": [
      "宿主进程当前 V8 上下文中的代码",
      "新建空上下文中的代码",
      "工作线程内的代码",
      "编译为本地插件的代码"
    ],
    "correctIndex": 0,
    "explanation": "runInThisContext 共享调用方上下文，适合用 vm 缓存编译同时仍操作宿主全局。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "给上下文传 codeGeneration 选项控制什么？",
    "options": [
      "已编译脚本的优化级别",
      "上下文内是否允许 eval 和 new Function",
      "脚本是否可用导入",
      "上下文堆的大小"
    ],
    "correctIndex": 1,
    "explanation": "codeGeneration 可禁止上下文内动态代码生成，或将其限制为纯字符串 wasm，从而收紧意外的 eval 面。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "构造但不运行 vm.Script 能做到什么？",
    "options": [
      "它在工作线程执行源码",
      "它对照上下文做类型检查",
      "它编译源码以便后面多次 runInContext 调用时使用缓存字节码",
      "它将脚本注册为模块"
    ],
    "correctIndex": 2,
    "explanation": "预编译 Script 将解析成本与执行分离，使宿主能在多次上下文运行中复用编译代码。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "performance"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "vm.isContext(obj) 报告什么？",
    "options": [
      "obj 是否为 Promise 上下文",
      "对象是否被冻结",
      "脚本是否运行完成",
      "obj 是否已被上下文化为 vm 全局沙箱"
    ],
    "correctIndex": 3,
    "explanation": "isContext 区分普通对象与上下文化全局，防止把非上下文对象误用为沙箱。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "microtaskMode 选项如何影响 vm 上下文？",
    "options": [
      "它们选择 Promise 微任务随上下文变化自动运行还是手动运行",
      "它们改变工作线程数",
      "它们禁用上下文内定时器",
      "它们加密已编译脚本"
    ],
    "correctIndex": 0,
    "explanation": "microtaskMode \"afterEvaluate\" 在脚本完成时运行排队微任务，比手动模式更接近正常执行。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "event-loop"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "Node.js 应用中 vm 的合法用途是什么？",
    "options": [
      "带保证隔离地执行任意用户上传",
      "运行全局分离、内在受控的模板或插件代码",
      "用子进程替代品处理不可信代码",
      "将 CPU 工作并行卸载到线程"
    ],
    "correctIndex": 1,
    "explanation": "vm 适合需要全局隔离的可信或半可信代码，例如打包器和模板引擎，而不是恶意代码隔离。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "用 node --interactive 启动 REPL 主要提供什么？",
    "options": [
      "调试用的本地网页服务器",
      "文件变化时自动重载",
      "在持久上下文中求值表达式的交互式提示",
      "内置测试监听器"
    ],
    "correctIndex": 2,
    "explanation": "REPL 交互式求值语句，在各行之间保留绑定，是快速探查运行时状态的工具。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl",
      "debugging"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": ".load filename REPL 命令做什么？",
    "options": [
      "从注册表下载模块",
      "将会话历史保存到文件",
      "以该入口文件重启 Node",
      "在 REPL 上下文中求值文件内容"
    ],
    "correctIndex": 3,
    "explanation": ".load 以逐行方式在共享上下文中运行脚本文件，适合交互式复现设置步骤。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": ".save filename REPL 命令做什么？",
    "options": [
      "将已输入的会话历史写入文件",
      "将堆快照保存到磁盘",
      "永久保存所有模块变量",
      "将 REPL 持久化为后台进程"
    ],
    "correctIndex": 0,
    "explanation": ".save 捕获迄今求值的行，使探索性会话变为可复用脚本。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "repl.start 选项如何自定义嵌入式 REPL？",
    "options": [
      "只能改提示字符串",
      "通过 prompt、input、output、terminal 和 evaluator 等选项",
      "仅通过 package.json 的 repl 字段",
      "Node 20 中选项被忽略"
    ],
    "correctIndex": 1,
    "explanation": "repl.start 接受流和格式化选项，使工具能通过套接字或管道嵌入控制台。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "用 replServer.defineCommand 定义自定义点命令能做到什么？",
    "options": [
      "它注册一个新 npm 脚本",
      "它在宿主上创建外壳别名",
      "它在 REPL 内新增由你的函数处理的新 .command",
      "它给每个模块添加全局函数"
    ],
    "correctIndex": 2,
    "explanation": "defineCommand 扩展交互词汇，例如 .inspect 可按需倾倒应用状态。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "为什么 REPL 下划线变量 _ 在每次求值后更新？",
    "options": [
      "它是当前文件名",
      "它计数已求值语句",
      "它存储最后抛出的错误",
      "它总是持有最后求值表达式的结果"
    ],
    "correctIndex": 3,
    "explanation": "_ 是每次求值更新的便利绑定，类似外壳历史变量，便于快速跟进表达式。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "自定义 REPL 中的 repl.setBuiltinModules 或上下文添加允许什么？",
    "options": [
      "将预定义变量放入 REPL 上下文立即可用",
      "从二进制中移除内置模块",
      "所有未来 require 都返回上下文对象",
      "提示变成函数"
    ],
    "correctIndex": 0,
    "explanation": "播种上下文（例如放入应用对象）使活系统的交互调试切实可行。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl",
      "debugging"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": ".exit 命令在 REPL 中做什么？",
    "options": [
      "它向会话抛出异常",
      "它退出 REPL，若为主循环则退出进程",
      "它清除求值上下文",
      "它保存历史并重启"
    ],
    "correctIndex": 1,
    "explanation": ".exit 关闭服务器；对默认终端 REPL，这也会结束 Node 进程。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "REPL 中的制表补全如何帮助探索性调试？",
    "options": [
      "它自动补全 npm 包名",
      "它为符号下载文档",
      "它基于已求值对象提供属性名",
      "它执行第一个建议表达式"
    ],
    "correctIndex": 2,
    "explanation": "补全检查实时对象来建议属性，无参考时可加速探查未知结构。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "为什么 REPL 中定义的 let 绑定跨输入不总能重新赋值？",
    "options": [
      "REPL 创建后冻结所有绑定",
      "REPL 变量存于磁盘并锁定",
      "let 在 REPL 中被转换为 const",
      "每个 REPL 输入在共享上下文中求值，但词法重声明规则仍按每个求值单元适用"
    ],
    "correctIndex": 3,
    "explanation": "在后面的 REPL 行重新声明 let 名称可能抛错，因为上下文保留了先前的词法声明，模仿模块作用域规则。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "util.callbackify 做什么？",
    "options": [
      "将返回 Promise 的函数转换为错误优先回调的函数",
      "将回调包装为 Promise",
      "对回调结果做备忘缓存",
      "将同步函数转换为异步"
    ],
    "correctIndex": 0,
    "explanation": "callbackify 是 promisify 的逆操作，使基于 Promise 的实现可以服务遗留回调消费者。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "callbacks"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "util.deprecate(fn, message) 产生什么？",
    "options": [
      "抛出 LegacyError 的已移除函数",
      "首次使用时发出弃用警告的包装函数",
      "该函数的文档注释",
      "以消息拒绝的 Promise"
    ],
    "correctIndex": 1,
    "explanation": "deprecate 包装 API，使调用方得知它已过时，同时旧行为在过渡期仍可用。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "比较时，util.isDeepStrictEqual 相比 assert.deepStrictEqual 改进了什么？",
    "options": [
      "它按源文本比较函数",
      "它完全忽略原型",
      "它在不匹配时返回布尔值，而不是抛错",
      "它先把对象序列化为 JSON"
    ],
    "correctIndex": 2,
    "explanation": "isDeepStrictEqual 在内部驱动 assert，但报告布尔结果，适合谓词和自定义诊断。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "assert"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "util.types.isProxy 谓词检测什么？",
    "options": [
      "值是否为网络代理配置",
      "对象是否有原型链",
      "函数是否被 util.promisify 包装过",
      "值是否为用 Proxy 构造器创建的 Proxy"
    ],
    "correctIndex": 3,
    "explanation": "types 谓词可靠地内省内部类，包括检测 typeof 无法识别的 Proxy 包装器。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "util.inspect 使用 { depth: null } 请求什么？",
    "options": [
      "不限深度的嵌套对象检查",
      "根本不显示属性",
      "以 Promise tick 计量的深度",
      "改为 JSON 表示"
    ],
    "correctIndex": 0,
    "explanation": "depth null 移除默认截断，使完整嵌套结构打印出来，代价是可能产生巨大输出。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "console"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "util.getSystemErrorName(code) 映射什么？",
    "options": [
      "HTTP 状态码到原因短语",
      "数值 errno 到 ENOENT 等符号名",
      "模块名到文件路径",
      "信号数到处理函数"
    ],
    "correctIndex": 1,
    "explanation": "系统错误名将 libuv 的原始 errno 代码翻译为 JavaScript 代码据以分支的字符串代码。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "error-handling"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "为什么调试字符串首选 util.format 而非手工拼接？",
    "options": [
      "它加密输出字符串",
      "它总写 stderr",
      "它一致地处理占位符、额外参数和对象检查",
      "它返回 Buffer 而非字符串"
    ],
    "correctIndex": 2,
    "explanation": "format 应用 printf 式替换并追加已检查（inspect）的多余参数，减少日志代码中即兴字符串缺陷。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "logging"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "util.types.isAnyArrayBuffer 区分了 instanceof 可能错过的什么？",
    "options": [
      "类型化数组与普通数组",
      "原始字符串与 String 对象",
      "函数与箭头函数",
      "跨上下文的 SharedArrayBuffer 与 ArrayBuffer"
    ],
    "correctIndex": 3,
    "explanation": "内部类型谓词可以识别在另一个领域创建的内置对象，即使 instanceof 检查失败。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "worker-threads"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "函数带自定义 promisify 符号时，util.promisify 如何处理？",
    "options": [
      "它优先使用 util.promisify.custom 下提供的实现",
      "因禁止自定义钩子而抛错",
      "它忽略回调并拒绝",
      "它调用该函数两次"
    ],
    "correctIndex": 0,
    "explanation": "库可以通过自定义符号暴露原生 Promise 版本，使 promisify 直接使用它，而不是包装回调。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "callbacks"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "现代 Node.js 中 util.log 提供什么？",
    "options": [
      "结构化 JSON 日志发送",
      "向 stdout 写一行带时间戳的文本，继承自遗留调试辅助",
      "console.error 的替代品",
      "日志归档的文件轮转"
    ],
    "correctIndex": 1,
    "explanation": "util.log 给消息加上时间戳并写 stdout；大多数现代代码仍偏好 console 或日志库。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "logging"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "当链中一个流出错时，stream.pipeline 做什么？",
    "options": [
      "它永远暂停等待更多数据",
      "它自动重试失败的流",
      "它销毁管道中所有流，并向其回调或 Promise 报告错误",
      "它记录错误并继续其他流"
    ],
    "correctIndex": 2,
    "explanation": "pipeline 串联错误传播与清理，替代了在失败时泄漏半开流的手工 pipe 链。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "error-handling"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "自定义 Readable 中 readable.push(null) 信号什么？",
    "options": [
      "应向下传递的一个空块",
      "向消费者的暂停请求",
      "流被销毁",
      "数据结束，不再产生更多块"
    ],
    "correctIndex": 3,
    "explanation": "推入 null 表示 EOF，缓冲块冲刷后触发下游 end 事件。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Duplex 流允许什么 Transform 不强调？",
    "options": [
      "在单个类套接字句柄上同时读写",
      "彼此独立、不必同步变换数据的可读与可写两侧",
      "没有可写侧的自动背压",
      "仅同步操作"
    ],
    "correctIndex": 0,
    "explanation": "Duplex 模拟双向独立流动的套接字，而 Transform 将输出块绑定在输入变换上。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "net"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "readable.pipe(destination, { end: false }) 改变什么？",
    "options": [
      "数据绕过目标的变换逻辑",
      "源结束时不自动结束目标",
      "完成时销毁源",
      "背压被完全禁用"
    ],
    "correctIndex": 1,
    "explanation": "end:false 选项使可读流可喂给应为更多源或手动关闭而保持打开的目标。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "stream.finished(stream, callback) 报告什么？",
    "options": [
      "仅成功完成，永不报错",
      "已处理块数",
      "流不可读、不可写或已出错时，回调只调用一次",
      "流是否被暂停"
    ],
    "correctIndex": 2,
    "explanation": "finished 把 end、finish、close 和 error 归一化为任意类流对象的单一完成信号。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "Readable 的暂停模式与流动模式有何不同？",
    "options": [
      "暂停模式禁用缓冲",
      "流动模式需要 pipe 目标",
      "暂停的流不能 await",
      "暂停模式按需通过 read() 拉取数据，流动模式在数据可用时发出 data 事件"
    ],
    "correctIndex": 3,
    "explanation": "附加 data 监听器会切换到流动模式；没有监听器时，消费者显式读块并控制节奏。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "writable.cork() 暂时做什么？",
    "options": [
      "在 uncork() 调用前缓冲写入而不冲刷",
      "销毁该可写流",
      "将流转换为可读流",
      "暂停 Duplex 的可读侧"
    ],
    "correctIndex": 0,
    "explanation": "软木塞（cork）将许多小写入批量化为更少底层操作，类似同步写入突发时的 Nagle 优化。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "objectMode 选项对流改变什么？",
    "options": [
      "流自动将一切编码为 JSON",
      "块是任意 JavaScript 值，而非 Buffer 或字符串",
      "背压被禁用",
      "块通过工作端口流式传输"
    ],
    "correctIndex": 1,
    "explanation": "对象模式流在阶段之间传递完整对象，适合记录流水线而非字节处理。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "为什么用 pipe 构建的管道应给每个流附加错误监听器？",
    "options": [
      "错误监听器可测量地拖慢管道",
      "只有 Transform 流会发出错误",
      "pipe 不转发错误，任一阶段未处理的错误都可能使进程崩溃",
      "错误自动复制到所有阶段"
    ],
    "correctIndex": 2,
    "explanation": "手工 pipe 让每个流自担错误，这就是 pipeline() 存在的理由：集中传播与清理。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "error-handling"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "readable.readableFlowing 报告什么？",
    "options": [
      "缓冲字节数",
      "流是否为对象模式",
      "highWaterMark 值",
      "显式 read 调用暂停时为 null，流动时为 true，背压暂停时为 false"
    ],
    "correctIndex": 3,
    "explanation": "readableFlowing 区分显式暂停、消费者就绪的流动以及背压暂停状态。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "Buffer.poolSize 控制什么？",
    "options": [
      "小 Buffer 共享分配池的大小（默认 8 KiB）",
      "已连接套接字最大值",
      "可同时存在的 Buffer 数",
      "HTTP 代理池大小"
    ],
    "correctIndex": 0,
    "explanation": "小分配从池化板片中切片以提高效率，因此 poolSize 调整该板片而不影响语义。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "为什么除非整个缓冲区被覆写，否则应避免 Buffer.allocUnsafe？",
    "options": [
      "它在所有情况下比 alloc 更慢",
      "若任何字节未初始化，它可能暴露先前数据的残留内存",
      "它不能与 subarray 一起使用",
      "它禁用 UTF-8 解码"
    ],
    "correctIndex": 1,
    "explanation": "未初始化内存是安全与正确性隐患；allocUnsafe 仅在每字节立即写入时才是性能工具。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "security"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "buf.includes(value) 测试什么？",
    "options": [
      "普通对象中是否存在某键",
      "缓冲区是否为其池的子数组",
      "缓冲区是否包含给定字节、字符串、数字或另一个 Buffer",
      "缓冲区长度是否超过上限"
    ],
    "correctIndex": 2,
    "explanation": "includes 对字节内容进行子序列搜索，可带可选编码与字节偏移。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "当字节字典序更大时，Buffer.compare 返回什么？",
    "options": [
      "0",
      "-1",
      "undefined",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "compare 返回 -1、0 或 1，镜像字典序字节顺序，因此可作 Array.sort 比较器。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "buf.swap16() 与典型 Buffer 读取有何不同？",
    "options": [
      "它就地交换每个 16 位整数的字节序以转换端序",
      "它反转整个缓冲区",
      "它按升序排序字节",
      "它把十六进制编码转为字节"
    ],
    "correctIndex": 0,
    "explanation": "swap16/32/64 执行就地端序变换，解释网络序二进制协议时必不可少。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Buffer.from(arrayBuffer, byteOffset, length) 创建什么？",
    "options": [
      "ArrayBuffer 字节的深拷贝",
      "与传入 ArrayBuffer 共享内存的视图",
      "与输入无关的池分配",
      "字符串编码缓冲区"
    ],
    "correctIndex": 1,
    "explanation": "包装 ArrayBuffer 会创建共享视图，因此修改通过 Buffer 和底层缓冲区都可见。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "buf.copy(target, targetStart) 返回什么？",
    "options": [
      "源中剩余字节",
      "复制完成的 Promise",
      "已复制字节数",
      "目标缓冲区本身"
    ],
    "correctIndex": 2,
    "explanation": "copy 向目标执行有界 memcpy 并报告实际装入字节数，遵循双方长度与偏移。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "为什么 Buffer.prototype.fill 可能抛出 RangeError？",
    "options": [
      "无编码时用多字节字符串填充",
      "缓冲区来自池",
      "强制转换后值大于 255",
      "起止偏移落在缓冲区边界之外"
    ],
    "correctIndex": 3,
    "explanation": "fill 像其他索引写一样遵循边界检查；越界偏移是编程错误，而非静默截断。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "buf.equals(other) 返回 true 要求什么？",
    "options": [
      "字节相同且长度相同，安全比较",
      "同一底层 ArrayBuffer 对象",
      "字符串强制转换相等",
      "两者都是池分配"
    ],
    "correctIndex": 0,
    "explanation": "equals 逐字节比较内容，因此字节相同的不同分配比较相等。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "遗留语境中 slowBuffer 的用途是什么？",
    "options": [
      "比 Buffer.from 更快的编码路径",
      "大于 Buffer.poolSize 或需专用板片的切片所用的非池分配",
      "已解码字符串的共享缓存",
      "严格为 allocUnsafe 的已弃用别名"
    ],
    "correctIndex": 1,
    "explanation": "大型或长寿缓冲区跳过池，避免固定整个板片，以分配成本换内存效率。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "performance"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "当文件不存在时，fs.createReadStream 做什么？",
    "options": [
      "它在创建时同步抛错",
      "它静默产生空流",
      "它在打开时异步发出错误事件",
      "它重试直到文件出现"
    ],
    "correctIndex": 2,
    "explanation": "流创建是惰性的，因此 ENOENT 在尝试打开时以错误事件呈现，pipeline 使用者必须处理。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "streams"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "fs.appendFile 与带 flag \"a\" 的 writeFile 有何不同？",
    "options": [
      "带 \"a\" 的 writeFile 在附加前截断",
      "appendFile 要求文件已存在",
      "appendFile 总写偏移零",
      "appendFile 在缺失时创建文件并附加而不截断，效果类似"
    ],
    "correctIndex": 3,
    "explanation": "两者在典型用法下都安全附加；appendFile 是专用异步便利，编码数据并写入后关闭。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "fs.opendir 返回了 readdir 不强调的什么？",
    "options": [
      "用于增量读取与异步迭代的 Dir 句柄",
      "作为字符串的文件内容",
      "目录的监听事件",
      "所含文件的硬链接"
    ],
    "correctIndex": 0,
    "explanation": "opendir 为大型目录暴露条目游标，避免一次将所有名称加载进内存。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "像 \"wx\" 这样的 fs flag 保证什么？",
    "options": [
      "文件被截断并设为仅可写",
      "文件必须不存在，存在则创建失败",
      "只写句柄上读取成功",
      "文件以附加模式打开且排他"
    ],
    "correctIndex": 1,
    "explanation": "x 修饰符使 open 排他，这是无竞态地占用文件名（如锁或输出制品）的方法。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "fs.promises.cp 相比手工递归拷贝提供什么？",
    "options": [
      "已拷贝文件的自动压缩",
      "默认对部分失败回滚",
      "内置递归拷贝，可选解引用符号链接和保留时间戳",
      "主机间网络传输"
    ],
    "correctIndex": 2,
    "explanation": "cp 一次调用处理目录树和元数据选项，替代易错的手写递归。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "为什么重要文件应使用原子写（写临时文件后重命名）？",
    "options": [
      "临时文件压缩更好",
      "重命名自动保留文件权限",
      "它完全避免 fsync",
      "在同一文件系统上重命名是原子的，读者永不会看到半写文件"
    ],
    "correctIndex": 3,
    "explanation": "写临时文件加重命名提供全有或全无可见性，防止写入途中崩溃损坏目标。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "security"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "fs.statSync().isDirectory() 使调用方能据此分支什么？",
    "options": [
      "路径引用的是目录还是文件或其他类型",
      "权限是否允许读取",
      "目录包含多少条目",
      "路径是否为符号链接"
    ],
    "correctIndex": 0,
    "explanation": "Stats 谓词分类文件系统对象，使代码能适当选择递归、流式或错误路径。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "encoding 选项对 fs.readFile 改变什么？",
    "options": [
      "它改变文件在磁盘上的编码",
      "它以已解码字符串而非 Buffer 兑现",
      "它启用流式而不是全量加载",
      "它压缩返回数据"
    ],
    "correctIndex": 1,
    "explanation": "传入 encoding 会在读取后解码，当调用方直接需要文本时很方便。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "encoding"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "fs.mkdtemp 创建什么？",
    "options": [
      "关闭即删的内存目录",
      "指向系统临时文件夹的符号链接",
      "带所给前缀的唯一命名临时目录",
      "临时目录的文件句柄"
    ],
    "correctIndex": 2,
    "explanation": "mkdtemp 生成无碰撞的临时目录，比为并发任务猜名字更安全。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "fs.fsync 所谓持久性保证的目的是什么？",
    "options": [
      "它加密静态文件",
      "它对其他进程锁定文件",
      "它把写压缩成一次系统调用",
      "它在返回前将文件数据刷到存储，更好地抵御 OS 崩溃"
    ],
    "correctIndex": 3,
    "explanation": "fsync 请求 OS 持久化脏页，缩小崩溃丢失最近确认数据的窗口。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "deployment"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "path.normalize 对冗余分隔符和点段做什么？",
    "options": [
      "它将它们折叠，同时保留相对或绝对性质",
      "它用 cwd 使路径绝对化",
      "它解析符号链接为真实路径",
      "它剥离扩展名"
    ],
    "correctIndex": 0,
    "explanation": "normalize 清除 // 和 ./ 等词法冗余，不触及文件系统，也不为路径锚定。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "path.relative(from, to) 计算什么？",
    "options": [
      "两个参数的绝对形式",
      "从第一个目录到第二个目标的相对路径",
      "两路径是否相等",
      "公共前缀目录"
    ],
    "correctIndex": 1,
    "explanation": "relative 推导出从一处到另一处所需的 ../ 步骤，适合在文件间生成链接。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "path.isAbsolute 检查什么？",
    "options": [
      "文件是否存在于磁盘",
      "路径是否无点段",
      "路径是否以平台根分隔符开头",
      "所有父目录是否可读"
    ],
    "correctIndex": 2,
    "explanation": "isAbsolute 是词法根性测试，决定 resolve 应以 cwd 锚定还是保持路径原样。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "path.parse 如何分解文件路径？",
    "options": [
      "分到各 OS 的驱动器、卷和挂载点",
      "分到段加权限位",
      "分到 URL 协议、主机和路径名",
      "分到 root、dir、base、ext 和 name 组件"
    ],
    "correctIndex": 3,
    "explanation": "parse 将路径拆为结构化字段，使扩展名和目录处理显式化，而非字符串切片。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "为什么优先用 path.join 而非用分隔符手工拼字符串？",
    "options": [
      "join 使用平台分隔符并归一化段，消除 OS 特定缺陷",
      "join 保证绝对结果",
      "join 精确保留尾随斜杠",
      "join 在拼接时解析符号链接"
    ],
    "correctIndex": 0,
    "explanation": "手工 \"/\" 拼接在 Windows 上失效且错过归一化，而 join 与 resolve 处理跨平台规则。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path",
      "fs"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "POSIX 系统上的 path.win32 命名空间提供什么？",
    "options": [
      "fs 模块的替代品",
      "与宿主平台无关的 Windows 风格路径解析",
      "写入时自动转换 POSIX 路径",
      "Windows 驱动器元数据访问"
    ],
    "correctIndex": 1,
    "explanation": "显式 posix 与 win32 命名空间使工具能在测试和协议代码中确定性处理异域路径。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "path.sep 包含什么？",
    "options": [
      "受支持扩展名列表",
      "当前工作目录",
      "平台路径分隔符字符",
      "某些文档中 PATH 环境条目的分隔符"
    ],
    "correctIndex": 2,
    "explanation": "sep 在 POSIX 上是 \"/\"，在 Windows 上是 \"\\\"，而 delimiter（冒号或分号）分隔 PATH 条目。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "path.format 对已解析对象做什么？",
    "options": [
      "它验证路径是否存在",
      "它将路径转为 URL",
      "它为 Windows 归一化大小写",
      "它将 root、dir、base 和 ext 重新组装为路径字符串"
    ],
    "correctIndex": 3,
    "explanation": "format 是 parse 的逆操作，从调用方可能修改过的组件重建路径。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "path.resolve 中后段为绝对路径时会发生什么？",
    "options": [
      "先前各段被丢弃，解析从该绝对段重新开始",
      "混合路径时抛错",
      "绝对段被作子项追加",
      "无论如何都前置 cwd"
    ],
    "correctIndex": 0,
    "explanation": "最右的绝对段会重置解析，模仿 URL 行为，解释了用户输入时 resolve 的意外结果。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path",
      "url"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "path.dirname 返回什么？",
    "options": [
      "仅文件扩展名",
      "路径除最后一项的所有部分",
      "仅根目录",
      "完全解析的真实路径"
    ],
    "correctIndex": 1,
    "explanation": "dirname 剥离最后一段，是从完整路径定位文件父目录的标准方法。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "fs.watch 返回什么，调用方最终必须调用它？",
    "options": [
      "首次变化时兑现的 Promise",
      "被监听的文件名字符串",
      "带 close() 停止监听的 FSWatcher",
      "文件内容的可读流"
    ],
    "correctIndex": 2,
    "explanation": "监听器句柄持有 OS 资源；关闭它释放资源，若无其他挂起工作，进程也可退出。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "fs.watch 的 recursive 选项在受支持平台上启用什么？",
    "options": [
      "无限递归跟随符号链接",
      "自动监听父目录",
      "手动轮询每个子目录",
      "监听目录树并报告嵌套变化"
    ],
    "correctIndex": 3,
    "explanation": "递归监听（各平台不同）报告整棵树的变化，尽管 Linux 支持晚于 macOS 和 Windows。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "为什么编辑器一次保存有时触发多个变化事件？",
    "options": [
      "原子保存模式重命名或重写文件，产生多次文件系统通知",
      "fs.watch 按规范复制每个事件",
      "每进程只可触发一个事件",
      "轮询间隔故意批量合并事件"
    ],
    "correctIndex": 0,
    "explanation": "在用户代码中防抖变化事件可吸收重命名保存和部分写出的突发。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "fs.watchFile 轮询间隔选项在权衡什么？",
    "options": [
      "间隔对检测毫无影响",
      "低间隔以更高 CPU 成本更早检测变化；高间隔更便宜但更滞后",
      "轮询禁用重命名检测",
      "超过一秒的间隔被拒绝"
    ],
    "correctIndex": 1,
    "explanation": "watchFile 定期 stat 文件，因此间隔调整需在响应度与生产主机的忙轮询之间平衡。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "performance"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "fs.watch 可报告哪些文件系统事件类型？",
    "options": [
      "只有错误，永不报告成功变化",
      "HTTP 式的 GET 和 POST 令牌",
      "\"rename\" 和 \"change\" 事件名加可选文件名",
      "Promise 决断状态"
    ],
    "correctIndex": 2,
    "explanation": "监听器接收 rename 或 change 的 eventType，代码据此决定重新读取还是重新监听路径。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "为什么监听器必须处理文件名参数为 null 的情况？",
    "options": [
      "null 表示文件被永久删除",
      "真实事件总会提供文件名",
      "null 表示权限错误",
      "某些平台在目录监听中无法标识哪个文件变化"
    ],
    "correctIndex": 3,
    "explanation": "可移植性要求把 null 文件名视为未知变化，需要时重新扫描目录。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "watcher.unref() 达到什么效果？",
    "options": [
      "即使监听器仍活动也让进程退出",
      "移除监听器的所有监听器",
      "将监听器转为轮询模式",
      "暂停事件交付直至 ref 被调用"
    ],
    "correctIndex": 0,
    "explanation": "未引用（unreffed）的监听器自身不保持 Node 存活，适合在将结束的脚本中作后台监控。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "timers"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "何时 fs.watchFile 优于 fs.watch？",
    "options": [
      "一致跨平台轮询语义比即时性更重要时",
      "需要递归目录监听时",
      "不希望调整间隔时",
      "监听缺少通知的网络文件系统时"
    ],
    "correctIndex": 1,
    "explanation": "轮询式 watchFile 在任何 stat 可用处都工作，包括网络挂载，尽管延迟由间隔设定。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "被监听文件收到 rename 事件后代码应做什么？",
    "options": [
      "忽略它，监听到处自动跟随 inode",
      "立即退出进程",
      "假定原路径可能已不存在，考虑重新建立监听",
      "删除监听器监听器"
    ],
    "correctIndex": 2,
    "explanation": "重命名式保存会替换文件，旧监听可能指向陈旧 inode，需要在路径上重新装配。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "为什么开发服务器常把监听与防抖重启结合？",
    "options": [
      "监听器在文件写出前发事件",
      "fs.watch 本身保证重启",
      "轮询不能足够快地检测变化",
      "批量保存产生事件突发和部分文件，防抖等待安静时刻"
    ],
    "correctIndex": 3,
    "explanation": "短暂安静期的防抖可避免在截断或中间文件状态的保存中途重启。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "deployment"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "request.httpVersion 在 IncomingMessage 上暴露什么？",
    "options": [
      "客户端协商的 HTTP 版本，例如 1.1",
      "服务器横幅标题",
      "保活连接数",
      "TLS 协议版本"
    ],
    "correctIndex": 0,
    "explanation": "httpVersion 报告请求行的线协议，与可通过套接字得知的 TLS 版本不同。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "服务器 \"connection\" 事件与 \"request\" 的作用有何区别？",
    "options": [
      "request 每 TCP 套接字触发，connection 每消息触发",
      "connection 每 TCP 套接字触发，request 在套接字上每 HTTP 消息触发",
      "两者都只在启动时触发一次",
      "connection 仅用于 TLS 套接字"
    ],
    "correctIndex": 1,
    "explanation": "保活跨请求复用套接字，因此每套接字与每请求钩子服务不同的工具需求。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "net"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "response.writeHead(201, headers) 对后续 setHeader 调用做了什么？",
    "options": [
      "头静默合并进已发送块",
      "writeHead 仅在 end 前存储状态",
      "它立即发送头，后续 setHeader 抛出 ERR_HTTP_HEADERS_SENT",
      "后续头自动成为尾部头"
    ],
    "correctIndex": 2,
    "explanation": "writeHead 冲刷状态行和头，其后头块在电线上传输时不可变。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "response.flushHeaders() 达到什么效果？",
    "options": [
      "用 gzip 压缩响应",
      "等待客户端请求体",
      "强制持久连接",
      "在第一块响应体前发送状态和头，启用流式响应"
    ],
    "correctIndex": 3,
    "explanation": "提早冲刷头使服务器可在等待缓冲数据前发出服务器发送事件或进度流。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "server.maxHeadersCount 限制什么？",
    "options": [
      "接受的最大请求头数，防止头洪泛",
      "服务器可定义的路由数",
      "每请求响应体块数",
      "并发保活套接字数"
    ],
    "correctIndex": 0,
    "explanation": "限制头数可防止滥用客户端发送无界头块导致内存耗尽。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "请求体处理期间 request.destroy() 的目的是什么？",
    "options": [
      "它优雅完成响应",
      "它中止传入消息流，例如响应体超限时",
      "它注册路由处理函数",
      "它升级连接为 HTTP/2"
    ],
    "correctIndex": 1,
    "explanation": "销毁请求会停止读取过大或不需要的响应体，而不是将其完全缓冲进内存。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Node 服务器中哪些 1xx 信息状态码用于什么？",
    "options": [
      "需重试的客户端错误",
      "重定向到其他源",
      "最终响应前的临时响应，如 100 Continue 或 103 Early Hints",
      "资源创建成功"
    ],
    "correctIndex": 2,
    "explanation": "信息响应发生在最终状态前，使服务器能在请求途中信号就绪或预加载提示。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "server.keepAliveTimeout 控制什么？",
    "options": [
      "DNS 查询超时",
      "处理函数运行多久",
      "TLS 会话票寿命",
      "空闲保活套接字在关闭前等待下一个请求多久"
    ],
    "correctIndex": 3,
    "explanation": "保活超时回收空闲套接字，在连接复用与占用文件描述符打开之间平衡。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "为什么要流式处理请求体而非全部缓冲？",
    "options": [
      "流式限制内存并可增量处理大上传",
      "HTTP 规范禁止缓冲",
      "流自动压缩请求体",
      "缓冲阻止保活复用"
    ],
    "correctIndex": 0,
    "explanation": "增量处理把内存上限在块大小，而读到结束会在行动前累积全部载荷。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "http Agent 池为客户端请求管理什么？",
    "options": [
      "服务器路由规则",
      "按源复用套接字，达到 maxSockets 时排队",
      "跨请求 Cookie 存储",
      "TLS 证书验证"
    ],
    "correctIndex": 1,
    "explanation": "代理为保活源保持套接字热身并限制并发，避免每请求一次新的 TCP 握手。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "fetch"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "https.createServer 必须接收什么而 http.createServer 不需要？",
    "options": [
      "先有的 http 服务器实例以便升级",
      "显式端口对象",
      "TLS 密钥和证书选项以验证服务器身份并加密流量",
      "预共享会话票秘密"
    ],
    "correctIndex": 2,
    "explanation": "HTTPS 在 HTTP 之上叠加 TLS，因此服务器以证书证明身份，并用匹配的私钥解密。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "https.Agent 的 ca 选项对客户端请求控制什么？",
    "options": [
      "每主机套接字数",
      "响应压缩算法",
      "默认 HTTP 版本",
      "用于验证服务器证书的可信证书颁发机构"
    ],
    "correctIndex": 3,
    "explanation": "自定义 CA 列表使客户端信任私有 PKI 根，同时仍验证链、主机名和过期时间。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "HTTPS 服务器上的 SNICallback 启用什么？",
    "options": [
      "从 TLS 握手的 SNI 扩展按主机名选证书",
      "为额外安全双重加密响应",
      "对旧客户端回退明文 HTTP",
      "自动重定向 HTTP/2"
    ],
    "correctIndex": 0,
    "explanation": "服务器名称指示在握手期间到达，使一个端点可按虚拟主机呈现不同证书。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "为什么默认客户端拒绝过期证书？",
    "options": [
      "Node 在安装时缓存证书过期时间",
      "有效日期是信任验证一部分，过期证书不再证明当前身份",
      "过期证书以不兼容算法加密",
      "仅浏览器如此，Node 客户端接受它们"
    ],
    "correctIndex": 1,
    "explanation": "客户端连同链和主机名一起验证 notBefore/notAfter，因此即使密钥匹配，过期凭证也会失败。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "HTTPS 客户端上的 rejectUnauthorized:false 做什么？",
    "options": [
      "无条件拒绝每个连接",
      "禁用 TLS 加密",
      "跳过证书验证，允许任何服务器证书（包括自签名）",
      "仅在 tests 环境忽略主机名不匹配"
    ],
    "correctIndex": 2,
    "explanation": "禁用验证以便利换取机密性/完整性保证的丧失，仅在对端已带外验证时可接受。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "security"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "服务器上证书链文件（CA 包）的作用是什么？",
    "options": [
      "它存储 mTLS 的客户端密码",
      "它用共享秘密加密流量",
      "它压缩密钥交换",
      "它呈现中间证书，使客户端可构建到可信根的路径"
    ],
    "correctIndex": 3,
    "explanation": "服务器发送叶证书加中间证书；客户端对照信任存储验证链以建立身份。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "https.globalAgent 与自定义 Agent 有何不同？",
    "options": [
      "全局代理被默认请求共享，现代 Node 启用 keepAlive",
      "自定义代理不能使用 TLS",
      "全局代理强制 HTTP/1.0",
      "全局代理禁用证书检查"
    ],
    "correctIndex": 0,
    "explanation": "默认请求复用全局代理池；自定义代理可按客户端调整套接字上限、CA 信任或代理。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "http"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "TLS 客户端的 servername 选项设定什么？",
    "options": [
      "客户端套接字绑定的本地主机名",
      "发送给服务器用于选证书和验证的 SNI 主机名",
      "HTTP Host 头值",
      "堆栈跟踪中装饰性标签"
    ],
    "correctIndex": 1,
    "explanation": "servername 驱动 SNI 路由和主机名验证，缺失时通常由 URL 主机导出。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "某些部署为什么在 Node 内终结 TLS 而不是反向代理？",
    "options": [
      "Node TLS 总比代理快",
      "代理不能转发 WebSocket 升级",
      "应用代码在无额外代理协议时收到明文 HTTP 请求流",
      "证书不能在 Node 之外加载"
    ],
    "correctIndex": 2,
    "explanation": "原生终结简化本地开发和头的处理，而代理在边缘集中管理证书和 HTTP/2。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "deployment"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "TLS 握手失败在运维上最常表明什么？",
    "options": [
      "应用 JSON 解析缺陷",
      "事件循环饱和",
      "HTTP 状态映射不正确",
      "对端间证书不匹配、不支持的协议版本或不受信任的链"
    ],
    "correctIndex": 3,
    "explanation": "握手错误发生在 HTTP 开始前，指向密码配置而非请求处理函数。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "debugging"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "http2 服务器推送（在限额内）允许什么？",
    "options": [
      "服务器主动发送客户端可能需要的资源",
      "客户端无需请求即可上传文件",
      "在安全服务器上绕过 TLS 握手",
      "自动拒绝慢流"
    ],
    "correctIndex": 0,
    "explanation": "服务器推送为页面引用资源发送预期流，尽管现代浏览器常忽略或弃用它。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "HTTP/2 流控 WINDOW_UPDATE 做什么？",
    "options": [
      "它关闭空闲流",
      "它给对端在某流或连接上发送更多数据的信用额度",
      "它重新协商 TLS 参数",
      "它用 HPACK 压缩头"
    ],
    "correctIndex": 1,
    "explanation": "流控窗口限制每流和每连接缓冲数据，防止快速发送方压垮慢接收方。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "streams"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "HPACK 在 HTTP/2 中压缩什么？",
    "options": [
      "用 gzip 压缩响应体",
      "TLS 会话密钥",
      "使用连接内共享动态索引表的头字段",
      "流标识符"
    ],
    "correctIndex": 2,
    "explanation": "HPACK 高效编码重复头，是相对 HTTP/1.1 明文重复头的主要带宽节约。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Node 中 http2.createSecureServer 与 createServer 有何不同？",
    "options": [
      "明文变体支持服务器推送，安全变体不支持",
      "CreateServer 只在明文上协商 HTTP/2",
      "两者选项完全相同，是别名",
      "安全变体期待 TLS 凭证并默认 ALPN h2"
    ],
    "correctIndex": 3,
    "explanation": "createSecureServer 在 TLS 之上叠加 HTTP/2 并带 key/cert 选项，匹配 h2c 明文稀有生产部署。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "https"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "HTTP/2 中的流标识符是什么？",
    "options": [
      "区分一个连接上并发流的奇偶编号 id",
      "服务器设的 Cookie 值",
      "TLS 会话 id",
      "请求 URL 的哈希"
    ],
    "correctIndex": 0,
    "explanation": "客户端发起流用奇数 id（服务器发起用偶数），帧在单一连接上按 id 交错。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "兼容 API Http2ServerRequest 提供什么？",
    "options": [
      "原始 TCP 套接字包装器",
      "在 HTTP/2 流之上的类 http 请求抽象，供现有处理函数使用",
      "电线上自动将 HTTP/2 转为 HTTP/1.1",
      "基于 Promise 的 fetch 客户端"
    ],
    "correctIndex": 1,
    "explanation": "兼容 API 把流映射为熟悉的 req/res 对象，便于迁移，而原生流 API 暴露完整 h2 语义。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "http"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "设置流优先级在 HTTP/2 中影响什么？",
    "options": [
      "TLS 握手顺序",
      "头是否经 HPACK 压缩",
      "连接带宽争用时各帧的调度顺序",
      "最大帧大小（静默地）"
    ],
    "correctIndex": 2,
    "explanation": "优先级和依赖告诉调度器拥堵时哪些流应优先带宽，尽管各实现不同。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "performance"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "为什么 HTTP/2 相比许多 HTTP/1.1 连接能降低延迟？",
    "options": [
      "它完全消除 TLS",
      "它免除流控需要",
      "它默认压缩响应体",
      "一条多路复用连接避免重复握手和 TCP 层流的队头阻塞"
    ],
    "correctIndex": 3,
    "explanation": "在一条连接上多路复用多流可复用拥塞状态，避免每请求的连接建置成本。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "performance"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "HTTP/2 的 GOAWAY 帧信号什么？",
    "options": [
      "对端正在最后一个已处理流之后优雅关闭连接",
      "某流超过流控窗口",
      "头 HPACK 解码失败",
      "客户端请求服务器推送"
    ],
    "correctIndex": 0,
    "explanation": "GOAWAY 使对端在关闭前排空在途流，不同于突兀的 RST_STREAM 或套接字拆除。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "http2.constants.NGHTTP2_CANCEL (0x8) 代表什么？",
    "options": [
      "最大头块大小",
      "已取消流的流错误码",
      "初始窗口大小的设置标识符",
      "默认帧长度"
    ],
    "correctIndex": 1,
    "explanation": "nghttp2 错误码在 RST_STREAM 和 GOAWAY 帧中传递，CANCEL 信号对端中止的流。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "fetch(url, options) 的第二个参数可传什么？",
    "options": [
      "以响应被调用的回调",
      "仅 URLSearchParams 实例",
      "带 method、headers、body 和 signal 的 init 对象",
      "以毫秒计的超时数字"
    ],
    "correctIndex": 2,
    "explanation": "init 字典配置 Request，包括 Node fetch 支持的方法和 AbortSignal 取消。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "fetch 何时拒绝其 Promise？",
    "options": [
      "对每个非 2xx 状态自动拒绝",
      "仅响应体为无效 JSON 时",
      "fetch 永不拒绝",
      "网络失败或中止时拒绝，而 404 等 HTTP 错误状态正常兑现"
    ],
    "correctIndex": 3,
    "explanation": "Fetch 对 HTTP 错误以 Response 对象兑现，因此调用方应检查 response.ok，而不是假定拒绝即 HTTP 失败。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "error-handling"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "Node fetch 中 response.body 提供什么？",
    "options": [
      "响应字节的 web ReadableStream",
      "总已缓冲的字符串",
      "Node http IncomingMessage",
      "已解析 JSON 的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "Node fetch 暴露标准 web 流，使调用方能带背压管道或迭代响应块。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "streams"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "fetch Response 响应体能消费两次吗？",
    "options": [
      "能，任何响应都能反复调用 text()",
      "不能，除非先克隆响应体，否则只能消费一次",
      "只有 json() 响应体不能复用",
      "fetch 内部自动克隆"
    ],
    "correctIndex": 1,
    "explanation": "响应体是带 disturbed 标志的流；在读取前调用 response.clone() 可将数据三通给两个消费者。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "streams"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "给 fetch 传 AbortSignal 启用什么？",
    "options": [
      "HTTP 500 时自动重试",
      "设置每请求超时头",
      "取消请求并以 AbortError 拒绝其 Promise",
      "在连接上提升该请求优先级"
    ],
    "correctIndex": 2,
    "explanation": "AbortController 信号把取消接入底层 HTTP 客户端，调用方放弃时释放套接字。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "new Headers({ \"Content-Type\": \"application/json\" }) 归一化什么？",
    "options": [
      "值自动 JSON 编码",
      "重复头抛错",
      "头变为不可变",
      "头名大小写不敏感并以小写存储"
    ],
    "correctIndex": 3,
    "explanation": "Headers 遵循 web 语义：名称折叠为小写，get 大小写不敏感，append 合并重复值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "http"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "用 fetch 通常如何发送 JSON 请求体？",
    "options": [
      "JSON.stringify(data) 加 JSON 内容类型",
      "直接以对象为 body 传入",
      "fetch 自动将对象序列化为 JSON",
      "仅通过 URLSearchParams"
    ],
    "correctIndex": 0,
    "explanation": "fetch 响应体接受字符串、FormData、URLSearchParams 和流；普通对象必须由调用方字符串化。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "json"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "response.ok 表示什么？",
    "options": [
      "请求到达了服务器",
      "状态在 200-299 范围",
      "响应体解析为有效 JSON",
      "未跟随任何重定向"
    ],
    "correctIndex": 1,
    "explanation": "ok 镜像 2xx 成功范围；其他任何决断状态仍会兑现 fetch，但通不过 ok 测试。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "redirect: \"manual\" fetch 选项做什么？",
    "options": [
      "在 TCP 层禁用所有网络重定向",
      "仅对 GET 请求跟随重定向",
      "请求向调用方返回 3xx 响应，而不是跟随 Location 头",
      "将重定向转为被拒绝的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "手动重定向模式把控制权交给调用方，适合需要检查或改写重定向目标的 API。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "http"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "为什么 Node 中的 fetch 不将 response.headers 暴露为普通对象？",
    "options": [
      "普通对象不能持有头值",
      "Node 在返回响应前剥离头",
      "头只有消费响应体后可用",
      "Headers 是带大小写不敏感访问器的 web 标准类可迭代映射类"
    ],
    "correctIndex": 3,
    "explanation": "使用 Headers 类保证跨运行时标准 get/has/entries 行为，而非临时对象形态。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "dns.lookup 使用 { all: true } 选项做什么？",
    "options": [
      "返回每个匹配地址，而不是单个首选地址",
      "一次查询所有记录类型",
      "完全绕过系统解析器缓存",
      "按 TTL 排序返回地址"
    ],
    "correctIndex": 0,
    "explanation": "all:true 返回完整地址列表（依 family 选项分 IPv4 和 IPv6），供自行选择地址的调用方使用。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "dns.resolve4 查询哪种记录类型？",
    "options": [
      "IPv6 AAAA 记录",
      "主机名的 IPv4 A 记录",
      "规范名 CNAME 记录",
      "邮件交换 MX 记录"
    ],
    "correctIndex": 1,
    "explanation": "resolve4 是 A 记录的类型化捷径，对应 AAAA 的 resolve6 和文本记录的 resolveTxt。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "dns.reverse(ptr) 对 IP 地址做什么？",
    "options": [
      "反转地址字符串的字节序",
      "返回区权威服务器",
      "解析 PTR 记录，产生该 IP 的主机名",
      "检查该 IP 是否可路由"
    ],
    "correctIndex": 2,
    "explanation": "reverse 通过 in-addr.arpa 或 ip6.arpa 名称做反向 DNS 查询，是正向解析的逆操作。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "dns.promises.Resolver 允许单例不强调的什么？",
    "options": [
      "同步 DNS 解析",
      "自动 HTTP 连接池",
      "跳过 TTL 执行",
      "每实例服务器、缓存设置和取消"
    ],
    "correctIndex": 3,
    "explanation": "专用 Resolver 有自定义名称服务器和超时供特殊查询，与全进程默认隔离。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "为什么同一主机的 dns.lookup 结果可能不同于 dns.resolve 结果？",
    "options": [
      "lookup 用 OS 解析器和主机文件规则，resolve 直查 DNS 服务器",
      "规范要求两者完全相同",
      "resolve 从不返回 IPv6",
      "lookup 完全绕过 DNS"
    ],
    "correctIndex": 0,
    "explanation": "系统解析遵循 /etc/hosts 和 mDNS，而 resolve 向配置服务器说 DNS 协议，因此答案可合理不同。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "dns.lookup 的 verbatim 选项控制什么（存在时）？",
    "options": [
      "查询是否记录到 stderr",
      "地址是否按解析器顺序返回，而不是重排为 IPv6 优先",
      "结果是否包含 TTL 值",
      "IPv4 映射 IPv6 地址是否被剥离"
    ],
    "correctIndex": 1,
    "explanation": "verbatim:true 保留 OS 排序，而不让 Node 重排结果，这与 Happy Eyeballs 式连接竞速相关。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "dns 模块的 getServers() 报告什么？",
    "options": [
      "该主机的所有权威名称服务器",
      "当前连接的 HTTP 源",
      "resolve 调用使用的已配置 DNS 服务器 IP 地址",
      "OS 主机文件中的地址"
    ],
    "correctIndex": 2,
    "explanation": "getServers 暴露已配置解析器（默认自系统设置），而 setServers 可为 resolve 操作覆写它们。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "resolve 结果通常省略哪类 TTL 信息？",
    "options": [
      "TTL 以第二回调参数返回",
      "TTL 编码在地址字符串中",
      "解析器总返回 TTL 300",
      "promises resolve API 不返回单条记录 TTL"
    ],
    "correctIndex": 3,
    "explanation": "Node resolve API 返回地址或记录值，把缓存和 TTL 策略留给解析器，而不暴露单记录寿命。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "resolve 调用中哪个错误码信号不存在的 DNS 名称？",
    "options": [
      "ENOTFOUND",
      "ECONNREFUSED",
      "EAI_AGAIN",
      "ETIMEOUT"
    ],
    "correctIndex": 0,
    "explanation": "ENOTFOUND 表示名称的 NXDOMAIN 式缺失，不同于重试可能成功的临时失败（EAI_AGAIN）。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "error-handling"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "为什么异步服务器代码应首选 promises DNS API？",
    "options": [
      "回调式 DNS API 不能查询 TXT 记录",
      "它们整合 await 与 try/catch，避免调用点嵌套回调",
      "Promises 绕过线程池",
      "它们返回同步结果"
    ],
    "correctIndex": 1,
    "explanation": "dns.promises 以解析器默认值镜像回调 API，契合现代异步流程和集中错误处理。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "net.createConnection 返回什么？",
    "options": [
      "HTTP 客户端请求对象",
      "远端地址的 Promise",
      "已连接到所请求主机和端口（或正在连接）的 Socket",
      "监听服务器句柄"
    ],
    "correctIndex": 2,
    "explanation": "createConnection 建立 TCP 客户端套接字，是与之对应的 createServer 接受连接。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "socket.setNoDelay(true) 禁用什么？",
    "options": [
      "TCP 保活探测完全禁用",
      "IPv6 回退竞速",
      "TLS 会话恢复",
      "Nagle 算法，小的写入立即发送"
    ],
    "correctIndex": 3,
    "explanation": "禁用 Nagle 以可能的包开销换取交互协议的较低延迟。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "performance"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "socket.setKeepAlive(enable, initialDelay) 配置什么？",
    "options": [
      "initialDelay 毫秒后检测已死对端的周期性 TCP 保活探测",
      "HTTP 保活头值",
      "应用协议写的心跳",
      "套接字在 TIME_WAIT 停留多久"
    ],
    "correctIndex": 0,
    "explanation": "TCP 保活是 Node 开关的 OS 功能，在更快速故障检测重要时再由应用心跳补充。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "带 path 而非 host/port 的 net.connect 目标是什么？",
    "options": [
      "HTTP Unix 套接字代理",
      "Unix 域套接字或命名管道路径",
      "按 SNI 名的 TLS 端点",
      "通过 TCP 流式传输的文件"
    ],
    "correctIndex": 1,
    "explanation": "本地 IPC 用按路径寻址的文件系统套接字或 Windows 管道，避免同主机通信的 TCP 端口。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "fs"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "server.maxConnections 限制什么？",
    "options": [
      "每连接每秒字节数",
      "每套接字 HTTP 请求数",
      "同时接受连接的最大数，超额按 OS 丢弃或排队",
      "每分钟 TLS 握手数"
    ],
    "correctIndex": 2,
    "explanation": "限制连接数在负载下保护文件描述符，并与应用层限流互补。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "security"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "已连接 TCP 套接字的 socket.address() 返回什么？",
    "options": [
      "对端的 DNS 主机名",
      "连接的 URL 字符串",
      "TLS 证书指纹",
      "本地和远端地址/端口/族信息"
    ],
    "correctIndex": 3,
    "explanation": "address() 暴露端点元组供日志和对端过滤，family 指明 IPv4 或 IPv6。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "net Socket 的 socket.setTimeout(ms) 做什么？",
    "options": [
      "空闲后发出超时事件，不自动销毁套接字",
      "无论怎样 ms 后关闭套接字",
      "设定 TCP 重传超时",
      "硬性限制总连接寿命"
    ],
    "correctIndex": 0,
    "explanation": "套接字超时是空闲通知；处理函数自行决定写、销毁或继续连接。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "timers"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "为什么文本协议 data 处理前也要设 socket.setEncoding(\"utf8\")？",
    "options": [
      "它自动压缩该流",
      "跨块拆分的多字节字符用字符串解码器正确解码",
      "它把套接字变为对象模式",
      "它防止背压暂停"
    ],
    "correctIndex": 1,
    "explanation": "块边界不必与字符边界对齐，因此编码感知读取可安全重组被拆分代码点。",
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
    "question": "net.isIP 返回什么？",
    "options": [
      "true 或 false",
      "归一化地址字符串",
      "IPv4、IPv6 或皆非的 4、6 或 0",
      "地址族名"
    ],
    "correctIndex": 2,
    "explanation": "isIP 以数值码区分族和无效输入，用于验证与分支。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "net 服务器的半开连接处理关注什么？",
    "options": [
      "中途停滞的 TLS 握手",
      "无监听器的 UDP 包",
      "缺 Host 头的 HTTP 请求",
      "无 FIN/RST 消失的对端；allowHalfOpen 和超时决定何时结束我方"
    ],
    "correctIndex": 3,
    "explanation": "allowHalfOpen 允许对端结束其侧后继续写，而默认和超时清理被遗弃套接字。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "tls.connect 对客户端套接字返回什么？",
    "options": [
      "包装加密连接的 TLSSocket",
      "带加密标志的普通 net.Socket",
      "HTTPS 服务器句柄",
      "证书链的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "TLSSocket 扩展 net.Socket，提供加密 I/O 和 getPeerCertificate 等已建立会话的访问器。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "授权时 TLSSocket.getPeerCertificate() 暴露什么？",
    "options": [
      "对端私钥",
      "对端证书的已解析字段，如主题和颁发者",
      "会话票明文",
      "加密的握手记录"
    ],
    "correctIndex": 1,
    "explanation": "执行 mTLS 的服务器通过该访问器检查客户端证书，在握手之外验证对端。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "security"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "tls.createServer 的 requestCert 选项启用什么？",
    "options": [
      "自动向客户端颁发证书",
      "双重加密服务器响应",
      "握手期请求客户端证书以实现双向 TLS",
      "绕过 SNI 路由"
    ],
    "correctIndex": 2,
    "explanation": "requestCert 要求客户端出示证书，服务器再对照已配置 CA 验证。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "tls.getCiphers() 列出什么？",
    "options": [
      "每套接字当前协商的密码",
      "不受信任的证书颁发机构",
      "默认启用的 TLS 扩展",
      "链接的 OpenSSL 构建支持的密码套件名"
    ],
    "correctIndex": 3,
    "explanation": "列表反映已编译 OpenSSL 能力，与每连接协商的单个密码不同。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "tls.connect 中的 servername 选项做什么？",
    "options": [
      "它设定 SNI 和证书主机名验证目标",
      "它命名本地服务器供日志",
      "它选监听端口",
      "它强制 HTTP/2 ALPN"
    ],
    "correctIndex": 0,
    "explanation": "客户端在 ClientHello 中发送 servername，使多主机服务器在 HTTP 开始前选对证书。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "TLSSocket.authorized 表示什么？",
    "options": [
      "用户是否已登录应用",
      "对端证书链是否验证成功",
      "套接字是否可写明文",
      "重新协商是否完成"
    ],
    "correctIndex": 1,
    "explanation": "authorized 反映握手验证（细节由 authorizationError 给出），与应用认证分离。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "security"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "为什么处理敏感流量的服务器应设最低 TLS 版本？",
    "options": [
      "为可测量地加速握手",
      "为禁用 HTTP/2 头压缩",
      "为排除易受降级和已知攻击的过时协议版本",
      "为强制客户端证书"
    ],
    "correctIndex": 2,
    "explanation": "限制 minVersion（现代 Node 默认 TLS 1.2）可拒绝削弱机密保证的遗留握手。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "security"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "tls.createSecureContext 返回什么？",
    "options": [
      "已建立的加密连接",
      "密钥生成的 Promise",
      "已解析的 CA 包",
      "封装密钥、证书和密码偏好供多套接字复用的上下文"
    ],
    "correctIndex": 3,
    "explanation": "安全上下文在多连接间摊派凭证设置成本，并可用 server.setSecureContext 更换。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "ALPNProtocols 选项协商什么？",
    "options": [
      "TLS 握手内如 h2 或 http/1.1 的应用层协议选择",
      "证书中的替代名",
      "允许的登录提供方",
      "应用数据的压缩"
    ],
    "correctIndex": 0,
    "explanation": "ALPN 使客户端和服务器在 TLS 期间商定 HTTP/2 与 HTTP/1.1，避免第二次升级往返。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "http2"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "TLSSocket 上 socket.getProtocol() 报告什么？",
    "options": [
      "下一个请求的 HTTP 版本",
      "协商的 TLS 协议版本字符串，例如 TLSv1.3",
      "选定的密码套件名",
      "对端证书主题"
    ],
    "correctIndex": 1,
    "explanation": "getProtocol 反映握手结果，适合审计全舰队已弃用协议的使用情况。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "url.canParse(url, base) 测试什么？",
    "options": [
      "URL 主机是否在 DNS 中解析",
      "URL 是否使用 HTTPS",
      "输入是否可解析为 URL，可带 base",
      "查询参数是否为有效 JSON"
    ],
    "correctIndex": 2,
    "explanation": "canParse 不抛错地安全探测可解析性，是从不可信字符串构造 URL 前的防卫。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "URL.fileURLToPath 转换什么？",
    "options": [
      "HTTP URL 转 Unix 套接字路径",
      "路径转为查询字符串",
      "URL 转其主机名",
      "file: URL 转平台文件系统路径"
    ],
    "correctIndex": 3,
    "explanation": "fileURLToPath 处理百分号解码和 Windows 驱动器形式，使 ESM 代码可推导 __dirname 等价路径。",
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
    "question": "pathToFileURL 反向做什么？",
    "options": [
      "将文件系统路径转换为带编码的正确 file: URL",
      "使任何字符串都可解析为 URL",
      "解析该路径的符号链接",
      "剥离 URL 的协议"
    ],
    "correctIndex": 0,
    "explanation": "pathToFileURL 对特殊字符百分号编码，并在 Windows 上加驱动器字母形式，比手工拼接更安全。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "path"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "URL 属性 origin 和 host 分别包含什么？",
    "options": [
      "origin 只是端口，host 是完整 URL",
      "origin 是 scheme://host:port，host 是主机名加可选端口",
      "两者是完全相同的字符串",
      "origin 不含 scheme，host 包含路径名"
    ],
    "correctIndex": 1,
    "explanation": "区分 origin、host、hostname 和 port 可防止比较同源策略或构建重定向时的常见错误。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "给 URL 对象赋 u.pathname 做什么？",
    "options": [
      "它只读，严格模式下抛错",
      "它改变不用于 href 的缓存副本",
      "它更新序列化 href，按需百分号编码",
      "它要求重新解析整个 URL"
    ],
    "correctIndex": 2,
    "explanation": "URL 对象可变；setter 保持各组件与 href 一致，归一化新值。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "URLSearchParams.getAll(name) 返回什么？",
    "options": [
      "仅第一个值，像 get() 一样",
      "名称到数组的映射",
      "原始查询字符串段",
      "重复键的每个值组成的数组"
    ],
    "correctIndex": 3,
    "explanation": "getAll 取回所有出现，这对 get() 会静默折叠为第一值的重复参数必不可少。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "url.domainToUnicode 做什么？",
    "options": [
      "将 punycode 域名转回 Unicode 文本",
      "将域名翻译为 IP 地址",
      "小写归一化主机名",
      "验证域名的 TLS 证书"
    ],
    "correctIndex": 0,
    "explanation": "domainToUnicode 可读地呈现国际化标签，与电线安全形式的 domainToASCII 配对。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "遗留 url.parse 为何保留？",
    "options": [
      "在所有情况下比 URL 类解析更快",
      "兼容；新代码应首选 WHATWG URL 类",
      "自动验证主机 DNS",
      "仅将查询字符串编码为对象"
    ],
    "correctIndex": 1,
    "explanation": "url.parse 因对象形态与 WHATWG URL 语义微妙不同，不推荐新代码使用。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "带 base 解析 \"#top\" 这类仅片段引用时得到什么 URL？",
    "options": [
      "仅 #top 的路径",
      "要求绝对 URL 的错误",
      "保留 base 路径和查询，替换片段",
      "主机的根路径"
    ],
    "correctIndex": 2,
    "explanation": "相对解析遵循 RFC 规则：仅片段引用保留 base 文档，只改变片段。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "URLSearchParams.sort() 做什么？",
    "options": [
      "它删除重复键",
      "它只对每键的值按字母排",
      "它返回新排序的 URL",
      "它就地按名称排序键值对，反映在 toString() 中"
    ],
    "correctIndex": 3,
    "explanation": "sort 使缓存键和签名用确定性查询序列化，不去重重复名称。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 911,
    "type": "theoretical",
    "question": "querystring.unescape 对百分号编码序列做什么？",
    "options": [
      "将 %XX 序列解码回字符",
      "将空格编码为加号",
      "剥离前导问号",
      "专门把加号转为空格"
    ],
    "correctIndex": 0,
    "explanation": "unescape 反转转义编码，使已解析值与原始文本匹配，并处理多字节序列。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "encoding"
    ]
  },
  {
    "id": 912,
    "type": "theoretical",
    "question": "querystring.parse 如何处理没有 \"=\" 号的键？",
    "options": [
      "该键被完全丢弃",
      "其值为空字符串",
      "抛错",
      "其值变为 null"
    ],
    "correctIndex": 1,
    "explanation": "无 \"=\" 的键值对解析为键带空值，与浏览器在查询字符串暴露裸标志的方式一致。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 913,
    "type": "theoretical",
    "question": "querystring.parse 的 sep 和 eq 选项定制什么？",
    "options": [
      "最多解析的键数",
      "重复键是否变为数组",
      "键值对分隔符（默认 &）和键值分隔符（默认 =）",
      "值所用的编码"
    ],
    "correctIndex": 2,
    "explanation": "自定义分隔符支持分号分隔或非标准查询格式，无需手写拆分。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 914,
    "type": "theoretical",
    "question": "querystring.parse 的 maxKeys 选项限制什么？",
    "options": [
      "每个值的字符串长度",
      "对象解析嵌套深度",
      "跟随的重定向数",
      "保留的不同键数，0 表示不限"
    ],
    "correctIndex": 3,
    "explanation": "maxKeys 在解析恶意查询字符串时限制内存，丢弃超出上限的键。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 915,
    "type": "theoretical",
    "question": "为什么解析 \"__proto__=x\" 是部署隐患？",
    "options": [
      "粗暴将这类键赋入对象，在不慎合并时可能污染原型",
      "双下划线在标识符中无效",
      "查询字符串不能包含等号",
      "Node 自动拒绝所有双下划线键"
    ],
    "correctIndex": 0,
    "explanation": "当已解析键被按引用复制进普通对象时产生原型污染；空原型对象或验证可缓解。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 916,
    "type": "theoretical",
    "question": "querystring.stringify 对空原型对象做什么？",
    "options": [
      "因需要原型而抛错",
      "像普通对象一样编码其可枚举自有属性",
      "只编码 Object.prototype 上的键",
      "总返回空字符串"
    ],
    "correctIndex": 1,
    "explanation": "stringify 枚举自有键而不论原型，因此安全已解析对象可正常序列化。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 917,
    "type": "theoretical",
    "question": "URLSearchParams 与 querystring 在空格编码上如何不同？",
    "options": [
      "两者空格都用 %20",
      "URLSearchParams 让空格保持字面",
      "URLSearchParams 将空格序列化为 +，querystring.escape 用 %20",
      "querystring 从不编码空格"
    ],
    "correctIndex": 2,
    "explanation": "application/x-www-form-urlencoded 用 + 表示空格；querystring 面向 RFC 3986 输出 %20，这是细微的互操作点。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 918,
    "type": "theoretical",
    "question": "输入字符串首有 \"?\" 时 parse 做什么？",
    "options": [
      "把问号当作首键一部分",
      "抛出 SyntaxError",
      "先把字符串转 URL",
      "自动剥离它"
    ],
    "correctIndex": 3,
    "explanation": "querystring.parse 对分隔符严格；调用方传 url.search.slice(1) 或用容忍前导 ? 的 URLSearchParams。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 919,
    "type": "theoretical",
    "question": "querystring.stringify 中非字符串值如何处理？",
    "options": [
      "数字和布尔强制转为字符串，对象按编码变为近空表示",
      "总抛出 TypeError",
      "对象自动 JSON 编码",
      "非字符串值被丢弃"
    ],
    "correctIndex": 0,
    "explanation": "stringify 将原始值字符串化，其余用其编码器，因此调用方通常传字符串或字符串数组。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 920,
    "type": "theoretical",
    "question": "Node 代码中何时 querystring 仍优于 URLSearchParams？",
    "options": [
      "它在每个基准中总是更快",
      "需要匹配遗留 Node 特定解析语义或自定义分隔符时",
      "URLSearchParams 不能在服务器使用",
      "Querystring 自动解码 JSON 响应体"
    ],
    "correctIndex": 1,
    "explanation": "迁移到 URLSearchParams 是现代默认，但遗留格式和工具预期仍使 querystring 有意义。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 921,
    "type": "theoretical",
    "question": "WebSocket 客户端在开场握手时在 Sec-WebSocket-Key 发送什么？",
    "options": [
      "TLS 私钥指纹",
      "开发者选的静态密码",
      "随机 base64 随机数，服务器须与协议 GUID 一起哈希",
      "会话 Cookie 值"
    ],
    "correctIndex": 2,
    "explanation": "服务器用密钥加 GUID 计算 Sec-WebSocket-Accept 回复，证明它理解 WebSocket 协议。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 922,
    "type": "theoretical",
    "question": "为什么 Node 服务器通常需要库来支持 WebSocket？",
    "options": [
      "浏览器禁止 WebSockets",
      "升级总需要本地插件",
      "TCP 套接字不能承载 WebSocket 帧",
      "核心 Node 处理 HTTP 升级，但不处理 WebSocket 分帧语义本身"
    ],
    "correctIndex": 3,
    "explanation": "upgrade 事件暴露原始套接字；分帧、ping/pong 和掩码由 ws 或类似包实现。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 923,
    "type": "theoretical",
    "question": "WebSocket 中客户端到服务器掩码防止什么？",
    "options": [
      "精心构造载荷对中间代理的缓存投毒",
      "服务器 TLS 拦截",
      "HTTP 头注入",
      "DNS 重绑定攻击"
    ],
    "correctIndex": 0,
    "explanation": "浏览器用随机密钥掩码客户帧，使攻击者 JavaScript 无法在共享代理缓存中伪造可预测的字节。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "security"
    ]
  },
  {
    "id": 924,
    "type": "theoretical",
    "question": "WebSocket ping 控制帧用于什么？",
    "options": [
      "加密应用消息",
      "检测死连接，期待 pong 响应",
      "请求新 TLS 证书",
      "升级到 HTTP/2"
    ],
    "correctIndex": 1,
    "explanation": "定期 ping 暴露半开连接，pong 回复在协议层确认对端存活。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 925,
    "type": "theoretical",
    "question": "wss:// 与 ws:// 有何不同？",
    "options": [
      "wss 仅服务器，ws 仅客户端",
      "wss 用 UDP，ws 用 TCP",
      "wss 在 TLS 上运行 WebSocket，ws 是明文",
      "两者只差默认端口和交付保证"
    ],
    "correctIndex": 2,
    "explanation": "安全方案像 https 一样隐含 TLS，加密帧并用证书验证服务器。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "tls"
    ]
  },
  {
    "id": 926,
    "type": "theoretical",
    "question": "Node 全局 WebSocket 客户端对收到消息暴露什么？",
    "options": [
      "HTTP 响应对象",
      "像 fs 一样的仅回调 API",
      "帧的直读流",
      "依 binaryType 定数据为字符串、Blob、ArrayBuffer 或 Buffer 的 message 事件"
    ],
    "correctIndex": 3,
    "explanation": "标准 WebSocket 客户端镜像浏览器，交付可配置为文本或二进制载荷的 message 事件。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 927,
    "type": "theoretical",
    "question": "WebSocket 握手中子协议的目的是什么？",
    "options": [
      "在传输之上协商应用协议（例如 graphql-ws）",
      "选 TLS 密码套件",
      "用密码验证用户",
      "用 permessage-deflate 压缩帧"
    ],
    "correctIndex": 0,
    "explanation": "子协议协商标记套接字上传输的语义，使服务器按应用协议路由。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 928,
    "type": "theoretical",
    "question": "为什么在 WebSocket HTTP 升级时而非之后认证？",
    "options": [
      "Cookie 规范上升级后不可读",
      "升级建立长寿连接；之后消息无每请求认证上下文",
      "TCP 套接字拒绝授权头",
      "认证必须在 TLS 握手前"
    ],
    "correctIndex": 1,
    "explanation": "握手是最后一个 HTTP 请求，因此会话验证和来源检查可由此门控整个套接字寿命。",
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
    "question": "WebSocket 关闭码 1000 信号什么？",
    "options": [
      "端点有目的离开，由应用编码",
      "TLS 握手失败",
      "正常关闭",
      "消息过大"
    ],
    "correctIndex": 2,
    "explanation": "1000（正常）和 1001（离开）等知名码使对端区分有意关闭与中止。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 930,
    "type": "theoretical",
    "question": "WebSocket 与服务器发送事件有何不同？",
    "options": [
      "SSE 支持二进制帧，WebSocket 不支持",
      "WebSocket 需要轮询",
      "SSE 连接由服务器发起",
      "WebSocket 升级后双向，SSE 是 HTTP 上服务器到客户端"
    ],
    "correctIndex": 3,
    "explanation": "全双工消息适合交互应用，而 SSE 简单性适合配合 HTTP 缓存的单向推送。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 931,
    "type": "theoretical",
    "question": "crypto.scrypt 相比单个快速哈希提供密码安全什么？",
    "options": [
      "使大规模 GPU 猜测昂贵的内存难密钥派生",
      "密码的可逆加密",
      "签名保证的抗碰撞性",
      "每次调用自动生成随机盐"
    ],
    "correctIndex": 0,
    "explanation": "scrypt（以及 bcrypt/argon2）每猜测故意耗 CPU 和内存，而调用方仍须提供唯一盐并存储参数。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 932,
    "type": "theoretical",
    "question": "crypto.randomInt 提供基于 Math.random 的整数生成所没有的什么？",
    "options": [
      "为游戏更快生成",
      "在范围内的密码学安全均匀整数，无取模偏差",
      "确定性种子序列",
      "[0,1) 的浮点值"
    ],
    "correctIndex": 1,
    "explanation": "randomInt 以拒绝采样从 CSPRNG 字节取数，适合可预测性或偏差要紧的令牌和抽样。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 933,
    "type": "theoretical",
    "question": "crypto.createCipheriv 要求了遗留 createCipher 处理不当的什么？",
    "options": [
      "自动口令加盐",
      "与密钥服务器建网络连接",
      "调用方提供显式算法、密钥和 IV",
      "基于 Promise 的接口"
    ],
    "correctIndex": 2,
    "explanation": "现代密码 API 迫使显式密钥/IV 管理，因为口令派生的遗留加密用弱 EVP 派生。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 934,
    "type": "theoretical",
    "question": "生成 ECDH 密钥对（crypto.createECDH）启用什么？",
    "options": [
      "直接签 JWT",
      "带内存难度的密码哈希",
      "验证 TLS 证书",
      "用椭圆曲线 Diffie-Hellman 在不安全通道商定共享秘密"
    ],
    "correctIndex": 3,
    "explanation": "ECDH 对端交换公钥并派生同一秘密，再以此种子做对称传输加密。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 935,
    "type": "theoretical",
    "question": "crypto.timingSafeEqual 对其两个缓冲区要求什么？",
    "options": [
      "字节长度恰好相等，否则抛错",
      "两者必须是十六进制字符串",
      "它们必须独立从池分配",
      "长度可不同，缺失字节按零比较"
    ],
    "correctIndex": 0,
    "explanation": "恒时比较需要固定长度，因此调用方常先哈希输入，或比较秘密前检查长度。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 936,
    "type": "theoretical",
    "question": "安全随机盐在密码存储中防止什么？",
    "options": [
      "完全靠它抗暴力破解",
      "跨用户和大量相同密码的彩虹表复用",
      "哈希的 GPU 加速",
      "比较的时序攻击"
    ],
    "correctIndex": 1,
    "explanation": "唯一盐迫使攻击者逐密码工作并击败预计算表，与慢 KDF 互补。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 937,
    "type": "theoretical",
    "question": "Node.js 中 crypto.subtle 在经典 crypto 对象之外暴露什么？",
    "options": [
      "带自动 IV 的同步密码",
      "操作系统密钥链存储",
      "用于摘要、签名和密钥管理的 web 密码 Promise API",
      "网络 TLS 套接字"
    ],
    "correctIndex": 2,
    "explanation": "crypto.subtle 在 Node 20+ 镜像浏览器 WebCrypto，使可移植的异步密码代码可行。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 938,
    "type": "theoretical",
    "question": "crypto.createSign(\"RSA-SHA256\") 签名并验证时产生什么？",
    "options": [
      "只有私钥能读的加密数据",
      "等于输入 SHA-256 的哈希",
      "自动证书签名请求",
      "可用匹配公钥对相同数据和算法验证的签名"
    ],
    "correctIndex": 3,
    "explanation": "签名/验证对证明私钥持有和消息完整性，是 JWT 和包签名的基础。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 939,
    "type": "theoretical",
    "question": "为什么 GCM 等流密码模式的 IV 在同一密钥下每次加密必须唯一？",
    "options": [
      "复用随机数泄漏明文 XOR 模式并可能伪造 GCM 标签",
      "IV 要求是秘密口令",
      "复用仅轻微浪费熵",
      "唯一性纯属装饰"
    ],
    "correctIndex": 0,
    "explanation": "CTR/GCM 模式中随机数误用破坏机密性和真实性，因此每消息随机 96 位 IV 是标准。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 940,
    "type": "theoretical",
    "question": "crypto.getHashes() 报告什么？",
    "options": [
      "当前运行的哈希计算",
      "链接的 OpenSSL 中可用的哈希算法名",
      "进程可执行文件的哈希值",
      "支持的 TLS 密码套件"
    ],
    "correctIndex": 1,
    "explanation": "列出算法帮助可移植代码特征检测摘要，而不是写死不支持的名称。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 941,
    "type": "theoretical",
    "question": "TextDecoder 使用 { fatal: true } 对无效字节序列改变什么？",
    "options": [
      "它静默丢弃无效字节",
      "它回退到 latin1 解码",
      "它抛出 TypeError 而非替换字符",
      "它把无效输入视为空"
    ],
    "correctIndex": 2,
    "explanation": "致命模式把损坏以错误呈现，在已解码文本完整性比有损恢复更重要时适用。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 942,
    "type": "theoretical",
    "question": "流式 TextDecoder.decode(chunk, { stream: true }) 保留什么？",
    "options": [
      "下一个独立消息的编码标签",
      "先前已解码全部文本的副本",
      "每块单独的 BOM 处理",
      "跨块边界的不完整多字节序列"
    ],
    "correctIndex": 3,
    "explanation": "流模式在内部保留尾部不完整字符，防止网络块拆分代码点时替换字符损坏。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "streams"
    ]
  },
  {
    "id": 943,
    "type": "theoretical",
    "question": "Buffer.toString(\"base64url\") 相比 base64 改变什么？",
    "options": [
      "省略填充，并以 - 和 _ 替代 + 和 / 以保证 URL 安全",
      "以 UTF-16 代码单元编码",
      "编码前压缩",
      "解码而非编码"
    ],
    "correctIndex": 0,
    "explanation": "Base64url 避开与 URL 和文件名冲突的字符，JWT 段和令牌中是标准。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 944,
    "type": "theoretical",
    "question": "\"latin1\"（binary）Buffer 编码往返保留什么？",
    "options": [
      "所有序列的 UTF-8 有效性",
      "每代码单元 0-255 一字节，任意字节无损",
      "只有可打印 ASCII 字符",
      "为网络反转字节序"
    ],
    "correctIndex": 1,
    "explanation": "latin1 将字节直接映射到代码点，使二进制数据能搭载在字符串中而不被 UTF-8 破坏。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 945,
    "type": "theoretical",
    "question": "String.prototype.normalize(\"NFC\") 对标识符完成什么？",
    "options": [
      "字符串小写化",
      "剥离所有非 ASCII 字符",
      "将组合序列合成为规范等价代码点",
      "将 UTF-8 字节转代码单元"
    ],
    "correctIndex": 2,
    "explanation": "归一化确保视觉相同文本（例如组合与分解的重音字母）比较相等并稳定哈希。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 946,
    "type": "theoretical",
    "question": "为什么 Buffer.byteLength(str, \"utf8\") 可超过 str.length？",
    "options": [
      "byteLength 增加每串开销字节",
      "length 统计字形簇",
      "byteLength 统计十六进制数字",
      "length 统计 UTF-16 代码单元，而非 ASCII 字符需多 UTF-8 字节"
    ],
    "correctIndex": 3,
    "explanation": "U+007F 以上字符在 UTF-8 中膨胀，因此存储和电线格式字节数须用 byteLength 而非 .length。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 947,
    "type": "theoretical",
    "question": "Buffer 的 hex 编码产生什么？",
    "options": [
      "每字节两个小写十六进制数",
      "带填充的 Base64 文本",
      "UTF-8 解码字符",
      "逗号分隔的十进制字节值"
    ],
    "correctIndex": 0,
    "explanation": "十六进制使体积翻倍但适合日志和调试，每字节渲染为一对十六进制数字。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 948,
    "type": "theoretical",
    "question": "TextEncoder 总编码为哪种格式？",
    "options": [
      "UTF-16LE 代码单元",
      "UTF-8 字节，它唯一支持的输出编码",
      "256 以下代码点的 Latin1 字节",
      "Base64url 文本"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder 在规范上固定为 UTF-8，与浏览器向网络序列化字符串的方式一致。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 949,
    "type": "theoretical",
    "question": "UTF-8 文本中的 BOM 是什么，解码器如何处理它？",
    "options": [
      "生成替换字符的错误序列",
      "所有 UTF-8 文件的必需前缀",
      "U+FEFF 标记，解码器消耗它使其不以内容出现",
      "编码器自动追加的三字节"
    ],
    "correctIndex": 2,
    "explanation": "字节序标记向遗留读者指示编码；现代 UTF-8 解码器剥离它，而不发出 U+FEFF。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 950,
    "type": "theoretical",
    "question": "为什么多字节字符不应按字符串索引得来的字节偏移切片？",
    "options": [
      "字节偏移总是更大的数",
      "切字符串会永久改变其编码",
      "UTF-8 没有多字节序列",
      "字符串索引统计 UTF-16 代码单元，非 ASCII 文本的 UTF-8 字节偏移不同"
    ],
    "correctIndex": 3,
    "explanation": "在字符串索引偏移处切编码字节可能拆分代码点，产生替换字符和损坏子串。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 951,
    "type": "theoretical",
    "question": "新版 Node assert API 中 assert.partialDeepStrictEqual 验证什么？",
    "options": [
      "实际对象的指定属性与预期子集深相等",
      "数组长度相等即可",
      "函数抛匹配错误",
      "字符串匹配正则表达式"
    ],
    "correctIndex": 0,
    "explanation": "部分深相等只检查所列字段，断言大型响应对象选定字段时很方便。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 952,
    "type": "theoretical",
    "question": "assert.ifError(value) 断言什么？",
    "options": [
      "值是 Error 实例",
      "值是假值，通常是错误优先回调中的 null",
      "Promise 被拒绝",
      "函数同步抛错"
    ],
    "correctIndex": 1,
    "explanation": "ifError 是回调时代的惯用 assert.ifError(err)，在确实提供了错误时失败。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "callbacks"
    ]
  },
  {
    "id": 953,
    "type": "theoretical",
    "question": "assert.doesNotThrow(fn) 验证什么？",
    "options": [
      "fn 返回已兑现的 Promise",
      "fn 不是构造器的全局名称",
      "调用 fn 不抛错完成",
      "fn 无控制台输出"
    ],
    "correctIndex": 2,
    "explanation": "doesNotThrow 以抛错的反面做回归测试，期望先前修复的代码路径保持无异常。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 954,
    "type": "theoretical",
    "question": "assert.rejects(promise, matcher) 在内部 await 什么？",
    "options": [
      "Promise 兑现后 matcher 对其值运行",
      "函数必须在 matcher 内抛错",
      "什么都不，rejects 只记录期望",
      "Promise 必须以匹配错误拒绝，否则断言失败"
    ],
    "correctIndex": 3,
    "explanation": "assert.rejects 在测试中被 await 以测异步失败，可按构造器、正则、对象或验证函数匹配。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "promises"
    ]
  },
  {
    "id": 955,
    "type": "theoretical",
    "question": "失败时 assert.match 与布尔 RegExp.test 检查有何不同？",
    "options": [
      "字符串不匹配时以实际/预期细节抛 AssertionError",
      "它不抛错而返回 false",
      "它自动锚定模式",
      "它仅匹配转字符串后的数字"
    ],
    "correctIndex": 0,
    "explanation": "match 以操作符和输入抛详细断言，使测试失败比裸 false 更有信息量。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 956,
    "type": "theoretical",
    "question": "assert.strictEqual 使用了宽松相等所没有的什么？",
    "options": [
      "深度对象遍历",
      "原始值的 Object.is 语义，包括 NaN 相等和 -0 区分",
      "比较前字符串强制转换",
      "原型链遍历"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual 通过 Object.is 遵循近似 SameValueZero 的严格规则，因此 \"1\" 永不匹配 1，NaN 匹配 NaN。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 957,
    "type": "theoretical",
    "question": "为什么现代测试套件首选 assert/strict？",
    "options": [
      "它自动并行运行测试",
      "它为速度禁用错误堆栈",
      "其相等方法全用严格比较，避免意外宽松匹配",
      "它把断言转为控制台日志"
    ],
    "correctIndex": 2,
    "explanation": "node:assert/strict 使 equal 行为如 strictEqual，消除空洞测试的长期来源。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "testing"
    ]
  },
  {
    "id": 958,
    "type": "theoretical",
    "question": "把消息字符串作断言函数第二参数做什么？",
    "options": [
      "仅成功时打印",
      "必须匹配错误代码",
      "它替换实际测试值",
      "断言失败时它成为 AssertionError 消息"
    ],
    "correctIndex": 3,
    "explanation": "自定义消息在失败中说明意图，把简略 AssertionError 变成可操作的诊断。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 959,
    "type": "theoretical",
    "question": "assert.throws 接受哪些预期错误形式？",
    "options": [
      "错误类、对消息的正则、对象属性、字符串子串或验证函数",
      "仅确切抛出的字符串",
      "仅来自 JSON.parse 的 SyntaxError 结果",
      "必须拒绝的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "灵活的匹配器使测试能精确断言相关程度：从错误类型到消息片段。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 960,
    "type": "theoretical",
    "question": "AssertionError 在消息之外还携带什么？",
    "options": [
      "测试的已兑现 Promise",
      "描述失败比较的 actual、expected 和 operator 属性",
      "通过的测试计数",
      "快照文件路径"
    ],
    "correctIndex": 1,
    "explanation": "结构化字段使自定义报告器能以编程方式渲染失败的差异与位置。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 961,
    "type": "theoretical",
    "question": "os.arch() 返回什么？",
    "options": [
      "内核版本",
      "逻辑核心数",
      "操作系统 CPU 架构字符串，如 x64 或 arm64",
      "主机名架构"
    ],
    "correctIndex": 2,
    "explanation": "arch 报告 Node 二进制编译入的 CPU 架构，用于选择正确的本地插件构建。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 962,
    "type": "theoretical",
    "question": "POSIX 系统上 os.loadavg() 返回什么？",
    "options": [
      "内存压力百分比",
      "每进程 CPU 时间",
      "网络吞吐平均值",
      "1、5 和 15 分钟系统负载平均值"
    ],
    "correctIndex": 3,
    "explanation": "loadavg 暴露 Unix 负载平均值（Windows 上为空），适合在 CPU 饱和下做准入控制。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 963,
    "type": "theoretical",
    "question": "os.availableParallelism() 返回什么？",
    "options": [
      "考虑 cgroup 限制后进程可用的逻辑核心数",
      "系统总 RAM 与核心比",
      "线程池默认大小",
      "当前空闲工作线程数"
    ],
    "correctIndex": 0,
    "explanation": "availableParallelism 比 cpus().length 更好地遵循容器 CPU 配额，可指导集群和工作进程数。",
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
    "question": "os.networkInterfaces() 的每接口条目包含什么？",
    "options": [
      "该接口的路由表",
      "带 address、family、internal 和 mac 字段的地址描述符数组",
      "仅字符串形式的 IPv4 地址",
      "当前吞吐计数器"
    ],
    "correctIndex": 1,
    "explanation": "接口描述符枚举每设备地址，使服务器能绑定或宣告正确的本地 IP。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "net"
    ]
  },
  {
    "id": 965,
    "type": "theoretical",
    "question": "os.userInfo() 提供什么？",
    "options": [
      "所有系统用户账户",
      "会话认证令牌",
      "当前用户名、uid、gid、shell 和 homedir 字段",
      "用户环境变量"
    ],
    "correctIndex": 2,
    "explanation": "userInfo 描述有效用户，适合默认路径和权限感知行为。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 966,
    "type": "theoretical",
    "question": "os.release() 返回什么？",
    "options": [
      "Node.js 版本",
      "package.json 的应用版本",
      "CPU 型号名",
      "操作系统内核发布字符串"
    ],
    "correctIndex": 3,
    "explanation": "release 暴露内核细节（类似 uname -r），与 darwin 或 win32 等平台痕迹不同。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 967,
    "type": "theoretical",
    "question": "诊断时 os.cpus() 型号信息为何有用？",
    "options": [
      "它结合逻辑核心数标识处理器类型与速度",
      "它列出每核心运行的进程",
      "它可靠测量每核温度",
      "它取代 loadavg 计算"
    ],
    "correctIndex": 0,
    "explanation": "cpu 描述包括型号与时间，有助于把性能异常与异构硬件关联。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "performance"
    ]
  },
  {
    "id": 968,
    "type": "theoretical",
    "question": "os.devNull 返回什么？",
    "options": [
      "丢弃所有数据的可写流",
      "null 设备的平台路径，如 /dev/null",
      "临时文件目录",
      "环境变量名常量"
    ],
    "correctIndex": 1,
    "explanation": "devNull 给出各平台正确的丢弃路径，供子进程 stdio 配置使用。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "child-process"
    ]
  },
  {
    "id": 969,
    "type": "theoretical",
    "question": "os.hostname() 返回了什么不同于 os.userInfo().username 的东西？",
    "options": [
      "公司电子邮件域",
      "主 DNS 服务器名",
      "机器的网络主机名，而非已登录用户",
      "当前外壳提示字符串"
    ],
    "correctIndex": 2,
    "explanation": "hostname 标识机器本身供日志和集群使用，而 username 标识账户。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 970,
    "type": "theoretical",
    "question": "os.uptime() 测量什么？",
    "options": [
      "Node 进程启动以来时间",
      "所有进程消耗的总 CPU 时间",
      "最长套接字连接时长",
      "操作系统自启动以来的秒数"
    ],
    "correctIndex": 3,
    "explanation": "系统运行时长与 process.uptime() 互补，跨应用重启跟踪主机寿命。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "process"
    ]
  },
  {
    "id": 971,
    "type": "theoretical",
    "question": "Interface 的 readline \"close\" 事件信号什么？",
    "options": [
      "输入结束或 close() 被调用，后续无更多行",
      "已收到第一行",
      "已启用原始模式",
      "读 stdin 时发生错误"
    ],
    "correctIndex": 0,
    "explanation": "close 是终止生命周期事件，是基于行工具做清理和汇总之时。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 972,
    "type": "theoretical",
    "question": "rl.pause() 对流入输入做什么？",
    "options": [
      "永久清除所有缓冲行",
      "暂停底层输入流消费直至 resume() 被调用",
      "只发出 pause 事件",
      "把接口转换为对象模式"
    ],
    "correctIndex": 1,
    "explanation": "pause 对应用施加背压，使处理函数在读取更多输入前先处理累积行。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 973,
    "type": "theoretical",
    "question": "createInterface 的 completer 选项提供什么？",
    "options": [
      "输入行的自动语法高亮",
      "拒绝畸形行的验证",
      "返回 [补全, 前缀] 供制表补全的函数",
      "close 时兑现的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "自定义补全函数为基于 readline 的交互 CLI 提供应用特定的制表补全。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 974,
    "type": "theoretical",
    "question": "terminal:false 如何影响 readline 接口？",
    "options": [
      "它阻止从管道读",
      "它强制 stdin 的原始模式",
      "它无限期缓冲所有输出",
      "它禁用回显与行编辑等 TTY 特定处理"
    ],
    "correctIndex": 3,
    "explanation": "非终端模式适合管道和测试，其中按键语义与 ANSI 处理会损坏脚本化输入。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "tty"
    ]
  },
  {
    "id": 975,
    "type": "theoretical",
    "question": "rl.setPrompt() 改变什么？",
    "options": [
      "后续 question() 调用前写的文本",
      "行事件的返回类型",
      "输入流编码永久改变",
      "下一行的补全候选"
    ],
    "correctIndex": 0,
    "explanation": "setPrompt 更新显示的提示；接口恢复交互输入时 prompt() 再显示它。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 976,
    "type": "theoretical",
    "question": "旧用法省略 input 时 readline.createInterface 做什么？",
    "options": [
      "立即抛错",
      "input 默认 process.stdin",
      "从第一个导入文件读",
      "从 argv 模拟行"
    ],
    "correctIndex": 1,
    "explanation": "会话默认是 stdin，但显式 input 更清晰且可用 PassThrough 流测试。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 977,
    "type": "theoretical",
    "question": "readline 选项中 crlfDelay Infinity 的目的是什么？",
    "options": [
      "输出行延迟一秒",
      "把单独的 CR 当作两个换行",
      "发出行前无限等待跨块里可能出现的 CR（CRLF 被拆分的情况）",
      "完全禁用 CRLF 处理"
    ],
    "correctIndex": 2,
    "explanation": "crlfDelay 防范以分块到达的 CRLF 终止符被拆分，避免产生多余空行。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 978,
    "type": "theoretical",
    "question": "readline Interface 的异步迭代器产生什么？",
    "options": [
      "原始按键事件",
      "未解码字节块",
      "问题提示与答案对",
      "按序的每输入行字符串"
    ],
    "correctIndex": 3,
    "explanation": "接口可异步迭代，支持 for await (const line of rl) 对交互输入的控制流。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "async-await"
    ]
  },
  {
    "id": 979,
    "type": "theoretical",
    "question": "为什么脚本中应显式关 readline 接口？",
    "options": [
      "它释放 stdin 监听器，使进程能自然退出",
      "关闭自动把缓冲输出冲刷到文件",
      "否则接口每行泄漏文件描述符",
      "Node 在十个打开接口后警告"
    ],
    "correctIndex": 0,
    "explanation": "打开的接口保持 stdin 流动与循环存活；close() 信号完成，实现确定性关停。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "process"
    ]
  },
  {
    "id": 980,
    "type": "theoretical",
    "question": "写 createInterface 的 output 选项做什么？",
    "options": [
      "自动把所有行存到给定文件",
      "把提示与回显输入导向该处，而不是 process.stdout",
      "全局取代 console.log",
      "terminal 为 false 时忽略"
    ],
    "correctIndex": 1,
    "explanation": "分离输入输出流使嵌入接口能通过套接字会话，保留提示和历史。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 981,
    "type": "theoretical",
    "question": "tty.WriteStream 相比普通套接字增加了什么？",
    "options": [
      "输出的 TLS 加密",
      "长行的自动压缩",
      "getColorDepth 等终端大小方法与光标辅助",
      "仅基于 Promise 的写完成"
    ],
    "correctIndex": 2,
    "explanation": "WriteStream 用终端能力包装基于 fd 的流，而普通管道使用通用流接口。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 982,
    "type": "theoretical",
    "question": "tty.ReadStream 的 rs.getWindowSize() 返回什么？",
    "options": [
      "缓冲按键数",
      "作为字符串的颜色深度",
      "输入每秒字节估计",
      "[列数, 行数] 的终端窗口尺寸"
    ],
    "correctIndex": 3,
    "explanation": "窗口尺寸驱动响应式 CLI 布局，终端尺寸变化时经 resize 事件更新。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 983,
    "type": "theoretical",
    "question": "ReadStream 的 \"keypress\" 交互为何要求原始模式？",
    "options": [
      "无行缓冲或回显地交付单个按键事件",
      "启用鼠标报告",
      "向进程组发送 SIGINT",
      "从重定向文件读取"
    ],
    "correctIndex": 0,
    "explanation": "原始模式立即传递按键，是游戏、编辑器和提示库的前置条件。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "readline"
    ]
  },
  {
    "id": 984,
    "type": "theoretical",
    "question": "process.stdout.getColorDepth() 取决于什么？",
    "options": [
      "CPU 核数",
      "TERM、COLORTERM 等环境变量加 isTTY",
      "package.json 的包类型",
      "所选语言环境文件"
    ],
    "correctIndex": 1,
    "explanation": "颜色能力检测读取环境约定，使 CLI 只发出终端可渲染的 ANSI 序列。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "environment-variables"
    ]
  },
  {
    "id": 985,
    "type": "theoretical",
    "question": "为什么 stdout 被管道时 CLI 禁用颜色？",
    "options": [
      "管道不能传转义字节",
      "颜色检测在管道时总是自动自移除",
      "ANSI 转义会损坏文件并混淆下游文本处理器",
      "管道输出传输中加密"
    ],
    "correctIndex": 2,
    "explanation": "isTTY 为 false 表示输出可能被工具而非眼睛消费，因此装饰应抑制。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "console"
    ]
  },
  {
    "id": 986,
    "type": "theoretical",
    "question": "setRawMode(true) 后 tty.ReadStream.prototype.isRaw 表示什么？",
    "options": [
      "输入来自重定向文件",
      "终端支持 24 位颜色",
      "resize 事件正在交付",
      "该流当前处于原始终端模式"
    ],
    "correctIndex": 3,
    "explanation": "isRaw 反映模式标志，使关闭代码能可靠地恢复熟模式与回显行为。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 987,
    "type": "theoretical",
    "question": "崩溃后把终端留在原始模式有何后果？",
    "options": [
      "外壳在重置前失去回显和行编辑",
      "终端窗口永久关闭",
      "Node 进程再也不能启动",
      "仅本会话颜色反转"
    ],
    "correctIndex": 0,
    "explanation": "清理处理函数必须在退出路径上恢复熟模式，否则用户终端随后行为异常。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "error-handling"
    ]
  },
  {
    "id": 988,
    "type": "theoretical",
    "question": "tty \"resize\" 事件源带有什么列/行数据？",
    "options": [
      "以事件参数传入 { width, height } 对象",
      "流发出 resize；处理函数查询 getWindowSize() 得新尺寸",
      "只提供行数，列数从不变",
      "resize 事件携带完整屏幕缓冲"
    ],
    "correctIndex": 1,
    "explanation": "监听 resize 并重查尺寸可使全屏 TUI 在终端回流后对齐。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 989,
    "type": "theoretical",
    "question": "process.stdout 重定向到文件时 tty.isatty 如何表现？",
    "options": [
      "仅凭全局 isTTY 标志报 true",
      "在文件上抛错",
      "因 fd 不是终端设备报 false",
      "改为返回文件大小"
    ],
    "correctIndex": 2,
    "explanation": "isatty 询问描述符本身，与标准流的 isTTY 对应。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 990,
    "type": "theoretical",
    "question": "提示等 CLI 中 tty.WriteStream 还暴露哪些光标移动方法？",
    "options": [
      "spawn 与 exec 辅助",
      "TLS 握手控制",
      "HTTP 头操作",
      "基于终端控制的 cursorTo、moveCursor 和 clearLine 辅助"
    ],
    "correctIndex": 3,
    "explanation": "这些辅助发出标准 ANSI 序列，使提示库无需手动转义记账即可重绘输入。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "console"
    ]
  },
  {
    "id": 991,
    "type": "theoretical",
    "question": "child_process.exec 缓冲了 spawn 本身不固有缓冲的什么？",
    "options": [
      "完整 stdout 与 stderr，一起交付回调",
      "子进程环境变量",
      "以 Promise 表示的退出信号",
      "供重放的 stdin 块"
    ],
    "correctIndex": 0,
    "explanation": "exec 在内存收集输出（带 maxBuffer 上限），短命令方便，但大量输出危险。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 992,
    "type": "theoretical",
    "question": "exec/spawn 的 shell 选项改变命令解析的什么？",
    "options": [
      "把子进程从进程列表隐藏",
      "通过外壳运行命令，启用管道、重定向与通配展开",
      "以管理员强制运行命令",
      "自动把输出转为 JSON"
    ],
    "correctIndex": 1,
    "explanation": "外壳执行解释元字符，强大但参数来自用户时易注入。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "security"
    ]
  },
  {
    "id": 993,
    "type": "theoretical",
    "question": "child.kill(signal) 默认交付什么？",
    "options": [
      "无条件 SIGKILL",
      "仅 Windows 上 SIGHUP",
      "SIGTERM 以终止子进程",
      "礼貌的 stdin EOF"
    ],
    "correctIndex": 2,
    "explanation": "SIGTERM 要求子进程优雅关闭；拒绝时 SIGKILL 是不可捕获的升级。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 994,
    "type": "theoretical",
    "question": "ChildProcess 的 \"exit\" 与 \"close\" 事件区别什么？",
    "options": [
      "它们是完全别名",
      "close 总先触发",
      "exit 仅用于外壳子进程",
      "exit 在进程结束时触发；close 在其 stdio 流关闭后触发"
    ],
    "correctIndex": 3,
    "explanation": "监听 close 确保管道输出在把子结果视为完整前被完全排空。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "streams"
    ]
  },
  {
    "id": 995,
    "type": "theoretical",
    "question": "用参数调用二进制时，execFile 相比 exec 避免了什么？",
    "options": [
      "命令行外壳解释，直接取参数数组",
      "命令输出缓冲",
      "可执行路径的需要",
      "基于回调的错误报告"
    ],
    "correctIndex": 0,
    "explanation": "execFile 避开外壳引用陷阱，使用户供给的参数以离散条目传递时更安全。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "security"
    ]
  },
  {
    "id": 996,
    "type": "theoretical",
    "question": "fork() 相比 spawn(process.execPath, [script]) 增加什么？",
    "options": [
      "跨核自动负载均衡",
      "默认 IPC 通道供父子间消息传递",
      "默认共享内存数组",
      "子进程内置 HTTP 服务器"
    ],
    "correctIndex": 1,
    "explanation": "fork 连接序列化消息（及可选句柄），使 Node 子进程无需手工 stdio 协议即可协调。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "worker-threads"
    ]
  },
  {
    "id": 997,
    "type": "theoretical",
    "question": "spawnSync 返回而异步 spawn 以流替代的什么？",
    "options": [
      "退出码的 Promise",
      "运行途中活 ChildProcess 句柄",
      "带 status、stdout、stderr 与 error 的结果对象，阻塞完成后返回",
      "什么都不，输出被丢弃"
    ],
    "correctIndex": 2,
    "explanation": "同步变体阻塞父进程直至子进程完成，适合构建脚本，不适合服务器。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 998,
    "type": "theoretical",
    "question": "spawn 的 detached 选项达到什么效果？",
    "options": [
      "子进程对 OS 进程表隐藏",
      "父子直接共享内存",
      "子进程继承父事件循环",
      "子进程独立于父进程，stdio 未绑定时父退出仍存活"
    ],
    "correctIndex": 3,
    "explanation": "分离子进程加 unref 可使守护进程比生成者长存，用于 CLI 退出后的后台工作者。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "deployment"
    ]
  },
  {
    "id": 999,
    "type": "theoretical",
    "question": "child.unref() 做什么？",
    "options": [
      "即使子进程仍运行也让父进程退出",
      "立即杀死子进程",
      "自动分离 stdio 管道",
      "把子进程转为工作线程"
    ],
    "correctIndex": 0,
    "explanation": "unref 把子句柄从保持循环的句柄组移除，是与分离进程配合的标准用法。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "event-loop"
    ]
  },
  {
    "id": 1000,
    "type": "theoretical",
    "question": "为什么传给 child_process API 前应验证参数？",
    "options": [
      "子进程自动拒绝未知参数",
      "参数注入与外壳元字符可能执行非预期命令",
      "验证改进子进程 stdout 缓冲",
      "OS 限制参数为八个"
    ],
    "correctIndex": 1,
    "explanation": "进程创建也有信任边界：允许列表和 execFile 参数数组可防命令注入。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "security"
    ]
  },
  {
    "id": 1001,
    "type": "theoretical",
    "question": "工作线程内 workerData 包含什么？",
    "options": [
      "父内存的活引用",
      "按引用传入的父进程环境对象",
      "父进程在 Worker 选项中传的结构化可克隆值",
      "父模块中定义的任何函数"
    ],
    "correctIndex": 2,
    "explanation": "workerData 是构造时交的序列化副本，因此工作进程以初始配置启动，而不是共享引用。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1002,
    "type": "theoretical",
    "question": "parentPort.postMessage 默认序列化什么？",
    "options": [
      "只有字符串，其余类型抛错",
      "总 JSON 字符串",
      "至父的函数引用",
      "以结构化克隆语义的跨线程值"
    ],
    "correctIndex": 3,
    "explanation": "消息被克隆（可转移类型可移动），因此一侧修改不会别名另一侧内容。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "event-emitter"
    ]
  },
  {
    "id": 1003,
    "type": "theoretical",
    "question": "Atomics 与 SharedArrayBuffer 及工作线程一起启用什么？",
    "options": [
      "对共享类型化数组的同步原子读、写与等",
      "自动垃圾回收共享",
      "工作线程内 TLS 终结",
      "跨线程创建 Promise"
    ],
    "correctIndex": 0,
    "explanation": "Atomics 操作使无锁协调在主线程与工作线程间的计数器和队列上安全。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1004,
    "type": "theoretical",
    "question": "worker.terminate() 做到了 postMessage 做不到的什么？",
    "options": [
      "它优雅冲刷挂起消息",
      "它强制停止工作线程执行",
      "它把工作线程转为子进程",
      "它以新的 workerData 重启工作线程"
    ],
    "correctIndex": 1,
    "explanation": "terminate 是对挂起工作线程的硬停，线程退出时兑现一个 Promise。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1005,
    "type": "theoretical",
    "question": "模块内 isMainThread 区分什么？",
    "options": [
      "模块是否为包入口点",
      "严格模式是否活动",
      "执行代码在主线程还是工作线程",
      "进程是否为集群主进程"
    ],
    "correctIndex": 2,
    "explanation": "同一文件常据 isMainThread 分支为生成者或工作者，这是常见单文件模式。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1006,
    "type": "theoretical",
    "question": "postMessage 中转移 ArrayBuffer 达到什么效果？",
    "options": [
      "缓冲区传输中加密",
      "两侧同时保持可写视图",
      "缓冲区持久化到磁盘",
      "所有权移给接收者且不复制字节地在发送者分离"
    ],
    "correctIndex": 3,
    "explanation": "转移列表零拷贝移动缓冲区，适合从 CPU 工作线程回传大结果。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "buffers"
    ]
  },
  {
    "id": 1007,
    "type": "theoretical",
    "question": "工作线程与集群子进程在资源使用上如何不同？",
    "options": [
      "线程在同进程地址空间用独立 V8 隔离，子进程是独立 OS 进程",
      "线程总比进程更重",
      "集群工作进程默认共享内存，线程不共享",
      "线程不能运行 JavaScript 模块"
    ],
    "correctIndex": 0,
    "explanation": "线程生成更便宜且可故意共享内存，而进程以 OS 级隔离崩溃。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "cluster"
    ]
  },
  {
    "id": 1008,
    "type": "theoretical",
    "question": "worker_threads 内的 MessageChannel 提供什么？",
    "options": [
      "HTTP 升级通道",
      "任意两上下文间直通的一对 MessagePort",
      "线程池的替代品",
      "线程间共享定时器"
    ],
    "correctIndex": 1,
    "explanation": "MessagePort 可到处传递以构建超出简单父/工作对的自定义拓扑。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1009,
    "type": "theoretical",
    "question": "工作线程的 \"error\" 事件信号什么？",
    "options": [
      "来自父的正常消息",
      "工作线程完成排队任务",
      "工作线程内未捕获异常",
      "线程池饱和"
    ],
    "correctIndex": 2,
    "explanation": "未处理的工作线程异常以 Worker 句柄上的 error 事件呈现，使父能重启或报告任务。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "error-handling"
    ]
  },
  {
    "id": 1010,
    "type": "theoretical",
    "question": "何时 CPU 工作首选工作线程而非子进程？",
    "options": [
      "不可信代码必须 OS 隔离时",
      "工作需要独立权限时",
      "需要比父更久的持久守护进程时",
      "同一可信进程内低延迟消息与共享内存要紧时"
    ],
    "correctIndex": 3,
    "explanation": "线程擅长紧密耦合的并行计算，进程适合隔离、权限分离与长寿。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "performance"
    ]
  },
  {
    "id": 1011,
    "type": "theoretical",
    "question": "cluster.schedulingPolicy 在主进程控制什么？",
    "options": [
      "连接如何在工作进程间分发（轮询与 OS 级）",
      "工作进程的 CPU 亲和性",
      "启动时工作进程的 fork 顺序",
      "每工作进程的 TLS 证书选择"
    ],
    "correctIndex": 0,
    "explanation": "轮询把套接字按主进程分给工作进程，而 SCHED_NONE 让 OS 平衡接受以在某些平台更好吞吐。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1012,
    "type": "theoretical",
    "question": "cluster.worker.send(message) 在工作进程投递什么？",
    "options": [
      "给客户端的 HTTP 响应",
      "给主进程的 IPC 消息",
      "给操作系统的信号",
      "写到共享日志文件"
    ],
    "correctIndex": 1,
    "explanation": "工作进程经 fork IPC 通道与主进程通信，用于协调、关闭和自定义协议。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 1013,
    "type": "theoretical",
    "question": "cluster.fork() 返回什么？",
    "options": [
      "仅数字形式的 child pid",
      "工作进程监听时兑现的 Promise",
      "新子进程的 Worker 对象",
      "共享服务器句柄"
    ],
    "correctIndex": 2,
    "explanation": "返回的 Worker 暴露 process、send、kill 与事件钩子，供该子进程生命周期管理。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 1014,
    "type": "theoretical",
    "question": "主进程如何与工作进程共享监听端口？",
    "options": [
      "每工作进程绑自己端口，代理路由",
      "主进程代理 HTTP 请求给工作进程",
      "工作进程以客户端连到主进程",
      "工作进程经 IPC 继承服务器句柄，都可在一端口接受"
    ],
    "correctIndex": 3,
    "explanation": "句柄传递使多进程能在同一套接字上接受，把连接分到各核。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "http"
    ]
  },
  {
    "id": 1015,
    "type": "theoretical",
    "question": "工作进程意外退出时主进程应做什么？",
    "options": [
      "记录并 fork 替代进程恢复容量，带退避上限",
      "总是立即自身退出",
      "忽略直至部署",
      "不 fork 地重连死工作进程"
    ],
    "correctIndex": 0,
    "explanation": "自愈主进程会重 fork 崩溃工作进程，同时防会对主机 fork 炸弹的崩溃循环。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "deployment"
    ]
  },
  {
    "id": 1016,
    "type": "theoretical",
    "question": "扩展 HTTP 服务器时集群工作进程与工作线程有何区别？",
    "options": [
      "线程可直共享端口，工作进程不能",
      "工作进程是共享端口的独立进程；线程共享一个进程",
      "工作进程必须 IPC 套接字，线程用 TCP",
      "两者是同一 API 的可互换名称"
    ],
    "correctIndex": 1,
    "explanation": "集群按进程隔离崩溃并扩展监听套接字，而线程在一个进程内并行 CPU。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "worker-threads"
    ]
  },
  {
    "id": 1017,
    "type": "theoretical",
    "question": "cluster 中 Worker.disconnect() 做什么？",
    "options": [
      "以 SIGKILL 立即杀工作进程",
      "无退出监听地永久关 IPC 通道",
      "停止新连接接受，让在途工作在退出前做完",
      "把工作进程从进程表移除"
    ],
    "correctIndex": 2,
    "explanation": "优雅工作进程关停先断开监听器，排空请求后进程在监督下干净终止。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1018,
    "type": "theoretical",
    "question": "cluster.isWorker 在 fork 子进程内报告什么？",
    "options": [
      "仅主进程在 fork() 时为 true",
      "所有代码路径默认 false",
      "是否有工作线程存在",
      "作为集群工作进程运行时为 true"
    ],
    "correctIndex": 3,
    "explanation": "据 isPrimary/isWorker 分支可使一个入口文件服务两角色，这是典型集群启动模式。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1019,
    "type": "theoretical",
    "question": "为什么集群工作进程数应限制在可用并行度附近？",
    "options": [
      "进程多于核主要是上下文切换与内存开销，无吞吐增益",
      "Node 禁止工作进程多于端口",
      "每工作进程需自己的证书",
      "OS 规则下 IPC 通道每核限一工作进程"
    ],
    "correctIndex": 0,
    "explanation": "按核数定工作进程数（取自 os.availableParallelism()），在利用率与进程间内存复制间平衡。",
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
    "question": "setupPrimary({ silent }) 对 fork 工作进程抑制什么？",
    "options": [
      "主进程上的工作进程错误事件",
      "工作进程 stdout/stderr 继承，输出经 IPC 路由而不是直流",
      "TLS 握手日志",
      "集群调度本身"
    ],
    "correctIndex": 1,
    "explanation": "静默模式使主进程集中聚合工作日志，而不是交织原始进程输出。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "logging"
    ]
  },
  {
    "id": 1021,
    "type": "theoretical",
    "question": "不带路径调用 node --test 时，内置测试运行器发现什么？",
    "options": [
      "node_modules 中每个 .js 文件",
      "仅 package.json main 列出的文件",
      "符合工作树约定下测试模式（如 *.test.js）的文件",
      "没有配置文件则什么都不发现"
    ],
    "correctIndex": 2,
    "explanation": "默认通配找到以 test 命名的文件，使 node --test 可作零配置 CI 入口。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1022,
    "type": "theoretical",
    "question": "describe/it 相比裸 test() 调用提供什么？",
    "options": [
      "自动 mock fs 与 http",
      "每文件并行执行保证",
      "输出快照生成",
      "带嵌套结构与共享钩子的分组套件"
    ],
    "correctIndex": 3,
    "explanation": "describe 组织相关用例，before/after 钩子把设置限定到组，减少套件重复。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1023,
    "type": "theoretical",
    "question": "node:test 的 mock 模块提供什么？",
    "options": [
      "用于隔离被测单元的模拟函数、计时器与计时器方法",
      "假 HTTP 服务器实现",
      "自动数据库播种",
      "覆盖率工具"
    ],
    "correctIndex": 0,
    "explanation": "mock.fn 与 mock.timers 使测试无需外部库即可桩替协作者并控制时间。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1024,
    "type": "theoretical",
    "question": "传给测试回调的测试上下文 (t) 启用什么？",
    "options": [
      "更换全局断言库",
      "每测试诊断、子测试、清理钩子与 skip/todo 标记",
      "失败后自动重试",
      "每断言并行工作线程"
    ],
    "correctIndex": 1,
    "explanation": "上下文对象把 t.after 等生命周期辅助限定到单个测试，提高隔离性。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1025,
    "type": "theoretical",
    "question": "文件中顶层测试的并发默认行为如何？",
    "options": [
      "默认全部完全并行运行",
      "每运行随机排序",
      "单文件中测试默认顺序运行，除非请求并发",
      "文件总在跨进程并发执行测试"
    ],
    "correctIndex": 2,
    "explanation": "单文件内确定性顺序执行可避免共享状态竞态，而不同文件可在并行进程中运行。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1026,
    "type": "theoretical",
    "question": "--test-reporter=spec 改变什么？",
    "options": [
      "测试发现模式",
      "node:assert 的断言严格度",
      "自动覆盖率收集",
      "以分层可读输出代替默认 TAP 流"
    ],
    "correctIndex": 3,
    "explanation": "报告器渲染结果；spec 输出适合终端，TAP 适合 CI 解析器和工具。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1027,
    "type": "theoretical",
    "question": "node:test 中的夹具式 before/after 钩子用于什么？",
    "options": [
      "围绕套件启动服务器或播种数据等设置与拆除",
      "每运行随机化测试顺序",
      "以快照取代断言",
      "全局模拟时钟"
    ],
    "correctIndex": 0,
    "explanation": "生命周期钩子保证昂贵资源存在于套件，并即使单测试失败也释放。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1028,
    "type": "theoretical",
    "question": "测试内 t.skip(reason) 达到什么效果？",
    "options": [
      "抛特殊错误使套件失败",
      "标测试为带原因跳过，而非失败",
      "重试该测试一次",
      "把测试从发现中删除"
    ],
    "correctIndex": 1,
    "explanation": "跳过记录了环境相关缺口（缺服务、平台特性），而不会使 CI 变红。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1029,
    "type": "theoretical",
    "question": "为什么 Node API 应显式测试错误路径？",
    "options": [
      "被测代码不可能出错",
      "覆盖率自动统计错误行",
      "错误优先、拒绝与抛错行为分化；只测 happy path 会漏契约",
      "Node 在测试中抑制未处理错误"
    ],
    "correctIndex": 2,
    "explanation": "套件应固定失败模式（代码、消息、决断），因调用方正据这些细节分支。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "error-handling"
    ]
  },
  {
    "id": 1030,
    "type": "theoretical",
    "question": "--experimental-test-coverage 标志为 node --test 运行增加什么？",
    "options": [
      "从快照自动生成断言",
      "跨机并行测试分片",
      "模拟计时器安装",
      "已执行文件的行覆盖率报告"
    ],
    "correctIndex": 3,
    "explanation": "内置覆盖率显示测试执行了哪些行，指导在关键分支未测处添测。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "debugging"
    ]
  },
  {
    "id": 1031,
    "type": "theoretical",
    "question": "为什么生产 Node 服务器应发出结构化（JSON）日志？",
    "options": [
      "机器可解析字段、按级别过滤并跨服务关联请求 id",
      "JSON 日志在任何情况下都更小",
      "人完全读不了结构化日志",
      "JSON 发射器使控制台方法失效"
    ],
    "correctIndex": 0,
    "explanation": "每行一个 JSON 对象保留类型与上下文，使聚合查询代替正则考古。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1032,
    "type": "theoretical",
    "question": "日志实践中关联/请求 id 是什么？",
    "options": [
      "服务器的 TCP 端口",
      "贯穿一次逻辑请求各层日志的标识符",
      "包版本字符串",
      "日志文件名的哈希"
    ],
    "correctIndex": 1,
    "explanation": "传播请求 id（常经 AsyncLocalStorage）可使运维人员从许多日志行重构单请求旅程。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "async-hooks"
    ]
  },
  {
    "id": 1033,
    "type": "theoretical",
    "question": "例行请求日志何时应处 info 而非 debug 级别？",
    "options": [
      "info 与 debug 阈值相同",
      "生产环境启用 debug 日志不安全",
      "info 用于显著生命周期事件；生产每请求闲聊属 debug",
      "info 不含时间戳所以更便宜"
    ],
    "correctIndex": 2,
    "explanation": "级别纪律使生产日志量可存活，而 debug 开关仍保留故障细节。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1034,
    "type": "theoretical",
    "question": "为什么写日志前应脱敏秘密和 PII？",
    "options": [
      "脱敏由 console 自动处理",
      "日志中压缩秘密会变得不可读",
      "日志库默认加密字段",
      "日志被复制到访问比应用数据库更宽的聚合器和备份"
    ],
    "correctIndex": 3,
    "explanation": "把日志接收方当作半公开存储：发出前剥离密码、令牌和个人数据。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "security"
    ]
  },
  {
    "id": 1035,
    "type": "theoretical",
    "question": "（十二要素式）向 stdout 写日志简化了什么？",
    "options": [
      "平台无应用层文件处理地统一捕获并轮转流",
      "日志文件可无界安全增长",
      "应用不需要日志级别",
      "stdout 写会自动永久持久化"
    ],
    "correctIndex": 0,
    "explanation": "应用向 stdout/stderr 发出时，容器平台负责收集与保留，免去应用内轮转代码。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 1036,
    "type": "theoretical",
    "question": "为什么错误堆栈仅应在 error 级别日志记录时包含？",
    "options": [
      "堆栈不能序列化为 JSON",
      "堆栈对预期警告笨重且信号低，但对失败必不可少",
      "低级别自动剥离属性",
      "堆栈自身触发进程退出"
    ],
    "correctIndex": 1,
    "explanation": "分级冗余使例行警告可扫描，同时在需要行动处保留完整诊断。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "error-handling"
    ]
  },
  {
    "id": 1037,
    "type": "theoretical",
    "question": "高流量服务中日志采样用于什么？",
    "options": [
      "发送前加密日志",
      "按时间戳排序日志行",
      "只记录一部分例行事件以限制量与成本，并保持失败完整",
      "负载下禁用所有错误"
    ],
    "correctIndex": 2,
    "explanation": "采样裁剪可预测的成功，把错误保留 100%，使信噪比与存储可控。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 1038,
    "type": "theoretical",
    "question": "带绑定上下文的子记录器如何帮助代码？",
    "options": [
      "每模块自动写独立文件",
      "它们完全禁用父级别",
      "它们在进程退出前缓冲消息",
      "它们携带固定字段（模块、requestId），调用点只加可变数据"
    ],
    "correctIndex": 3,
    "explanation": "绑定的子记录器减少重复与不一致，是 pino 和 winston 用法的标准模式。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1039,
    "type": "theoretical",
    "question": "为什么生产请求路径应避免 console.log 大对象？",
    "options": [
      "检查与 I/O 成本随对象大小增长并可能停滞事件循环",
      "Console 把所有对象截断为空",
      "对象在 await 后不能记录",
      "记录改变对象原型"
    ],
    "correctIndex": 0,
    "explanation": "同步格式化深层嵌套载荷会阻塞其他请求；改为记录选定字段。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "performance"
    ]
  },
  {
    "id": 1040,
    "type": "theoretical",
    "question": "日志的存活与就绪区别意味着什么？",
    "options": [
      "两者总应 error 级别记录",
      "存活探针是预期噪声；就绪失败值得可告警的 error 日志",
      "健康端点永不可记录",
      "就绪日志完全代替度量"
    ],
    "correctIndex": 1,
    "explanation": "分离探针流量与真正的依赖失败可使告警聚焦可行动事件。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 1041,
    "type": "theoretical",
    "question": "Node 服务器配置适用什么纵深防御原则？",
    "options": [
      "一个强密码在任何地方都足够",
      "安全只属网络边缘",
      "多层（TLS、验证、最小权限、头），使一层失败不导致全面攻陷",
      "应用小则依赖无需审计"
    ],
    "correctIndex": 2,
    "explanation": "纵深防御假定单个控制会失效，叠加传输、输入和运行时保护。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 1042,
    "type": "theoretical",
    "question": "npm audit 签名/溯源生态有助于验证什么？",
    "options": [
      "应用存储的用户密码",
      "TLS 证书过期日期",
      "HTTP 响应头正确性",
      "发布包确由声称发布者从声称源构建"
    ],
    "correctIndex": 3,
    "explanation": "溯源证明把制品绑定到 CI 身份，提高抵御账户接管发布攻击的门槛。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "npm"
    ]
  },
  {
    "id": 1043,
    "type": "theoretical",
    "question": "为什么以最小权限（非 root 用户）运行 Node 服务器？",
    "options": [
      "攻陷后缺少全局持久与横向移动的权力",
      "root 用户不能读环境变量",
      "非 root 总提升性能",
      "权限仅由子进程继承"
    ],
    "correctIndex": 0,
    "explanation": "丢弃权限把入侵限制在应用账户，是基础容器实践。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 1044,
    "type": "theoretical",
    "question": "参数化查询在数据库 Node 应用中防止什么？",
    "options": [
      "大表导致的慢查询计划",
      "值被绑为数据而非解析作 SQL 的 SQL 注入",
      "连接池耗尽",
      "外键缺索引"
    ],
    "correctIndex": 1,
    "explanation": "占位符使用户输入远离 SQL 语法，一致使用时消除经典注入类。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 1045,
    "type": "theoretical",
    "question": "Content-Security-Policy 等安全响应头缓解什么？",
    "options": [
      "服务器 CPU 耗尽",
      "TLS 握手失败",
      "浏览器端对已注入脚本和资源滥用的利用",
      "数据库死锁"
    ],
    "correctIndex": 2,
    "explanation": "CSP 限制脚本来源，即使注入溜过输出编码，也可降低 XSS 影响。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "http"
    ]
  },
  {
    "id": 1046,
    "type": "theoretical",
    "question": "限流对公共 Node API 防护什么？",
    "options": [
      "TLS 证书过期",
      "DNS 解析慢",
      "堆碎片",
      "滥用客户端的凭证填充、抓取与资源耗尽"
    ],
    "correctIndex": 3,
    "explanation": "每 IP 或每账户的上限可减缓自动攻击并限成本，与响应体大小上限互补。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "http"
    ]
  },
  {
    "id": 1047,
    "type": "theoretical",
    "question": "为什么应固定与审查依赖，而非盲目安装最新版？",
    "options": [
      "供应链是安装与运行时的代码执行；锁文件与审计控制爆炸半径",
      "最新版总是恶意的",
      "锁文件防所有漏洞",
      "审计代替更新的需要"
    ],
    "correctIndex": 0,
    "explanation": "每个依赖都是可信代码，因此可复现安装加咨询监控使这种信任明确化。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "npm"
    ]
  },
  {
    "id": 1048,
    "type": "theoretical",
    "question": "验证并限制请求体大小防止什么？",
    "options": [
      "TLS 重新协商攻击",
      "超大或深度嵌套载荷导致的内存耗尽与解析滥用",
      "浏览器 Cookie 投掷",
      "仅 TCP 层的慢速洛里斯"
    ],
    "correctIndex": 1,
    "explanation": "明确上限在缓冲和解析消耗无界资源前早期拒绝超大响应体。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "http"
    ]
  },
  {
    "id": 1049,
    "type": "theoretical",
    "question": "--experimental-permission（Node 权限模型）如何帮助安全工作进程？",
    "options": [
      "它加密事件循环",
      "它取代 TLS 证书检查",
      "除非显式授权，否则限制每进程的文件系统与子进程访问",
      "它禁用垃圾回收暂停"
    ],
    "correctIndex": 2,
    "explanation": "以正确标志与允许列表启动时，权限模型在 Node 内实施最小权限。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "process"
    ]
  },
  {
    "id": 1050,
    "type": "theoretical",
    "question": "为什么定期轮换秘密与数据库凭证？",
    "options": [
      "轮换改进查询性能",
      "旧秘密在 TLS 中反正失效",
      "轮换取代密码哈希",
      "它限制泄漏后的暴露窗口，并可撤销已攻陷材料"
    ],
    "correctIndex": 3,
    "explanation": "轮换假定最终泄漏；短命或定期更换的凭证可限制攻击者潜伏时间。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "deployment"
    ]
  },
  {
    "id": 1051,
    "type": "theoretical",
    "question": "Node 部署中 dev/prod 分离主要关乎什么？",
    "options": [
      "笔记本与生产间的不同环境设置、依赖与冗余度",
      "并行维护的两套代码库",
      "生产必须运行不同语言运行时",
      "开发代码晋升前从不测试"
    ],
    "correctIndex": 0,
    "explanation": "同一制品到处运行；环境变量、NODE_ENV 分支与省略的 devDependencies 按阶段塑造行为。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1052,
    "type": "theoretical",
    "question": "为什么生产镜像以 npm ci --omit=dev 安装？",
    "options": [
      "开发依赖运行时会破坏生产模块",
      "开发工具被排除，缩小攻击面与镜像体积，同时保持锁文件保真",
      "生产禁止锁文件",
      "省略的包运行时按需下载"
    ],
    "correctIndex": 1,
    "explanation": "生产安装只发运行时依赖，从锁文件可复现，一次构建、原样晋升。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "npm"
    ]
  },
  {
    "id": 1053,
    "type": "theoretical",
    "question": "容器入口点的优雅 SIGTERM 处理需关闭什么？",
    "options": [
      "只处理进程标题",
      "容器运行时本身",
      "先 HTTP 监听器，再连接池和文件，然后退出",
      "所有环境变量"
    ],
    "correctIndex": 2,
    "explanation": "有序关停在编排宽限期内停止新流量、排空在途请求、释放资源并退出。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1054,
    "type": "theoretical",
    "question": "为什么以 node 作 PID 1 运行容器要小心？",
    "options": [
      "PID 1 不能开套接字",
      "容器完全禁止信号处理",
      "Node 按设计拒绝作 PID 1",
      "PID 1 须回收僵尸并转发信号，否则子进程滞留且关闭挂起"
    ],
    "correctIndex": 3,
    "explanation": "init 语义要紧：信号转发与僵尸回收需要正确处理或微型 init 垫片。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1055,
    "type": "theoretical",
    "question": "存活与就绪探针向编排器信号什么？",
    "options": [
      "存活：卡住则重启；就绪：依赖可用时才路由流量",
      "两者相同地重启容器",
      "平台只实现就绪探针",
      "探针取代应用日志"
    ],
    "correctIndex": 0,
    "explanation": "分离存活与就绪可防止依赖中断时重启循环，同时死进程可恢复。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1056,
    "type": "theoretical",
    "question": "为什么容器中显式设 --max-old-space-size？",
    "options": [
      "安全地把堆增至物理内存以上",
      "使 V8 堆上限与容器内存对齐，让 GC 在 OOM 杀死前响应",
      "禁用垃圾回收",
      "使套接字更快"
    ],
    "correctIndex": 1,
    "explanation": "把堆上限与 cgroup 内存匹配可让 GC 主动工作，而不是内核直接杀进程。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "memory-management"
    ]
  },
  {
    "id": 1057,
    "type": "theoretical",
    "question": "Node 发布的不变基础设施建议是什么？",
    "options": [
      "SSH 登录并修补运行中服务器",
      "每环境不同地重装依赖",
      "构建一次制品，把相同镜像贯穿各环境晋升",
      "仅为热修复直接编辑生产文件"
    ],
    "correctIndex": 2,
    "explanation": "晋升同一经测制品可消除环境漂移，这是“在我机上能跑”失败的根源。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1058,
    "type": "theoretical",
    "question": "NODE_ENV=production 常见在框架中切换什么？",
    "options": [
      "模块系统切换为 CommonJS",
      "数据库驱动切换内存模式",
      "默认关闭 TLS 验证",
      "压缩资源、缓存模板与警告级别日志冗余"
    ],
    "correctIndex": 3,
    "explanation": "生产模式在许多库中以速度与安静换可调试性，因此部署须有意设置。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1059,
    "type": "theoretical",
    "question": "扩展部署中为什么要把会话/状态外置到单个 Node 进程之外？",
    "options": [
      "任意实例须能服务任意请求；进程内状态多副本时会坏",
      "外部存储总是更快",
      "进程不能安全持有状态",
      "无状态性禁止数据库"
    ],
    "correctIndex": 0,
    "explanation": "水平扩展需要共享存储或粘性路由；保留每进程会话内存会于部署时静默丢用户。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "cluster"
    ]
  },
  {
    "id": 1060,
    "type": "theoretical",
    "question": "十二要素式启动命令确保什么？",
    "options": [
      "脚本对运维隐藏",
      "一个声明的进程类型跨提供方相同地启动应用",
      "无需配置应用自动扩展",
      "无论锁文件每次启动都装依赖"
    ],
    "correctIndex": 1,
    "explanation": "单一可复现启动命令（常为 npm start 或 node server.js）是平台依赖的运行契约。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "npm"
    ]
  },
  {
    "id": 1061,
    "type": "theoretical",
    "question": "V8 世代（年轻/老年）对垃圾回收策略意味着什么？",
    "options": [
      "所有对象在同一堆空间平等对待",
      "年轻对象永不被回收",
      "多数对象早死，因此频繁年轻 GC 便宜；幸存者晋升老年世代",
      "世代仅适用于 Buffer"
    ],
    "correctIndex": 2,
    "explanation": "世代 GC 利用短命分配模式，频繁 scavenging 新空间，很少对老年空间做大回收。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1062,
    "type": "theoretical",
    "question": "计为外部内存的 ArrayBuffer 后备存储代表什么？",
    "options": [
      "排除 GC 记账的不朽对象",
      "OS 管理的磁盘缓存",
      "V8 二进制的代码页",
      "Buffer 与类型化数组持有的堆外字节，在 JS 堆外跟踪"
    ],
    "correctIndex": 3,
    "explanation": "外部内存（Buffer、ArrayBuffer）即使活在 V8 堆外，仍会通过上限对 RSS 和 GC 施压。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "buffers"
    ]
  },
  {
    "id": 1063,
    "type": "theoretical",
    "question": "什么模式会造成经典闭包保留泄漏？",
    "options": [
      "长寿发射器或缓存保留闭包包围大量每请求对象的回调",
      "用 Object.freeze 冻结对象",
      "为每对象元数据用 WeakMap",
      "正常完成的短命计时器"
    ],
    "correctIndex": 0,
    "explanation": "被保留的监听器和缓存会固定其闭包及捕获的一切，因此生命周期必须与数据生命周期匹配。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "event-emitter"
    ]
  },
  {
    "id": 1064,
    "type": "theoretical",
    "question": "--expose-gc 启用什么，为什么服务器通常不鼓励手工 gc()？",
    "options": [
      "每请求自动堆快照",
      "全局 gc 句柄；强制 GC 可能不可预测地暂停循环，而非让启发式工作",
      "禁用所有垃圾回收",
      "翻倍默认堆上限"
    ],
    "correctIndex": 1,
    "explanation": "手工回收是诊断工具，生产调优属于堆大小与分配纪律。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 1065,
    "type": "theoretical",
    "question": "泄漏追查中堆快照比较揭示什么？",
    "options": [
      "每函数的 CPU 热点",
      "每套接字的网络载荷",
      "快照间增长的对象类/计数及其保留路径",
      "签发的 TLS 会话票"
    ],
    "correctIndex": 2,
    "explanation": "快照差异隔离累积类型与最短保留路径，把原始增长转为可操作引用。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 1066,
    "type": "theoretical",
    "question": "为什么无界内存缓存会成为泄漏？",
    "options": [
      "缓存被 GC 存到磁盘",
      "Map 自动删除旧键",
      "缓存键固定事件循环",
      "条目累积不驱逐直至 RSS 撞容器上限"
    ],
    "correctIndex": 3,
    "explanation": "带 TTL 或 LRU 驱逐的有界缓存以命中率换可预测内存天花板。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1067,
    "type": "theoretical",
    "question": "WeakRef 允许强引用做不到的什么？",
    "options": [
      "引用对象而不阻止其回收；deref() 以后可能返 undefined",
      "显式跨 GC 保活对象",
      "按引用序列化对象",
      "安全地修改已回收对象"
    ],
    "correctIndex": 0,
    "explanation": "WeakRef 支持压力下消失的缓存，并用 FinalizationRegistry 在目标死亡时清理。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1068,
    "type": "theoretical",
    "question": "process.memoryUsage().external 包含什么？",
    "options": [
      "仅代码段字节",
      "JS 对象之外的内存，尤其是 ArrayBuffer 与 Buffer",
      "内核套接字缓冲",
      "环境变量存储"
    ],
    "correctIndex": 1,
    "explanation": "外部记账解释了二进制数据主导工作集时 heapUsed 漏掉的 RSS 增长。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 1069,
    "type": "theoretical",
    "question": "为什么从大缓冲区切片的长寿字符串会保留额外内存？",
    "options": [
      "字符串总是复制进堆",
      "切片字符串存到磁盘",
      "若保留视图，切片可能固定其父 ArrayBuffer 后备存储",
      "保留仅适用于超 8 KiB 池的 Buffer"
    ],
    "correctIndex": 2,
    "explanation": "子数组视图共享后备存储；保留小切片可能固定整个大分配存活。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "buffers"
    ]
  },
  {
    "id": 1070,
    "type": "theoretical",
    "question": "容器 OOM 杀死后的通常正确第一应对是什么？",
    "options": [
      "反复翻倍内存上限",
      "禁用垃圾回收标志",
      "把所有数据搬入全局求快",
      "先检查堆/外部增长与保留，再盲目提高上限"
    ],
    "correctIndex": 3,
    "explanation": "不修复保留地提高上限只会延迟 OOM；快照与度量可识别累积对象。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "deployment"
    ]
  },
  {
    "id": 1071,
    "type": "theoretical",
    "question": "performance.eventLoopUtilization() 报告什么？",
    "options": [
      "进程启动或上次调用以来事件循环忙碌与空闲的时间占比",
      "整个主机的 CPU 百分比",
      "每秒 GC 暂停次数",
      "挂起 Promise 数"
    ],
    "correctIndex": 0,
    "explanation": "ELU 接近 1.0 表示循环饱和、不能及时接受新工作，是服务器关键饱和度量。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1072,
    "type": "theoretical",
    "question": "monitorEventLoopDelay 直方图的百分位方法（percentile(99)）估计什么？",
    "options": [
      "HTTP 处理函数的平均请求延迟",
      "负载下以纳秒计的第 99 百分位事件循环延迟",
      "堆占用百分位",
      "DNS 查询时长"
    ],
    "correctIndex": 1,
    "explanation": "尾部百分位暴露平均值隐藏的停滞，可指导是循环阻塞还是 GC 暂停主导延迟。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1073,
    "type": "theoretical",
    "question": "User Timing API 中 performance.mark 代表什么？",
    "options": [
      "调试器的断点",
      "GC 大小世代标记",
      "性能时间线中的命名时间戳条目",
      "套接字连接标识符"
    ],
    "correctIndex": 2,
    "explanation": "标记给时刻贴标签；标记间度量量化解析、查询和渲染等阶段。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1074,
    "type": "theoretical",
    "question": "PerformanceObserver 使轮询 getEntries 做不到的什么成为可能？",
    "options": [
      "自动优化慢函数",
      "标记时捕获堆快照",
      "跨阶段取消计时器",
      "新性能条目记录到时异步通知"
    ],
    "correctIndex": 3,
    "explanation": "观察者随发生流式 longtask、mark 和资源条目，适合度量管线。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1075,
    "type": "theoretical",
    "question": "timerify 为被包装函数增加什么？",
    "options": [
      "每次调用在性能时间线中记录时长条目",
      "自动备忘结果",
      "在工作线程运行该函数",
      "把回调转 Promise"
    ],
    "correctIndex": 0,
    "explanation": "timerify 以 User Timing 条目为函数插桩，无需手工 mark 配对即可在剖析中暴露热点。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1076,
    "type": "theoretical",
    "question": "performance.timeOrigin 代表什么？",
    "options": [
      "曾记录的第一标记时间戳",
      "性能时间线开始的纪元时间戳",
      "OS 的服务器启动时间",
      "进程退出时的 Date.now()"
    ],
    "correctIndex": 1,
    "explanation": "把 timeOrigin 加到时间线值可把相对 performance.now() 读数转墙钟纪元。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "process"
    ]
  },
  {
    "id": 1077,
    "type": "theoretical",
    "question": "为什么时长测度应使用 performance.now() 而非 Date.now()？",
    "options": [
      "Date.now 在 Node 返回纳秒",
      "performance.now 跨进程同步",
      "performance.now 单调高分辨率，免时钟调整影响",
      "Date.now 在 Node 20 已弃用"
    ],
    "correctIndex": 2,
    "explanation": "即使 NTP 在测度中途调整墙钟，单调时钟也能给出可信经过区间。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1078,
    "type": "theoretical",
    "question": "node:perf_hooks 常量集暴露什么？",
    "options": [
      "默认堆大小建议",
      "HTTP 状态码含义",
      "支持字符编码列表",
      "事件循环利用率与条目类型的数字常量"
    ],
    "correctIndex": 3,
    "explanation": "常量为插桩命名内部代码，避免性能工具中的魔术数。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1079,
    "type": "theoretical",
    "question": "longtask 性能条目表示什么？",
    "options": [
      "超过报告阈值阻塞主线程的连续任务",
      "长的 HTTP 请求体上传",
      "超内存配额的工作线程",
      "慢 DNS 解析链"
    ],
    "correctIndex": 0,
    "explanation": "长任务条目精确定位延迟计时器与交互性的同步瓶颈。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1080,
    "type": "theoretical",
    "question": "优化前应如何解读微基准结果？",
    "options": [
      "微基准总精确预测生产延迟",
      "它们在隔离比较相对成本；端到端剖析确认真正瓶颈",
      "微基准更快保证服务器更快",
      "GC 影响从不在微基准中出现"
    ],
    "correctIndex": 1,
    "explanation": "隔离循环省略 I/O、GC 压力和冷启动影响，因此剖析驱动优化避免过早调优。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "debugging"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(0 ?? 7, 0 || 7, \"\" ?? 7, \"\" || 7);\n```",
    "options": [
      "0 0 7 7",
      "0 7 7 7",
      "0 7  7",
      "7 7 7 7"
    ],
    "correctIndex": 2,
    "explanation": "?? 只在 null/undefined 时继续，因此 0 和 \"\" 能保留，|| 则用 7 替换每个假值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cfg = {};\nconsole.log(cfg?.server?.port ?? 8080);\n```",
    "options": [
      "undefined",
      "TypeError thrown",
      "null",
      "8080"
    ],
    "correctIndex": 3,
    "explanation": "server 缺失时可选链产生 undefined，然后 ?? 提供默认值 8080。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals",
      "error-handling"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { host = \"localhost\", port = 3000 } = { port: 0 };\nconsole.log(host, port);\n```",
    "options": [
      "localhost 0",
      "undefined 0",
      "localhost 3000",
      "localhost undefined"
    ],
    "correctIndex": 0,
    "explanation": "默认值只在 undefined 时生效；缺 host 用 localhost，但 port 0 存在因此默认值被忽略。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst a = { n: { v: 1 } };\nconst b = { ...a };\nb.n.v = 9;\nconsole.log(a.n.v, a === b, a.n === b.n);\n```",
    "options": [
      "1 true false",
      "9 false true",
      "1 false false",
      "9 false false"
    ],
    "correctIndex": 1,
    "explanation": "展开只复制最上层；两个对象共享嵌套 n，因此改 b.n.v 也改变 a，但 a !== b。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nfunction f(x = 5) { return x; }\nconsole.log(f(), f(undefined), f(null));\n```",
    "options": [
      "5 undefined null",
      "undefined undefined null",
      "5 5 null",
      "5 5 undefined"
    ],
    "correctIndex": 2,
    "explanation": "默认值在参数省略或显式 undefined 时触发，但 null 原样传递。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst m = new Map();\nm.set({}, \"obj\").set(\"k\", 2);\nconsole.log(m.get(\"k\"), m.size);\n```",
    "options": [
      "2 1",
      "undefined 2",
      "obj 2",
      "2 2"
    ],
    "correctIndex": 3,
    "explanation": "Map 键可以是对象；size 统计两条目，字符串键 k 取回 2。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet total = 0;\nfor (const v of [0, \"\", 1]) { if (v) total += 1; }\nconsole.log(total);\n```",
    "options": [
      "1",
      "3",
      "2",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "0 和 \"\" 中只有 1 是真值；计数器恰好增一次。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst obj = { count: 1 };\nfunction inc(o) { o.count += 1; }\ninc(obj);\nconsole.log(obj.count);\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "对象按引用共享传递，因此 inc 内的修改对调用方可见。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet x = 1;\n{ let x = 2; console.log(x); }\nconsole.log(x);\n```",
    "options": [
      "2 2",
      "1 1",
      "2 1",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "内层 let 在块内遮蔽外层；离开块后恢复外层 x 的可见性。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst counter = () => { let n = 0; return () => ++n; };\nconst next = counter();\nconsole.log(next(), next(), next());\n```",
    "options": [
      "1 1 1",
      "0 1 2",
      "3 2 1",
      "1 2 3"
    ],
    "correctIndex": 3,
    "explanation": "返回的闭包在多次调用间保留并递增同一个 n 绑定，产生 1、2、3。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals",
      "callbacks"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nPromise.any([ Promise.reject(\"a\"), Promise.resolve(7), Promise.resolve(8) ]).then(v => console.log(v));\n```",
    "options": [
      "7",
      "8",
      "a",
      "[7,8]"
    ],
    "correctIndex": 0,
    "explanation": "Promise.any 以第一个兑现值为兑现；兑现到达后先前的拒绝被忽略。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nPromise.any([ Promise.reject(new Error(\"x\")), Promise.reject(\"y\") ]).catch(e => console.log(e.name, e.errors.length));\n```",
    "options": [
      "Error 1",
      "AggregateError 2",
      "TypeError 0",
      "undefined undefined"
    ],
    "correctIndex": 1,
    "explanation": "所有输入都拒绝，因此 Promise.any 以持有两个原因的 AggregateError 拒绝。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nPromise.resolve(1).then(() => Promise.resolve(2)).then(v => console.log(v));\n```",
    "options": [
      "1",
      "Promise object",
      "2",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "返回 Promise 会使链采纳它，因此第二个处理函数收到 2 而非 Promise 对象。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nconst p = Promise.resolve(\"done\");\np.then(v => console.log(\"first\", v));\np.then(v => console.log(\"second\", v));\nconsole.log(\"sync\");\n```",
    "options": [
      "first done, second done, sync",
      "sync, second done, first done",
      "first done, sync, second done",
      "sync, first done, second done"
    ],
    "correctIndex": 3,
    "explanation": "两个处理函数以附加顺序排为微任务，因此同步代码先记录，然后反应按序运行。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nPromise.resolve(5).finally(() => console.log(\"cleanup\")).then(v => console.log(v));\n```",
    "options": [
      "cleanup, then 5",
      "cleanup only",
      "5, then cleanup",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "finally 无参数运行其回调，然后把原始兑现 5 传递给下一个处理函数。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst p = new Promise((resolve) => { resolve(1); resolve(2); });\np.then(v => console.log(v));\n```",
    "options": [
      "2",
      "1",
      "Both 1 and 2",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "第一次 resolve 使 Promise 决断；第二次因决断不可逆而被忽略。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nPromise.resolve(Promise.resolve(9)).then(v => console.log(v, typeof v));\n```",
    "options": [
      "[object Promise] object",
      "undefined undefined",
      "9 number",
      "9 object"
    ],
    "correctIndex": 2,
    "explanation": "Promise.resolve 采纳内层 Promise 并以 9 本身兑现，而非嵌套的 Promise 对象。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nPromise.reject(new Error(\"boom\"))\n  .catch(() => 42)\n  .then(v => console.log(v));\n```",
    "options": [
      "boom",
      "undefined",
      "Error object",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "catch 处理函数返回 42 恢复，因此该链以 42 兑现给下一个处理函数。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nPromise.all([Promise.resolve(1), 2, Promise.resolve(3)]).then(v => console.log(v.join(\",\")));\n```",
    "options": [
      "1,2,3",
      "1,3",
      "Promise",
      "TypeError shebang"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all 把普通值包装为已兑现 Promise，在结果数组中保留输入顺序。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nconsole.log(\"1\");\nPromise.resolve().then(() => console.log(\"2\"));\nconsole.log(\"3\");\n```",
    "options": [
      "1 2 3",
      "1 3 2",
      "2 1 3",
      "3 2 1"
    ],
    "correctIndex": 1,
    "explanation": "then 回调是微任务，因此两个同步日志（1 和 3）都在微任务运行前打印。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "event-loop"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nasync function f() { console.log(\"a\"); await 1; console.log(\"b\"); }\nf();\nconsole.log(\"c\");\n```",
    "options": [
      "a b c",
      "c a b",
      "a c b",
      "b a c"
    ],
    "correctIndex": 2,
    "explanation": "f 同步运行到 await，记录 c，然后作为微任务恢复记录 b。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "在 ES 模块中使用顶层 await 时，下述代码打印什么？\n\n```\nconst v = await Promise.resolve(21 * 2);\nconsole.log(v);\n```",
    "options": [
      "undefined",
      "Promise",
      "TypeError",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "ESM 顶层 await 暂停模块求值直至 Promise 以 42 兑现。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "es-modules"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nasync function f() { try { return await Promise.reject(new Error(\"nope\")); } catch (e) { return e.message; } }\nf().then(v => console.log(v));\n```",
    "options": [
      "nope",
      "undefined",
      "Error: nope",
      "unhandled rejection"
    ],
    "correctIndex": 0,
    "explanation": "try 内 return await 把拒绝路由进 catch，catch 返回消息作为兑现值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nasync function f() { return 1; }\nconsole.log(typeof f().then);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "number"
    ],
    "correctIndex": 1,
    "explanation": "async 函数总是返回 Promise，其 then 属性是函数。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "哪段代码并发而非顺序启动两个独立延迟？\n\n```\nconst wait = (ms) => new Promise(r => setTimeout(r, ms));\n// A: await wait(20); await wait(20);\n// B: await Promise.all([wait(20), wait(20)]);\n```",
    "options": [
      "A only",
      "Neither, both are sequential",
      "B only",
      "Both are concurrent"
    ],
    "correctIndex": 2,
    "explanation": "先创建两个 Promise 使计时器重叠，而顺序 await 则相加延迟。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nasync function f() { const v = await { then(res) { res(8); } }; return v; }\nf().then(console.log);\n```",
    "options": [
      "undefined",
      "thenable object",
      "TypeError",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "await 通过调用 then 方法同化 thenable，因此自定义 thenable 以 8 兑现。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "在任何 await 兑现前仅调用 async 函数时打印什么？\n\n```\nasync function f() { console.log(\"start\"); await Promise.resolve(); console.log(\"end\"); }\nconst p = f();\nconsole.log(\"called\");\n```",
    "options": [
      "start, called, end",
      "start, end, called",
      "called, start, end",
      "end, start, called"
    ],
    "correctIndex": 0,
    "explanation": "第一个 await 前的代码同步运行（start），调用方继续（called），恢复后的函数记录 end。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nasync function f() { return await 5; }\nf().then(v => console.log(v + 1));\n```",
    "options": [
      "5",
      "6",
      "Promise",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "await 普通值会将其包装为兑现，因此 f 以 5 兑现，处理函数打印 6。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nasync function f() { console.log(\"sync throw\"); throw \"bad\"; }\nf().catch(e => console.log(e));\n```",
    "options": [
      "Throws synchronously at call site",
      "sync throw only, unhandled",
      "sync throw, then bad as rejection",
      "Nothing is printed"
    ],
    "correctIndex": 2,
    "explanation": "日志同步运行，然后抛错变为返回 Promise 的拒绝，由 catch 捕获。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nasync function f() { await new Promise(() => {}); return 1; }\nlet done = false;\nf().then(() => { done = true; });\nconsole.log(done);\n```",
    "options": [
      "true",
      "TypeError",
      "1",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "内层 Promise 永不决断，因此 f 保持挂起，调用后同步 done 仍为 false。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet calls = 0;\nfunction once(fn) { return (...a) => { if (calls++ === 0) fn(...a); }; }\nconst done = once(v => console.log(v));\ndone(1); done(2);\n```",
    "options": [
      "1 only",
      "1 and 2",
      "2 only",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "守卫每次调用递增 calls，但只转发第一次，防止重复完成。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nfunction load(cb) { setImmediate(() => cb(null, \"data\")); }\nload((err, data) => console.log(err, data));\nconsole.log(\"sync\");\n```",
    "options": [
      "data, sync",
      "sync, then null data",
      "null data only",
      "Throws TypeError"
    ],
    "correctIndex": 1,
    "explanation": "延迟回调在同步代码后的 check 阶段运行，收到 null 错误和 data。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst out = [];\nfor (const n of [1, 2, 3]) { out.push(n * 10); }\nconsole.log(out.join(\"-\"));\n```",
    "options": [
      "1-2-3",
      "undefined",
      "10-20-30",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "循环同步推入变换值；结果不涉及异步回调。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nfunction read(cb) { cb(null, 40 + 2); }\nread((err, v) => { if (err) throw err; console.log(v); });\n```",
    "options": [
      "40",
      "undefined",
      "null",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "错误优先回调收到 null（假值），因此处理函数继续记录结果 42。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nasync function work(cb) { cb(null, await Promise.resolve(5)); }\nwork((e, v) => console.log(v));\n```",
    "options": [
      "5 after a microtask",
      "5 immediately synchronously",
      "undefined",
      "Promise object"
    ],
    "correctIndex": 0,
    "explanation": "await 先暂停 work，因此收到 5 的回调在以后的微任务运行，而非同步。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst seen = [];\n[1, 2].forEach(async (n) => { seen.push(n); });\nconsole.log(seen.length);\n```",
    "options": [
      "0, promises pending forever",
      "2",
      "1",
      "TypeError from forEach"
    ],
    "correctIndex": 1,
    "explanation": "forEach 同步调用 async 回调直至其第一 await（此处 push 前没有），因此两次 push 已发生；返回的 Promise 被忽略。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nfunction risky(cb) { try { cb(new Error(\"x\")); } catch (e) { console.log(\"caught-sync\"); } }\nrisky((err) => { console.log(err.message); });\n```",
    "options": [
      "caught-sync only",
      "x, then nothing",
      "x only",
      "TypeError propagates"
    ],
    "correctIndex": 2,
    "explanation": "回调在 risky 内同步运行，打印 x 且不抛错，因此 catch 永不触发。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { promisify } = require(\"node:util\");\nfunction twice(n, cb) { cb(null, n * 2); }\npromisify(twice)(21).then(v => console.log(v));\n```",
    "options": [
      "21",
      "Promise",
      "undefined",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "promisify 将错误优先回调 API 转为以回调结果兑现的 Promise。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "promises",
      "util"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nfunction defer(cb) { queueMicrotask(() => cb(null, \"later\")); }\ndefer((e, v) => console.log(v));\nconsole.log(\"now\");\n```",
    "options": [
      "now, later",
      "later, now",
      "now only",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "queueMicrotask 在同步代码后安排回调，因此 \"now\" 先于 \"later\" 打印。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet n = 0;\nfunction step(cb) { n += 1; if (n < 3) step(cb); else cb(null, n); }\nstep((e, v) => console.log(v));\n```",
    "options": [
      "1",
      "3",
      "2",
      "cb called three times"
    ],
    "correctIndex": 1,
    "explanation": "递归直至 n 达到 3，然后延续以最终计数触发一次。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\ntry { throw new RangeError(\"too far\"); } catch (e) { console.log(e instanceof RangeError, e.name); }\n```",
    "options": [
      "false RangeError",
      "true Error",
      "true RangeError",
      "false undefined"
    ],
    "correctIndex": 2,
    "explanation": "RangeError 实例通过 instanceof RangeError，并通过 .name 报告其类名。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst root = new Error(\"root\");\nconst err = new Error(\"wrap\", { cause: root });\nconsole.log(err.cause === root, err.cause.message);\n```",
    "options": [
      "false root",
      "true wrap",
      "undefined root",
      "true root"
    ],
    "correctIndex": 3,
    "explanation": "cause 选项存储底层错误对象，可经 err.cause 检查。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nfunction f() { try { return \"try\"; } catch (e) { return \"catch\"; } finally { console.log(\"fin\"); } }\nconsole.log(f());\n```",
    "options": [
      "fin, then try",
      "fin only",
      "try only",
      "try, then fin"
    ],
    "correctIndex": 0,
    "explanation": "finally 在退出途中运行（记录 fin），但不覆写 try 的返回值，因此 f 之后返回 \"try\"。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\ntry { throw \"plain\"; } catch (e) { console.log(typeof e, e); }\n```",
    "options": [
      "object Error",
      "string plain",
      "undefined plain",
      "function plain"
    ],
    "correctIndex": 1,
    "explanation": "抛出的原始值原样到达 catch；处理函数不能假定 Error 属性存在。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nimport fs from \"node:fs\";\ntry { fs.readFileSync(\"/no/such/dir-xyz/file\", \"utf8\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "EACCES",
      "SyntaxError",
      "ENOENT",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "缺失路径产生系统错误，其稳定 .code（ENOENT）是程序化分支信号。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "fs"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nclass MyError extends Error { constructor(m) { super(m); this.name = \"MyError\"; } }\nconst e = new MyError(\"bad input\");\nconsole.log(e instanceof Error, e.name, e.message);\n```",
    "options": [
      "false Error bad input",
      "true Error bad input",
      "false MyError undefined",
      "true MyError bad input"
    ],
    "correctIndex": 3,
    "explanation": "用 super(message) 扩展 Error 并设置 name 可产生符合 Error 契约的可识别自定义错误类型。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst o = {};\nError.captureStackTrace(o);\nconsole.log(typeof o.stack, o.stack.length > 0);\n```",
    "options": [
      "string true",
      "undefined false",
      "function false",
      "object true"
    ],
    "correctIndex": 0,
    "explanation": "captureStackTrace 无抛错地给任意对象附加格式化堆栈字符串。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "在严格模式模块代码中运行它会发生什么？\n\n```\nfunction f() { try { return 1; } finally { return 2; } }\nconsole.log(f());\n```",
    "options": [
      "1",
      "2",
      "SyntaxError at parse",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "finally 中的 return 覆写 try 中待定的 return，因此调用方看到 2（常令人意外的边界）。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nasync function f() { await Promise.reject(new Error(\"async-boom\")); }\nf().catch(e => console.log(e.message));\n```",
    "options": [
      "async-boom thrown synchronously",
      "Nothing, unhandled",
      "async-boom via catch",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "awaited 拒绝使 async 函数 Promise 拒绝，调用方用 catch 处理。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "async-await"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet cleaned = false;\ntry { throw new Error(\"x\"); } catch (e) { console.log(\"caught\"); } finally { cleaned = true; }\nconsole.log(cleaned);\n```",
    "options": [
      "false",
      "caught",
      "true then caught",
      "caught then true"
    ],
    "correctIndex": 3,
    "explanation": "catch 先运行，finally 然后设置 cleaned，最终日志在 caught 后打印 true。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.mark(\"a\");\nconst t0 = performance.now();\nperformance.mark(\"b\");\nconsole.log(performance.getEntriesByType(\"mark\").length, t0 >= 0);\n```",
    "options": [
      "2 true",
      "1 true",
      "0 false",
      "2 false"
    ],
    "correctIndex": 0,
    "explanation": "两个标记被记录，performance.now() 返回非负单调时长。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "performance"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "（用 node 普通运行时，无 --inspect）下述代码打印什么？\n\n```\nconsole.trace(\"here\");\n```",
    "options": [
      "Only \"here\" with no stack",
      "A Trace label plus a stack trace to stderr",
      "Throws because no debugger is attached",
      "Nothing at all"
    ],
    "correctIndex": 1,
    "explanation": "console.trace 不论是否附加调试器，总打印消息和堆栈跟踪。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.config.variables.node_prefix !== undefined);\n```",
    "options": [
      "false",
      "TypeError",
      "true on typical official builds",
      "It depends on build prefix being undefined on all builds"
    ],
    "correctIndex": 2,
    "explanation": "官方 Node 构建嵌入配置变量（包括 node_prefix），因此那里为 true，示例了构建内省。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "以 NODE_OPTIONS=--trace-warnings 运行（进程发出警告）时，下述代码打印什么？\n\n```\nprocess.emitWarning(\"careful\", \"MyWarning\");\nconsole.log(\"after\");\n```",
    "options": [
      "Only \"after\"",
      "Process exits with code 1",
      "Warning swallowed silently",
      "Warning text, a stack trace, then \"after\""
    ],
    "correctIndex": 3,
    "explanation": "--trace-warnings 给发出警告加堆栈跟踪，使其来源在输出中可见。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconst d = util.debuglog(\"customsection\");\nconsole.log(typeof d);\n```",
    "options": [
      "function",
      "undefined",
      "object",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "debuglog 总返回可调用记录器；只有 NODE_DEBUG 包含该段时才写。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "util"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet step = 0;\nfunction go() { step += 1; debugger; return step; }\nconsole.log(go());\n```",
    "options": [
      "0 when no inspector attached",
      "1 when no inspector attached (debugger is a no-op)",
      "Pause forever without inspector",
      "Throws ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "无附加调试器时 debugger 语句被忽略，因此 go() 正常返回 1。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof process.report?.getReport);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "number"
    ],
    "correctIndex": 2,
    "explanation": "现代 Node 中 process.report.getReport 存在，用于按需生成诊断报告。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst e = new Error(\"probe\");\nconsole.log(e.stack.split(\"\\n\")[0]);\n```",
    "options": [
      "Just the message text with no Error prefix",
      "undefined",
      "The word \"stack\"",
      "Error: probe"
    ],
    "correctIndex": 3,
    "explanation": "第一行堆栈默认是 \"Error: probe\"（类名加消息）。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "error-handling"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.memoryUsage().heapUsed > 0, process.memoryUsage().rss > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "任何运行的 Node 进程中，堆已用与常驻集测量都是正数。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "memory-management"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nconsole.log(als.getStore());\n```",
    "options": [
      "{} empty object",
      "undefined outside any run",
      "null",
      "The global object"
    ],
    "correctIndex": 1,
    "explanation": "没有活动的 run() 上下文时，getStore() 返回 undefined。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "async-hooks"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(JSON.stringify({ a: 1, b: [2, undefined, () => 3] }));\n```",
    "options": [
      "{\"a\":1,\"b\":[2]}",
      "{\"a\":1}",
      "{\"a\":1,\"b\":[2,null]}",
      "{\"a\":1,\"b\":[2,undefined]}"
    ],
    "correctIndex": 2,
    "explanation": "数组中 undefined 和函数序列化为 null（保留位置），而对象中的函数会被省略。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(JSON.stringify({ when: new Date(0) }));\n```",
    "options": [
      "{\"when\":0}",
      "{\"when\":{}}",
      "Throws TypeError",
      "{\"when\":\"1970-01-01T00:00:00.000Z\"}"
    ],
    "correctIndex": 3,
    "explanation": "Date.prototype.toJSON 使 stringify 为纪元发出 ISO 字符串。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\ntry { JSON.stringify({ n: { self: null } }); const o = {}; o.me = o; JSON.stringify(o); } catch (e) { console.log(e.constructor.name); }\n```",
    "options": [
      "TypeError",
      "SyntaxError",
      "RangeError",
      "No error"
    ],
    "correctIndex": 0,
    "explanation": "循环对象 o.me = o 无法序列化，因此 stringify 抛出 TypeError。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(JSON.stringify({ v: NaN, w: Infinity }, null));\n```",
    "options": [
      "{\"v\":\"NaN\",\"w\":\"Infinity\"}",
      "{\"v\":null,\"w\":null}",
      "Throws",
      "{\"v\":0,\"w\":0}"
    ],
    "correctIndex": 1,
    "explanation": "非有限数序列化为 null，因为 JSON 数必须是有限的。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst o = JSON.parse('{\"a\":1,\"b\":2}', (k, v) => k === \"b\" ? undefined : v);\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":1,\"b\":2}",
      "{\"b\":2}",
      "{\"a\":1}",
      "{}"
    ],
    "correctIndex": 2,
    "explanation": "reviver 返回 undefined 会从已解析结果中删除该属性。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(JSON.stringify({ a: 1, b: 2 }, [\"b\", \"a\"]));\n```",
    "options": [
      "{\"a\":1,\"b\":2}",
      "{\"b\":2}",
      "Throws",
      "{\"b\":2,\"a\":1}"
    ],
    "correctIndex": 3,
    "explanation": "replacer 数组既把 b 和 a 列入白名单，又规定输出顺序为 b 后 a。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(JSON.stringify({ a: 1 }, null, 2));\n```",
    "options": [
      "{\n  \"a\": 1\n} 已美化打印",
      "{\"a\":1} on one line always",
      "null",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "第三个参数 2 每层缩进两空格以美化打印。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst o = { toJSON(key) { return key === \"\" ? { wrapped: 1 } : 2; } };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{}",
      "{\"wrapped\":1}",
      "Throws because toJSON is a function property",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "stringify 在根调用 toJSON(\"\") 并序列化其返回值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\ntry { JSON.stringify(10n); } catch (e) { console.log(e.name); }\n```",
    "options": [
      "SyntaxError",
      "RangeError",
      "TypeError",
      "No error, prints \"10\""
    ],
    "correctIndex": 2,
    "explanation": "JSON 不能表示 BigInt，因此 stringify 抛出 TypeError。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(JSON.parse('{\"x\":1,\"x\":2}').x);\n```",
    "options": [
      "1",
      "Throws SyntaxError",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "重复键不报错；构建对象时后值覆写先值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "在 ES 模块中，下述代码打印什么？\n\n```\nimport { fileURLToPath } from \"node:url\";\nconsole.log(typeof fileURLToPath(import.meta.url));\n```",
    "options": [
      "string",
      "undefined",
      "function",
      "URL object"
    ],
    "correctIndex": 0,
    "explanation": "fileURLToPath 将模块 URL 转为平台路径字符串。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "url"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "下述代码打印什么？（假设 other.mjs 导出 let count = 0 和函数 bump() { count++; }）\n\n```\nimport { count, bump } from \"./other.mjs\";\nbump(); bump();\nconsole.log(count);\n```",
    "options": [
      "0, frozen at import time",
      "2, live binding reflects exporter updates",
      "undefined",
      "TypeError on reassignment"
    ],
    "correctIndex": 1,
    "explanation": "导入绑定是实时视图，因此导出方递增通过导入名可见。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nimport * as ns from \"node:path\";\nconsole.log(typeof ns.join, ns.default === undefined);\n```",
    "options": [
      "undefined true",
      "function true",
      "function false",
      "object false"
    ],
    "correctIndex": 2,
    "explanation": "内置 CommonJS 模块在命名空间上暴露命名属性和 default 导出，因此 ns.default 是 module.exports 对象而非 undefined，ns.join 经互操作命名存在。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof import.meta.dirname);\n```",
    "options": [
      "undefined in Node 20 ESM always",
      "function",
      "Throws ReferenceError in CJS only",
      "string in recent Node ESM"
    ],
    "correctIndex": 3,
    "explanation": "近期 Node 版本在 ESM 中提供 import.meta.dirname 作为模块目录字符串；在 CJS 中 import.meta 本身在上下文上是语法错误。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst m = await import(\"node:os\");\nconsole.log(typeof m.platform, typeof m.default.platform);\n```",
    "options": [
      "function function",
      "function undefined",
      "undefined function",
      "object object"
    ],
    "correctIndex": 0,
    "explanation": "内置模块呈现命名导出加 default，两者都以函数形式暴露 platform。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "os"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "下述代码打印什么？（a.mjs: export const order = []; order.push(\"a\"))）\n\n```\nimport \"./a.mjs\";\nimport { order } from \"./a.mjs\";\nconsole.log(order.join(\",\"));\n```",
    "options": [
      "Empty, side effects imports are lazy",
      "a, module evaluated once on first import",
      "a,a duplicated",
      "Throws duplicate import"
    ],
    "correctIndex": 1,
    "explanation": "副作用导入仍只求值模块一次；后面的命名导入复用同一实例。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(new URL(import.meta.url).protocol);\n```",
    "options": [
      "https:",
      "node:",
      "file:",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "模块 URL 是指向磁盘源文件的 file: URL。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "url"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "哪种导入形式对仅默认导出有效？\n\n```\n// lib.mjs: export default function greet() { return \"hi\"; }\n```",
    "options": [
      "import { greet } from \"./lib.mjs\"",
      "require(\"./lib.mjs\")",
      "import greet, { greet as g } from \"./lib.mjs\"",
      "import greet from \"./lib.mjs\""
    ],
    "correctIndex": 3,
    "explanation": "默认导入不带花括号取任意本地名；命名花括号会查找不存在的命名导出。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst name = \"node:path\";\nconst m = await import(name);\nconsole.log(typeof m.basename);\n```",
    "options": [
      "function",
      "undefined",
      "object",
      "TypeError at parse time"
    ],
    "correctIndex": 0,
    "explanation": "动态 import 接受计算得到的说明符，加载的 node:path 的 basename 是函数。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "此 ESM 代码会如何？\n\n```\nimport { value } from \"./missing.mjs\";\nconsole.log(value);\n```",
    "options": [
      "value is undefined and log runs",
      "Module resolution fails before evaluation with ERR_MODULE_NOT_FOUND",
      "value is null",
      "A warning but code continues"
    ],
    "correctIndex": 1,
    "explanation": "无法解析的静态导入在任何模块代码执行前中止加载。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "node-modules"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "在 CommonJS 文件中，下述代码打印什么？\n\n```\nmodule.exports = { value: 1 };\nexports.extra = 2;\nconsole.log(require.cache[__filename] !== undefined);\n```",
    "options": [
      "false, replaced exports breaks cache",
      "TypeError on exports after replacement",
      "true, module is cached by filename regardless",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "模块在求值细节前按已解析文件名缓存；向孤立的 exports 别名写不影响缓存的 module.exports 值。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "下述代码打印什么？（假设 mod.cjs 设置 exports.a = 1; module.exports = { b: 2 };）\n\n```\nconst m = require(\"./mod.cjs\");\nconsole.log(m.a, m.b);\n```",
    "options": [
      "1 2",
      "1 undefined",
      "undefined undefined",
      "undefined 2"
    ],
    "correctIndex": 3,
    "explanation": "重新赋 module.exports 会丢弃先前 exports 属性，因此只有 b 存活。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst p1 = require(\"node:path\");\ndelete require.cache[require.resolve(\"node:path\")];\nconst p2 = require(\"node:path\");\nconsole.log(p1 === p2);\n```",
    "options": [
      "true, core modules are singletons regardless",
      "false, cache eviction forces reload identity change",
      "Throws on deleting core cache",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "核心模块不是那样可驱逐的普通缓存条目；require 返回同一内置对象。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "在 CommonJS 模块中，下述代码打印什么？\n\n```\nconsole.log(typeof __dirname, typeof __filename, __filename.endsWith(\".js\") || __filename.endsWith(\".cjs\") || __filename.endsWith(\".mjs\"));\n```",
    "options": [
      "undefined undefined false",
      "string string true",
      "object object false",
      "function function true"
    ],
    "correctIndex": 1,
    "explanation": "CJS 包装器为当前文件注入 __dirname 和 __filename 路径字符串。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(require.resolve(\"node:fs\"));\n```",
    "options": [
      "A filesystem path like /usr/lib/node/fs.js",
      "undefined",
      "node:fs",
      "Throws for core modules"
    ],
    "correctIndex": 2,
    "explanation": "require.resolve 对核心模块返回说明符本身。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "下述代码打印什么？（a.cjs require b.cjs，b.cjs 又 require a.cjs 并读 a.loaded）\n\n```\nconst a = require(\"./a.cjs\");\nconsole.log(a.done);\n```",
    "options": [
      "true deterministically for all cycles",
      "Throws circular dependency error",
      "null",
      "undefined during circular load completion states vary, final exports may set done later"
    ],
    "correctIndex": 3,
    "explanation": "循环 require 返回部分填充的导出；done 是否设置取决于环中赋值顺序，因此没有普适的 true。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nexports.fn = function() { return 7; };\nmodule.exports = exports;\nconsole.log(module.exports.fn());\n```",
    "options": [
      "7",
      "undefined",
      "TypeError fn is not a function",
      "exports object"
    ],
    "correctIndex": 0,
    "explanation": "把同一对象赋回 module.exports 可保留其属性，因此 fn() 返回 7。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof module.exports, module.exports === exports);\n```",
    "options": [
      "function false",
      "object true at module top level initially",
      "undefined true",
      "object false"
    ],
    "correctIndex": 1,
    "explanation": "CJS 加载开始时，exports 别名 module.exports（空对象），因此初始身份成立。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fsPath = require.resolve(\"fs\");\nconsole.log(fsPath);\n```",
    "options": [
      "E:/(node install)/fs.js path",
      "node:fs",
      "fs",
      "Throws ERR_INVALID_MODULE_SPECIFIER"
    ],
    "correctIndex": 2,
    "explanation": "不带 node: 前缀的核心说明符同样解析为自身。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nmodule.exports = () => \"callable\";\nconsole.log(typeof require(__filename));\n```",
    "options": [
      "object",
      "string",
      "undefined",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "require 同一文件返回缓存的 module.exports，即当前赋的函数。",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst p = { name: \"app\", private: true, scripts: { start: \"node index.js\" } };\nconsole.log(p.private, p.scripts.start);\n```",
    "options": [
      "true node index.js",
      "undefined node index.js",
      "true undefined",
      "Throws on private as reserved word"
    ],
    "correctIndex": 0,
    "explanation": "private 此处是普通 JSON 键；读取已解析对象字段正常工作。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst pkg = JSON.parse('{\"exports\":{\".\":\"./main.js\",\"./util\":\"./util.js\"}}');\nconsole.log(Object.keys(pkg.exports).join(\",\"));\n```",
    "options": [
      "main.js,util.js",
      ".,./util",
      "exports",
      "Throws on dot key"
    ],
    "correctIndex": 1,
    "explanation": "Object.keys 列出 exports 映射中声明的公共子路径模式原样。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst pkg = JSON.parse('{\"type\":\"module\",\"engines\":{\"node\":\">=20\"}}');\nconsole.log(pkg.type, pkg.engines.node);\n```",
    "options": [
      "undefined >=20",
      "module undefined",
      "module >=20",
      "commonjs >=20"
    ],
    "correctIndex": 2,
    "explanation": "直接自已解析清单读取字段：type 为 module，engines 范围字符串如是。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst pkg = JSON.parse('{\"bin\":{\"mytool\":\"./cli.js\"}}');\nconsole.log(pkg.bin.mytool);\n```",
    "options": [
      "mytool",
      "undefined",
      "[object Object]",
      "./cli.js"
    ],
    "correctIndex": 3,
    "explanation": "bin 映射把命令名指向可执行文件路径。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst pkg = JSON.parse('{\"files\":[\"dist\"],\"sideEffects\":false}');\nconsole.log(pkg.files[0], pkg.sideEffects);\n```",
    "options": [
      "dist false",
      "undefined false",
      "dist undefined",
      "Throws on sideEffects boolean"
    ],
    "correctIndex": 0,
    "explanation": "files 是允许列表数组，sideEffects 是布尔标志，两者都可自已解析 JSON 读取。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst pkg = JSON.parse('{\"dependencies\":{\"left-pad\":\"^1.3.0\"}}');\nconsole.log(pkg.dependencies[\"left-pad\"]); \n```",
    "options": [
      "1.3.0",
      "^1.3.0",
      "undefined",
      "left-pad"
    ],
    "correctIndex": 1,
    "explanation": "依赖值是声明的语义化版本范围，包含脱字符操作符。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "npm"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst pkg = JSON.parse('{\"exports\":{\".\":{\"types\":\"./index.d.ts\",\"import\":\"./index.mjs\",\"require\":\"./index.cjs\"}}}');\nconsole.log(Object.keys(pkg.exports[\".\"]).join(\",\"));\n```",
    "options": [
      "index.d.ts,index.mjs,index.cjs",
      ". only",
      "types,import,require",
      "Throws nested conditional"
    ],
    "correctIndex": 2,
    "explanation": "条件导出嵌套条件名（types、import、require）映射目标文件。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "es-modules"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst pkg = JSON.parse('{\"scripts\":{\"pretest\":\"echo pre\",\"test\":\"node --test\"}}');\nconsole.log(\"pretest\" in pkg.scripts, pkg.scripts.test);\n```",
    "options": [
      "false node --test",
      "true echo pre",
      "SyntaxError",
      "true node --test"
    ],
    "correctIndex": 3,
    "explanation": "pretest 生命周期脚本键与 test 一起存在于 scripts 对象中。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "testing"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "在包 {\"main\":\"lib/index.js\"} 中，无 exports 字段时 require 该包文件夹解析为什么？\n\n```\nconsole.log(require.resolve(\"./pkg\"));\n```",
    "options": [
      "pkg/lib/index.js main entry",
      "pkg/package.json itself",
      "pkg/index.js always",
      "Throws without exports"
    ],
    "correctIndex": 0,
    "explanation": "没有 exports 映射时，main 字段命名 Node 对裸或文件夹 require 加载的入口文件。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "node-modules"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst pkg = JSON.parse('{\"type\":\"commonjs\"}');\nconsole.log(pkg.type === \"module\");\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "显式 commonjs 类型不是 module，因此该包中 .js 文件默认 CommonJS。",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "commonjs"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst semverAllows = (v) => /^1\\./.test(v);\nconsole.log([\"1.2.3\", \"1.9.0\", \"2.0.0\"].filter(semverAllows).join(\",\"));\n```",
    "options": [
      "1.2.3,1.9.0,2.0.0",
      "2.0.0",
      "1.2.3,1.9.0",
      "Empty"
    ],
    "correctIndex": 2,
    "explanation": "这镜像 ^1.2.3 脱字符范围：主版本 1 内次/补丁更新通过，主版本 2 不通过。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log([\"~1.2.3 allows 1.2.9:\", true, \"allows 1.3.0:\", false].join(\" \"));\n```",
    "options": [
      "Allows every 1.x",
      "Exact pin only",
      "Throws",
      "~1.2.3 allows 1.2.9: true allows 1.3.0: false"
    ],
    "correctIndex": 3,
    "explanation": "波浪号范围允许同一 次版本内的补丁级变化，而非次版本升级。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst deps = { dependencies: { a: \"1.0.0\" }, devDependencies: { t: \"2.0.0\" } };\nconsole.log(Object.keys(deps).join(\",\"), deps.devDependencies.t);\n```",
    "options": [
      "dependencies,devDependencies 2.0.0",
      "dependencies 2.0.0",
      "a,t 1.0.0",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "顶层键列出两段，开发依赖范围读作 2.0.0。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(packageJsonNameValid(\"my-pkg\"));\nfunction packageJsonNameValid(n) { return /^[a-z0-9][a-z0-9-_]*$/.test(n); }\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "小写连字符名匹配此处使用的简化 npm 名称模式。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cmd = [\"install\", \"--save-dev\", \"vitest\"].join(\" \");\nconsole.log(cmd);\n```",
    "options": [
      "npm install vitest",
      "undefined",
      "install --save-dev vitest",
      "vitest --save-dev install"
    ],
    "correctIndex": 2,
    "explanation": "用空格连接单词得到 npm install --save-dev vitest 的参数部分。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst scripts = { prestart: \"npm run build\", start: \"node server.js\" };\nconsole.log(Object.keys(scripts).join(\">\"));\n```",
    "options": [
      "start>prestart",
      "build>server.js",
      "Throws",
      "prestart>start"
    ],
    "correctIndex": 3,
    "explanation": "键保持声明顺序：prestart 在 start 前，与 npm run start 的生命周期执行顺序一致。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(\"^0.2.3 allows 0.2.9:\", /^0\\.2\\./.test(\"0.2.9\"), \"allows 0.3.0:\", /^0\\.2\\./.test(\"0.3.0\"));\n```",
    "options": [
      "true, false",
      "true, true",
      "false, false",
      "false, true"
    ],
    "correctIndex": 0,
    "explanation": "1.0 前脱字符固定次版本，因此允许 0.2.9 但不允许 0.3.0。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst audit = [{ severity: \"high\", fixAvailable: true }, { severity: \"low\", fixAvailable: false }];\nconsole.log(audit.filter(v => v.fixAvailable).length);\n```",
    "options": [
      "2",
      "1",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "只有一条咨询报告有可用修复，是 npm audit 呈现的那类分诊。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "security"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log([\"ci\", \"install\"].sort().join(\" \"));\n```",
    "options": [
      "install ci",
      "ciinstall",
      "ci install",
      "Throws on sort"
    ],
    "correctIndex": 2,
    "explanation": "字母排序把 ci 放在 install 前；npm ci 是锁文件确切命令形式。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst files = [\"dist/index.js\", \"src/dev.js\", \"README.md\"];\nconsole.log(files.filter(f => f.startsWith(\"dist/\")).length);\n```",
    "options": [
      "3",
      "2",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "dist 的 files 允许列表只会打包这些路径中的 dist 条目。",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(require.resolve(\"node:path\"), require.resolve(\"path\"));\n```",
    "options": [
      "node:path and path",
      "Both resolve to a filesystem path",
      "Both undefined",
      "Throws for node: prefix"
    ],
    "correctIndex": 0,
    "explanation": "核心模块解析为其自身说明符字符串，保留所用拼写。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof require, typeof import.meta);\n```",
    "options": [
      "function object in ESM",
      "undefined object in ESM",
      "function undefined in CJS",
      "object function"
    ],
    "correctIndex": 1,
    "explanation": "ES 模块中没有 require 全局，而 import.meta 是对象；CommonJS 中正相反。",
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
    "question": "下述代码打印什么？\n\n```\nconst scoped = \"@scope/pkg\";\nconsole.log(scoped.startsWith(\"@\"), scoped.includes(\"/\"));\n```",
    "options": [
      "false false",
      "true false",
      "true true",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "作用域包名以 @ 开头，并包含分隔作用域与包名的斜杠。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "npm"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nimport fs from \"node:fs\";\nconsole.log(fs === (await import(\"node:fs\")).default);\n```",
    "options": [
      "false, separate instances",
      "Throws mixing import styles",
      "undefined comparison",
      "true, same built-in module object"
    ],
    "correctIndex": 3,
    "explanation": "内置模块的默认与动态导入共享同一模块命名空间对象。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "es-modules"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(require(\"node:module\").builtinModules.includes(\"node:fs\"));\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "builtinModules 列出核心说明符，包括 node: 前缀形式。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(require(\"node:module\").builtinModules.includes(\"fs\"));\n```",
    "options": [
      "false, only node: forms are listed",
      "true, both spellings are listed in modern Node",
      "undefined",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "现代 builtinModules 同时包含核心模块的裸拼写和 node: 前缀拼写。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "在 ESM 中下述代码打印什么？\n\n```\nimport { createRequire } from \"node:module\";\nconst require = createRequire(import.meta.url);\nconsole.log(typeof require(\"./helper.cjs\"));\n```",
    "options": [
      "function always",
      "Throws in ESM",
      "Depends on helper.cjs module.exports type",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "createRequire 使能从 ESM 加载 CJS；结果类型就是被 require 模块所导出的类型。",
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
    "question": "下述代码打印什么？\n\n```\nconst m = require(\"node:module\");\nconsole.log(typeof m.createRequire, typeof m.Module);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function undefined",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "node:module 暴露 createRequire 与 CJS 加载器所用 Module 类。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "commonjs"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(require(\"node:path\").posix === require(\"path\").posix);\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws mixing prefixes"
    ],
    "correctIndex": 0,
    "explanation": "node:path 与 path 是同一核心模块，因此其 posix 命名空间是相同对象。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "path"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "当父环境中 NODE_PATH 设为空字符串时（子继承），下述代码打印什么？\n\n```\nconsole.log(typeof process.env.NODE_PATH);\n```",
    "options": [
      "undefined always",
      "string (possibly empty) as inherited",
      "object",
      "number 0"
    ],
    "correctIndex": 1,
    "explanation": "环境值以字符串到达；继承的空 NODE_PATH 是空字符串，而非 undefined。",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "environment-variables"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(globalThis === global, typeof globalThis.setTimeout);\n```",
    "options": [
      "false undefined",
      "true object",
      "true function",
      "false function"
    ],
    "correctIndex": 2,
    "explanation": "globalThis 是同一全局对象，定时器函数复制在其上。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nglobalThis.__quizValue = 41;\nconsole.log(global.__quizValue + 1);\n```",
    "options": [
      "NaN",
      "41",
      "undefined",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "经 globalThis 赋值会存到共享全局对象，可经 global 别名读取。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof Buffer, Buffer.isBuffer(Buffer.from(\"x\")));\n```",
    "options": [
      "function true",
      "object false",
      "undefined false",
      "function false"
    ],
    "correctIndex": 0,
    "explanation": "Buffer 是 Node 全局构造器函数，isBuffer 可识别其实例。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "buffers"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nqueueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "micro, sync",
      "sync, micro",
      "sync only",
      "Throws queueMicrotask missing"
    ],
    "correctIndex": 1,
    "explanation": "微任务在当前同步执行后运行，因此 sync 先记录。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "event-loop"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "在 CommonJS 文件中下述代码打印什么？\n\n```\nconsole.log(typeof __dirname === \"string\" && typeof __filename === \"string\");\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "CJS 包装器将两个路径局部量都提供为字符串。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "commonjs"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst id = setTimeout(() => {}, 1000);\nconsole.log(typeof id, id instanceof Object);\nclearTimeout(id);\n```",
    "options": [
      "number false",
      "string true",
      "undefined false",
      "object true"
    ],
    "correctIndex": 3,
    "explanation": "Node 定时器返回 Timeout 对象，而非浏览器式数字。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "timers"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Object.getPrototypeOf(globalThis) === null);\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "全局对象链中有 Object.prototype（本身是可扩展普通对象），因此原型不是 null。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\ndelete globalThis.__quizValue;\nconsole.log(globalThis.__quizValue);\n```",
    "options": [
      "null",
      "undefined",
      "Throws ReferenceError",
      "\"\" empty string"
    ],
    "correctIndex": 1,
    "explanation": "读取已删全局属性得到 undefined。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof console, typeof process, typeof setImmediate);\n```",
    "options": [
      "function function function",
      "object undefined function",
      "object object function",
      "undefined undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "console 和 process 是全局对象，setImmediate 是全局函数。",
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
    "question": "下述代码打印什么？\n\n```\nconsole.log(globalThis.queueMicrotask === queueMicrotask);\n```",
    "options": [
      "false",
      "undefined",
      "Throws",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "queueMicrotask 是全局对象属性，与裸标识符相同。",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "event-loop"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "以 node app.js alpha beta 运行，下述代码打印什么？\n\n```\nconsole.log(process.argv[0].endsWith(\"node\"), process.argv[2]);\n```",
    "options": [
      "true alpha",
      "false beta",
      "true beta",
      "undefined alpha"
    ],
    "correctIndex": 0,
    "explanation": "argv[0] 是 node 可执行，argv[1] 是 app.js，因此第一个用户参数 alpha 是 argv[2]。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.title = \"quiz-worker\";\nconsole.log(process.title);\n```",
    "options": [
      "node",
      "quiz-worker",
      "undefined",
      "Throws read-only"
    ],
    "correctIndex": 1,
    "explanation": "process.title 可写，并反映赋的进程列表名称。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof process.pid, typeof process.ppid);\n```",
    "options": [
      "string string",
      "number undefined always",
      "number number on POSIX, ppid may be undefined elsewhere",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "pid 处处数值；ppid 在受支持处为数值，在缺失平台为 undefined。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "os"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst start = process.hrtime.bigint();\nlet s = 0; for (let i = 0; i < 1000; i++) s += i;\nconsole.log(typeof (process.hrtime.bigint() - start), s > 0);\n```",
    "options": [
      "number true",
      "undefined true",
      "object true",
      "bigint true"
    ],
    "correctIndex": 3,
    "explanation": "hrtime.bigint 差值是 BigInt 纳秒时长，做工后总至少为零。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "performance"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.platform.length > 0, [\"win32\", \"linux\", \"darwin\"].includes(process.platform) || process.platform.length > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "platform 是非空 OS 字符串；因此析取总为 true。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "os"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nprocess.on(\"beforeExit\", () => console.log(\"beforeExit\"));\nconsole.log(\"main\");\n```",
    "options": [
      "beforeExit, main",
      "main, beforeExit",
      "main only",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "main 同步记录；beforeExit 只在之后循环排空时触发。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "event-loop"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.cwd().length > 0, typeof process.cwd());\n```",
    "options": [
      "false number",
      "true object",
      "true string",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "cwd() 以非空字符串返回当前工作目录。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.execPath.includes(\"node\"), process.argv.length >= 2);\n```",
    "options": [
      "false false",
      "true false always",
      "undefined undefined",
      "true true (when run as a file)"
    ],
    "correctIndex": 3,
    "explanation": "execPath 指向 node 二进制，argv 在作为文件运行时至少含可执行加脚本。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.exitCode = 0;\nconsole.log(process.exitCode);\n```",
    "options": [
      "0",
      "undefined",
      "null",
      "\"0\" string"
    ],
    "correctIndex": 0,
    "explanation": "给 exitCode 赋值存储进程在自然退出时使用的数值代码。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof process.uptime(), process.uptime() >= 0);\n```",
    "options": [
      "string true",
      "number true",
      "bigint false",
      "undefined false"
    ],
    "correctIndex": 1,
    "explanation": "uptime() 以数字返回进程寿命秒数，永不为负。",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.env.QUIZ_PORT = 8080;\nconsole.log(process.env.QUIZ_PORT, typeof process.env.QUIZ_PORT);\n```",
    "options": [
      "8080 number",
      "\"8080\" number",
      "8080 string",
      "undefined object"
    ],
    "correctIndex": 2,
    "explanation": "环境赋值被强制转为字符串，因此存值以 \"8080\" 文本读回。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\ndelete process.env.QUIZ_MISSING;\nconsole.log(process.env.QUIZ_MISSING);\n```",
    "options": [
      "\"\"",
      "null",
      "Throws ReferenceError",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "缺失变量读作 undefined，不同于赋的空字符串。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "以 FEATURE_X=false 运行时，下述代码打印什么？\n\n```\nconsole.log(process.env.FEATURE_X === \"true\", Boolean(process.env.FEATURE_X));\n```",
    "options": [
      "false true",
      "true true",
      "false false",
      "true false"
    ],
    "correctIndex": 0,
    "explanation": "字符串 \"false\" 是真值，因此尽管该标志语义为关，Boolean() 为 true。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.env.EMPTY_QUIZ = \"\";\nconsole.log(process.env.EMPTY_QUIZ === \"\", process.env.EMPTY_QUIZ ?? \"fallback\");\n```",
    "options": [
      "false fallback",
      "true ",
      "true fallback",
      "false undefined"
    ],
    "correctIndex": 1,
    "explanation": "空字符串存在且非空值，因此等式成立，?? 保留空字符串。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.env.NUM = undefined;\nconsole.log(process.env.NUM);\n```",
    "options": [
      "undefined (removed)",
      "null",
      "The string \"undefined\"",
      "\"\""
    ],
    "correctIndex": 2,
    "explanation": "赋 undefined 被强制为字面字符串 \"undefined\"，除非该键被删除。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Number(process.env.QUIZ_MISSING ?? \"41\") + 1);\n```",
    "options": [
      "NaN",
      "41",
      "undefined",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "回退字符串 \"41\" 转 41，加一为 42。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.env.NODE_ENV = \"production\";\nconsole.log(process.env.NODE_ENV === \"production\");\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws read-only env"
    ],
    "correctIndex": 0,
    "explanation": "NODE_ENV 是进程内普通可写环境变量。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(\"PATH\" in process.env, typeof process.env.PATH);\n```",
    "options": [
      "false undefined",
      "true string",
      "true object",
      "Throws when PATH absent"
    ],
    "correctIndex": 1,
    "explanation": "PATH 在普通外壳中由 OS 环境以字符串供给。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "os"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst port = Number(process.env.PORT ?? 3000);\nconsole.log(port > 0);\n```",
    "options": [
      "false",
      "NaN",
      "true",
      "Throws"
    ],
    "correctIndex": 2,
    "explanation": "未设 PORT 时数值回退 3000 生效且为正。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.env.FLAG = \"0\";\nconsole.log(process.env.FLAG === \"0\", Boolean(process.env.FLAG));\n```",
    "options": [
      "false false",
      "true false",
      "false true",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "字符串 \"0\" 与自身相等且是真值，这也是环境标志需显式解析的另一原因。",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(\"%d-%s-%j\", 42, \"x\", { a: 1 });\n```",
    "options": [
      "42-x-{\"a\":1}",
      "42-x-[object Object]",
      "%d-%s-%j 42 x",
      "Throws on %j"
    ],
    "correctIndex": 0,
    "explanation": "%d 格式化数字，%s 格式化字符串，%j 把对象格式化为 JSON。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "json"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.assert(1 === 1, \"same\");\nconsole.assert(1 === 2, \"different\");\nconsole.log(\"continued\");\n```",
    "options": [
      "Exits after assertion",
      "Assertion message for different, then continued",
      "Nothing else",
      "Throws AssertionError"
    ],
    "correctIndex": 1,
    "explanation": "console.assert 不抛错地把失败记录到 stderr，因此执行继续至最后日志。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "assert"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.count(\"jobs\");\nconsole.count(\"jobs\");\nconsole.countReset(\"jobs\");\nconsole.count(\"jobs\");\n```",
    "options": [
      "jobs: 1, jobs: 2, jobs: 3",
      "jobs: 2 only",
      "jobs: 1, jobs: 2, jobs: 1",
      "Warning and no counts"
    ],
    "correctIndex": 2,
    "explanation": "count 每次递增并打印；重置把标签归零，因此下次 count 打印 1。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.dir({ nested: { deep: { value: 9 } } }, { depth: 1 });\n```",
    "options": [
      "Full nested deep object",
      "JSON string",
      "Throws depth option unsupported",
      "Truncated after depth 1 (nested shown, deep as [Object])"
    ],
    "correctIndex": 3,
    "explanation": "console.dir 遵循 util.inspect 深度；depth 1 折叠更深层级。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "util"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "下述代码默认由哪个流接收？\n\n```\nconsole.warn(\"careful\");\n```",
    "options": [
      "stderr",
      "stdout",
      "A log file",
      "Nowhere, warn is silent in Node"
    ],
    "correctIndex": 0,
    "explanation": "console.warn 像 console.error 一样写 stderr，把诊断与 stdout 数据分离。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(\"%o\", { a: 1 });\n```",
    "options": [
      "%o literal",
      "Object inspection of { a: 1 }",
      "Throws unknown placeholder",
      "JSON {\"a\":1}"
    ],
    "correctIndex": 1,
    "explanation": "%o 用 util.inspect 格式化值，显示对象结构。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "util"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.time(\"op\");\nconsole.timeLog(\"op\", \"mid\");\nconsole.timeEnd(\"op\");\n```",
    "options": [
      "Only timeEnd line, timeLog silent",
      "Throws duplicate timer",
      "op: duration with mid data, then op: duration",
      "op: mid only"
    ],
    "correctIndex": 2,
    "explanation": "timeLog 报告到目前为止经过并带额外数据，不结束计时器；timeEnd 然后报告最终时长。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "performance"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.table([{ n: \"a\", v: 1 }, { n: \"b\", v: 2 }]);\n```",
    "options": [
      "Raw JSON array",
      "Nothing without TTY",
      "Throws in non-TTY",
      "A rendered table with index, n and v columns"
    ],
    "correctIndex": 3,
    "explanation": "console.table 把对象数组渲染为终端输出中的对齐列。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(\"a\", \"b\");\n```",
    "options": [
      "a b",
      "ab",
      "a,b",
      "[\"a\",\"b\"]"
    ],
    "correctIndex": 0,
    "explanation": "多个非格式化参数被检查并以空格连接。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.group(\"outer\");\nconsole.log(\"inside\");\nconsole.groupEnd();\nconsole.log(\"outside\");\n```",
    "options": [
      "All lines indented permanently",
      "inside indented, outside unindented",
      "Throws group unsupported",
      "Nothing printed"
    ],
    "correctIndex": 1,
    "explanation": "group 增加缩进，groupEnd 为后续行恢复它。",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { setTimeout: wait } = require(\"node:timers/promises\");\nwait(0, \"done\").then(v => console.log(v));\n```",
    "options": [
      "undefined",
      "Timeout object",
      "done",
      "Throws missing value arg"
    ],
    "correctIndex": 2,
    "explanation": "Promise 计时器在延迟后以所提供值兑现。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nconsole.log(\"start\");\nsetTimeout(() => console.log(\"timer\"), 10);\nconsole.log(\"end\");\n```",
    "options": [
      "start, timer, end",
      "timer, start, end",
      "end, start, timer",
      "start, end, timer"
    ],
    "correctIndex": 3,
    "explanation": "同步日志在计时器回调至少约 10 毫秒后触发前完成。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet n = 0;\nconst t = setInterval(() => { n++; if (n === 3) { clearInterval(t); console.log(n); } }, 1);\n```",
    "options": [
      "3",
      "1",
      "2",
      "Never stops, prints forever"
    ],
    "correctIndex": 0,
    "explanation": "间隔触发三次，在 n===3 记录 3 后自我清除。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 5);\nid.refresh();\nclearTimeout(id);\nconsole.log(\"cleared\");\n```",
    "options": [
      "never fires",
      "cleared only",
      "never, then cleared",
      "Throws refresh on cleared timer"
    ],
    "correctIndex": 1,
    "explanation": "refresh 重新装填计时器，然后 clearTimeout 在其触发前取消，因此只打印 cleared。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst id = setInterval(() => {}, 1000);\nid.unref();\nconsole.log(id.hasRef());\nid.ref();\nconsole.log(id.hasRef());\nclearInterval(id);\n```",
    "options": [
      "true, true",
      "false, false",
      "false, true",
      "Throws hasRef missing"
    ],
    "correctIndex": 2,
    "explanation": "unref 去掉保持引用，ref() 恢复它，由 hasRef() 反映。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nfunction later(v) { console.log(v); }\nsetTimeout(later, 1, \"passed-arg\");\n```",
    "options": [
      "undefined",
      "Throws extra arguments not allowed",
      "Timeout identifier",
      "passed-arg"
    ],
    "correctIndex": 3,
    "explanation": "延迟之后的额外参数在回调运行时转发给它。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "callbacks"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { setTimeout: wait } = require(\"node:timers/promises\");\nconst ac = new AbortController();\nac.abort();\nwait(10, \"x\", { signal: ac.signal }).catch(e => console.log(e.name));\n```",
    "options": [
      "AbortError",
      "x",
      "TimeoutError",
      "No output, hangs"
    ],
    "correctIndex": 0,
    "explanation": "已中止信号以名为 AbortError 的错误拒绝 Promise 计时器。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof setTimeout(() => {}, 1));\n```",
    "options": [
      "number",
      "object (Timeout)",
      "function",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Node 中返回的句柄是 Timeout 对象；此处由进程退出时序内联清除。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "I/O 回调中输出顺序是什么？\n\n```\nrequire(\"node:fs\").readFile(__filename, () => {\n  setTimeout(() => console.log(\"timeout\"), 0);\n  setImmediate(() => console.log(\"immediate\"));\n});\n```",
    "options": [
      "timeout, immediate",
      "Order undefined even here",
      "immediate, timeout",
      "immediate only"
    ],
    "correctIndex": 2,
    "explanation": "从 poll 出发，check 阶段（immediate）在下轮等待 timers 阶段前。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet count = 0;\nfunction tick() { count++; if (count < 3) setTimeout(tick, 1); else console.log(count); }\ntick();\n```",
    "options": [
      "0",
      "1",
      "Runs forever",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "递归超时在上一次后安排下一次，链结束时记录 3。",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "确切输出顺序是什么？\n\n```\nconsole.log(\"a\");\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nsetImmediate(() => console.log(\"imm\"));\n```",
    "options": [
      "a, tick, promise, imm",
      "a, promise, tick, imm",
      "tick, promise, imm, a",
      "a, imm, tick, promise"
    ],
    "correctIndex": 0,
    "explanation": "先同步，然后 nextTick 队列，再 Promise 微任务，最后 check 阶段 immediate。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nsetTimeout(() => console.log(\"t0\"), 0);\nqueueMicrotask(() => console.log(\"micro\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "micro, sync, t0",
      "sync, micro, t0",
      "sync, t0, micro",
      "t0, sync, micro"
    ],
    "correctIndex": 1,
    "explanation": "微任务在同步代码后、timers 宏任务阶段前排空。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "此代码运行时定时器会怎样？\n\n```\nconst end = Date.now() + 50;\nwhile (Date.now() < end) {}\nconsole.log(\"done\");\nsetTimeout(() => console.log(\"timer\"), 0);\n```",
    "options": [
      "Timer fires during the loop concurrently",
      "Timer is cancelled by the loop",
      "Loop blocks, timer callback runs after done log scheduling",
      "Process exits before timer"
    ],
    "correctIndex": 2,
    "explanation": "忙循环占用主线程，因此即使 0 毫秒定时器也须等它让出后才能运行。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nPromise.resolve().then(() => console.log(\"p1\")).then(() => console.log(\"p2\"));\nqueueMicrotask(() => console.log(\"qm\"));\nconsole.log(\"s\");\n```",
    "options": [
      "s, qm, p1, p2",
      "qm, p1, p2, s",
      "s, p1, p2, qm",
      "s, p1, qm, p2"
    ],
    "correctIndex": 3,
    "explanation": "同步后，Promise 反应 p1 先入队，然后 queueMicrotask qm，然后链式 p2 在 p1 后。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "下述代码打印什么（假设读回调运行）？\n\n```\nrequire(\"node:fs\").readFile(__filename, () => {\n  Promise.resolve().then(() => console.log(\"micro\"));\n  setImmediate(() => console.log(\"imm\"));\n  console.log(\"io\");\n});\n```",
    "options": [
      "io, micro, imm",
      "io, imm, micro",
      "micro, io, imm",
      "imm, io, micro"
    ],
    "correctIndex": 0,
    "explanation": "I/O 回调内 io 同步记录，然后微任务排空，最后 check 阶段运行 imm。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet order = [];\norder.push(\"1\");\nprocess.nextTick(() => order.push(\"2\"));\norder.push(\"3\");\nPromise.resolve().then(() => console.log(order.join(\"\")));\n```",
    "options": [
      "132",
      "123",
      "321",
      "13 only (nextTick lost)"
    ],
    "correctIndex": 1,
    "explanation": "同步推入 1 和 3，nextTick 在 Promise 微任务前推入 2，因此 Promise 处理函数看到 123。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "进程无其他工作时打印什么？\n\n```\nconsole.log(\"only\");\n```",
    "options": [
      "only repeated forever",
      "Nothing, loop keeps running",
      "only, then process exits as loop drains",
      "Error no handles"
    ],
    "correctIndex": 2,
    "explanation": "无引用句柄或剩余队列时，同步脚本完成后 Node 退出。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "process"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nsetImmediate(() => console.log(\"imm\"));\nsetTimeout(() => console.log(\"timeout\"), 0);\nconsole.log(\"sync\");\n```",
    "options": [
      "sync, imm, timeout guaranteed",
      "sync, timeout, imm guaranteed",
      "imm, timeout, sync",
      "sync, then order never guaranteed between imm/timeout at top level"
    ],
    "correctIndex": 3,
    "explanation": "从主模块出发，0 毫秒定时器与 immediate 的相对顺序不确定。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nfunction spin() { process.nextTick(spin); }\ntry { spin(); } catch (e) { console.log(\"caught\"); }\nconsole.log(\"unreachable\");\n```",
    "options": [
      "Starves: nextTick recursion keeps the loop from advancing, timers never run",
      "unreachable only, then completes normally",
      "caught then unreachable",
      "Immediate stack overflow"
    ],
    "correctIndex": 0,
    "explanation": "递归 nextTick 无限重排队而不让其他阶段，spin 持续时定时器和 I/O 饿死。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "输出顺序是什么？\n\n```\nconsole.log(\"1\");\nsetImmediate(() => console.log(\"2\"));\nPromise.resolve().then(() => console.log(\"3\"));\n```",
    "options": [
      "1, 2, 3",
      "1, 3, 2",
      "3, 1, 2",
      "2, 3, 1"
    ],
    "correctIndex": 1,
    "explanation": "同步 1，Promise 微任务 3 在 check 阶段 immediate 2 前排空。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof require(\"node:os\").cpus, require(\"node:os\").availableParallelism() > 0);\n```",
    "options": [
      "undefined false",
      "object true",
      "function true",
      "function 0"
    ],
    "correctIndex": 2,
    "explanation": "cpus 是函数，可用并行度为正核心数。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "os"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.env.UV_THREADPOOL_SIZE ?? \"default\");\n```",
    "options": [
      "Always \"4\"",
      "Throws reading env",
      "undefined number",
      "default when unset (value chosen internally)"
    ],
    "correctIndex": 3,
    "explanation": "线程池环境变量仅在显式设置时存在；否则 libuv 内部选默认大小。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "environment-variables"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(__filename, (err) => console.log(err === null));\n```",
    "options": [
      "true (successful async read via pool)",
      "false",
      "Throws synchronous",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "读当前文件在 libuv 线程池成功，报告 null 错误。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "fs"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "哪段代码阻塞主线程（libuv 线程池帮不上）？\n\n```\n// A: let s=0; for (let i=0;i<1e8;i++) s+=i;\n// B: fs.readFile(big, () => {});\n```",
    "options": [
      "B only",
      "A only: CPU loop never yields to hand work off",
      "Both equally offloaded",
      "Neither blocks"
    ],
    "correctIndex": 1,
    "explanation": "纯 JavaScript 计算占用主线程；异步 fs 工作才是 libuv 卸载的类型。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "performance"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.lookup, typeof dns.resolve);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "function undefined"
    ],
    "correctIndex": 2,
    "explanation": "lookup（系统解析器）和 resolve（DNS 协议）都是 node:dns 上的函数。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "dns"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.env.UV_THREADPOOL_SIZE);\n```",
    "options": [
      "\"4\" always",
      "Number 4",
      "Throws",
      "Value if set before process start, else undefined"
    ],
    "correctIndex": 3,
    "explanation": "libuv 启动时读该变量；JavaScript 观察所继承字符串，或未设置时 undefined。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "environment-variables"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { scrypt } = require(\"node:crypto\");\nconsole.log(typeof scrypt);\n```",
    "options": [
      "function (async, pool-backed KDF)",
      "undefined",
      "object",
      "Throws requires flag"
    ],
    "correctIndex": 0,
    "explanation": "异步 scrypt 是回调 API，其昂贵派生可在 libuv 线程池运行。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "crypto"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(require(\"node:os\").availableParallelism() >= 1);\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Throws cgroup check"
    ],
    "correctIndex": 1,
    "explanation": "任何运行进程至少有一个逻辑核可用。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "os"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet done = false;\nrequire(\"node:fs\").readFile(__filename, () => { done = true; });\nconsole.log(done);\n```",
    "options": [
      "true synchronously",
      "Throws",
      "false, callback runs later via loop",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "异步文件完成回投循环，因此调度后立即 done 仍为 false。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "event-loop"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIP(\"127.0.0.1\") === 4);\n```",
    "options": [
      "false",
      "undefined",
      "Throws IP check needs server",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "套接字就绪在 libuv 中用 OS 机制；此处 isIP 确认 IPv4 检测返回 4。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "net"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconsole.log(e.on(\"x\", () => {}).listenerCount(\"x\"));\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "Throws chaining on()"
    ],
    "correctIndex": 0,
    "explanation": "on() 返回发射器供链接，listenerCount 报告已注册的一个处理函数。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst t = new EventTarget();\nlet hits = 0;\nt.addEventListener(\"ping\", () => hits++, { once: true });\nt.dispatchEvent(new Event(\"ping\"));\nt.dispatchEvent(new Event(\"ping\"));\nconsole.log(hits);\n```",
    "options": [
      "2",
      "1",
      "0",
      "Throws once unsupported"
    ],
    "correctIndex": 1,
    "explanation": "once 监听器在第一次调用后被移除。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { once } = require(\"node:events\");\nconst { EventEmitter } = require(\"node:events\");\n(async () => { const e = new EventEmitter(); const p = once(e, \"go\"); e.emit(\"go\", 5); console.log(await p); })();\n```",
    "options": [
      "undefined",
      "[ 5 ]",
      "true",
      "Rejects with error"
    ],
    "correctIndex": 1,
    "explanation": "events.once 以所发出参数的数组兑现，此处为 [ 5 ]。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst t = new EventTarget();\nconst ac = new AbortController();\nlet n = 0;\nt.addEventListener(\"x\", () => n++, { signal: ac.signal });\nac.abort();\nt.dispatchEvent(new Event(\"x\"));\nconsole.log(n);\n```",
    "options": [
      "1",
      "Throws on aborted listener",
      "2",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "中止信号在派发前移除监听器，因此它从不运行。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconst fn = () => {};\ne.on(\"x\", fn);\ne.off(\"x\", fn);\nconsole.log(e.listenerCount(\"x\"));\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "Throws off needs once"
    ],
    "correctIndex": 0,
    "explanation": "off 移除所注册的确切函数引用。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst t = new EventTarget();\nconsole.log(t.dispatchEvent(new Event(\"nothing\")));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Throws no listeners"
    ],
    "correctIndex": 1,
    "explanation": "事件未取消（未调用 preventDefault）时 dispatchEvent 返回 true。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconsole.log(EventEmitter.defaultMaxListeners);\n```",
    "options": [
      "0",
      "Infinity",
      "10",
      "100"
    ],
    "correctIndex": 2,
    "explanation": "全进程默认警告阈值每事件从 10 个监听器开始。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.setMaxListeners(0);\nconsole.log(e.getMaxListeners());\n```",
    "options": [
      "10",
      "undefined",
      "-1",
      "0 (unlimited)"
    ],
    "correctIndex": 3,
    "explanation": "把监听器上限设 0 会为该发射器禁用警告阈值。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst ev = new Event(\"custom\");\nconsole.log(ev.type, ev.bubbles);\n```",
    "options": [
      "custom false",
      "undefined true",
      "custom true",
      "Throws needs target"
    ],
    "correctIndex": 0,
    "explanation": "Event 对象携带其类型；bubbles 默认 false，除非配置。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"x\", () => {});\ne.removeAllListeners(\"x\");\nconsole.log(e.eventNames().length);\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "移除所有 x 监听器后，无事件名保留注册。",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconst order = [];\ne.on(\"x\", () => order.push(1));\ne.prependListener(\"x\", () => order.push(0));\ne.emit(\"x\");\nconsole.log(order.join(\",\"));\n```",
    "options": [
      "1,0",
      "0",
      "0,1",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "prependListener 把其处理函数放在最前，因此尽管注册顺序如此，顺序为 0 后 1。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nlet seen = [];\ne.on(\"newListener\", (name) => seen.push(name));\ne.on(\"later\", () => {});\nconsole.log(seen.join(\",\"));\n```",
    "options": [
      "newListener only (its own registration excluded)",
      "later,newListener",
      "Empty",
      "later"
    ],
    "correctIndex": 3,
    "explanation": "newListener 对后续注册（不是它自己）触发，捕获 \"later\"。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconsole.log(e.emit(\"no-listeners\"));\n```",
    "options": [
      "false",
      "Throws",
      "true",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "该事件无监听器被调用时 emit 返回 false。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "此代码运行会如何？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ntry { e.emit(\"error\", new Error(\"oops\")); } catch (err) { console.log(err.message); }\n```",
    "options": [
      "Nothing printed, error swallowed",
      "oops",
      "Process exits uncaught",
      "Returns false"
    ],
    "correctIndex": 1,
    "explanation": "无 error 监听器时发出 \"error\" 会抛出传入的 Error，此处捕获。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nlet log = [];\ne.on(\"x\", () => { log.push(\"first\"); e.on(\"x\", () => log.push(\"late\")); });\ne.emit(\"x\");\nconsole.log(log.join(\",\"));\n```",
    "options": [
      "first,late",
      "late,first",
      "first",
      "first,first"
    ],
    "correctIndex": 2,
    "explanation": "emit 迭代监听器快照，因此 emit 中途添加的监听器不会为该次发出运行。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => { console.log(\"once-run\"); e.emit(\"go\"); });\ne.emit(\"go\");\n```",
    "options": [
      "once-run twice (recursion)",
      "Stack overflow",
      "Nothing",
      "once-run once (removed before invocation)"
    ],
    "correctIndex": 3,
    "explanation": "once 监听器在调用前注销，因此重入 emit 找不到监听器。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nclass Door extends EventEmitter {}\nconst d = new Door();\nd.on(\"open\", () => console.log(\"opened\"));\nd.emit(\"open\");\n```",
    "options": [
      "opened",
      "Throws not an emitter",
      "undefined",
      "Door instance dump"
    ],
    "correctIndex": 0,
    "explanation": "继承 EventEmitter 使领域对象获得标准的 on/emit 行为。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"x\", () => {});\nconsole.log(e.listeners(\"x\").length, e.listenerCount(\"x\"));\n```",
    "options": [
      "0 0",
      "1 1",
      "undefined 1",
      "1 undefined"
    ],
    "correctIndex": 1,
    "explanation": "两个访问器都反映已注册的单个监听器。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nfor (let i = 0; i < 3; i++) e.on(\"tick\", () => {});\nconsole.log(e.eventNames(), e.listenerCount(\"tick\"));\n```",
    "options": [
      "[] 0",
      "[tick,tick,tick] 3",
      "[tick] 3",
      "Throws max listeners at 3"
    ],
    "correctIndex": 2,
    "explanation": "eventNames 每名只列一次；listenerCount 合计三个处理函数。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\nconst out = [];\ne.on(\"error\", (err) => out.push(err.message));\ne.emit(\"error\", new Error(\"handled\"));\nconsole.log(out.join(\",\"));\n```",
    "options": [
      "Throws despite listener",
      "Empty",
      "false",
      "handled"
    ],
    "correctIndex": 3,
    "explanation": "已注册 error 监听器时，发出 error 会交付错误而不是抛错。",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.run({ id: 7 }, () => console.log(als.getStore().id));\n```",
    "options": [
      "7",
      "undefined",
      "{}",
      "Throws outside context"
    ],
    "correctIndex": 0,
    "explanation": "run() 内 getStore 返回所供存储对象。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.run(\"ctx\", () => setTimeout(() => console.log(als.getStore()), 0));\n```",
    "options": [
      "undefined (lost at timer)",
      "ctx (captured at creation)",
      "null",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "定时器资源捕获创建者上下文，回调触发时恢复它。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "timers"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst ah = require(\"node:async_hooks\");\nconsole.log(ah.executionAsyncId() > 0, ah.triggerAsyncId() >= 0);\n```",
    "options": [
      "false false",
      "true false on trigger",
      "true true",
      "Throws outside hook"
    ],
    "correctIndex": 2,
    "explanation": "正常执行中两个 id 都是非负数（根处 trigger 可能为 0）。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.run(1, () => als.run(2, () => console.log(als.getStore())));\nconsole.log(als.getStore());\n```",
    "options": [
      "2, then 1",
      "1, then undefined",
      "undefined, then 2",
      "2, then undefined outside runs"
    ],
    "correctIndex": 3,
    "explanation": "嵌套 run 内以 2 遮蔽；此同步顶层片段中两次 run 退出后，外层上下文消失。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.enterWith(\"entered\");\nconsole.log(als.getStore());\n```",
    "options": [
      "entered",
      "undefined",
      "null",
      "Throws enterWith requires run"
    ],
    "correctIndex": 0,
    "explanation": "enterWith 为当前异步流程其余部分设置存储。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst hook = require(\"node:async_hooks\").createHook({ init() {} });\nconsole.log(typeof hook.enable, typeof hook.disable);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws createHook"
    ],
    "correctIndex": 1,
    "explanation": "已创建钩子暴露 enable/disable 生命周期控制。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { AsyncResource } = require(\"node:async_hooks\");\nconst r = new AsyncResource(\"TEST\");\nr.runInAsyncScope(() => console.log(require(\"node:async_hooks\").executionAsyncId() === r.asyncId()));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws AsyncResource"
    ],
    "correctIndex": 2,
    "explanation": "runInAsyncScope 使该资源在回调期间成为当前执行上下文。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { AsyncLocalStorage } = require(\"node:async_hooks\");\nconst als = new AsyncLocalStorage();\nals.run({ user: \"sam\" }, async () => { await Promise.resolve(); console.log(als.getStore().user); });\n```",
    "options": [
      "undefined after await",
      "Throws",
      "null",
      "sam (context survives await)"
    ],
    "correctIndex": 3,
    "explanation": "AsyncLocalStorage 上下文在 run 作用域内跨 await 传播。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "async-await"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof require(\"node:async_hooks\").AsyncLocalStorage);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "Throws in CJS"
    ],
    "correctIndex": 0,
    "explanation": "AsyncLocalStorage 是 async_hooks 导出的类（构造器函数）。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst ids = [];\nconst hook = require(\"node:async_hooks\").createHook({ init(id, type) { if (type === \"Timeout\") ids.push(type); } });\nhook.enable();\nsetTimeout(() => {}, 1);\nhook.disable();\nconsole.log(ids.length >= 1);\n```",
    "options": [
      "false",
      "true (a Timeout resource init was observed)",
      "Throws hook types",
      "1 exactly always"
    ],
    "correctIndex": 1,
    "explanation": "调度前启用钩子可观察到 Timeout 异步资源创建。",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "timers"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({ n: 10 });\nconsole.log(vm.runInContext(\"n + 5\", ctx));\n```",
    "options": [
      "10",
      "undefined",
      "15",
      "Throws n not defined"
    ],
    "correctIndex": 2,
    "explanation": "上下文化沙箱提供 n，因此脚本求值 10 + 5。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.runInNewContext(\"typeof process\"));\n```",
    "options": [
      "object",
      "function",
      "Throws ReferenceError",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "新建上下文不注入 process 等宿主全局。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconst fn = vm.compileFunction(\"return a * b;\", [\"a\", \"b\"]);\nconsole.log(fn(6, 7));\n```",
    "options": [
      "42",
      "13",
      "undefined",
      "Throws a not defined"
    ],
    "correctIndex": 0,
    "explanation": "compileFunction 构建带命名参数 a 和 b 的可调用函数。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconst script = new vm.Script(\"1 + 2\");\nconsole.log(script.runInNewContext());\n```",
    "options": [
      "\"1 + 2\"",
      "3",
      "undefined",
      "Throws needs context"
    ],
    "correctIndex": 1,
    "explanation": "预编译 Script 可在新上下文运行，求值为 3。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.isContext({}), vm.isContext(vm.createContext({})));\n```",
    "options": [
      "true true",
      "false false",
      "false true",
      "true false"
    ],
    "correctIndex": 2,
    "explanation": "只有上下文化对象对 isContext 报 true。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({});\nvm.runInContext(\"globalThis.added = 9;\", ctx);\nconsole.log(ctx.added);\n```",
    "options": [
      "undefined",
      "null",
      "Throws strict assignment",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "给上下文全局赋值会落到沙箱对象上。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst vm = require(\"node:vm\");\ntry { vm.runInNewContext(\"while (true) {}\", { timeout: 10 }); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "ERR_SCRIPT_EXECUTION_TIMEOUT",
      "No error, infinite loop escapes",
      "Returns undefined",
      "SyntaxError"
    ],
    "correctIndex": 0,
    "explanation": "timeout 选项以 vm 超时错误中止长时间同步脚本。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.runInThisContext(\"1 + 1\"));\n```",
    "options": [
      "\"1 + 1\"",
      "2",
      "undefined",
      "Throws needs context"
    ],
    "correctIndex": 1,
    "explanation": "runInThisContext 在宿主上下文求值返回 2。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({ result: null }, { codeGeneration: { strings: false, wasm: false } });\ntry { vm.runInContext(\"eval('1')\", ctx); } catch (e) { console.log(e.constructor.name); }\n```",
    "options": [
      "No error, eval allowed",
      "SyntaxError",
      "EvalError",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "禁用字符串代码生成会使上下文内 eval 抛 EvalError。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nimport vm from \"node:vm\";\nconsole.log(vm.runInNewContext(\"[1,2,3].length\"));\n```",
    "options": [
      "undefined",
      "Throws array syntax",
      "NaN",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Array 等语言内在对象在新建上下文中可用。",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst repl = require(\"node:repl\");\nconsole.log(typeof repl.start);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "Throws needs TTY"
    ],
    "correctIndex": 0,
    "explanation": "repl.start 是创建交互服务器的函数。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "在 Node REPL 提示符输入下述内容，然后输入 _，结果是什么？\n\n```\n5 * 5\n```",
    "options": [
      "undefined",
      "25",
      "Throws _ undeclared",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "REPL 将上次求值存于 _，因此表达式后 _ 读作 25。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough(); const output = new PassThrough();\nconst server = require(\"node:repl\").start({ input, output, terminal: false });\noutput.write(\"1+1\\n\");\nsetImmediate(() => console.log(output.read()?.toString().includes(\"2\")));\n```",
    "options": [
      "false",
      "Throws TTY required",
      "true (REPL evaluated the line and echoed 2)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "管道流时，REPL 服务器求值输入行并把结果写 output。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl",
      "streams"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "REPL 点命令 .help 做什么？\n\n```\n.help\n```",
    "options": [
      "Exits the REPL",
      "Shows Node version only",
      "Throws unknown command",
      "Lists available dot commands"
    ],
    "correctIndex": 3,
    "explanation": ".help 在 REPL 中打印可用点命令。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst repl = require(\"node:repl\");\nconsole.log(typeof repl.REPLServer);\n```",
    "options": [
      "function (constructor)",
      "object only",
      "undefined",
      "Throws"
    ],
    "correctIndex": 0,
    "explanation": "REPLServer 是 repl.start 实例背后的构造器/类。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "在 REPL 输入下述内容会如何？\n\n```\n.exit\n```",
    "options": [
      "Evaluates to the string \"exit\"",
      "Exits the REPL (and process for the default terminal REPL)",
      "Throws SyntaxError",
      "Clears history"
    ],
    "correctIndex": 1,
    "explanation": ".exit 是终止会话的内置点命令。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst out = new PassThrough();\nconst s = require(\"node:repl\").start({ input, output: out, terminal: false });\ns.defineCommand(\"hello\", () => console.log(\"custom\"));\nconsole.log(typeof s.defineCommand);\n```",
    "options": [
      "undefined",
      "Throws defineCommand missing",
      "function",
      "string"
    ],
    "correctIndex": 2,
    "explanation": "REPLServer 实例暴露 defineCommand 以新增点命令。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "REPL 中 .load 做什么？\n\n```\n.load ./setup.js\n```",
    "options": [
      "Downloads setup.js from npm",
      "Saves the session as setup.js",
      "Restarts Node with setup.js",
      "Evaluates setup.js contents in the REPL context"
    ],
    "correctIndex": 3,
    "explanation": ".load 在共享 REPL 上下文中运行文件。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "REPL 中 .save 做什么？\n\n```\n.save ./session.js\n```",
    "options": [
      "Writes entered history lines to the file",
      "Snapshots the heap to the file",
      "Saves all modules to disk",
      "Exits after saving"
    ],
    "correctIndex": 0,
    "explanation": ".save 将会话输入历史持久化为可复用脚本。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof require(\"node:repl\").start({ terminal: false }));\n```",
    "options": [
      "string",
      "REPLServer instance object (with stdin defaults when run attached)",
      "undefined",
      "Throws without input in all cases"
    ],
    "correctIndex": 1,
    "explanation": "start 返回 REPLServer；terminal 为 false 且流默认时，在已附加上下文中仍构造实例。",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 1321,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconst cbify = util.callbackify(async (n) => n * 3);\ncbify(14, (err, v) => console.log(err, v));\n```",
    "options": [
      "undefined 14",
      "Error 42",
      "null 42",
      "Throws callbackify"
    ],
    "correctIndex": 2,
    "explanation": "callbackify 把 async 函数适配为错误优先回调，交付 null 错误与 42。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "callbacks"
    ]
  },
  {
    "id": 1322,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.isDeepStrictEqual({ a: [1, 2] }, { a: [1, 2] }));\n```",
    "options": [
      "false (different references)",
      "undefined",
      "Throws needs assert",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "isDeepStrictEqual 深层比较结构并返回布尔，而不抛错。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "assert"
    ]
  },
  {
    "id": 1323,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconst p = new Proxy({}, {});\nconsole.log(util.types.isProxy(p), util.types.isPromise(Promise.resolve(1)));\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "false true"
    ],
    "correctIndex": 0,
    "explanation": "util.types 谓词可靠地识别 Proxy 实例和原生 Promise。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 1324,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ deep: { deeper: { x: 1 } } }, { depth: 1 }));\n```",
    "options": [
      "{ deep: { deeper: { x: 1 } } } full",
      "{ deep: { deeper: [Object] } } truncated",
      "Throws depth must be null",
      "JSON string"
    ],
    "correctIndex": 1,
    "explanation": "深度 1 显示第一嵌套层并折叠更深对象。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 1325,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.getSystemErrorName(-2));\n```",
    "options": [
      "EACCES",
      "undefined",
      "ENOENT",
      "Throws for negative codes"
    ],
    "correctIndex": 2,
    "explanation": "getSystemErrorName 取 libuv 所用的负 errno 形式；-2 映射 ENOENT。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "error-handling"
    ]
  },
  {
    "id": 1326,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconst fn = util.deprecate(() => 5, \"old api\");\nconsole.log(fn());\n```",
    "options": [
      "undefined plus warning",
      "Throws deprecated",
      "Deprecation silenced always",
      "5 (warning emitted to stderr on first call)"
    ],
    "correctIndex": 3,
    "explanation": "deprecate 包装函数使它仍运行，但发出弃用警告。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 1327,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.types.isDate(new Date()), util.types.isRegExp(/x/));\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "false true"
    ],
    "correctIndex": 0,
    "explanation": "内部类型谓词跨领域识别 Date 和 RegExp 实例。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 1328,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nfunction read(cb) { cb(null, \"data\"); }\nread[util.promisify.custom] = async () => \"custom\";\nutil.promisify(read)().then(v => console.log(v));\n```",
    "options": [
      "data",
      "custom",
      "undefined",
      "Throws custom symbol"
    ],
    "correctIndex": 1,
    "explanation": "promisify 在有 util.promisify.custom 时优先其所供实现。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 1329,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"%j\", { ok: true }));\n```",
    "options": [
      "[object Object]",
      "Throws %j unsupported in format",
      "{\"ok\":true}",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "util.format 支持与 console 格式化一样的 %j JSON 占位符。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "json"
    ]
  },
  {
    "id": 1330,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.types.isAnyArrayBuffer(new ArrayBuffer(8)), util.types.isAnyArrayBuffer(new SharedArrayBuffer(8)));\n```",
    "options": [
      "false false",
      "true false",
      "false true",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "isAnyArrayBuffer 涵盖 ArrayBuffer 与 SharedArrayBuffer。",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "buffers"
    ]
  },
  {
    "id": 1331,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([1, 2, 3]);\nlet total = 0;\nr.on(\"data\", (n) => { total += n; });\nr.on(\"end\", () => console.log(total));\n```",
    "options": [
      "6",
      "3",
      "123",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "data 事件在 end 触发前求和数字块 1+2+3。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1332,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Readable, Writable } = require(\"node:stream\");\nconst { pipeline } = require(\"node:stream/promises\");\nconst chunks = [];\nconst w = new Writable({ write(c, e, cb) { chunks.push(c.toString()); cb(); } });\npipeline(Readable.from([\"a\", \"b\", \"c\"]), w).then(() => console.log(chunks.join(\"\")));\n```",
    "options": [
      "cba",
      "abc",
      "Empty",
      "Throws pipeline needs files"
    ],
    "correctIndex": 1,
    "explanation": "pipeline 按序转发块，并在可写流完成后兑现。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1333,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Transform } = require(\"node:stream\");\nconst t = new Transform({ transform(c, e, cb) { cb(null, c.toString().length); } });\nlet out = \"\";\nt.on(\"data\", (n) => { out += n; });\nt.end(\"hello\");\nt.on(\"end\", () => console.log(out));\n```",
    "options": [
      "hello",
      "0",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "变换为块 \"hello\" 发出长度 5。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1334,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Writable } = require(\"node:stream\");\nconst w = new Writable({ write(c, e, cb) { cb(); } });\nw.cork();\nw.write(\"x\");\nconsole.log(w.writableCorked);\nw.uncork();\n```",
    "options": [
      "0",
      "undefined",
      "Throws cork on Writable",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "一次 cork() 后软木计数为 1，直至 uncork() 平衡。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1335,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Readable } = require(\"node:stream\");\n(async () => { const parts = []; for await (const c of Readable.from([\"x\", \"y\"])) parts.push(c); console.log(parts.join(\"\")); })();\n```",
    "options": [
      "xy",
      "yx",
      "undefined",
      "Throws async iteration unsupported"
    ],
    "correctIndex": 0,
    "explanation": "Readable 流可异步迭代，按序逐个产生块。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 1336,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { finished } = require(\"node:stream\");\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"only\"]);\nfinished(r, (err) => console.log(err === null));\nr.on(\"data\", () => {});\n```",
    "options": [
      "false",
      "true",
      "undefined err",
      "Throws finished error"
    ],
    "correctIndex": 1,
    "explanation": "流无错误完成时 finished 以 null 回调。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1337,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = new Readable({ objectMode: true, read() { this.push({ v: 1 }); this.push(null); } });\nr.on(\"data\", (o) => console.log(o.v));\n```",
    "options": [
      "null",
      "[object Object]",
      "1",
      "Throws push object in byte mode"
    ],
    "correctIndex": 2,
    "explanation": "对象模式交付完整对象，因此 data 处理函数收到 { v: 1 }。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1338,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst pt = new PassThrough();\npt.on(\"data\", (c) => console.log(c.toString()));\npt.end(\"through\");\n```",
    "options": [
      "Nothing, PassThrough needs pipe",
      "Throws end with data",
      "undefined",
      "through"
    ],
    "correctIndex": 3,
    "explanation": "PassThrough 把已写数据转发到其可读侧，data 监听器在那里收到。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1339,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nconsole.log(r.readableObjectMode);\nr.resume();\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws property"
    ],
    "correctIndex": 0,
    "explanation": "Readable.from 对可迭代对象默认对象模式，因此即使字符串块 readableObjectMode 也为 true。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1340,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Writable } = require(\"node:stream\");\nlet out = \"\";\nconst w = new Writable({ write(c, e, cb) { out += c.toString(); cb(); } });\nw.end(\"tail\", () => console.log(out));\n```",
    "options": [
      "Empty",
      "tail",
      "Throws end chunk",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "以最后块 end 会先写入它，然后 finish 回调记录累积器。",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 1341,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Buffer.byteLength(\"héllo\", \"utf8\"), \"héllo\".length);\n```",
    "options": [
      "5 5",
      "5 6",
      "6 5",
      "6 6"
    ],
    "correctIndex": 2,
    "explanation": "é 在 UTF-8 中需两字节，因此字节长度 6 而字符串长度计 5 代码单元。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 1342,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst b = Buffer.from(\"abcd\");\nb.fill(90, 1, 3);\nconsole.log(b.toString());\n```",
    "options": [
      "ZZZZ",
      "abcd",
      "Throws fill range",
      "aZZd"
    ],
    "correctIndex": 3,
    "explanation": "fill 把字节偏移 1、2 替换为 90（\"Z\"），a 与 d 保留。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1343,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst b = Buffer.from([1, 2, 3, 4]);\nb.swap16();\nconsole.log(b.toString(\"hex\"));\n```",
    "options": [
      "02010403",
      "01020304",
      "04030201",
      "Throws needs even pairs"
    ],
    "correctIndex": 0,
    "explanation": "swap16 交换每 16 位字节对内的字节：01<->02 与 03<->04。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1344,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst a = Buffer.from(\"hello world\");\nconsole.log(a.includes(\"o w\"), a.indexOf(\"o\", 5));\n```",
    "options": [
      "false undefined",
      "true 7",
      "true 4",
      "true 5"
    ],
    "correctIndex": 1,
    "explanation": "\"o w\" 跨空格出现，从偏移 5 搜索在索引 7 找到 world 的 \"o\"。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1345,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst target = Buffer.alloc(4);\nconst copied = Buffer.from(\"abcdef\").copy(target, 1, 2, 5);\nconsole.log(copied, target.toString(\"hex\"));\n```",
    "options": [
      "6 00646365",
      "6 61626364",
      "3 00636465",
      "0 00000000"
    ],
    "correctIndex": 2,
    "explanation": "copy 返回复制字节数（cde 为 3），在目标偏移 1 写入：十六进制 00 63 64 65 带尾随 00 字节。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1346,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst ab = new ArrayBuffer(4);\nconst view = Buffer.from(ab);\nview[0] = 65;\nconsole.log(new Uint8Array(ab)[0]);\n```",
    "options": [
      "0 (copy semantics)",
      "undefined",
      "Throws detached",
      "65 (shared ArrayBuffer view)"
    ],
    "correctIndex": 3,
    "explanation": "Buffer.from(arrayBuffer) 创建共享视图，因此写入通过 Uint8Array 可见。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1347,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Buffer.alloc(3).equals(Buffer.from([0, 0, 0])));\n```",
    "options": [
      "true (same zero bytes)",
      "false (different allocations)",
      "undefined",
      "Throws equals needs pool"
    ],
    "correctIndex": 0,
    "explanation": "equals 比较字节内容，两缓冲区都是三零字节。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1348,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Buffer.compare(Buffer.from(\"b\"), Buffer.from(\"a\")));\n```",
    "options": [
      "-1",
      "1",
      "0",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "\"b\" 字典序大于 \"a\"，因此 compare 返回 1。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1349,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Buffer.poolSize);\n```",
    "options": [
      "1024",
      "16384",
      "8192",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "默认共享池板片为 8 KiB（8192 字节）。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1350,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst b = Buffer.from(\"hello\");\nconsole.log(b.subarray(5).length, b.length);\n```",
    "options": [
      "5 5",
      "Throws out of bounds",
      "undefined 5",
      "0 5"
    ],
    "correctIndex": 3,
    "explanation": "从结尾开始的子数组为空，不改变父长度。",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 1351,
    "type": "practical",
    "question": "下述代码打印什么？（在全新临时目录运行）\n\n```\nconst fs = require(\"node:fs/promises\");\n(async () => { await fs.writeFile(\"note.txt\", \"hello\"); console.log(await fs.readFile(\"note.txt\", \"utf8\")); })();\n```",
    "options": [
      "hello",
      "Buffer hex dump",
      "undefined",
      "Throws promises read needs callback"
    ],
    "correctIndex": 0,
    "explanation": "fs/promises writeFile 写后兑现，带 utf8 的 readFile 以文本兑现。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1352,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.mkdirSync(\"nested/deep\", { recursive: true });\nconsole.log(fs.existsSync(\"nested/deep\"));\n```",
    "options": [
      "false",
      "true",
      "Throws existsSync deprecated always false",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "递归 mkdir 创建父目录，因此深目录随后存在。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1353,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"data.txt\", \"12345\");\nfs.appendFileSync(\"data.txt\", \"6\");\nconsole.log(fs.readFileSync(\"data.txt\", \"utf8\"));\n```",
    "options": [
      "12345",
      "6",
      "123456",
      "Throws append needs flag"
    ],
    "correctIndex": 2,
    "explanation": "appendFileSync 附加到末尾而不截断已有内容。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1354,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\ntry { fs.writeFileSync(\"out.txt\", \"x\", { flag: \"wx\" }); fs.writeFileSync(\"out.txt\", \"y\", { flag: \"wx\" }); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "No error, wx overwrites",
      "ENOENT",
      "EISDIR",
      "EEXIST"
    ],
    "correctIndex": 3,
    "explanation": "x 标志在文件已存在时失败，因此第二次排他写抛 EEXIST。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1355,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(fs.statSync(__filename).isFile());\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws stat needs await"
    ],
    "correctIndex": 0,
    "explanation": "当前源文件 stat 为普通文件。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1356,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconst dir = fs.mkdtempSync(\"tmp-\");\nconsole.log(dir.startsWith(\"tmp-\"), fs.statSync(dir).isDirectory());\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "Throws mkdtemp needs promises"
    ],
    "correctIndex": 1,
    "explanation": "mkdtempSync 以所给前缀创建带唯一后缀的目录。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1357,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.readdirSync(\".\", { withFileTypes: true }).every((d) => typeof d.isFile === \"function\");\nconsole.log(\"checked\");\n```",
    "options": [
      "Throws withFileTypes unsupported",
      "Nothing, readdir needs callback",
      "checked (Dirents expose isFile())",
      "false only"
    ],
    "correctIndex": 2,
    "explanation": "withFileTypes 返回 Dirent 对象，其 isFile 谓词对每条目都是函数。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1358,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"copy-src.txt\", \"payload\");\nfs.copyFileSync(\"copy-src.txt\", \"copy-dst.txt\");\nconsole.log(fs.readFileSync(\"copy-dst.txt\", \"utf8\"));\n```",
    "options": [
      "Empty",
      "copy-src.txt",
      "Throws copyFileSync needs async",
      "payload"
    ],
    "correctIndex": 3,
    "explanation": "copyFileSync 把源字节复制到目标文件。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1359,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(fs.readFileSync(__filename, \"utf8\").length > 0);\n```",
    "options": [
      "true",
      "false (empty file)",
      "undefined",
      "Throws reading own file"
    ],
    "correctIndex": 0,
    "explanation": "运行脚本文件有内容，因此其 utf8 长度为正。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 1360,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconst s = fs.createReadStream(__filename, { highWaterMark: 16 });\nconsole.log(s.readableHighWaterMark);\n```",
    "options": [
      "16384 default always",
      "16",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "highWaterMark 选项设定实例上报的流缓冲阈值。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "streams"
    ]
  },
  {
    "id": 1361,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.normalize(\"a//b/./c/../d\"));\n```",
    "options": [
      "a/b/c/../d unchanged",
      "a//b/d",
      "a/b/d",
      "/a/b/d"
    ],
    "correctIndex": 2,
    "explanation": "normalize 折叠重复分隔符，并词法解析 . 与 .. 为 a/b/d。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1362,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.relative(\"/data/a\", \"/data/b/c.txt\"));\n```",
    "options": [
      "/b/c.txt",
      "b/c.txt",
      "a/b/c.txt",
      "../b/c.txt"
    ],
    "correctIndex": 3,
    "explanation": "从 /data/a 须先上到 /data 再下入 b/c.txt。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1363,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.isAbsolute(\"/x\"), path.posix.isAbsolute(\"x/y\"), path.posix.isAbsolute(\"\"));\n```",
    "options": [
      "true false false",
      "true false true",
      "false false false",
      "Throws empty path"
    ],
    "correctIndex": 0,
    "explanation": "只有以根开头的 /x 是绝对；相对和空路径不是。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1364,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconst p = path.posix.parse(\"/srv/app/index.js\");\nconsole.log(p.dir, p.base, p.ext, p.name);\n```",
    "options": [
      "/srv index.js js app",
      "/srv/app index.js .js index",
      "srv/app/index.js.js index.js",
      "Throws parse object"
    ],
    "correctIndex": 1,
    "explanation": "parse 分解为 dir、base（文件名）、ext（带点）与 name（不带扩展）。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1365,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.format({ dir: \"/a/b\", base: \"c.txt\" }));\n```",
    "options": [
      "c.txt",
      "/a/b",
      "/a/b/c.txt",
      "Throws format needs ext"
    ],
    "correctIndex": 2,
    "explanation": "format 把 dir 与 base 重新组装为完整路径。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1366,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.resolve(\"/root\", \"a\", \"/abs\", \"b\"));\n```",
    "options": [
      "/root/a/abs/b",
      "/root/abs/b",
      "Throws mixed absolute",
      "/abs/b"
    ],
    "correctIndex": 3,
    "explanation": "绝对段丢弃其前解析的一切。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1367,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.dirname(\"/a/b/c/\"));\n```",
    "options": [
      "/a/b",
      "/a/b/c",
      "/",
      "c"
    ],
    "correctIndex": 0,
    "explanation": "尾随斜杠在最后一项中被忽略，因此 c 的父目录是 /a/b。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1368,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.win32.join(\"C:\\\\srv\", \"app\"));\n```",
    "options": [
      "C:\\srv/app",
      "C:\\srv\\app",
      "srv\\\\app",
      "Throws win32 on posix"
    ],
    "correctIndex": 1,
    "explanation": "win32 命名空间用反斜杠连接并保留驱动器根，即使在 POSIX 主机上亦然。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1369,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.sep, path.posix.delimiter);\n```",
    "options": [
      "\\ ; (windows)",
      "/ ;",
      "/ :",
      "\\ :"
    ],
    "correctIndex": 2,
    "explanation": "POSIX 分隔符是 /，PATH 分隔符是冒号。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1370,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.basename(\"/a/b/\"));\n```",
    "options": [
      "a",
      "",
      "Throws trailing slash",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "basename 返回最后一个非空项 b，忽略尾随斜杠。",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 1371,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconst w = fs.watch(\".\", { persistent: false });\nconsole.log(typeof w.close);\nw.close();\n```",
    "options": [
      "function",
      "undefined (no handle)",
      "object",
      "Throws watch needs recursive"
    ],
    "correctIndex": 0,
    "explanation": "fs.watch 返回 FSWatcher，其 close 方法是函数。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 1372,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.watchFile(\"no-such-watch-target.txt\", { interval: 10 }, () => {});\nconsole.log(typeof fs.unwatchFile);\nfs.unwatchFile(\"no-such-watch-target.txt\");\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws watching missing file"
    ],
    "correctIndex": 1,
    "explanation": "unwatchFile 是与 watchFile 轮询注册配对的函数。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1373,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconst w = fs.watch(\".\", () => {});\nconsole.log(typeof w.ref, typeof w.unref);\nw.close();\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws ref missing"
    ],
    "correctIndex": 2,
    "explanation": "FSWatcher 句柄像其他循环句柄一样暴露 ref/unref。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "timers"
    ]
  },
  {
    "id": 1374,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst ev = [\"rename\", \"change\"];\nconsole.log(ev.includes(\"change\"), ev.length);\n```",
    "options": [
      "false 2",
      "true 1",
      "Throws event types",
      "true 2"
    ],
    "correctIndex": 3,
    "explanation": "fs.watch 监听器收到这两个事件类型字符串之一。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1375,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"watched.txt\", \"a\");\nlet fired = false;\nconst w = fs.watchFile(\"watched.txt\", { interval: 20 }, () => { fired = true; });\nsetTimeout(() => { fs.writeFileSync(\"watched.txt\", \"ab\"); }, 30);\nsetTimeout(() => { console.log(fired); w.close?.(); fs.unwatchFile(\"watched.txt\"); }, 200);\n```",
    "options": [
      "true (interval poll detected the size change)",
      "false (polling missed change)",
      "Throws watchFile interval",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "轮询 stat 在间隔窗口内检测到后写，调用监听器。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 1376,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(typeof fs.watch, typeof fs.watchFile);\n```",
    "options": [
      "object object",
      "function function",
      "undefined function",
      "function undefined"
    ],
    "correctIndex": 1,
    "explanation": "两种监听 API 都是 node:fs 上的函数。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1377,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconst w = fs.watch(\".\", { persistent: false });\nw.unref();\nconsole.log(\"watcher set up\");\n```",
    "options": [
      "Process hangs forever due watcher",
      "Throws unref on watcher",
      "watcher set up, process may exit (unref persistent false)",
      "Nothing printed"
    ],
    "correctIndex": 2,
    "explanation": "非持久未引用监听器在设置日志后不保持进程存活。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1378,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nlet events = 0;\nconst w = fs.watch(\".\", () => events++);\nw.close();\nconsole.log(events);\n```",
    "options": [
      "1",
      "Throws close twice",
      "undefined",
      "0 (closed before any event)"
    ],
    "correctIndex": 3,
    "explanation": "立即关闭可防止交付任何变化通知。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1379,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst opts = { persistent: false, recursive: true };\nconsole.log(opts.recursive);\n```",
    "options": [
      "true where platform supports tree watching",
      "undefined (unsupported everywhere)",
      "Throws recursive option invalid",
      "false"
    ],
    "correctIndex": 0,
    "explanation": "递归监听在受支持平台（macOS、Windows、新版 Linux）受支持，此处按选项对象报告。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1380,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst fs = require(\"node:fs\");\nconst cb = (curr, prev) => {};\nfs.watchFile(\"poll-target.txt\", cb);\nconsole.log(fs.watchFile.toString().includes(\"function\") || typeof fs.watchFile === \"function\");\nfs.unwatchFile(\"poll-target.txt\", cb);\n```",
    "options": [
      "false",
      "true",
      "Throws watchFile with callback only",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "watchFile 是接受带 curr/prev stats 参数监听器的函数。",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching"
    ]
  },
  {
    "id": 1381,
    "type": "practical",
    "question": "下述代码打印什么？（服务器监听临时端口）\n\n```\nconst http = require(\"node:http\");\nconst s = http.createServer((req, res) => { console.log(req.httpVersion, req.method); res.end(\"ok\"); });\nconsole.log(typeof s.listen);\n```",
    "options": [
      "undefined",
      "Throws createServer needs options",
      "function",
      "object listen property only"
    ],
    "correctIndex": 2,
    "explanation": "http.createServer 返回带 listen 方法的 Server，用于开始接受连接。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1382,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http = require(\"node:http\");\nconsole.log(http.STATUS_CODES[201], http.STATUS_CODES[500]);\n```",
    "options": [
      "OK Not Found",
      "Undefined codes",
      "Throws STATUS_CODES private",
      "Created Internal Server Error"
    ],
    "correctIndex": 3,
    "explanation": "STATUS_CODES 把数字代码映射到标准原因短语。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1383,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http = require(\"node:http\");\nconst agent = new http.Agent({ keepAlive: true, maxSockets: 5 });\nconsole.log(agent.keepAlive, agent.maxSockets);\n```",
    "options": [
      "true 5",
      "false Infinity",
      "true Infinity",
      "Throws agent options"
    ],
    "correctIndex": 0,
    "explanation": "Agent 选项反映为属性：keepAlive true 与已配置套接字上限。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1384,
    "type": "practical",
    "question": "下述代码会如何？\n\n```\nconst http = require(\"node:http\");\nconst res = { setHeader() { throw Object.assign(new Error(\"sent\"), { code: \"ERR_HTTP_HEADERS_SENT\" }); }, writeHead() {} };\ntry { res.writeHead(200); res.setHeader(\"x-a\", \"1\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "No error recorded",
      "ERR_HTTP_HEADERS_SENT (simulated post-writeHead setHeader)",
      "SyntaxError",
      "Header replaces sent block"
    ],
    "correctIndex": 1,
    "explanation": "真实 ServerResponse 在 writeHead 后对 setHeader 抛 ERR_HTTP_HEADERS_SENT，此处由桩模拟。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1385,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log([\"GET\", \"POST\", \"PATCH\"].includes(\"PATCH\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws includes on methods"
    ],
    "correctIndex": 2,
    "explanation": "http.METHODS 在标准动词中包含 PATCH；字面检查镜像了该成员关系。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1386,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http = require(\"node:http\");\ntry { http.validateHeaderName(\"Bad Name\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "No output, valid",
      "ERR_INVALID_CHAR",
      "TypeError generic",
      "ERR_INVALID_HTTP_TOKEN"
    ],
    "correctIndex": 3,
    "explanation": "头名中空格无效，以 ERR_INVALID_HTTP_TOKEN 拒绝。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 1387,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http = require(\"node:http\");\nconsole.log(http.METHODS.includes(\"CONNECT\"));\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws METHODS private"
    ],
    "correctIndex": 0,
    "explanation": "CONNECT 在 Node 所列标准 HTTP 方法中。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1388,
    "type": "practical",
    "question": "下述代码打印什么？（带向处理函数的请求）\n\n```\nconst http = require(\"node:http\");\nconst s = http.createServer((req, res) => res.end(req.url));\nconsole.log(typeof s.timeout, s.maxHeadersCount > 0);\n```",
    "options": [
      "number false",
      "number true",
      "undefined true",
      "Throws maxHeadersCount"
    ],
    "correctIndex": 1,
    "explanation": "服务器超时默认以毫秒计数字，maxHeadersCount 为正上限。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1389,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http = require(\"node:http\");\nconsole.log(typeof http.request, typeof http.get);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws client APIs in server only"
    ],
    "correctIndex": 2,
    "explanation": "node:http 提供 request 与便利的 get 客户端函数。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 1390,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst chunks = [];\nconst fakeReq = { on(ev, cb) { if (ev === \"data\") cb(\"chunk\"); if (ev === \"end\") cb(); } };\nfakeReq.on(\"data\", (c) => chunks.push(c));\nfakeReq.on(\"end\", () => console.log(chunks.join(\",\")));\n```",
    "options": [
      "Empty",
      "Throws data handler needs Buffer",
      "undefined",
      "chunk"
    ],
    "correctIndex": 3,
    "explanation": "处理函数累积 data 事件直至 end，记录连接块：这模拟读取请求体。",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 1391,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst https = require(\"node:https\");\nconsole.log(typeof https.createServer, typeof https.globalAgent);\n```",
    "options": [
      "function object",
      "undefined undefined",
      "object function",
      "Throws needs certs to import"
    ],
    "correctIndex": 0,
    "explanation": "无证书导入模块安全；createServer 是函数，globalAgent 是对象。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 1392,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst https = require(\"node:https\");\nconst a = new https.Agent({ keepAlive: false, maxSockets: 3 });\nconsole.log(a.keepAlive, a.maxSockets);\n```",
    "options": [
      "true 3",
      "false 3",
      "false Infinity",
      "Throws agent"
    ],
    "correctIndex": 1,
    "explanation": "自定义代理属性反映所供选项。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "http"
    ]
  },
  {
    "id": 1393,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(new URL(\"https://example.com:8443/x\").origin);\n```",
    "options": [
      "https://example.com",
      "example.com:8443",
      "https://example.com:8443",
      "Throws origin for https"
    ],
    "correctIndex": 2,
    "explanation": "存在非默认端口时 origin 包含它。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "url"
    ]
  },
  {
    "id": 1394,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.createSecureContext().context);\n```",
    "options": [
      "undefined",
      "function",
      "Throws needs cert files",
      "object"
    ],
    "correctIndex": 3,
    "explanation": "空安全上下文可创建，并暴露其原生上下文对象。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 1395,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(new URL(\"wss://example.com/chat\").protocol);\n```",
    "options": [
      "wss:",
      "ws:",
      "https:",
      "Throws wss scheme"
    ],
    "correctIndex": 0,
    "explanation": "安全 WebSocket 在 TLS 上用 wss 方案，类似 https。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "websockets"
    ]
  },
  {
    "id": 1396,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst https = require(\"node:https\");\nconsole.log(https.globalAgent.keepAlive);\n```",
    "options": [
      "false",
      "true in modern Node defaults",
      "undefined",
      "Throws globalAgent private"
    ],
    "correctIndex": 1,
    "explanation": "共享全局 HTTPS 代理在当前 Node 发行版默认启用保活。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 1397,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof require(\"node:https\").request);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "Throws needs server running"
    ],
    "correctIndex": 2,
    "explanation": "https.request 是客户端请求构造器函数，无需监听服务器即可用。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 1398,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst opts = { rejectUnauthorized: false };\nconsole.log(opts.rejectUnauthorized === false);\n```",
    "options": [
      "false",
      "undefined",
      "Throws insecure option",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "选项值按所供可读；真实客户端中设置它跳过证书验证。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "security"
    ]
  },
  {
    "id": 1399,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(new URL(\"https://EXAMPLE.com/Path\").hostname);\n```",
    "options": [
      "example.com",
      "EXAMPLE.com",
      "https://example.com",
      "Throws uppercase host"
    ],
    "correctIndex": 0,
    "explanation": "URL 解析把主机名小写化，同时保留路径大小写。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "url"
    ]
  },
  {
    "id": 1400,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(tls.DEFAULT_MAX_VERSION);\n```",
    "options": [
      "TLSv1.2",
      "TLSv1.3",
      "SSLv3",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "现代 Node 默认最大 TLS 版本为 1.3。",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https",
      "tls"
    ]
  },
  {
    "id": 1401,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.HTTP2_HEADER_CONTENT_TYPE);\n```",
    "options": [
      ":status",
      ":method",
      "content-type",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "常规头在 HTTP/2 帧表示中保持小写名称。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1402,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(typeof http2.connect, typeof http2.createSecureServer);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws needs TLS certs loaded",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "客户端 connect 与安全服务器工厂都是 node:http2 上的函数。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1403,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.NGHTTP2_NO_ERROR, http2.constants.NGHTTP2_CANCEL);\n```",
    "options": [
      "0 8",
      "8 0",
      "0 0",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "nghttp2 错误码：NO_ERROR 为 0，CANCEL 为 8。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1404,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.HTTP2_HEADER_PATH, http2.constants.HTTP2_HEADER_AUTHORITY);\n```",
    "options": [
      "path authority",
      ":path :authority",
      ":method :scheme",
      "Throws constants private"
    ],
    "correctIndex": 1,
    "explanation": "伪头在 HTTP/2 中带前导冒号。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1405,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(typeof http2.sensitiveHeaders);\n```",
    "options": [
      "string",
      "symbol",
      "function",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "http2.sensitiveHeaders 是标记敏感头字段的知名符号。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1406,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.HTTP2_METHOD_GET);\n```",
    "options": [
      "get",
      "undefined",
      "Throws method constants missing",
      "GET"
    ],
    "correctIndex": 3,
    "explanation": "方法常量持有大写 HTTP 令牌字符串。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "http"
    ]
  },
  {
    "id": 1407,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(new URL(\"https://x.test/p\").origin);\n```",
    "options": [
      "https://x.test",
      "https://x.test:443",
      "x.test",
      "Throws origin http2"
    ],
    "correctIndex": 0,
    "explanation": "默认端口从 origin 序列化中省略。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "url"
    ]
  },
  {
    "id": 1408,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http2 = require(\"node:http2\");\nconst id = http2.constants.HTTP2_HEADER_STATUS;\nconsole.log(id.startsWith(\":\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Throws startsWith on constant"
    ],
    "correctIndex": 1,
    "explanation": ":status 是伪头，因此以冒号开。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1409,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof require(\"node:http2\").createServer);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "Throws cleartext unsupported"
    ],
    "correctIndex": 2,
    "explanation": "createServer 与安全变体并存，用于明文 h2c 服务器。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 1410,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(http2.constants.DEFAULT_SETTINGS_INITIAL_WINDOW_SIZE);\n```",
    "options": [
      "0",
      "65535",
      "undefined",
      "Throws constants load"
    ],
    "correctIndex": 1,
    "explanation": "默认 HTTP/2 初始流控窗口大小为 65535 字节。",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "streams"
    ]
  },
  {
    "id": 1411,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst r = new Response(JSON.stringify({ ok: true }), { status: 200, headers: { \"content-type\": \"application/json\" } });\nconsole.log(r.ok, await r.json().then(v => v.ok));\n```",
    "options": [
      "true true",
      "false true",
      "true false",
      "Throws json on Response stub"
    ],
    "correctIndex": 0,
    "explanation": "状态 200 为 ok，JSON 响应体解析为 ok 为 true 的对象（第二次 await 解包）。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1412,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst h = new Headers();\nh.set(\"X-Mode\", \"test\");\nh.append(\"x-mode\", \"extra\");\nconsole.log(h.get(\"X-MODE\"));\n```",
    "options": [
      "test",
      "test, extra",
      "extra",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "名称大小写不敏感；append 以逗号分隔合并值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1413,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst r = new Response(\"body\");\nconst clone = r.clone();\nconsole.log(await r.text(), await clone.text());\n```",
    "options": [
      "body once then TypeError",
      "Empty twice",
      "body body",
      "Throws clone after construct"
    ],
    "correctIndex": 2,
    "explanation": "消费前克隆把响应体分流，使两份副本可独立读取。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "streams"
    ]
  },
  {
    "id": 1414,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst req = new Request(\"https://example.com/api\", { method: \"POST\", body: \"payload\" });\nconsole.log(req.method, await req.text());\n```",
    "options": [
      "GET payload",
      "POST undefined",
      "Throws body on Request",
      "POST payload"
    ],
    "correctIndex": 3,
    "explanation": "POST 请求可带经 text() 可读的响应体。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1415,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst r = new Response(null, { status: 404 });\nconsole.log(r.ok, r.status);\n```",
    "options": [
      "false 404",
      "true 404",
      "false 200",
      "Throws 404 Response"
    ],
    "correctIndex": 0,
    "explanation": "404 在 2xx 之外，因此 ok 为 false，而 fetch 仍会兑现。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1416,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst h = new Headers({ \"x-a\": \"1\" });\nconsole.log(h.has(\"X-A\"), h.get(\"missing\"));\n```",
    "options": [
      "false x",
      "true null",
      "true undefined",
      "Throws has"
    ],
    "correctIndex": 1,
    "explanation": "has 大小写不敏感为 true，读缺失头得到 null。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1417,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\ntry { new Request(\"https://example.com\", { method: \"GET\", body: \"x\" }); } catch (e) { console.log(e.constructor.name); }\n```",
    "options": [
      "No error",
      "SyntaxError",
      "TypeError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "GET/HEAD 请求不能有响应体；构造抛 TypeError。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1418,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst data = await new Response(\"42\").text();\nconsole.log(typeof data, Number(data) + 1);\n```",
    "options": [
      "number 43",
      "string 421",
      "undefined NaN",
      "string 43"
    ],
    "correctIndex": 3,
    "explanation": "text() 返回字符串；转 Number 再算术得 43。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1419,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst ac = new AbortController();\nconsole.log(ac.signal.aborted);\nac.abort();\nconsole.log(ac.signal.aborted);\n```",
    "options": [
      "false true",
      "true true",
      "false false",
      "Throws signal"
    ],
    "correctIndex": 0,
    "explanation": "信号初始未中止，abort() 后翻 true。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 1420,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst r = new Response(\"x\", { headers: { \"content-type\": \"text/plain\" } });\nconsole.log(r.headers.get(\"Content-Type\"));\n```",
    "options": [
      "application/json",
      "text/plain",
      "null",
      "Throws headers casing"
    ],
    "correctIndex": 1,
    "explanation": "头查找大小写不敏感并返回所存值。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "http"
    ]
  },
  {
    "id": 1421,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(dns.getDefaultResultOrder());\n```",
    "options": [
      "ipv4first",
      "verbatim",
      "ipv6first",
      "Throws needs lookup first"
    ],
    "correctIndex": 1,
    "explanation": "现代 Node 默认 DNS 结果顺序为 verbatim，除非 setDefaultResultOrder 改变它。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1422,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.promises.lookup, typeof dns.promises.resolve4);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws promises submodule",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "promises 命名空间镜像 lookup 与 resolve4 为异步函数。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 1423,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(dns.ADDRCONFIG > 0, dns.V4MAPPED > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "这些常量是 lookup 选项的正位标志。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1424,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\").promises;\nconst r = new dns.Resolver();\nconsole.log(typeof r.resolve4, typeof r.getServers);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws Resolver needs servers"
    ],
    "correctIndex": 1,
    "explanation": "Resolver 实例暴露绑定其配置的相同查询方法。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1425,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\");\ndns.setServers([\"1.1.1.1\"]);\nconsole.log(dns.getServers().includes(\"1.1.1.1\"));\n```",
    "options": [
      "false",
      "Throws setServers private",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "设置服务器会更新 getServers 报告的解析器列表（真实代码后恢复默认）。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1426,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.reverse, typeof dns.resolveTxt);\n```",
    "options": [
      "undefined undefined",
      "object function",
      "Throws TXT unsupported",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "反向与类型化记录解析器都是模块上的函数。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1427,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(dns.ALL, dns.ADDRCONFIG, dns.V4MAPPED);\n```",
    "options": [
      "256 1024 2048",
      "0 0 0",
      "undefined undefined undefined",
      "Throws constants removed"
    ],
    "correctIndex": 0,
    "explanation": "这些 lookup 选项标志在受支持平台有稳定数值。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1428,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { setDefaultResultOrder, getDefaultResultOrder } = require(\"node:dns\");\nsetDefaultResultOrder(\"ipv4first\");\nconsole.log(getDefaultResultOrder());\nsetDefaultResultOrder(\"ipv6first\");\n```",
    "options": [
      "ipv6first",
      "ipv4first",
      "verbatim",
      "Throws setter"
    ],
    "correctIndex": 1,
    "explanation": "getter 反映最近的 setDefaultResultOrder 值。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 1429,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.lookup(\"localhost\", () => {}));\n```",
    "options": [
      "undefined",
      "object (GetAddrInfoReqWrap)",
      "string",
      "Throws lookup needs await"
    ],
    "correctIndex": 1,
    "explanation": "回调式 dns.lookup 立即返回异步请求对象；结果经其回调到达。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "callbacks"
    ]
  },
  {
    "id": 1430,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.promises.resolve, typeof dns.promises.reverse);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws reverse promises",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "通用 resolve 与反向查询都有 Promise 形式。",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 1431,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIPv4(\"256.0.0.1\"), net.isIPv6(\"::1\"));\n```",
    "options": [
      "false true",
      "true true",
      "false false",
      "Throws invalid IP"
    ],
    "correctIndex": 0,
    "explanation": "256 超出字节范围因此 IPv4 验证失败，而 ::1 是有效 IPv6。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1432,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconsole.log(typeof net.createServer, typeof net.connect);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws TCP needs port"
    ],
    "correctIndex": 1,
    "explanation": "服务器与客户端连接工厂都是函数。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1433,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIP(\"127.0.0.1\"), net.isIP(\"2001:db8::1\"), net.isIP(\"not-an-ip\"));\n```",
    "options": [
      "true true false",
      "6 4 0",
      "4 6 0",
      "0 0 0"
    ],
    "correctIndex": 2,
    "explanation": "isIP 对无效输入返回族号（4 或 6）或 0。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1434,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconst s = new net.Socket();\nconsole.log(typeof s.write, typeof s.setNoDelay);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws Socket constructor private",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Socket 实例暴露流写与 Nagle 控制。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "streams"
    ]
  },
  {
    "id": 1435,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconst server = net.createServer(() => {});\nconsole.log(typeof server.listen, server.maxConnections === Infinity || typeof server.maxConnections === \"number\");\n```",
    "options": [
      "function true",
      "false false",
      "undefined true",
      "Throws maxConnections"
    ],
    "correctIndex": 0,
    "explanation": "net Server 有 listen，maxConnections 默认不限（Infinity），其类型为 number。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1436,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIPv4(\"10.0.0.1\"), net.isIPv4(\"::1\"));\n```",
    "options": [
      "true true",
      "true false",
      "false true",
      "false false"
    ],
    "correctIndex": 1,
    "explanation": "只有点分 IPv4 满足 isIPv4。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1437,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconst s = net.connect({ path: \"/nonexistent-quiz.sock\" });\ns.on(\"error\", (e) => console.log(e.code === \"ENOENT\" || e.code === \"ECONNREFUSED\"));\n```",
    "options": [
      "No error emitted",
      "Throws synchronously",
      "true (connection to missing socket fails)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "连到不存在的 Unix 套接字路径会报告异步连接错误。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "fs"
    ]
  },
  {
    "id": 1438,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconsole.log(net.isIP(\"\"), net.isIP(\"1.2.3.4.5\"));\n```",
    "options": [
      "4 6",
      "undefined undefined",
      "Throws empty IP",
      "0 0"
    ],
    "correctIndex": 3,
    "explanation": "空串与过长点分字符串不是有效 IP，返回 0。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1439,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconst s = new net.Socket();\ns.setTimeout(100);\nconsole.log(typeof s.setEncoding);\ns.destroy();\n```",
    "options": [
      "function",
      "Throws timeout on unconnected socket",
      "undefined",
      "object"
    ],
    "correctIndex": 0,
    "explanation": "套接字配置方法无论连接状态都存在。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "encoding"
    ]
  },
  {
    "id": 1440,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst net = require(\"node:net\");\nconsole.log(typeof net.Socket, typeof net.Server);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws classes private"
    ],
    "correctIndex": 1,
    "explanation": "Socket 与 Server 都暴露为构造器函数。",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 1441,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(tls.DEFAULT_MIN_VERSION, tls.DEFAULT_MAX_VERSION);\n```",
    "options": [
      "TLSv1 TLSv1.2",
      "SSLv3 TLSv1.3",
      "TLSv1.2 TLSv1.3",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "现代默认范围为 TLS 1.2 至 1.3。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1442,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.connect, typeof tls.createServer);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws TLS needs certs to import",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "客户端与服务器 TLS 工厂都是函数。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1443,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(tls.getCiphers().length > 0);\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws ciphers listing"
    ],
    "correctIndex": 0,
    "explanation": "链接的 OpenSSL 宣告非空密码套件列表。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1444,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.createSecureContext);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws secure context needs key"
    ],
    "correctIndex": 1,
    "explanation": "createSecureContext 是工厂函数，可用最小选项调用。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1445,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(tls.rootCertificates.length > 0);\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws root store access"
    ],
    "correctIndex": 2,
    "explanation": "Node 附带根 CA 列表用于默认验证。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 1446,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.TLSSocket);\n```",
    "options": [
      "undefined",
      "object",
      "Throws TLSSocket private",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "TLSSocket 暴露为构造器函数。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "net"
    ]
  },
  {
    "id": 1447,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(new URL(\"https://example.com/a/../b\").pathname);\n```",
    "options": [
      "/b",
      "/a/../b",
      "/",
      "Throws dot segments in URL"
    ],
    "correctIndex": 0,
    "explanation": "URL 解析对照基础路径解析点段。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "url"
    ]
  },
  {
    "id": 1448,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconst ctx = tls.createSecureContext();\nconsole.log(typeof ctx.context);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "Throws empty context"
    ],
    "correctIndex": 1,
    "explanation": "安全上下文暴露其原生上下文对象。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1449,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log([\"TLSv1.2\", \"TLSv1.3\"].includes(\"TLSv1.3\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws includes"
    ],
    "correctIndex": 2,
    "explanation": "现代 Node/OpenSSL 支持的协议列表包含 TLS 1.3。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 1450,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.checkServerIdentity);\n```",
    "options": [
      "undefined",
      "object",
      "Throws identity helpers private",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "checkServerIdentity 是导出的主机名验证辅助。",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls",
      "https"
    ]
  },
  {
    "id": 1451,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst u = new URL(\"https://user:pass@host.test:8443/p?q=1#frag\");\nconsole.log(u.username, u.password, u.port, u.hash);\n```",
    "options": [
      "user pass 8443 #frag",
      "empty empty 443 frag",
      "user pass \"\" #frag",
      "Throws userinfo deprecated"
    ],
    "correctIndex": 0,
    "explanation": "URL 组件分别暴露凭证、非默认端口与片段。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1452,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst u = new URL(\"https://x.test/a/b?x=1\");\nu.searchParams.append(\"x\", \"2\");\nconsole.log(u.search);\n```",
    "options": [
      "?x=1",
      "?x=1&x=2",
      "?x=2",
      "Throws searchParams read-only"
    ],
    "correctIndex": 1,
    "explanation": "append 增加第二对，序列化 u.search 时反映。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1453,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(URL.canParse(\"not a url\"), URL.canParse(\"https://x.test\"));\n```",
    "options": [
      "true true",
      "false true",
      "Throws on first call",
      "false false"
    ],
    "correctIndex": 1,
    "explanation": "URL.canParse 对不可解析输入报 false，而不抛错。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1454,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nimport { domainToASCII } from \"node:url\";\nconsole.log(domainToASCII(\"münchen.example\"));\n```",
    "options": [
      "münchen.example unchanged",
      "munchen.example (transliterated)",
      "Throws non-ASCII domains",
      "xn--mnchen-3ya.example"
    ],
    "correctIndex": 3,
    "explanation": "国际化标签转为 DNS 电线格式的 punycode A 标签。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1455,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst u = new URL(\"https://x.test/p\");\nu.pathname = \"/new path\";\nconsole.log(u.href);\n```",
    "options": [
      "https://x.test/new%20path",
      "https://x.test/new path (raw space)",
      "Throws pathname setter",
      "https://x.test/ unchanged"
    ],
    "correctIndex": 0,
    "explanation": "setter 对空格百分号编码，使序列化 href 保持有效 URL。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "encoding"
    ]
  },
  {
    "id": 1456,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst u = new URL(\"?a=1\", \"https://x.test/base\");\nconsole.log(u.href);\n```",
    "options": [
      "https://x.test/?a=1",
      "https://x.test/base?a=1",
      "Throws query-only relative",
      "?a=1"
    ],
    "correctIndex": 1,
    "explanation": "仅查询引用会与基础路径合并。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1457,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst params = new URLSearchParams(\"a=1&a=2&b=3\");\nparams.sort();\nconsole.log(params.toString());\n```",
    "options": [
      "b=3&a=1&a=2",
      "a=2&a=1&b=3",
      "a=1&a=2&b=3",
      "Throws sort on params"
    ],
    "correctIndex": 2,
    "explanation": "键本来已排序；sort 稳定名称顺序，不改变值。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 1458,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nimport { pathToFileURL, fileURLToPath } from \"node:url\";\nconst u = pathToFileURL(\"/tmp/a b.txt\");\nconsole.log(u.href.includes(\"%20\"), fileURLToPath(u).includes(\" \"));\n```",
    "options": [
      "false false",
      "true false",
      "Throws space in path",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "pathToFileURL 对空格百分号编码，fileURLToPath 解码回带空格路径。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "path"
    ]
  },
  {
    "id": 1459,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst u = new URL(\"https://x.test/#section\");\nconsole.log(u.hash, u.pathname);\n```",
    "options": [
      "#section /",
      "section /",
      "#section",
      "Throws fragment access"
    ],
    "correctIndex": 0,
    "explanation": "hash 包含前导 #，pathname 是根斜杠。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1460,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst u = new URL(\"https://x.test/p\", \"https://ignored.test/base\");\nconsole.log(u.origin);\n```",
    "options": [
      "https://ignored.test",
      "https://x.test",
      "Throws absolute with base",
      "x.test"
    ],
    "correctIndex": 1,
    "explanation": "绝对 URL 完全忽略 base。",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 1461,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(JSON.stringify(qs.parse(\"flag&x=1\")));\n```",
    "options": [
      "{\"flag\":\"1\"}",
      "{\"x\":\"1\"}",
      "{\"flag\":\"\",\"x\":\"1\"}",
      "Throws missing ="
    ],
    "correctIndex": 2,
    "explanation": "裸键以空字符串值解析。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1462,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.unescape(\"a%20b+c\"));\n```",
    "options": [
      "a b c",
      "a%20b+c unchanged",
      "Throws escape",
      "a b+c"
    ],
    "correctIndex": 3,
    "explanation": "unescape 把 %20 解为空格，但字面加号保留为加号（不同于表单解码）。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "encoding"
    ]
  },
  {
    "id": 1463,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.stringify({ q: \"a b\", tag: [\"x\", \"y\"] }));\n```",
    "options": [
      "q=a%20b&tag=x&tag=y",
      "q=a+b&tag=x&tag=y",
      "q=a b&tag=x,y",
      "Throws arrays in stringify"
    ],
    "correctIndex": 0,
    "explanation": "querystring 把空格编码为 %20 并把数组展开为重复键。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1464,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.parse(\"a=1;b=2\", \";\", \"=\").b);\n```",
    "options": [
      "undefined",
      "2",
      "1;b=2",
      "Throws separators"
    ],
    "correctIndex": 1,
    "explanation": "自定义分隔符解析分号分隔的键值对。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1465,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconst parsed = qs.parse(\"a=1&a=2&a=3\", null, null, { maxKeys: 1 });\nconsole.log(Object.keys(parsed).length);\n```",
    "options": [
      "3",
      "0",
      "1",
      "Throws maxKeys"
    ],
    "correctIndex": 2,
    "explanation": "maxKeys 限制解析保留的不同键数。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 1466,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.escape(\"a+b\"));\n```",
    "options": [
      "a+b",
      "a b",
      "Throws escape plus",
      "a%2Bb"
    ],
    "correctIndex": 3,
    "explanation": "加号由 querystring.escape 百分号编码（面向 RFC 3986）。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "encoding"
    ]
  },
  {
    "id": 1467,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.stringify({ n: 42, ok: true }));\n```",
    "options": [
      "n=42&ok=true",
      "Throws non-string values",
      "n=&ok=",
      "Empty string"
    ],
    "correctIndex": 0,
    "explanation": "数字与布尔被强制为其字符串形式。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1468,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.parse(\"?a=1\").a);\n```",
    "options": [
      "1",
      "undefined (? becomes part of key)",
      "Throws leading ? ",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "querystring.parse 不剥离前导 ?；键变为 \"?a\"。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 1469,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(new URLSearchParams(\"q=a+b\").get(\"q\"));\n```",
    "options": [
      "a+b",
      "undefined",
      "a b",
      "Throws + decoding"
    ],
    "correctIndex": 2,
    "explanation": "URLSearchParams 遵循表单编码，其中 + 解为空格。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 1470,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(JSON.stringify(qs.parse(\"a=1&a=2&b=\")));\n```",
    "options": [
      "{\"a\":\"1\",\"b\":\"\"}",
      "{\"a\":[\"1\",\"2\"]}",
      "Throws empty value",
      "{\"a\":[\"1\",\"2\"],\"b\":\"\"}"
    ],
    "correctIndex": 3,
    "explanation": "重复键变为数组，尾随 = 产生空字符串。",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 1471,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst crypto = require(\"node:crypto\");\nconst key = crypto.randomBytes(16);\nconsole.log(key.length, typeof crypto.randomUUID);\n```",
    "options": [
      "16 function",
      "32 function",
      "undefined function",
      "Throws randomBytes sync missing"
    ],
    "correctIndex": 0,
    "explanation": "randomBytes(16) 返回 16 字节 Buffer，randomUUID 是函数。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 1472,
    "type": "practical",
    "question": "下述代码打印什么（状态码查找）？\n\n```\nconsole.log(require(\"node:http\").STATUS_CODES[101]);\n```",
    "options": [
      "Upgrade Required",
      "Switching Protocols",
      "OK",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "101 是 WebSocket 升级所用的切换协议状态。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 1473,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst u = new URL(\"wss://chat.example.test:9000/room\");\nconsole.log(u.protocol, u.port);\n```",
    "options": [
      "ws: 80",
      "https: 9000",
      "wss: 9000",
      "Throws wss port"
    ],
    "correctIndex": 2,
    "explanation": "安全 WebSocket 方案与显式端口如所示解析。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 1474,
    "type": "practical",
    "question": "此处若全局 WebSocket 拒绝错误 URL（无服务器），下述代码打印什么？此片段只构造对象类型：\n\n```\nconsole.log(typeof WebSocket);\n```",
    "options": [
      "undefined in Node 20",
      "object",
      "Throws ReferenceError in modules",
      "function in modern Node (global WebSocket client)"
    ],
    "correctIndex": 3,
    "explanation": "现代 Node 暴露与浏览器兼容的全局 WebSocket 客户端构造器。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 1475,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst headers = { upgrade: \"websocket\", \"sec-websocket-key\": \"dGhlIHNhbXBsZSBub25jZQ==\" };\nconsole.log(headers.upgrade === \"websocket\", headers[\"sec-websocket-key\"].length > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "Throws header names"
    ],
    "correctIndex": 0,
    "explanation": "upgrade 令牌与非空客户端密钥共同构成握手请求特征。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 1476,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst crypto = require(\"node:crypto\");\nconst accept = crypto.createHash(\"sha1\").update(\"x3JJHMbDL1EzLkh9GBhXDw==\" + \"258EAFA5-E914-47DA-95CA-C5AB0DC85B11\").digest(\"base64\");\nconsole.log(accept);\n```",
    "options": [
      "dGVzdA==",
      "HSmrc0sMlYUkAGmm5OPpG2HaGWk=",
      "Throws hash update",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "该客户端密钥加协议 GUID 的 SHA-1 经 base64 编码，产生此随机数的文档化 accept 值。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 1477,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(new URL(\"ws://example.com\").protocol);\n```",
    "options": [
      "wss:",
      "http:",
      "ws:",
      "Throws ws scheme in URL"
    ],
    "correctIndex": 2,
    "explanation": "明文 WebSocket URL 用 ws 方案。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 1478,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst codes = { 1000: \"normal\", 1001: \"going away\" };\nconsole.log(codes[1000], codes[1001]);\n```",
    "options": [
      "undefined undefined",
      "1000 1001",
      "Throws numeric keys",
      "normal going away"
    ],
    "correctIndex": 3,
    "explanation": "知名关闭码如所映射到含义。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 1479,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log([\"ws\", \"wss\"].includes(new URL(\"wss://x.test\").protocol.slice(0, -1)));\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws slice on protocol"
    ],
    "correctIndex": 0,
    "explanation": "剥掉冒号留下 wss，它在安全/明文方案集中。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 1480,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst wsUrl = \"wss://chat.test/room?user=sam\";\nconst u = new URL(wsUrl);\nconsole.log(u.searchParams.get(\"user\"));\n```",
    "options": [
      "undefined",
      "sam",
      "chat.test",
      "Throws query on ws"
    ],
    "correctIndex": 1,
    "explanation": "查询参数在 WebSocket URL 上同样解析。",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 1481,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.randomInt(5, 6));\n```",
    "options": [
      "Random 5 or 6",
      "Throws min must be &lt; max exclusive range issue",
      "Always 5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "randomInt(min, max) 不包含 max，因此 [5,6) 只产生 5。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1482,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { createHash } = require(\"node:crypto\");\nconsole.log(createHash(\"sha256\").update(\"abc\").digest(\"base64\").length);\n```",
    "options": [
      "32",
      "64",
      "88",
      "44"
    ],
    "correctIndex": 3,
    "explanation": "32 字节摘要 base64 编码为 44 字符，含填充。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1483,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { timingSafeEqual } = require(\"node:crypto\");\nconsole.log(timingSafeEqual(Buffer.from(\"same\"), Buffer.from(\"same\")));\n```",
    "options": [
      "true",
      "false",
      "Throws equal buffers forbidden",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "等长相同缓冲区恒时比较为 true。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 1484,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { scryptSync, randomBytes } = require(\"node:crypto\");\nconst salt = randomBytes(16);\nconst hash = scryptSync(\"password\", salt, 32);\nconsole.log(hash.length, salt.length);\n```",
    "options": [
      "64 16",
      "32 16",
      "16 32",
      "Throws scryptSync"
    ],
    "correctIndex": 1,
    "explanation": "scryptSync 输出长度即所请求密钥长度（32），盐为所供 16 随机字节。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 1485,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.randomUUID().split(\"-\").length);\n```",
    "options": [
      "4",
      "36",
      "5",
      "Throws randomUUID"
    ],
    "correctIndex": 2,
    "explanation": "UUID 字符串有五组连字符分隔（8-4-4-4-12 十六进制位）。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1486,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { createHmac } = require(\"node:crypto\");\nconst a = createHmac(\"sha256\", \"key\").update(\"msg\").digest(\"hex\");\nconst b = createHmac(\"sha256\", \"key\").update(\"msg\").digest(\"hex\");\nconsole.log(a === b);\n```",
    "options": [
      "false (random each time)",
      "Throws digest twice",
      "undefined",
      "true (deterministic for same key/data)"
    ],
    "correctIndex": 3,
    "explanation": "HMAC 是确定的：相同密钥与消息产生相同 MAC。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1487,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { getHashes } = require(\"node:crypto\");\nconsole.log(getHashes().includes(\"sha256\"));\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws getHashes"
    ],
    "correctIndex": 0,
    "explanation": "sha256 在链接的 OpenSSL 哈希列表中普遍可用。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1488,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst crypto = require(\"node:crypto\");\nconst ecdh = crypto.createECDH(\"prime256v1\");\nconsole.log(ecdh.getPublicKey().length > 0);\n```",
    "options": [
      "false",
      "true",
      "Throws ECDH unsupported curve",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "经 getPublicKey 按需生成密钥后，P-256 的公钥缓冲区非空。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1489,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { createCipheriv, decipheriv } = require(\"node:crypto\");\nconsole.log(typeof createCipheriv, typeof decipheriv);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws cipher APIs deprecated"
    ],
    "correctIndex": 2,
    "explanation": "现代显式密钥/IV 密码工厂都是函数。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1490,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { createSign, createVerify } = require(\"node:crypto\");\nconsole.log(typeof createSign, typeof createVerify);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws sign needs key first",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "签名与验证工厂函数供非对称工作流使用。",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 1491,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Buffer.from(\"hello\", \"utf8\").toString(\"base64url\"));\n```",
    "options": [
      "aGVsbG8",
      "aGVsbG8=",
      "aGVsbG8%3D",
      "Throws base64url"
    ],
    "correctIndex": 0,
    "explanation": "Base64url 省略填充，因此 5 字节 hello 编码无尾随 =。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 1492,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst d = new TextDecoder(\"utf-8\", { fatal: true });\ntry { d.decode(new Uint8Array([0xff])); } catch (e) { console.log(e.constructor.name); }\n```",
    "options": [
      "No error, replacement char",
      "TypeError",
      "SyntaxError",
      "RangeError"
    ],
    "correctIndex": 1,
    "explanation": "致命解码对无效字节抛 TypeError，而非用 U+FFFD 替换。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 1493,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst d = new TextDecoder();\nconsole.log(d.decode(new Uint8Array([0xc3])), d.decode(new Uint8Array([0xa9])));\n```",
    "options": [
      "é é",
      "Throws incomplete sequence",
      "One replacement char each call without stream mode",
      "Empty strings"
    ],
    "correctIndex": 2,
    "explanation": "无 { stream: true } 时每次调用独立，因此单独的续字节/首字节变为替换字符。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "streams"
    ]
  },
  {
    "id": 1494,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(\"e\\u0301\".normalize(\"NFC\").length);\n```",
    "options": [
      "2",
      "0",
      "Throws normalize unsupported",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "NFC 把 e 加组合重音合成单一代码点 é。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 1495,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Buffer.from(\"é\", \"latin1\").toString(\"hex\"));\n```",
    "options": [
      "e9",
      "c3a9 (utf8 bytes)",
      "Throws latin1 encode",
      "00e9"
    ],
    "correctIndex": 0,
    "explanation": "Latin1 把 U+00E9 编为单字节 e9。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 1496,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst bytes = new TextEncoder().encode(\"héllo\");\nconsole.log(bytes.length);\n```",
    "options": [
      "5",
      "6",
      "10",
      "Throws TextEncoder missing"
    ],
    "correctIndex": 1,
    "explanation": "é 的 UTF-8 编码占两字节，共六字节。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 1497,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Buffer.from([0xef, 0xbb, 0xbf, 0x61]).toString(\"utf8\").length);\n```",
    "options": [
      "2 (BOM kept as U+FEFF plus a)",
      "1 (BOM stripped)",
      "0",
      "Throws BOM bytes"
    ],
    "correctIndex": 0,
    "explanation": "Buffer utf8 解码保留 U+FEFF，长度为 2；TextDecoder 则会剥离 BOM。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 1498,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Buffer.byteLength(\"😀\", \"utf8\"));\n```",
    "options": [
      "2 (UTF-16 units)",
      "1",
      "Throws astral chars",
      "4 (UTF-8 bytes)"
    ],
    "correctIndex": 3,
    "explanation": "星平面代码点编码为四 UTF-8 字节（和两 UTF-16 代码单元）。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 1499,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst d = new TextDecoder();\nconst first = d.decode(new Uint8Array([0xc3]), { stream: true });\nconst second = d.decode(new Uint8Array([0xa9]), { stream: true });\nconsole.log(first.length, second);\n```",
    "options": [
      "0 é",
      "1 é held then completed",
      "Replacement then é",
      "Throws stream decode reuse"
    ],
    "correctIndex": 0,
    "explanation": "流模式保留不完整首字节（first 长度 0），下一块完成 é。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "streams"
    ]
  },
  {
    "id": 1500,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Buffer.from(\"hi\").toString(\"hex\"));\n```",
    "options": [
      "aGk=",
      "6869",
      "104105",
      "Throws hex encode"
    ],
    "correctIndex": 1,
    "explanation": "每 ASCII 字节渲染为两个十六进制数字：h=68，i=69。",
    "docUrl": "https://developer.mozilla.org/zh-CN/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 1501,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.partialDeepStrictEqual({ a: 1, b: 2 }, { a: 1 }); console.log(\"pass\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "Throws ERR_ASSERTION (partial API differs)",
      "undefined only",
      "pass (only listed expected props compared)",
      "SyntaxError partialDeepStrictEqual missing"
    ],
    "correctIndex": 2,
    "explanation": "partialDeepStrictEqual 只检查预期子集中存在的属性。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1502,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.ifError(null);\nconsole.log(\"no error\");\n```",
    "options": [
      "Throws",
      "undefined",
      "AssertionError printed only",
      "no error"
    ],
    "correctIndex": 3,
    "explanation": "ifError 对 null 等假错误值通过。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "callbacks"
    ]
  },
  {
    "id": 1503,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.ifError(new Error(\"bad\")); } catch (e) { console.log(e.code, e instanceof assert.AssertionError); }\n```",
    "options": [
      "ERR_ASSERTION true",
      "No throw",
      "SyntaxError false",
      "undefined false"
    ],
    "correctIndex": 0,
    "explanation": "真值错误使 ifError 以 AssertionError 失败。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 1504,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.doesNotThrow(() => 42);\nconsole.log(\"ok differ\");\n```",
    "options": [
      "Throws",
      "ok differ",
      "undefined",
      "42 printed by assert"
    ],
    "correctIndex": 1,
    "explanation": "回调正常返回时 doesNotThrow 通过。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1505,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.strictEqual(NaN, NaN);\ntry { assert.strictEqual(-0, 0); console.log(\"zero passed\"); } catch (e) { console.log(\"minuszero differs\"); }\n```",
    "options": [
      "zero passed",
      "Throws on NaN first",
      "minuszero differs",
      "Only first assertion runs"
    ],
    "correctIndex": 2,
    "explanation": "strictEqual 遵循 Object.is 语义：NaN 等于 NaN，但 -0 与 0 不同，因此第二断言被捕获。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1506,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.strictEqual(1, \"1\", \"numbers only\"); } catch (e) { console.log(e.message); }\n```",
    "options": [
      "1 == \"1\" generated text",
      "undefined",
      "No throw loose equal",
      "numbers only"
    ],
    "correctIndex": 3,
    "explanation": "严格模式下自定义消息成为 AssertionError 消息。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1507,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.throws(() => { throw new TypeError(\"nope\"); }, /nope/); console.log(\"matched\"); } catch (e) { console.log(\"failed\"); }\n```",
    "options": [
      "matched",
      "failed",
      "TypeError propagates",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "正则匹配器在匹配抛出错误消息时通过。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 1508,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.match(\"abc\", /z/); } catch (e) { console.log(e.operator); }\n```",
    "options": [
      "==",
      "match",
      "throws",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "AssertionError 的 operator 字段命名失败断言，此处为 match。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1509,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\n(async () => { await assert.rejects(Promise.reject(new RangeError(\"out\")), RangeError); console.log(\"rejected ok\"); })();\n```",
    "options": [
      "Unhandled rejection",
      "Throws synchronously",
      "rejected ok",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "被 await 的 Promise 以匹配错误类拒绝时 assert.rejects 通过。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "promises"
    ]
  },
  {
    "id": 1510,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.deepStrictEqual([1, [2]], [1, [2]]); console.log(\"deep ok\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "ERR_ASSERTION",
      "undefined",
      "Throws deepStrictEqual missing",
      "deep ok"
    ],
    "correctIndex": 3,
    "explanation": "结构相等的嵌套数组通过 deepStrictEqual。",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 1511,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.arch().length > 0, os.platform().length > 0);\n```",
    "options": [
      "true true",
      "false false",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "任何主机上架构与平台字符串都非空。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1512,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(Array.isArray(os.loadavg()), os.loadavg().length);\n```",
    "options": [
      "false 0",
      "true 3 on POSIX, true 0 on Windows",
      "true 3 everywhere",
      "Throws loadavg on Windows"
    ],
    "correctIndex": 1,
    "explanation": "loadavg 在 POSIX 返回三数，在 Windows 返回空数组。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1513,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.hostname(), os.hostname().length >= 0);\n```",
    "options": [
      "number true",
      "undefined false",
      "string true",
      "Throws hostname"
    ],
    "correctIndex": 2,
    "explanation": "hostname() 返回字符串（奇异环境可能为空），因此长度检查通过。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1514,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.EOL.length >= 1, typeof os.EOL);\n```",
    "options": [
      "false number",
      "true object",
      "undefined undefined",
      "true string"
    ],
    "correctIndex": 3,
    "explanation": "EOL 是平台换行字符串。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1515,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconst info = os.userInfo();\nconsole.log(typeof info.username, typeof info.homedir);\n```",
    "options": [
      "string string",
      "undefined undefined",
      "number number",
      "Throws userInfo on Windows"
    ],
    "correctIndex": 0,
    "explanation": "userInfo 总为当前用户提供 username 与 homedir 字符串。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1516,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.cpus().length === os.availableParallelism() || os.cpus().length > 0);\n```",
    "options": [
      "false (never equal)",
      "true (at least the second clause holds)",
      "Throws comparing counts",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "配额下 availableParallelism 可能不同，但 cpus() 非空，因此析取为 true。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "performance"
    ]
  },
  {
    "id": 1517,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.devNull.includes(\"dev\") || os.devNull.includes(\"NUL\"));\n```",
    "options": [
      "false",
      "Throws devNull access",
      "true (/dev/null or NUL)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "null 设备路径在 POSIX 上是 /dev/null，在 Windows 上是 NUL。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "fs"
    ]
  },
  {
    "id": 1518,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.release(), os.release().length > 0);\n```",
    "options": [
      "number false",
      "object true",
      "undefined false",
      "string true"
    ],
    "correctIndex": 3,
    "explanation": "release 返回非空内核发布字符串。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1519,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.uptime() >= 0, typeof os.uptime());\n```",
    "options": [
      "true number",
      "false string",
      "true string",
      "Throws uptime"
    ],
    "correctIndex": 0,
    "explanation": "系统运行时长是非负秒数。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1520,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0, os.freemem() >= 0);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 1,
    "explanation": "总内存为正，空闲内存读数非负。",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 1521,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nconst lines = [];\nrl.on(\"line\", (l) => lines.push(l));\ninput.end(\"one\\ntwo\\n\");\nrl.on(\"close\", () => console.log(lines.join(\",\")));\n```",
    "options": [
      "one",
      "Empty",
      "one,two",
      "Throws close timing"
    ],
    "correctIndex": 2,
    "explanation": "两完整行在 close 前发出，连接为 one,two。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1522,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.setPrompt(\"Name: \");\nconsole.log(rl.getPrompt());\nrl.close();\n```",
    "options": [
      "> ",
      "undefined",
      "Throws getPrompt missing",
      "Name: "
    ],
    "correctIndex": 3,
    "explanation": "setPrompt 改变 getPrompt() 返回的提示字符串。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1523,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst readline = require(\"node:readline\");\nconsole.log(typeof readline.createInterface, typeof readline.Interface);\n```",
    "options": [
      "function function",
      "undefined undefined",
      "object object",
      "Throws Interface private"
    ],
    "correctIndex": 0,
    "explanation": "工厂与 Interface 类都是函数。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1524,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\n(async () => { const seen = []; for await (const line of rl) seen.push(line); console.log(seen.join(\"-\")); })();\ninput.end(\"a\\nb\\n\");\n```",
    "options": [
      "Empty iteration",
      "a-b",
      "ab",
      "Throws async iterator"
    ],
    "correctIndex": 1,
    "explanation": "接口异步迭代行直至输入关闭，按序。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "async-await"
    ]
  },
  {
    "id": 1525,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.pause();\nconsole.log(input.isPaused());\nrl.resume();\nrl.close();\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws pause on interface"
    ],
    "correctIndex": 2,
    "explanation": "pause() 暂停底层输入流，resume() 前由 input.isPaused() 报告。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 1526,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false, crlfDelay: Infinity });\nlet count = 0;\nrl.on(\"line\", () => count++);\ninput.end(\"a\\r\\nb\\r\\n\");\nrl.on(\"close\", () => console.log(count));\n```",
    "options": [
      "1 (CRLF split)",
      "0",
      "Throws crlfDelay option",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "CRLF 终止符被当作单一换行，得两行。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1527,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst out = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, output: out, terminal: false });\nrl.question(\"Pick: \", (ans) => console.log(ans));\ninput.write(\"blue\\n\");\n```",
    "options": [
      "blue",
      "undefined never answered",
      "Pick: blue echoed only to out",
      "Throws question needs TTY"
    ],
    "correctIndex": 0,
    "explanation": "question() 消费下一行并以答案文本调用其回调。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1528,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof require(\"node:readline/promises\").createInterface);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws readline/promises missing"
    ],
    "correctIndex": 1,
    "explanation": "promises 子模块暴露基于 Promise 的 createInterface 工厂。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "promises"
    ]
  },
  {
    "id": 1529,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.on(\"line\", (l) => console.log(l.length));\ninput.end(\"abcd\\nxy\\n\");\nsetImmediate(() => rl.close());\n```",
    "options": [
      "6 only",
      "1 and 1",
      "4 and 2",
      "Nothing"
    ],
    "correctIndex": 2,
    "explanation": "行事件携带不带终止符的每行，因此长度为 4 后 2。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1530,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nconsole.log(typeof rl.question, typeof rl.prompt);\nrl.close();\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws methods missing",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Interface 实例暴露 question 与 prompt 方法。",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 1531,
    "type": "practical",
    "question": "在非 TTY 测试运行时，下述代码打印什么？\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(1), process.stdout.isTTY);\n```",
    "options": [
      "false undefined/false when piped",
      "true true always",
      "Throws isatty fd 1",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "管道时 stdout 不是 TTY，因此 isatty(1) 为 false，isTTY 为假值。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1532,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(typeof tty.ReadStream, typeof tty.WriteStream);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws tty classes"
    ],
    "correctIndex": 1,
    "explanation": "tty 模块导出 ReadStream 与 WriteStream 构造器。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1533,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.stdin.isTTY === undefined || typeof process.stdin.isTTY === \"boolean\");\n```",
    "options": [
      "false always throws",
      "undefined",
      "true",
      "Throws reading stdin flags"
    ],
    "correctIndex": 2,
    "explanation": "isTTY 或在终端时为布尔，或在管道时为 undefined，满足析取。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "process"
    ]
  },
  {
    "id": 1534,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(\"not-a-number\"));\n```",
    "options": [
      "true",
      "Throws TypeError needs fd",
      "undefined",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "非描述符输入直接报 false，而不抛错。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1535,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof process.stdout.getColorDepth);\n```",
    "options": [
      "function",
      "undefined on pipes always",
      "object",
      "Throws getColorDepth on stdout"
    ],
    "correctIndex": 0,
    "explanation": "WriteStream（包括 process.stdout）以方法形式暴露 getColorDepth。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "console"
    ]
  },
  {
    "id": 1536,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tty = require(\"node:tty\");\nconst { Readable } = require(\"node:stream\");\nconst r = new Readable({ read() {} });\nconsole.log(tty.isatty(r.fd));\n```",
    "options": [
      "true",
      "false",
      "Throws fd missing",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "合成 Readable 没有 TTY fd，因此 isatty 报 false。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "streams"
    ]
  },
  {
    "id": 1537,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof process.stdout.columns);\n```",
    "options": [
      "number always",
      "string",
      "number on TTY, undefined when piped",
      "Throws columns access"
    ],
    "correctIndex": 2,
    "explanation": "columns 只在终端绑定的 stdout 上存在；管道输出时为 undefined。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "console"
    ]
  },
  {
    "id": 1538,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(-1), tty.isatty(99999));\n```",
    "options": [
      "true true",
      "Throws invalid fd",
      "undefined undefined",
      "false false"
    ],
    "correctIndex": 3,
    "explanation": "无效描述符报 false。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1539,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof require(\"node:tty\").ReadStream.prototype.setRawMode);\n```",
    "options": [
      "function",
      "undefined",
      "object",
      "Throws prototype access"
    ],
    "correctIndex": 0,
    "explanation": "ReadStream 原型提供 setRawMode 进行终端模式控制。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "readline"
    ]
  },
  {
    "id": 1540,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.stdout.isTTY ? \"tty\" : \"notty\");\n```",
    "options": [
      "Always tty in Node",
      "Depends on attachment: tty when terminal, notty when piped",
      "Throws isTTY",
      "Empty string"
    ],
    "correctIndex": 1,
    "explanation": "isTTY 反映运行时 stdout 的实际附件。",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 1541,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cp = require(\"node:child_process\");\nconst r = cp.spawnSync(process.execPath, [\"-p\", \"6*7\"], { encoding: \"utf8\" });\nconsole.log(r.stdout.trim(), r.status);\n```",
    "options": [
      "6*7 null",
      "Empty 1",
      "42 0",
      "Throws spawnSync"
    ],
    "correctIndex": 2,
    "explanation": "spawnSync 运行 node -p 6*7，捕获 stdout \"42\" 与成功状态 0。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 1542,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconst out = execFileSync(process.execPath, [\"-e\", \"process.stdout.write(process.argv[1])\", \"hello-arg\"], { encoding: \"utf8\" });\nconsole.log(out);\n```",
    "options": [
      "Empty string",
      "node",
      "-e script text",
      "hello-arg"
    ],
    "correctIndex": 3,
    "explanation": "对 node 文件，-e 脚本后的 argv[1] 是脚本体之后传入的第一个额外参数。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 1543,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cp = require(\"node:child_process\");\nconst child = cp.spawn(process.execPath, [\"-p\", \"1\"], { stdio: \"pipe\" });\nconsole.log(typeof child.kill, typeof child.pid);\nchild.kill();\n```",
    "options": [
      "function number",
      "undefined undefined",
      "object string",
      "Throws kill before exit"
    ],
    "correctIndex": 0,
    "explanation": "已生成子进程立即暴露 kill() 与数值 pid。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 1544,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { spawnSync } = require(\"node:child_process\");\nconst r = spawnSync(process.execPath, [\"-e\", \"process.exit(3)\"], { encoding: \"utf8\" });\nconsole.log(r.status);\n```",
    "options": [
      "0",
      "3",
      "null",
      "undefined signal only"
    ],
    "correctIndex": 1,
    "explanation": "子进程以代码 3 退出，在同步结果 status 上报告。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 1545,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cp = require(\"node:child_process\");\nconsole.log(typeof cp.exec, typeof cp.execFile, typeof cp.fork);\n```",
    "options": [
      "undefined undefined undefined",
      "object object object",
      "function function function",
      "Throws fork needs cluster"
    ],
    "correctIndex": 2,
    "explanation": "三个 child_process 工厂都是函数。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 1546,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { execSync } = require(\"node:child_process\");\nconst out = execSync(process.execPath + \" -p \\\"2+2\\\"\", { encoding: \"utf8\" });\nconsole.log(out.trim());\n```",
    "options": [
      "2+2 literal",
      "Empty (shell quoting)",
      "Throws execSync shell",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "execSync 经外壳，求值 node -p 2+2 得 stdout 4。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 1547,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cp = require(\"node:child_process\");\nconst child = cp.spawn(process.execPath, [\"-e\", \"setTimeout(()=>{}, 1000)\"], { detached: true });\nconsole.log(typeof child.unref);\nchild.unref();\n```",
    "options": [
      "function",
      "undefined",
      "Throws unref on detached",
      "object only"
    ],
    "correctIndex": 0,
    "explanation": "ChildProcess 句柄暴露 unref()，父进程无需等待分离子进程。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "deployment"
    ]
  },
  {
    "id": 1548,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cp = require(\"node:child_process\");\nconst r = cp.spawnSync(\"node\", [\"-p\", \"process.version.startsWith('v')\"], { encoding: \"utf8\" });\nconsole.log(r.stdout.trim());\n```",
    "options": [
      "false",
      "true",
      "Empty on systems without PATH node",
      "Throws spawnSync shell"
    ],
    "correctIndex": 1,
    "explanation": "经 PATH 解析 node 并打印布尔得 true。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 1549,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { fork } = require(\"node:child_process\");\nconsole.log(typeof fork);\n```",
    "options": [
      "undefined",
      "object",
      "function",
      "Throws fork needs script file"
    ],
    "correctIndex": 2,
    "explanation": "fork 是函数；调用它需要模块路径参数。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "cluster"
    ]
  },
  {
    "id": 1550,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cp = require(\"node:child_process\");\ntry { cp.execFileSync(\"/definitely/not-a-binary-xyz\"); } catch (e) { console.log(e.code === \"ENOENT\"); }\n```",
    "options": [
      "false",
      "Throws synchronously uncatchable",
      "Process exits 127 silently",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "缺失可执行文件使 execFileSync 抛出带 ENOENT 代码的错误。",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "error-handling"
    ]
  },
  {
    "id": 1551,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Worker, isMainThread, workerData } = require(\"node:worker_threads\");\nconsole.log(isMainThread, workerData);\n```",
    "options": [
      "true undefined on the main thread",
      "false object",
      "Throws workerData main",
      "undefined true"
    ],
    "correctIndex": 0,
    "explanation": "主线程上 isMainThread 为 true，workerData 为 undefined。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1552,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst code = \"const {parentPort}=require('node:worker_threads'); parentPort.on('message', n => parentPort.postMessage(n+1));\";\nconst w = new Worker(code, { eval: true });\nw.on(\"message\", (m) => { console.log(m); w.terminate(); });\nw.postMessage(41);\n```",
    "options": [
      "41",
      "42",
      "undefined",
      "Throws eval workers"
    ],
    "correctIndex": 1,
    "explanation": "工作线程递增所发消息并回复 42。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "event-emitter"
    ]
  },
  {
    "id": 1553,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst w = new Worker(\"\", { eval: true });\nconsole.log(typeof w.postMessage, typeof w.terminate);\nw.terminate();\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws terminate before start"
    ],
    "correctIndex": 2,
    "explanation": "Worker 句柄立即暴露 postMessage 与 terminate 函数。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1554,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst code = \"const {workerData, parentPort}=require('node:worker_threads'); parentPort.postMessage(workerData);\";\nconst w = new Worker(code, { eval: true, workerData: { tag: \"cfg\" } });\nw.on(\"message\", (m) => { console.log(m.tag); w.terminate(); });\n```",
    "options": [
      "undefined",
      "[object Object]",
      "Throws workerData clone",
      "cfg"
    ],
    "correctIndex": 3,
    "explanation": "workerData 被结构化克隆进工作线程并回送。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1555,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst sab = new SharedArrayBuffer(4);\nconst ints = new Int32Array(sab);\nAtomics.store(ints, 0, 7);\nconsole.log(Atomics.load(ints, 0));\n```",
    "options": [
      "7",
      "0",
      "undefined",
      "Throws Atomics without workers"
    ],
    "correctIndex": 0,
    "explanation": "Atomics 即使在主线程也能对共享数组操作，存入并读出 7。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1556,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { MessageChannel } = require(\"node:worker_threads\");\nconst { port1, port2 } = new MessageChannel();\nconsole.log(typeof port1.postMessage, typeof port2.on);\nport1.close(); port2.close();\n```",
    "options": [
      "undefined undefined",
      "function function",
      "object object",
      "Throws MessageChannel main thread"
    ],
    "correctIndex": 1,
    "explanation": "MessagePort 在两端都暴露 postMessage 与事件注册。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "events"
    ]
  },
  {
    "id": 1557,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst code = \"throw new Error('worker-boom')\";\nconst w = new Worker(code, { eval: true });\nw.on(\"error\", (e) => console.log(e.message));\n```",
    "options": [
      "No output, crash swallowed",
      "Throws synchronously at construct",
      "worker-boom",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "未捕获工作线程异常以 Worker 句柄上的 error 事件呈现。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "error-handling"
    ]
  },
  {
    "id": 1558,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst buf = new ArrayBuffer(8);\nconst w = new Worker(\"const {parentPort}=require('node:worker_threads'); parentPort.on('message', (b)=>parentPort.postMessage(b.byteLength));\", { eval: true });\nw.on(\"message\", (m) => { console.log(m, buf.byteLength); w.terminate(); });\nw.postMessage(buf, [buf]);\n```",
    "options": [
      "0 8",
      "undefined",
      "Throws transfer list",
      "8, then 0 at main after transfer in handler timing"
    ],
    "correctIndex": 3,
    "explanation": "转移缓冲区在发送者分离（回复到达时 byteLength 为 0），而工作线程在转移前测得 8。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "buffers"
    ]
  },
  {
    "id": 1559,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(require(\"node:worker_threads\").isMainThread);\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "Throws isMainThread access"
    ],
    "correctIndex": 0,
    "explanation": "顶层片段在主线程运行。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1560,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst w = new Worker(\"require('node:worker_threads').parentPort.postMessage(1+2)\", { eval: true });\nw.once(\"message\", async (m) => { console.log(m); console.log(await w.terminate()); });\n```",
    "options": [
      "Syntax eval worker error",
      "3 then exit code number",
      "undefined then 0",
      "Throws terminate promise"
    ],
    "correctIndex": 1,
    "explanation": "工作线程发 3，terminate() 以其退出码兑现（通常 0，按兑现值打印）。",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 1561,
    "type": "practical",
    "question": "在主进程中下述代码打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.isPrimary, cluster.isWorker);\n```",
    "options": [
      "false true",
      "true true",
      "true false",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "入口进程是主进程；工作进程正相反。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1562,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(typeof cluster.fork, typeof cluster.setupPrimary);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws setupPrimary needs worker",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "fork 与 setupPrimary 都是 cluster 模块上的函数。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1563,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\nconst w = cluster.fork();\nconsole.log(typeof w.send, typeof w.kill, typeof w.disconnect);\n```",
    "options": [
      "function function function",
      "undefined undefined undefined",
      "object object object",
      "Throws fork outside primary guard"
    ],
    "correctIndex": 0,
    "explanation": "已 fork 的 Worker 句柄暴露 IPC send、kill 与优雅 disconnect 方法。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 1564,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.schedulingPolicy);\n```",
    "options": [
      "undefined",
      "cluster.SCHED_RR value (numeric)",
      "Always SCHED_NONE name string",
      "Throws policy access"
    ],
    "correctIndex": 1,
    "explanation": "默认调度策略是轮询，在模块上以数值常量暴露。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1565,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.SCHED_RR === 0 || typeof cluster.SCHED_RR === \"number\");\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Throws constants"
    ],
    "correctIndex": 2,
    "explanation": "调度策略是数值常量，轮询常为 0，按类型检查与平台有关。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1566,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\ncluster.setupPrimary({ silent: true });\nconsole.log(cluster.isPrimary);\n```",
    "options": [
      "false",
      "Throws silent setup",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "setupPrimary 配置后续 fork；进程仍为主进程。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "logging"
    ]
  },
  {
    "id": 1567,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(Object.keys(cluster.workers).length);\n```",
    "options": [
      "0 before any fork",
      "1 before any fork",
      "Throws workers access",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "主进程中尚未 fork 工作进程，因此映射为空。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1568,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(typeof cluster.Worker);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws Worker private"
    ],
    "correctIndex": 1,
    "explanation": "cluster.Worker 是工作进程句柄的构造器/类。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1569,
    "type": "practical",
    "question": "下述代码打印什么？（主进程 fork 一个立即退出的工作进程）\n\n```\nconst cluster = require(\"node:cluster\");\nif (cluster.isPrimary) { const w = cluster.fork(); w.on(\"exit\", (code) => console.log(\"exited\", code)); } else { process.exit(0); }\n```",
    "options": [
      "No output",
      "exited 1",
      "exited 0",
      "Throws exit event"
    ],
    "correctIndex": 2,
    "explanation": "主进程观察到工作进程 exit 事件及其 0 代码。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 1570,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.isPrimary === !cluster.isWorker || cluster.isPrimary !== cluster.isWorker);\n```",
    "options": [
      "false",
      "undefined",
      "Throws comparing roles",
      "true (exactly one role holds)"
    ],
    "correctIndex": 3,
    "explanation": "进程要么主进程要么工作进程，因此恰一个标志为 true。",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 1571,
    "type": "practical",
    "question": "在 node --test 下下述代码打印什么？\n\n```\nconst test = require(\"node:test\");\nconst describe = test.describe;\nconsole.log(typeof describe, typeof test.it);\n```",
    "options": [
      "function function",
      "undefined undefined",
      "object object",
      "Throws describe in CJS"
    ],
    "correctIndex": 0,
    "explanation": "node:test 导出 describe 与 it 套件函数。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1572,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst test = require(\"node:test\");\nconsole.log(typeof test.mock?.fn);\n```",
    "options": [
      "undefined mock missing",
      "function",
      "object",
      "Throws mock access"
    ],
    "correctIndex": 1,
    "explanation": "mock 命名空间提供用于桩函数的 fn。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1573,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { mock } = require(\"node:test\");\nconst f = mock.fn((x) => x * 2);\nconsole.log(f(21), f.mock.calls.length);\n```",
    "options": [
      "42 0",
      "undefined 1",
      "42 1",
      "Throws mock.fn"
    ],
    "correctIndex": 2,
    "explanation": "mock.fn 包装实现并记录调用元数据。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1574,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst test = require(\"node:test\");\ntest(\"sample\", (t) => { console.log(typeof t.after, typeof t.diagnostic); });\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws context arg",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "测试上下文暴露 after 清理注册与诊断日志辅助。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1575,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { mock } = require(\"node:test\");\nconst timers = mock.timers;\nconsole.log(typeof timers.enable, typeof timers.tick);\n```",
    "options": [
      "function function",
      "undefined undefined",
      "object object",
      "Throws timers mock"
    ],
    "correctIndex": 0,
    "explanation": "模拟计时器提供 enable/tick 控制以做确定性时间测试。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "timers"
    ]
  },
  {
    "id": 1576,
    "type": "practical",
    "question": "测试体调用 t.skip 时下述代码打印什么？\n\n```\nconst test = require(\"node:test\");\ntest(\"skipped case\", (t) => { t.skip(\"needs service\"); });\n```",
    "options": [
      "Fails the suite",
      "Reports skipped with reason, not failed",
      "Throws skip error",
      "Runs remaining assertions"
    ],
    "correctIndex": 1,
    "explanation": "t.skip 把测试标记为跳过，而非失败。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1577,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst test = require(\"node:test\");\nconsole.log(typeof test.before, typeof test.after, typeof test.beforeEach);\n```",
    "options": [
      "undefined undefined undefined",
      "object object object",
      "function function function",
      "Throws hooks missing"
    ],
    "correctIndex": 2,
    "explanation": "生命周期钩子注册器是导出函数。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1578,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.deepStrictEqual({ a: [1, 2] }, { a: [1, 2] });\nconsole.log(\"deep passed\");\n```",
    "options": [
      "ERR_ASSERTION",
      "undefined",
      "Throws in test runner only",
      "deep passed"
    ],
    "correctIndex": 3,
    "explanation": "相同嵌套结构通过 deepStrictEqual。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 1579,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof require(\"node:test\").test);\n```",
    "options": [
      "function",
      "undefined",
      "object",
      "Throws test import"
    ],
    "correctIndex": 0,
    "explanation": "主要测试注册函数已导出。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1580,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { describe, it } = require(\"node:test\");\ndescribe(\"suite\", () => { it(\"works\", () => {}); });\nconsole.log(\"registered\");\n```",
    "options": [
      "Nothing until runner executes file",
      "registered (runner then reports the suite)",
      "Throws describe nested",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "注册是同步的；在 node --test 下运行器随后执行所声明套件。",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1581,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(JSON.stringify({ level: \"info\", msg: \"started\", port: 3000 }));\n```",
    "options": [
      "started (msg only)",
      "Throws logging JSON",
      "{\"level\":\"info\",\"msg\":\"started\",\"port\":3000}",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "结构化日志行是一个 JSON 对象，保留字段供解析器使用。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1582,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst lines = [];\nconst orig = console.log;\nconsole.log = (m) => lines.push(\"entry:\" + m);\nconsole.log(\"saved\");\nconsole.log = orig;\nconsole.log(lines.join(\",\"));\n```",
    "options": [
      "saved (direct, wrapper ignored)",
      "Throws console assignment",
      "undefined",
      "entry:saved"
    ],
    "correctIndex": 3,
    "explanation": "临时替换 console.log 把格式化行捕获进数组，然后恢复的原函数打印它。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 1583,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst util = require(\"node:util\");\nconst ts = new Date(0).toISOString();\nconsole.log(JSON.stringify({ ts, level: \"warn\", code: \"SLOW\" }));\n```",
    "options": [
      "{\"ts\":\"1970-01-01T00:00:00.000Z\",\"level\":\"warn\",\"code\":\"SLOW\"}",
      "warn only",
      "Throws ISO in logs",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "带时间戳的结构化字段按插入顺序序列化。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1584,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst levels = [\"debug\", \"info\", \"warn\", \"error\"];\nconsole.log(levels.indexOf(\"warn\"));\n```",
    "options": [
      "1",
      "2",
      "3",
      "-1"
    ],
    "correctIndex": 1,
    "explanation": "warn 是升序严重度列表中第三级（索引 2）。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1585,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof console.info, typeof console.debug);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "function function",
      "Throws levels"
    ],
    "correctIndex": 2,
    "explanation": "info 与 debug 是默认写 stdout 的控制台方法。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 1586,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.env.LOG_LEVEL = \"debug\";\nconsole.log(process.env.LOG_LEVEL === \"debug\");\n```",
    "options": [
      "false",
      "undefined",
      "Throws env level",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "级别选择常读字符串环境变量并字面比较。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "environment-variables"
    ]
  },
  {
    "id": 1587,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst entry = { requestId: \"r-1\", user: \"[redacted]\" };\nconsole.log(JSON.stringify(entry));\n```",
    "options": [
      "{\"requestId\":\"r-1\",\"user\":\"[redacted]\"}",
      "{\"requestId\":\"r-1\"}",
      "Throws redaction",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "脱敏字段在序列化前被替换，因此秘密永不到达日志接收方。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "security"
    ]
  },
  {
    "id": 1588,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.error(JSON.stringify({ level: \"error\", err: \"boom\" }));\n```",
    "options": [
      "Stdout plain boom",
      "A JSON error line on stderr",
      "Throws JSON in error",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "console.error 把结构化行路由到 stderr，使错误可按流分离。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 1589,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst child = { base: \"app\", requestId: \"9\" };\nconsole.log(Object.keys(child).length);\n```",
    "options": [
      "1",
      "0",
      "2",
      "Throws child logger keys"
    ],
    "correctIndex": 2,
    "explanation": "子记录器上下文携带基础字段加绑定请求 id。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1590,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(\"info\".toUpperCase());\n```",
    "options": [
      "info",
      "undefined",
      "Throws case in logs",
      "INFO"
    ],
    "correctIndex": 3,
    "explanation": "级别名常归一化为大写令牌便于扫描。",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 1591,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { timingSafeEqual } = require(\"node:crypto\");\nconsole.log(timingSafeEqual(Buffer.from(\"token\"), Buffer.from(\"token\")));\n```",
    "options": [
      "true",
      "false",
      "Throws equal tokens",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "恒时比较确认等长相同令牌缓冲区。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 1592,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst path = require(\"node:path\");\nconst root = path.posix.resolve(\"/srv/app\");\nconst target = path.posix.resolve(root, \"../secret.txt\");\nconsole.log(target.startsWith(root));\n```",
    "options": [
      "true (still inside)",
      "false (escapes root via ..)",
      "Throws resolve traversal",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "解析 ../secret.txt 落在 /srv，在 /srv/app 根检查之外。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "path"
    ]
  },
  {
    "id": 1593,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst crypto = require(\"node:crypto\");\nconst stored = crypto.randomBytes(16).toString(\"hex\");\nconsole.log(stored.length);\n```",
    "options": [
      "16",
      "24",
      "32",
      "Throws hex length"
    ],
    "correctIndex": 2,
    "explanation": "十六随机字节渲染为三十二个十六进制字符。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 1594,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst qs = require(\"node:querystring\");\nconst o = qs.parse(\"__proto__Polluted=1\");\nconsole.log(Object.prototype.polluted);\n```",
    "options": [
      "\"1\" prototype polluted",
      "Throws parse proto key",
      "polluted object",
      "undefined (parse uses null-prototype result)"
    ],
    "correctIndex": 3,
    "explanation": "querystring.parse 返回空原型对象，因此类 __proto__ 键不会污染 Object.prototype。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "querystring"
    ]
  },
  {
    "id": 1595,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(JSON.stringify({ q: \"1; DROP TABLE users\" }).includes(\"DROP\"));\n```",
    "options": [
      "true (string content preserved for inspection)",
      "false (JSON escapes)",
      "Throws SQL in JSON",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON 只是包含文本；危险只在未参数化地插值进 SQL 时出现。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "json"
    ]
  },
  {
    "id": 1596,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { createHash, timingSafeEqual } = require(\"node:crypto\");\nconst h = (s) => createHash(\"sha256\").update(s).digest();\nconsole.log(timingSafeEqual(h(\"a\"), h(\"a\")));\n```",
    "options": [
      "false",
      "true",
      "Throws hash compare",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "对两输入哈希可使长度相等，从而 timingSafeEqual 能安全比较摘要。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 1597,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.getuid === undefined || typeof process.getuid === \"function\");\n```",
    "options": [
      "false always",
      "Throws getuid",
      "true (Windows lacks uid, POSIX provides it)",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "getuid 仅 POSIX；该守卫模式跨平台工作。",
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
    "question": "下述代码打印什么？\n\n```\nconst body = \"a\".repeat(100000);\nconsole.log(body.length > 65536);\n```",
    "options": [
      "false",
      "Throws repeat",
      "undefined",
      "true (exceeds a 64KiB body cap)"
    ],
    "correctIndex": 3,
    "explanation": "对照上限的大小检查正确标出此载荷过大。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "http"
    ]
  },
  {
    "id": 1599,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst crypto = require(\"node:crypto\");\ntry { crypto.timingSafeEqual(Buffer.from(\"a\"), Buffer.from(\"ab\")); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "Returns false",
      "TypeError requires hex",
      "No output"
    ],
    "correctIndex": 0,
    "explanation": "不等长抛出文档化的 timingSafeEqual 长度错误代码。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 1600,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst escapeHtml = (s) => s.replaceAll(\"&\", \"&amp;\").replaceAll(\"<\", \"&lt;\");\nconsole.log(escapeHtml(\"<b>&\"));\n```",
    "options": [
      "<b>& unchanged",
      "&lt;b&gt;&amp;",
      "&lt;b&gt;&",
      "Throws replaceAll"
    ],
    "correctIndex": 1,
    "explanation": "先转义 & 再转义 < 可中和渲染输出中的标记注入。",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 1601,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.env.NODE_ENV ?? \"development\");\n```",
    "options": [
      "production always",
      "undefined",
      "development when unset",
      "Throws env read"
    ],
    "correctIndex": 2,
    "explanation": "普通外壳中未设 NODE_ENV 时回退生效（部署须显式设置）。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1602,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.exitCode = 2;\nconsole.log(\"code set\" + process.exitCode);\n```",
    "options": [
      "code setundefined",
      "Process already exited",
      "Throws exitCode assignment",
      "code set2"
    ],
    "correctIndex": 3,
    "explanation": "设置 exitCode 不立即终止；日志仍以值 2 运行。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1603,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(Number(process.env.PORT ?? \"8080\"));\n```",
    "options": [
      "8080 numeric fallback",
      "NaN when unset",
      "Throws PORT parse",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "平台 PORT 约定回退到本地默认端口号。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1604,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.argv.includes(\"--production\"));\n```",
    "options": [
      "true always",
      "false unless the flag was passed on the command line",
      "Throws argv scan",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "argv 恰反映启动时所供标志；Node 不发明任何标志。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1605,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst prod = process.env.NODE_ENV === \"production\";\nconsole.log(prod ? \"quiet\" : \"verbose\");\n```",
    "options": [
      "quiet always in this shell",
      "Throws ternary env",
      "verbose when NODE_ENV is not production",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "框架据此字面比较分支日志与优化。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1606,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof process.memoryUsage().rss);\n```",
    "options": [
      "string",
      "undefined",
      "Throws memoryUsage",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "rss 以字节数报出。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "memory-management"
    ]
  },
  {
    "id": 1607,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nprocess.on(\"SIGTERM\", () => console.log(\"shutting down\"));\nconsole.log(typeof process.listeners(\"SIGTERM\")[0]);\n```",
    "options": [
      "function",
      "undefined",
      "Throws signal registration",
      "object"
    ],
    "correctIndex": 0,
    "explanation": "注册处理函数会存入进程监听器。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1608,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(require(\"node:os\").availableParallelism() > 0 ? \"scale-out-ok\" : \"no-cores\");\n```",
    "options": [
      "no-cores always",
      "scale-out-ok",
      "Throws parallelism",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "按可用并行度定工作进程数在真实主机得正计数。",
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
    "question": "下述代码打印什么？\n\n```\nconsole.log(JSON.stringify({ env: process.env.NODE_ENV ?? \"development\", pid: typeof process.pid }));\n```",
    "options": [
      "Always production/number object",
      "Throws env in JSON",
      "An env descriptor object with pid type string field",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "部署描述符常记录已解析环境模式与 pid 类型。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "logging"
    ]
  },
  {
    "id": 1610,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.title.length >= 0);\n```",
    "options": [
      "false",
      "undefined",
      "Throws title length",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "title 总是字符串（默认调用），因此长度比较成立。",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 1611,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst m = process.memoryUsage();\nconsole.log(m.heapTotal >= m.heapUsed, typeof m.external);\n```",
    "options": [
      "true number",
      "false string",
      "true undefined",
      "Throws memoryUsage shape"
    ],
    "correctIndex": 0,
    "explanation": "heapTotal 至少 heapUsed，external 为数值字节数。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 1612,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nlet target = { v: 1 };\nconst ref = new WeakRef(target);\nconsole.log(ref.deref() === target);\ntarget = null;\nconsole.log(typeof ref.deref());\n```",
    "options": [
      "false, then undefined immediately",
      "true, then object (not yet collected synchronously)",
      "Throws WeakRef main thread",
      "undefined first"
    ],
    "correctIndex": 1,
    "explanation": "强引用时 deref 返回目标；丢弃强引用在此打印中不同步回收，因此第二次 deref 类型此刻为 object（回收时机与实现有关，第一身份检查是稳定断言）。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1613,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst wm = new WeakMap();\nconst key = {};\nwm.set(key, 42);\nconsole.log(wm.get(key));\n```",
    "options": [
      "undefined (WeakMap needs primitives)",
      "Throws object keys",
      "42",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "对象键正是 WeakMap 存储元数据所用。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1614,
    "type": "practical",
    "question": "GC 未暴露时下述代码打印什么？\n\n```\nconsole.log(typeof globalThis.gc);\n```",
    "options": [
      "function always",
      "object",
      "Throws gc access",
      "undefined without --expose-gc"
    ],
    "correctIndex": 3,
    "explanation": "普通 node 不暴露 gc()，除非传 --expose-gc。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 1615,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst before = process.memoryUsage().heapUsed;\nconst arr = new Array(1000).fill(0);\nconsole.log(arr.length, process.memoryUsage().heapUsed >= 0);\n```",
    "options": [
      "1000 true",
      "0 false",
      "undefined true",
      "Throws heapUsed after alloc"
    ],
    "correctIndex": 0,
    "explanation": "数组持有 1000 槽，heapUsed 仍为非负度量。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1616,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(typeof FinalizationRegistry);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Throws registry in Node"
    ],
    "correctIndex": 1,
    "explanation": "FinalizationRegistry 是现代 Node 的全局构造器。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 1617,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst big = Buffer.alloc(1024 * 1024);\nconsole.log(big.length > 0, process.memoryUsage().external >= 0);\n```",
    "options": [
      "false false",
      "true string",
      "true true",
      "Throws alloc 1MiB"
    ],
    "correctIndex": 2,
    "explanation": "1 MiB Buffer 分配成功，external 记账保持数值。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "buffers"
    ]
  },
  {
    "id": 1618,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst cache = new Map();\nfor (let i = 0; i < 3; i++) cache.set(i, i * i);\nconsole.log(cache.size, cache.get(2));\n```",
    "options": [
      "2 4",
      "3 9",
      "Throws Map size",
      "3 4"
    ],
    "correctIndex": 3,
    "explanation": "存入三条目；键 2 映射 4。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 1619,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst slice = Buffer.from(\"hello world\").subarray(0, 5);\nconsole.log(slice.toString(), slice.length);\n```",
    "options": [
      "hello 5",
      "world 5",
      "hello 11",
      "Throws subarray"
    ],
    "correctIndex": 0,
    "explanation": "subarray(0,5) 视图为前五字节 \"hello\"，与父存储共享。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "buffers"
    ]
  },
  {
    "id": 1620,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconsole.log(process.memoryUsage().rss > process.memoryUsage().heapUsed);\n```",
    "options": [
      "false always",
      "true typically (RSS includes heap plus other resident memory)",
      "Throws comparing metrics",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "常驻集通常超过 V8 堆已用子集，因其包含代码、栈与外部缓冲。",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 1621,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst start = performance.now();\nlet s = 0; for (let i = 0; i < 10000; i++) s += i;\nconsole.log(performance.now() >= start, s > 0);\n```",
    "options": [
      "false false",
      "true false",
      "true true",
      "undefined true"
    ],
    "correctIndex": 2,
    "explanation": "单调 now() 永不倒退，循环和为正。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1622,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst perf_hooks = require(\"node:perf_hooks\");\nconsole.log(typeof perf_hooks.performance.now, typeof perf_hooks.PerformanceObserver);\n```",
    "options": [
      "undefined undefined",
      "object object",
      "Throws perf_hooks namespace",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "时钟函数与观察者类都已暴露。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1623,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.mark(\"start\");\nperformance.mark(\"end\");\nperformance.measure(\"span\", \"start\", \"end\");\nconst entry = performance.getEntriesByName(\"span\")[0];\nconsole.log(entry.name, entry.duration >= 0);\n```",
    "options": [
      "span true",
      "start false",
      "end true",
      "Throws measure names"
    ],
    "correctIndex": 0,
    "explanation": "measure 记录标记间命名区间，时长非负。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1624,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(typeof performance.timeOrigin, performance.timeOrigin > 0);\n```",
    "options": [
      "string false",
      "number true",
      "undefined false",
      "Throws timeOrigin"
    ],
    "correctIndex": 1,
    "explanation": "timeOrigin 是时间线开始的正纪元时间戳。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "process"
    ]
  },
  {
    "id": 1625,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { monitorEventLoopDelay } = require(\"node:perf_hooks\");\nconst h = monitorEventLoopDelay({ resolution: 20 });\nh.enable();\nconsole.log(typeof h.mean, typeof h.percentile);\nh.reset();\nh.disable();\n```",
    "options": [
      "undefined undefined",
      "string function",
      "number function",
      "Throws histogram"
    ],
    "correctIndex": 2,
    "explanation": "直方图暴露数值统计与 percentile 函数。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1626,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { performance, timerify } = require(\"node:perf_hooks\");\nconst timed = timerify((a, b) => a + b);\nconsole.log(timed(20, 22));\n```",
    "options": [
      "undefined wrapped loses args",
      "NaN",
      "Throws timerify",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "timerify 在记录计时条目的同时保留被包装函数行为。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1627,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(performance.now() - performance.now() <= 0);\n```",
    "options": [
      "true (later minus earlier is never negative)",
      "false always (time travel)",
      "undefined",
      "Throws subtraction"
    ],
    "correctIndex": 0,
    "explanation": "第二次 now() 在第一次之后或同时，因此按所写顺序差 <= 0：从左到右求值得非正结果。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1628,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { eventLoopUtilization } = require(\"node:perf_hooks\");\nconst u = eventLoopUtilization();\nconsole.log(typeof u.utilization, u.utilization >= 0 && u.utilization <= 1);\n```",
    "options": [
      "string false",
      "number true",
      "undefined true",
      "Throws ELU"
    ],
    "correctIndex": 1,
    "explanation": "利用率是 0 与 1 之间的比率。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 1629,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.clearMarks();\nconsole.log(performance.getEntriesByType(\"mark\").length);\n```",
    "options": [
      "1 (marks cannot clear)",
      "Throws clearMarks",
      "0 after clearing in this process snippet if none added",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "此片段未添加标记时，清除留下空标记列表。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1630,
    "type": "practical",
    "question": "下述代码打印什么？\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(typeof performance.getEntriesByType, Array.isArray(performance.getEntriesByType(\"measure\")));\n```",
    "options": [
      "undefined false",
      "object true",
      "Throws entries API",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "条目取回是返回数组的函数（按类型过滤）。",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  }
];
