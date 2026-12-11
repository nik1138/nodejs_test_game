// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
export const questions = [
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что гарантирует привязка const в JavaScript?",
    "options": [
      "Она запрещает переназначение привязки после инициализации",
      "Она делает связанное значение глубоко неизменяемым",
      "Она гарантирует, что значение является примитивом",
      "Она останавливает всплытие (hoisting) объявления"
    ],
    "correctIndex": 0,
    "explanation": "const создаёт привязку, которую нельзя переназначить, но она не делает значения объектов неизменяемыми. Свойства объекта, объявленного через const, по-прежнему можно менять.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Каков результат typeof null в JavaScript?",
    "options": [
      "undefined",
      "null",
      "object",
      "boolean"
    ],
    "correctIndex": 2,
    "explanation": "typeof null возвращает object по причинам исторической совместимости. Для проверки на null используйте value === null.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Какое сравнение считает null и undefined равными?",
    "options": [
      "===",
      "==",
      "Object.is",
      "Math.equal"
    ],
    "correctIndex": 1,
    "explanation": "Нестрогое равенство считает null и undefined равными друг другу. Строгое равенство — нет.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Что происходит при чтении привязки let или const до её объявления в той же области видимости?",
    "options": [
      "Возвращается undefined",
      "Возвращается null",
      "Выбрасывается ReferenceError из-за временной мёртвой зоны (temporal dead zone)",
      "Создаётся глобальная переменная"
    ],
    "correctIndex": 2,
    "explanation": "Привязки let и const существуют в области видимости до своего объявления, но не могут быть доступны до инициализации. Обращение в этот период выбрасывает ReferenceError.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Какой синтаксис правильно собирает оставшиеся аргументы функции в массив?",
    "options": [
      "function f(...args) { return args; }",
      "function f(args...) { return args; }",
      "function f([...args]) { return args; }",
      "function f(args*) { return args; }"
    ],
    "correctIndex": 0,
    "explanation": "Rest-синтаксис использует три точки перед именем последнего параметра и собирает оставшиеся аргументы в массив. Spread-синтаксис разворачивает итерируемые объекты в позициях вызова или литерала.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Что возвращает Array.prototype.map()?",
    "options": [
      "Тот же массив после мутации",
      "Новый массив, содержащий результаты колбэка",
      "Первый подходящий элемент",
      "Булево значение, указывающее на успех"
    ],
    "correctIndex": 1,
    "explanation": "map вызывает колбэк для каждого элемента и строит новый массив из возвращённых значений. Он не мутирует исходный массив.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Какое выражение вычисляется в true?",
    "options": [
      "NaN === NaN",
      "Object.is(0, -0)",
      "null instanceof Object",
      "Object.is(NaN, NaN)"
    ],
    "correctIndex": 3,
    "explanation": "Object.is считает NaN равным NaN и различает 0 и -0. Строгое равенство считает NaN неравным самому себе.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Что такое замыкание?",
    "options": [
      "Функция, сохраняющая доступ к своему лексическому окружению после возврата внешней функции",
      "Специальный объект, создаваемый только async-функциями",
      "Синтаксическая ошибка, вызванная вложенными функциями",
      "Встроенный метод, замораживающий объект"
    ],
    "correctIndex": 0,
    "explanation": "Замыкание образуется, когда функция сохраняет доступ к переменным своей определяющей области видимости. Захваченные привязки остаются доступными после возврата внешней функции.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Что такое колбэк в Node.js и JavaScript?",
    "options": [
      "Функция, передаваемая другой функции для последующего вызова",
      "Тип обработчика отклонения промиса",
      "Экспорт модуля, объявленный с export default",
      "Флаг командной строки, останавливающий цикл событий"
    ],
    "correctIndex": 0,
    "explanation": "Колбэк — это функция, переданная в качестве аргумента, чтобы другая функция могла вызвать её по завершении работы или при наступлении события. Node.js использует колбэки во многих асинхронных API.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "В соглашении Node.js об error-first колбэках что означает null в качестве первого аргумента?",
    "options": [
      "Операция завершилась неудачно без объекта ошибки",
      "Операция успешно завершилась",
      "Колбэк никогда не был вызван",
      "Колбэк нужно повторить"
    ],
    "correctIndex": 1,
    "explanation": "В error-first колбэках объект ошибки помещается в первый аргумент, а при отсутствии ошибки используется null. За ним в следующих аргументах следуют значения результата.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Какую проблему промисы и async-функции решают в первую очередь по сравнению с вложенными колбэками?",
    "options": [
      "Они полностью устраняют асинхронное поведение",
      "Они гарантируют порядок синхронного выполнения",
      "Они отключают цикл событий",
      "Они делают асинхронные потоки легче компоновать и обрабатывать ошибки"
    ],
    "correctIndex": 3,
    "explanation": "Вложенные колбэки могут приводить к глубоко вложенному коду и повторяющимся проверкам ошибок. Промисы и async-функции дают более ясную композицию и централизованную обработку ошибок.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Когда выполняется асинхронный колбэк, вызываемый API Node.js?",
    "options": [
      "До завершения текущего синхронного стека",
      "Немедленно в месте вызова",
      "После завершения текущего синхронного кода, когда цикл событий до него дойдёт",
      "Только при вызове process.exit"
    ],
    "correctIndex": 2,
    "explanation": "Асинхронные колбэки планируются на более поздний оборот цикла событий. Текущий синхронный код завершается раньше, чем запустятся эти колбэки.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Синхронный помощник вызывает колбэк, но не перехватывает ошибки. Что произойдёт, если колбэк выбросит исключение?",
    "options": [
      "Исключение распространится из вызова помощника, если вызывающий его не перехватит",
      "Исключение превратится в разрешённый промис",
      "Исключение преобразуется в аргумент ошибки null",
      "Среда выполнения проигнорирует исключение"
    ],
    "correctIndex": 0,
    "explanation": "Синхронный колбэк выполняется на текущем стеке вызовов. Если помощник не перехватывает исключение, оно распространяется к вызывающему помощника.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Какой набор представляет стандартные состояния промиса?",
    "options": [
      "idle, running, stopped",
      "open, closed, cancelled",
      "resolved, rejected, skipped",
      "pending, fulfilled, rejected"
    ],
    "correctIndex": 3,
    "explanation": "Промис начинается в состоянии pending и затем становится либо fulfilled со значением, либо rejected с причиной. После завершения (settlement) его состояние больше не меняется.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Что делает Promise.all, когда один входной промис отклоняется?",
    "options": [
      "Он ждёт все промисы и возвращает каждое отклонение",
      "Он разрешается с первым значением отклонения",
      "Он немедленно отклоняется с этой причиной, пока другие операции могут продолжаться",
      "Он преобразует отклонение в fulfilled-значение"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all отклоняется, как только отклоняется один промис, с использованием этой причины отклонения. Другие операции не отменяются, но их результаты не используются Promise.all.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Какой комбинатор промисов ждёт завершения всех входных промисов и сообщает как об исполнении, так и об отклонениях?",
    "options": [
      "Promise.all",
      "Promise.race",
      "Promise.any",
      "Promise.allSettled"
    ],
    "correctIndex": 3,
    "explanation": "Promise.allSettled ждёт, пока все входные промисы завершатся, и возвращает объекты со статусом и значением или причиной. Он никогда не отклоняется из-за отклонения входного промиса.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "В цепочке промисов что происходит, когда обработчик catch возвращает обычное значение?",
    "options": [
      "Цепочка остаётся отклонённой",
      "Исходный промис отменяется",
      "Выбрасывается SyntaxError",
      "Цепочка становится fulfilled с этим значением"
    ],
    "correctIndex": 3,
    "explanation": "Возврат обычного значения из catch восстанавливает работу после отклонения. Промис, возвращённый catch, становится fulfilled с этим значением.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Какое утверждение о Promise.prototype.finally верно?",
    "options": [
      "Он получает fulfilled-значение в качестве аргумента",
      "Он выполняется только после отклонения",
      "Он выполняется при завершении и обычно сохраняет исходный результат",
      "Он всегда преобразует промис в fulfilled-промис"
    ],
    "correctIndex": 2,
    "explanation": "Колбэк finally выполняется при завершении промиса и не получает никакого значения. Возвращаемый промис сохраняет исходное завершение, если колбэк не выбрасывает исключение и не возвращает отклонённый промис.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "В какой очереди планируются реакции промисов, такие как then и catch?",
    "options": [
      "Очередь микрозадач",
      "Очередь таймеров",
      "Очередь опроса I/O",
      "Очередь immediate"
    ],
    "correctIndex": 0,
    "explanation": "Реакции промисов выполняются как микрозадачи. Микрозадачи очищаются до следующей макрозадачи, такой как колбэк таймера.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Что возвращает async-функция, когда достигает оператора return?",
    "options": [
      "Необработанное возвращаемое значение синхронно",
      "Всегда undefined",
      "Промис, разрешённый возвращённым значением",
      "Объект регистрации колбэка"
    ],
    "correctIndex": 2,
    "explanation": "Async-функция всегда возвращает промис. Возвращённое значение становится значением исполнения (fulfillment) этого промиса.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 51,
    "type": "theoretical",
    "question": "Что делает ключевое слово await внутри async-функции?",
    "options": [
      "Блокирует весь процесс Node.js до завершения промиса",
      "Преобразует каждое значение в отклонённый промис",
      "Запускает функцию в рабочем потоке",
      "Ставит на паузу именно эту async-функцию и возобновляет её с fulfilled-значением или выбрасывает причину отклонения"
    ],
    "correctIndex": 3,
    "explanation": "await приостанавливает только текущую async-функцию до завершения ожидаемого значения. Fulfilled-значение возвращается функции, а отклонение выбрасывается в выражении await.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 52,
    "type": "theoretical",
    "question": "Какая конструкция перехватывает отклонённый промис, ожидаемый внутри async-функции?",
    "options": [
      "try/catch вокруг выражения await",
      "Блок finally без catch",
      "Обёртка Promise.resolve",
      "Обёртка setTimeout"
    ],
    "correctIndex": 0,
    "explanation": "Отклонение от await выбрасывается внутрь async-функции. Окружающий try/catch перехватывает его так же, как синхронное исключение.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 53,
    "type": "theoretical",
    "question": "Как следует ожидать независимые промисы, чтобы их асинхронная работа выполнялась параллельно?",
    "options": [
      "Ожидать каждый промис отдельными последовательными операторами",
      "Вызывать await внутри цикла for",
      "Поместить их в Promise.all и ожидать объединённый промис",
      "Обернуть каждый промис в колбэк"
    ],
    "correctIndex": 2,
    "explanation": "Создайте промисы, не ожидая каждый по отдельности, передайте их в Promise.all и ожидайте объединённый промис. Тогда асинхронная работа может выполняться одновременно.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 54,
    "type": "theoretical",
    "question": "Где в Node.js 20 поддерживается top-level await?",
    "options": [
      "Только в ES-модулях",
      "Только в модулях CommonJS",
      "В каждом скрипте, включая классические браузерные скрипты",
      "Только внутри тел классов"
    ],
    "correctIndex": 0,
    "explanation": "Node.js поддерживает top-level await в ES-модулях. Файлы CommonJS не могут использовать await на верхнем уровне.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "es-modules"
    ]
  },
  {
    "id": 55,
    "type": "theoretical",
    "question": "Зачем использовать return await promise внутри try/catch в async-функции?",
    "options": [
      "Это делает функцию синхронной",
      "Это не даёт промису быть принятым (adopted)",
      "Это гарантирует, что микрозадача не выполнится",
      "Это позволяет блоку catch обработать отклонение от этого промиса"
    ],
    "correctIndex": 3,
    "explanation": "При return await отклонение выбрасывается внутри блока try и может быть перехвачено локально. При return promise отклонение обходит этот блок catch.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 56,
    "type": "theoretical",
    "question": "Какой блок выполняется после try и catch независимо от того, было ли выброшено исключение?",
    "options": [
      "finally",
      "else",
      "switch",
      "default"
    ],
    "correctIndex": 0,
    "explanation": "Блок finally выполняется после завершения try и catch. Return или throw в finally может переопределить предыдущее завершение.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 57,
    "type": "theoretical",
    "question": "Какое свойство объекта Error обычно содержит трассировку стека в Node.js?",
    "options": [
      "message",
      "code",
      "name",
      "stack"
    ],
    "correctIndex": 3,
    "explanation": "Свойство stack записывает, где был создан Error. Свойство message хранит текст ошибки, а name идентифицирует тип ошибки.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 58,
    "type": "theoretical",
    "question": "Какой распространённый способ определить пользовательский тип ошибки в JavaScript?",
    "options": [
      "Создать обычную строку и выбросить её",
      "Возвращать из функции объект с именем error",
      "Расширить Error, вызвать super с сообщением и установить name",
      "Использовать JSON.stringify на Error"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательская ошибка обычно расширяет Error, вызывает родительский конструктор с сообщением и присваивает осмысленное имя. Это сохраняет поведение message и stack.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 59,
    "type": "theoretical",
    "question": "Каково поведение по умолчанию в Node.js 20, когда у отклонения промиса нет обработчика?",
    "options": [
      "Оно молча игнорируется",
      "Оно печатается только при завершении процесса",
      "Оно поднимается как необработанное отклонение в виде непойманного исключения",
      "Оно перезапускает цикл событий"
    ],
    "correctIndex": 2,
    "explanation": "Node.js 20 по умолчанию использует режим throw для необработанных отклонений. Необработанное отклонение становится непойманным исключением, если не настроена обработка.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 60,
    "type": "theoretical",
    "question": "Что происходит, когда синхронный throw происходит внутри async-функции?",
    "options": [
      "Процесс немедленно завершается",
      "Это становится SyntaxError",
      "Об этом сообщает только блок finally",
      "Это передаётся как отклонённый промис от этой async-функции"
    ],
    "correctIndex": 3,
    "explanation": "Async-функция преобразует выброшенные исключения в отклонённый возвращаемый промис. Вызывающие обрабатывают сбой с помощью catch или try/catch вокруг await.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 61,
    "type": "theoretical",
    "question": "Что делает оператор debugger при подключённом отладчике?",
    "options": [
      "Печатает трассировку стека и продолжается",
      "Выбрасывает SyntaxError в строгом режиме",
      "Создаёт паузу на точке останова в этой точке",
      "Удаляет все точки останова"
    ],
    "correctIndex": 2,
    "explanation": "Оператор debugger действует как точка останова, когда активны инструменты отладки. Если отладчик не подключён, видимого эффекта нет.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 62,
    "type": "theoretical",
    "question": "Что делает node --inspect-brk app.js?",
    "options": [
      "Запускает app.js без поддержки отладки",
      "Компилирует app.js в бинарный файл",
      "Печатает только синтаксические ошибки",
      "Запускает инспектор и ставится на паузу до выполнения пользовательского кода"
    ],
    "correctIndex": 3,
    "explanation": "Флаг --inspect-brk включает инспектор Node.js и останавливается перед первой строкой пользовательского кода. Это даёт отладчику время подключиться до продолжения выполнения.",
    "docUrl": "https://nodejs.org/api/cli.html",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 63,
    "type": "theoretical",
    "question": "Какой метод console печатает трассировку стека, помогающую найти место вызова?",
    "options": [
      "console.log",
      "console.table",
      "console.trace",
      "console.clear"
    ],
    "correctIndex": 2,
    "explanation": "console.trace печатает сообщение вместе с трассировкой стека. Она помогает определить, как выполнение достигло конкретной строки.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 64,
    "type": "theoretical",
    "question": "Что делает JSON.parse с недопустимым JSON-текстом?",
    "options": [
      "Возвращает undefined",
      "Возвращает null",
      "Выбрасывает SyntaxError",
      "Создаёт пустой объект"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse проверяет текст и выбрасывает SyntaxError, когда это не валидный JSON. Валидный JSON-текст даёт соответствующее JavaScript-значение.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 65,
    "type": "theoretical",
    "question": "Как JSON.stringify обрабатывает свойство, значение которого undefined, в объекте?",
    "options": [
      "Преобразует его в null",
      "Выводит строку undefined",
      "Пропускает это свойство",
      "Выбрасывает TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Свойства объектов со значениями undefined, функций или символов опускаются в JSON-выводе. Внутри массивов эти значения становятся null.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 66,
    "type": "theoretical",
    "question": "Что происходит с экземпляром Date, переданным в JSON.stringify?",
    "options": [
      "Он сериализуется как ISO-строка даты",
      "Он сериализуется как числовая метка времени",
      "Он сериализуется как пустой объект",
      "Он выбрасывает исключение, поскольку даты не поддерживаются"
    ],
    "correctIndex": 0,
    "explanation": "Date предоставляет метод toJSON, возвращающий строку в формате ISO. Поэтому JSON.stringify выводит именно эту строку, а не объект Date.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 67,
    "type": "theoretical",
    "question": "Какое утверждение об экспортах ES-модулей верно?",
    "options": [
      "Именованные экспорты копируются один раз и никогда не обновляются",
      "Каждый модуль автоматически экспортирует все переменные",
      "Экспорты могут быть только строками",
      "Экспорты являются живыми привязками к объявленным значениям"
    ],
    "correctIndex": 3,
    "explanation": "Экспорты ES-модулей являются живыми привязками, поэтому импортирующие модули видят последующие обновления экспортированной привязки. Импортирующие модули не могут переназначить привязку, принадлежащую экспортирующему модулю.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 68,
    "type": "theoretical",
    "question": "Как импортируется экспорт по умолчанию?",
    "options": [
      "Он должен использовать точное экспортированное имя",
      "Его можно импортировать только через require",
      "Его можно импортировать под любым локальным именем",
      "Его нужно импортировать через объект пространства имён (namespace)"
    ],
    "correctIndex": 2,
    "explanation": "У экспорта по умолчанию нет внешнего имени, поэтому импортирующий модуль выбирает локальную привязку. Именованные экспорты требуют совпадающих имён, если только при импорте не выполняется переименование.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 69,
    "type": "theoretical",
    "question": "Какое утверждение о статических объявлениях import точно?",
    "options": [
      "Они разрешаются до вычисления модуля и не могут быть условными",
      "Их можно помещать внутрь блоков if во время выполнения",
      "Они всегда возвращают промисы",
      "Они работают только в файлах CommonJS"
    ],
    "correctIndex": 0,
    "explanation": "Статические объявления import являются частью структуры модуля и разрешаются до вычисления. Условная загрузка вместо этого требует динамического import.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 70,
    "type": "theoretical",
    "question": "Какая настройка в Node.js 20 заставляет файлы .js рассматриваться как ES-модули?",
    "options": [
      "Добавление оператора module в самом начале",
      "Переименование файла в .cjs",
      "Помещение его в node_modules",
      "Установка поля type в module в ближайшем package.json"
    ],
    "correctIndex": 3,
    "explanation": "Node.js использует поле type ближайшего package.json, чтобы выбрать синтаксис модуля для файлов .js. Файл .mjs всегда является ES-модулем, а .cjs — CommonJS.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "es-modules",
      "package-json"
    ]
  },
  {
    "id": 71,
    "type": "theoretical",
    "question": "Что предоставляет import.meta.url в ES-модуле?",
    "options": [
      "Версию пакета в виде URL",
      "URL реестра npm",
      "File URL текущего модуля",
      "Промис для экспорта по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.url — это file URL текущего файла модуля. Код Node.js часто преобразует его в путь с помощью fileURLToPath из node:url.",
    "docUrl": "https://nodejs.org/api/esm.html",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 72,
    "type": "theoretical",
    "question": "Что возвращает динамический import()?",
    "options": [
      "Промис, разрешающийся в объект пространства имён модуля",
      "Синхронный объект модуля",
      "Булево значение, указывающее, существует ли файл",
      "Поток Node.js"
    ],
    "correctIndex": 0,
    "explanation": "Динамический import возвращает промис, разрешающийся в загруженный объект пространства имён модуля. Его можно использовать условно и внутри функций.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 73,
    "type": "theoretical",
    "question": "Что возвращает require() при загрузке модуля CommonJS?",
    "options": [
      "Значение module.exports",
      "Всегда экспорт по умолчанию",
      "Промис для модуля",
      "Исходный код в виде строки"
    ],
    "correctIndex": 0,
    "explanation": "require синхроничен и возвращает значение, найденное в module.exports. Экспорты по умолчанию в ES-модулях — это не тот же механизм.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 74,
    "type": "theoretical",
    "question": "Каков эффект присваивания нового объекта переменной exports в CommonJS?",
    "options": [
      "Это автоматически заменяет module.exports",
      "Это выбрасывает TypeError",
      "Это меняет только локальную переменную exports, а не экспортируемое значение",
      "Это преобразует файл в ES-модуль"
    ],
    "correctIndex": 2,
    "explanation": "exports изначально является ссылкой на module.exports, но присваивание в exports лишь переназначает локальную переменную. Чтобы заменить экспортируемое значение, присваивайте в module.exports.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 75,
    "type": "theoretical",
    "question": "Как Node.js обрабатывает повторные вызовы require для одного и того же разрешённого файла CommonJS?",
    "options": [
      "Он повторно выполняет файл каждый раз",
      "Он возвращает undefined после первого вызова",
      "Он создаёт свежую копию в рабочем потоке",
      "Он возвращает кэшированный объект module.exports"
    ],
    "correctIndex": 3,
    "explanation": "Модули CommonJS кэшируются по разрешённому имени файла после первой загрузки. Последующие вызовы require возвращают то же значение module.exports, если кэш не изменён.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 76,
    "type": "theoretical",
    "question": "Какое поле package.json традиционно обозначает основную точку входа пакета?",
    "options": [
      "main",
      "start",
      "browser",
      "engines"
    ],
    "correctIndex": 0,
    "explanation": "Поле main называет файл точки входа по умолчанию, когда не используется exports. Современные пакеты часто используют exports для определения публичных точек входа.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 77,
    "type": "theoretical",
    "question": "Что предоставляет поле exports в package.json?",
    "options": [
      "Список зависимостей для установки",
      "Настройку цели компилятора",
      "Формат lock-файла",
      "Определённые публичные точки входа и ограничения на глубокие импорты"
    ],
    "correctIndex": 3,
    "explanation": "Поле exports контролирует, что потребители пакета могут импортировать. Пути, не перечисленные там, могут быть заблокированы, даже если такие файлы существуют в пакете.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 78,
    "type": "theoretical",
    "question": "Для диапазона зависимости ^1.2.3 какое обновление разрешает семантическое версионирование npm?",
    "options": [
      "1.2.2",
      "2.0.0",
      "1.9.0",
      "0.9.0"
    ],
    "correctIndex": 2,
    "explanation": "Диапазон с кареткой при мажорной версии 1 разрешает версии от 1.2.3 до, но не включая, 2.0.0. Он фиксирует мажорную версию, разрешая совместимые минорные и патч-обновления.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 79,
    "type": "theoretical",
    "question": "Как Node.js разрешает голый спецификатор, такой как require('left-pad')?",
    "options": [
      "Он ищет в родительских каталогах node_modules и точках входа пакета",
      "Он всегда читает только из текущего файла",
      "Он скачивает пакет из npm во время выполнения",
      "Он рассматривает его как встроенный модуль с именем left-pad"
    ],
    "correctIndex": 0,
    "explanation": "Голые спецификаторы разрешаются поиском каталогов node_modules от места импортирования вверх. Затем метаданные пакета определяют точку входа или цель exports.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 80,
    "type": "theoretical",
    "question": "Какое утверждение о globalThis в модулях Node.js верно?",
    "options": [
      "Он доступен только в браузерах",
      "Он является псевдонимом require",
      "Он содержит все переменные верхнего уровня из каждого модуля",
      "Он ссылается на глобальный объект и даёт доступ к глобальным объектам, таким как setTimeout"
    ],
    "correctIndex": 3,
    "explanation": "globalThis предоставляет стандартный способ доступа к глобальному объекту в разных средах. Объявления верхнего уровня в CommonJS и ES-модулях остаются ограниченными модулем, а не становятся глобальными свойствами.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 81,
    "type": "theoretical",
    "question": "В Node.js какой стандартный идентификатор ссылается на глобальный объект и также работает в браузерах?",
    "options": [
      "globalThis",
      "window",
      "self",
      "root"
    ],
    "correctIndex": 0,
    "explanation": "globalThis — стандартное имя глобального объекта, доступное как в Node.js, так и в браузерах. Node.js также предоставляет устаревший псевдоним global, а window и self специфичны для браузеров.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 82,
    "type": "theoretical",
    "question": "Какая пара идентификаторов внедряется в модуль CommonJS, чтобы открыть каталог модуля и путь к файлу?",
    "options": [
      "dirname и filename",
      "process.cwd() и process.argv",
      "__dirname и __filename",
      "module.dir и module.file"
    ],
    "correctIndex": 2,
    "explanation": "Модули CommonJS получают __dirname и __filename в качестве локальных глобальных переменных, содержащих каталог и полный путь к файлу модуля. Они не определены в ES-модулях, где вместо этого используется import.meta.url.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "globals",
      "commonjs"
    ]
  },
  {
    "id": 83,
    "type": "theoretical",
    "question": "При запуске node app.js --port 3000 что содержит process.argv[1]?",
    "options": [
      "Путь к исполняемому файлу Node.js",
      "Путь к app.js",
      "Строку --port",
      "Число 3000"
    ],
    "correctIndex": 1,
    "explanation": "process.argv[0] — путь к исполняемому файлу Node.js, а process.argv[1] — путь к запускаемому скрипту. Пользовательские аргументы, такие как --port, начинаются с process.argv[2].",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 84,
    "type": "theoretical",
    "question": "Какой метод process немедленно завершает текущий процесс Node.js с указанным кодом выхода?",
    "options": [
      "process.quit(code)",
      "process.stop(code)",
      "process.kill(code)",
      "process.exit(code)"
    ],
    "correctIndex": 3,
    "explanation": "process.exit(code) немедленно завершает процесс с заданным числовым кодом, по умолчанию равным 0. Он может оборвать ожидающую асинхронную работу, поэтому часто безопаснее установить process.exitCode и дать циклу событий завершиться.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 85,
    "type": "theoretical",
    "question": "Какое событие process срабатывает, когда исключение распространяется к циклу событий без перехвата?",
    "options": [
      "uncaughtException",
      "unhandledRejection",
      "beforeExit",
      "warning"
    ],
    "correctIndex": 0,
    "explanation": "Событие uncaughtException испускается, когда исключение не перехватывается нигде в синхронном стеке вызовов. Это ловушка последней инстанции для очистки и журналирования, и после неё процесс обычно следует перезапускать.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "error-handling"
    ]
  },
  {
    "id": 86,
    "type": "theoretical",
    "question": "Как переменные окружения читаются изнутри программы Node.js?",
    "options": [
      "Через глобальный объект env",
      "Через process.config.env",
      "Через process.env в виде строковых свойств",
      "Путём требования модуля env"
    ],
    "correctIndex": 2,
    "explanation": "process.env хранит переменные окружения в виде пар ключ-значение, и все значения являются строками. Чтение или установка свойства, такого как process.env.PORT, влияет на текущий процесс и порождаемые им дочерние процессы.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 87,
    "type": "theoretical",
    "question": "Какое распространённое соглашение используется для переменной окружения NODE_ENV в приложениях Node.js?",
    "options": [
      "Она устанавливает версию Node.js во время выполнения",
      "Она указывает среду выполнения, такую как разработка или продакшн",
      "Она заставляет цикл событий остановиться",
      "Она напрямую настраивает сборщик мусора"
    ],
    "correctIndex": 1,
    "explanation": "NODE_ENV — это соглашение, а не встроенная возможность Node.js, используемое для обозначения среды выполнения, такой как development, test или production. Библиотеки и фреймворки читают её, чтобы настраивать журналирование, кэширование и другое поведение.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 88,
    "type": "theoretical",
    "question": "В какие потоки по умолчанию пишут console.log и console.error в Node.js?",
    "options": [
      "console.log пишет в stdout, а console.error — в stderr",
      "Оба пишут в stdout",
      "console.log пишет в stderr, а console.error — в stdout",
      "Оба пишут в stderr"
    ],
    "correctIndex": 0,
    "explanation": "console.log пишет в стандартный вывод, а console.error — в стандартный вывод ошибок. Такое разделение позволяет оболочкам и инструментам журналирования маршрутизировать обычный вывод и диагностику независимо.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 89,
    "type": "theoretical",
    "question": "Какая пара методов console измеряет и печатает затраченное время операции?",
    "options": [
      "console.start(label) и console.stop(label)",
      "console.begin(label) и console.finish(label)",
      "console.timer(label) и console.timerEnd(label)",
      "console.time(label) и console.timeEnd(label)"
    ],
    "correctIndex": 3,
    "explanation": "console.time(label) запускает именованный таймер, а console.timeEnd(label) останавливает его и печатает затраченное время. Метки должны совпадать, и одновременно может работать несколько таймеров с разными метками.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "debugging"
    ]
  },
  {
    "id": 90,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает setTimeout(fn, 0) по сравнению с setImmediate(fn) на верхнем уровне скрипта?",
    "options": [
      "Они всегда выполняются в фиксированном порядке",
      "setTimeout гарантированно выполнится первым",
      "Их относительный порядок не гарантирован при планировании из главного модуля",
      "setImmediate является синонимом setTimeout с нулевой задержкой"
    ],
    "correctIndex": 2,
    "explanation": "На верхнем уровне порядок колбэка setTimeout с нулевой задержкой и колбэка setImmediate недетерминирован и может меняться от запуска к запуску. Однако внутри I/O-колбэка setImmediate всегда выполняется раньше таймера с нулевой задержкой.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 91,
    "type": "theoretical",
    "question": "Какая функция отменяет таймер, ранее созданный с помощью setInterval?",
    "options": [
      "cancelInterval(timer)",
      "clearInterval(timer)",
      "stopInterval(timer)",
      "Только clearTimeout(timer)"
    ],
    "correctIndex": 1,
    "explanation": "clearInterval(timer) останавливает повторяющийся таймер, возвращённый setInterval. Внутренне clearTimeout и clearInterval взаимозаменяемы, но использование совпадающей функции ясно выражает намерение.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 92,
    "type": "theoretical",
    "question": "Что предоставляет модуль timers/promises в Node.js?",
    "options": [
      "Синхронную функцию сна, блокирующую поток",
      "Способ поставить цикл событий на паузу",
      "Автоматическую отмену всех таймеров",
      "Версии на основе промисов для setTimeout, setInterval и setImmediate"
    ],
    "correctIndex": 3,
    "explanation": "Модуль timers/promises экспортирует варианты на основе промисов, такие как setTimeout, setInterval, setImmediate и setIdle. Возвращаемые промисы можно ожидать, а базовые таймеры поддерживают ref и unref.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 93,
    "type": "theoretical",
    "question": "Какая последовательность правильно перечисляет основные фазы цикла событий Node.js по порядку?",
    "options": [
      "timers, pending callbacks, poll, check, close callbacks",
      "poll, timers, check, microtasks, close",
      "check, timers, poll, pending callbacks, close",
      "timers, check, poll, pending callbacks, close callbacks"
    ],
    "correctIndex": 0,
    "explanation": "Каждая итерация цикла событий выполняет timers, затем pending callbacks, затем poll, затем check и наконец close callbacks. Микрозадачи из process.nextTick и разрешённых промисов очищаются между фазами и колбэками.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 94,
    "type": "theoretical",
    "question": "В чём ключевое различие между process.nextTick и queueMicrotask в Node.js?",
    "options": [
      "nextTick выполняется после таймеров, а queueMicrotask — до них",
      "queueMicrotask синхронна, а nextTick асинхронен",
      "Колбэки nextTick выполняются раньше микрозадач промисов, и рекурсия nextTick может заставлять цикл событий голодать",
      "Они абсолютно одинаковы под разными именами"
    ],
    "correctIndex": 2,
    "explanation": "Очередь nextTick очищается раньше очереди микрозадач промисов, а рекурсивное планирование колбэков nextTick может помешать циклу событий продвигаться. queueMicrotask и колбэки промисов используют одну и ту же очередь микрозадач.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 95,
    "type": "theoretical",
    "question": "Какую роль пул потоков libuv играет в Node.js?",
    "options": [
      "Он выполняет все JavaScript-колбэки параллельно",
      "Он выносит такие операции, как работа с файловой системой и поиски DNS, чтобы цикл событий оставался свободным",
      "Он планирует таймеры раньше цикла событий",
      "Он выполняет сборку мусора только в фоновом потоке"
    ],
    "correctIndex": 1,
    "explanation": "libuv использует пул рабочих потоков для операций, которые нельзя выполнять неблокирующе на уровне ОС, таких как многие вызовы файловой системы и разрешение DNS. JavaScript-колбэки при этом выполняются в единственном главном потоке цикла событий.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv"
    ]
  },
  {
    "id": 96,
    "type": "theoretical",
    "question": "Почему синхронный цикл с интенсивной нагрузкой на CPU может помешать серверу Node.js обрабатывать другие запросы?",
    "options": [
      "Потому что каждый запрос получает собственный поток, который должен ждать",
      "Потому что libuv отключает пул потоков во время вычислений",
      "Потому что таймеры перестают срабатывать, когда сервер простаивает",
      "Потому что Node.js выполняет JavaScript в единственном главном потоке и не может переключиться, пока текущая задача не завершится"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript-колбэки выполняются в одном главном потоке, поэтому долгое синхронное вычисление занимает этот поток и не даёт циклу событий очистить другие колбэки. Работа, ограниченная CPU, обычно переносится в рабочие потоки или дочерние процессы.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "event-loop"
    ]
  },
  {
    "id": 97,
    "type": "theoretical",
    "question": "Какой API Node.js реализует интерфейс EventTarget для диспетчеризации и прослушивания событий?",
    "options": [
      "EventTarget из глобальной области видимости",
      "Только events.EventEmitter",
      "stream.Readable",
      "util.types"
    ],
    "correctIndex": 0,
    "explanation": "Node.js предоставляет глобальный EventTarget, совместимый с браузерным API, и основные объекты, такие как AbortSignal, реализуют его. EventEmitter — более старый специфичный для Node API событий, это отдельный интерфейс.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 98,
    "type": "theoretical",
    "question": "При использовании EventTarget в Node.js что делает передача { once: true } в addEventListener?",
    "options": [
      "Немедленно испускает событие",
      "Удаляет все слушатели события",
      "Добавляет слушатель, удаляемый после его первого вызова",
      "Преобразует излучатель (emitter) в поток"
    ],
    "correctIndex": 2,
    "explanation": "Опция once регистрирует слушатель, который срабатывает не более одного раза и затем автоматически удаляется. EventEmitter предоставляет то же поведение через свой метод once.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 99,
    "type": "theoretical",
    "question": "Какой метод EventEmitter регистрирует слушатель, выполняющийся каждый раз при испускании именованного события?",
    "options": [
      "emitter.listen(fn)",
      "emitter.on(event, fn)",
      "emitter.subscribe(fn)",
      "emitter.add(fn)"
    ],
    "correctIndex": 1,
    "explanation": "emitter.on регистрирует постоянного слушателя для имени события, а emitter.emit синхронно вызывает всех зарегистрированных слушателей. Метод once регистрирует слушатель, удаляемый после одного вызова.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 100,
    "type": "theoretical",
    "question": "Что возвращает EventEmitter.emit при вызове в Node.js?",
    "options": [
      "Промис",
      "Возвращаемое значение последнего слушателя",
      "Всегда undefined",
      "Булево значение, указывающее, были ли у события слушатели"
    ],
    "correctIndex": 3,
    "explanation": "emit возвращает true, если для события был зарегистрирован хотя бы один слушатель, и false в противном случае. Возвращаемые значения слушателей игнорируются, а сами слушатели вызываются синхронно в порядке регистрации.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Что происходит, когда EventEmitter испускает событие error при отсутствии зарегистрированного слушателя ошибки?",
    "options": [
      "Выбрасывается исключение",
      "Это молча игнорируется",
      "Это испускается снова позже",
      "Это записывается в stdout"
    ],
    "correctIndex": 0,
    "explanation": "Событие error особое: его испускание без зарегистрированного слушателя выбрасывает непойманное исключение. Поэтому регистрацию слушателя ошибок нужно делать всегда, когда излучатель может завершиться с ошибкой.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Для чего нужен emitter.setMaxListeners(n) в Node.js?",
    "options": [
      "Он ограничивает число различных имён событий",
      "Он ограничивает число испусканий в секунду",
      "Он настраивает порог предупреждения о слишком большом числе слушателей одного события",
      "Он удаляет дублирующихся слушателей"
    ],
    "correctIndex": 2,
    "explanation": "EventEmitter по умолчанию предупреждает, когда к одному событию прикреплено более десяти слушателей, поскольку это часто указывает на утечку. setMaxListeners повышает или понижает этот порог предупреждения для излучателя.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Для чего в основном используется AsyncLocalStorage в Node.js?",
    "options": [
      "Для хранения данных в файловой системе",
      "Для передачи контекста через асинхронные вызовы без его явной передачи",
      "Для создания рабочих потоков",
      "Для сериализации объектов в JSON"
    ],
    "correctIndex": 1,
    "explanation": "AsyncLocalStorage хранит контекст, который следует за цепочкой асинхронного выполнения через колбэки и промисы. Он обычно используется для идентификаторов запросов и трассировки без протягивания значений сквозь каждую функцию.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Что позволяет наблюдать модуль async_hooks в Node.js?",
    "options": [
      "Только длительности таймеров",
      "Коды состояния HTTP",
      "Выделения памяти по функциям",
      "Жизненный цикл асинхронных ресурсов и их связи запуска"
    ],
    "correctIndex": 3,
    "explanation": "async_hooks предоставляет хуки, такие как init, before, after и destroy, которые срабатывают в течение жизни асинхронных ресурсов. Каждый ресурс записывает asyncId ресурса, который его запустил.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Что делает vm.runInNewContext в Node.js?",
    "options": [
      "Компилирует и выполняет код во вновь созданном контексте V8",
      "Выполняет код только в текущем глобальном контексте",
      "Запускает новый процесс Node.js",
      "Создаёт рабочий поток"
    ],
    "correctIndex": 0,
    "explanation": "vm.runInNewContext компилирует скрипт и выполняет его внутри свежего контекста V8 с собственным глобальным объектом. Необязательный объект sandbox поставляет глобальные переменные, видимые этому контексту.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Какое утверждение о контекстах vm в Node.js верно?",
    "options": [
      "Они являются сильной границей безопасности для недоверенного кода",
      "Они не могут получить доступ ни к каким встроенным средствам JavaScript",
      "Они обеспечивают изоляцию, но не являются безопасной песочницей для недоверенного кода",
      "Они всегда выполняются в отдельном процессе ОС"
    ],
    "correctIndex": 2,
    "explanation": "Модуль vm изолирует контексты выполнения, но прямо заявлено, что он не является механизмом безопасности против враждебного кода. Недоверенный код следует выполнять в отдельном процессе с ограниченными привилегиями.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "В REPL Node.js что хранит специальная переменная _?",
    "options": [
      "Текущий рабочий каталог",
      "Результат последнего вычисленного выражения",
      "Объект process",
      "Пустую строку"
    ],
    "correctIndex": 1,
    "explanation": "REPL присваивает результат самого недавнего выражения переменной с подчёркиванием. Явное присваивание в неё отключает это особое поведение для сессии.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Какая точечная команда REPL печатает список доступных точечных команд?",
    "options": [
      ".exit",
      ".clear",
      ".save",
      ".help"
    ],
    "correctIndex": 3,
    "explanation": "Ввод .help в REPL Node.js перечисляет доступные точечные команды. Другие команды включают .exit для выхода из REPL и .clear для сброса контекста.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Что преобразует util.promisify в Node.js?",
    "options": [
      "Функцию в стиле error-first колбэка в функцию, возвращающую промис",
      "Промис в колбэк",
      "Поток в Buffer",
      "JSON-строку в объект"
    ],
    "correctIndex": 0,
    "explanation": "util.promisify оборачивает функцию, у которой последний аргумент — error-first колбэк, чтобы вместо этого она возвращала промис. Отклонения несут ошибку, которая была бы передана в качестве первого аргумента колбэка.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Для чего в основном используется util.inspect в Node.js?",
    "options": [
      "Для разбора JSON-входа",
      "Для сравнения объектов по идентичности",
      "Для создания читаемого строкового представления объекта для отладки",
      "Для измерения затраченного времени"
    ],
    "correctIndex": 2,
    "explanation": "util.inspect возвращает строковое представление значения с настраиваемыми глубиной, цветами и обработкой циклических ссылок. console.log использует его внутри при форматировании объектов.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Что возвращает util.format в Node.js?",
    "options": [
      "Buffer",
      "Отформатированную строку с плейсхолдерами в стиле printf",
      "Промис",
      "Разобранный JSON-объект"
    ],
    "correctIndex": 1,
    "explanation": "util.format строит строку, заменяя плейсхолдеры, такие как %s и %d, переданными аргументами. Лишние аргументы добавляются в конец полученной строки.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Что предоставляет util.debuglog(name)?",
    "options": [
      "Функцию, всегда пишущую в stdout",
      "Помощник точки останова отладчика",
      "HTTP-отладочную конечную точку",
      "Функцию, пишущую в stderr только когда NODE_DEBUG включает name"
    ],
    "correctIndex": 3,
    "explanation": "util.debuglog возвращает функцию журналирования, активную только когда переменная окружения NODE_DEBUG содержит заданное имя раздела. Неактивные вызовы становятся no-op с минимальными издержками.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Что предоставляет модуль util.types в Node.js?",
    "options": [
      "Предикаты для внутренних типов V8, такие как isDate и isPromise",
      "Помощники, преобразующие значения в строки",
      "Валидатор JSON-схем",
      "Компилятор TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "util.types предоставляет предикаты, идентифицирующие внутренние типы объектов V8, например isDate, isPromise и isMap. Они полезны, когда значение нужно проверить сверх того, что надёжно определяет instanceof.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Что делает Promise.all, получив массив промисов?",
    "options": [
      "Разрешается, как только любой промис разрешится",
      "Выполняет промисы последовательно",
      "Разрешается массивом значений, когда все разрешатся, и отклоняется, если любой отклонится",
      "Игнорирует отклонённые промисы"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all запускает промисы вместе и исполняется (fulfills) массивом результатов в входном порядке, когда каждый промис исполнится. Если любой промис отклонится, объединённый промис отклоняется с этой причиной.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Что async-функция всегда возвращает в JavaScript?",
    "options": [
      "Синхронное значение",
      "Промис",
      "Функцию-колбэк",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Async-функция всегда возвращает промис, даже когда возвращает обычное значение или вообще ничего. Возвращённый промис разрешается результатом функции или отклоняется, если функция выбрасывает исключение.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Какое утверждение об импортах ES-модулей верно?",
    "options": [
      "Импорты являются скопированными значениями, вычисляемыми в момент вызова",
      "import работает только внутри файлов CommonJS",
      "Модули никогда не всплывают объявления (hoisting)",
      "Импортированные привязки живые, а импорты всплывают (hoisted)"
    ],
    "correctIndex": 3,
    "explanation": "Импорты ES-модулей всплывают и создают живые привязки, отражающие последующие изменения в экспортирующем модуле. Это отличается от CommonJS, где require читает снимок экспортированного объекта в момент загрузки.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Что происходит, когда один и тот же модуль требуется несколько раз в Node.js?",
    "options": [
      "Он загружается один раз, а при последующих вызовах возвращаются кэшированные экспорты",
      "Он повторно выполняется при каждом вызове",
      "Он выбрасывает ошибку",
      "Он создаёт отдельный экземпляр при каждом вызове"
    ],
    "correctIndex": 0,
    "explanation": "Node.js кэширует загруженные модули CommonJS по разрешённому имени файла, поэтому последующие вызовы require возвращают тот же объект экспортов без повторного выполнения тела модуля. Чтобы заставить повторное выполнение, требуется удалить запись кэша.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Какой метод преобразует JavaScript-объект в JSON-строку?",
    "options": [
      "JSON.parse",
      "Object.toJSON",
      "JSON.stringify",
      "JSON.convert"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify сериализует значение в JSON-строку, а JSON.parse выполняет обратную операцию. Функции и свойства со значением undefined опускаются в сериализованном выводе.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Какая конструкция перехватывает ошибки, выброшенные внутри блока try в JavaScript?",
    "options": [
      "finally",
      "catch",
      "then",
      "except"
    ],
    "correctIndex": 1,
    "explanation": "Конструкция catch получает выброшенное значение и выполняется при возникновении исключения в блоке try. Конструкция finally выполняется после неё независимо от того, была ли выброшена ошибка.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Каков принятый по соглашению порядок аргументов error-first колбэка Node.js?",
    "options": [
      "callback(result, error)",
      "callback(error)",
      "callback(success, result)",
      "callback(error, result)"
    ],
    "correctIndex": 3,
    "explanation": "По соглашению первым аргументом колбэка является ошибка или null, а последующие аргументы несут результат. Этот шаблон позволяет основным API согласованно сообщать о сбоях без асинхронного выбрасывания.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Какой список называет четыре основных типа потоков в Node.js?",
    "options": [
      "Readable, Writable, Duplex, Transform",
      "Input, Output, Error, Debug",
      "Sync, Async, Buffered, Unbuffered",
      "File, Network, Memory, Console"
    ],
    "correctIndex": 0,
    "explanation": "Node.js определяет потоки Readable для чтения, Writable для записи, Duplex для обоих направлений и Transform, изменяющие данные по мере их прохождения.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Что такое Buffer в Node.js?",
    "options": [
      "Парсер JSON",
      "Очередь промисов",
      "Буфер необработанных бинарных данных фиксированного размера, выделенный вне кучи V8",
      "Тип HTTP-заголовка"
    ],
    "correctIndex": 2,
    "explanation": "Buffer представляет последовательность байтов фиксированной длины и поддерживается памятью, выделенной вне кучи V8. Он используется для бинарных данных, таких как содержимое файлов и сетевые полезные нагрузки.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Что предоставляет модуль fs/promises в Node.js?",
    "options": [
      "Только синхронные API файловой системы",
      "Версии методов файловой системы на основе промисов",
      "API только для наблюдения (watch)",
      "Исключительно потоки"
    ],
    "correctIndex": 1,
    "explanation": "Модуль fs/promises предоставляет методы файловой системы, возвращающие промисы вместо принятия колбэков. Они интегрируются с async и await и отклоняются при ошибках файловой системы.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "promises"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Какой метод path объединяет сегменты пути, нормализуя разделители?",
    "options": [
      "path.basename",
      "path.parse",
      "path.resolve",
      "path.join"
    ],
    "correctIndex": 3,
    "explanation": "path.join объединяет сегменты пути и нормализует их в единый путь. path.resolve также нормализует, но всегда даёт абсолютный путь на основе текущего рабочего каталога.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Какая функция модуля http создаёт HTTP-сервер в Node.js?",
    "options": [
      "http.createServer",
      "http.createClient",
      "http.listen",
      "http.newServer"
    ],
    "correctIndex": 0,
    "explanation": "http.createServer принимает слушатель запросов и возвращает экземпляр http.Server. Сервер начинает принимать подключения после вызова его метода listen.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Какая функция crypto генерирует криптографически случайный UUID по RFC 4122?",
    "options": [
      "crypto.createHash",
      "crypto.randomBytes",
      "crypto.randomUUID",
      "crypto.uuid"
    ],
    "correctIndex": 2,
    "explanation": "crypto.randomUUID возвращает случайный UUID версии 4, сгенерированный криптографическим генератором случайных чисел. crypto.randomBytes возвращает необработанные случайные байты и требует ручного форматирования для построения UUID.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Что предоставляет модуль os в Node.js?",
    "options": [
      "Помощники HTTP-маршрутизации",
      "Утилиты и информацию, связанные с операционной системой",
      "API для манипуляции DOM",
      "Функции обработки изображений"
    ],
    "correctIndex": 1,
    "explanation": "Модуль os предоставляет такую информацию, как платформу, архитектуру, сведения о CPU, свободную память и пути временных каталогов. Он не предоставляет веб- или DOM-функциональность.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "В чём ключевое различие между child_process.spawn и child_process.exec?",
    "options": [
      "spawn возвращает буферизованный вывод, а exec передаёт его потоком",
      "exec может запускать только встроенные команды оболочки",
      "spawn синхронен, а exec асинхронен",
      "spawn передаёт вывод потоком через события, а exec буферизует вывод и передаёт его в колбэк"
    ],
    "correctIndex": 3,
    "explanation": "spawn запускает процесс и предоставляет его stdout и stderr в виде потоков для инкрементной обработки. exec буферизует весь вывод и доставляет его в колбэк после завершения команды.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Как рабочие потоки по умолчанию взаимодействуют с главным потоком?",
    "options": [
      "Через передачу сообщений с postMessage и MessagePort, необязательно с SharedArrayBuffer",
      "Путём прямого совместного использования всех переменных",
      "Через глобальные переменные",
      "Они вообще не могут взаимодействовать"
    ],
    "correctIndex": 0,
    "explanation": "У рабочих потоков отдельные изоляты V8, и они обмениваются данными через каналы MessagePort с помощью postMessage. SharedArrayBuffer можно использовать, когда обоим потокам нужен доступ к одной и той же разделяемой памяти.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Какое пространство кучи V8 хранит вновь выделенные недолговечные объекты?",
    "options": [
      "Old space",
      "Code space",
      "Young generation, также называемая new space",
      "Large object space"
    ],
    "correctIndex": 2,
    "explanation": "Новые объекты выделяются в young generation, где частые малые сборки мусора дёшево освобождают недолговечные значения. Объекты, пережившие достаточное число сборок, продвигаются в old space.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Какое утверждение о Promise верно?",
    "options": [
      "Promise всегда разрешается немедленно после создания.",
      "Promise может представлять только синхронную работу.",
      "Promise должен иметь ровно два обработчика then.",
      "Promise начинается в pending и может завершиться один раз исполнением или отклонением."
    ],
    "correctIndex": 3,
    "explanation": "Promise начинается в состоянии pending и переходит в fulfilled или rejected только один раз. После завершения его состояние больше не меняется.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Что происходит, когда любой входной промис, переданный в Promise.all, отклоняется?",
    "options": [
      "Возвращённый промис отклоняется с этой причиной отклонения.",
      "Возвращённый промис ждёт, пока все остальные промисы исполнятся.",
      "Возвращённый промис исполняется массивом, содержащим только fulfilled-значения.",
      "Отклонённый входной промис автоматически повторяется."
    ],
    "correctIndex": 0,
    "explanation": "Promise.all отклоняется, как только отклоняется один входной промис. Другие операции могут продолжаться, но объединённый промис их не ждёт.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Какова основная цель Promise.prototype.finally?",
    "options": [
      "Заменить отклонение исполнением (fulfillment).",
      "Выполнять очистку только при отклонении промиса.",
      "Создать промис, который никогда не завершается.",
      "Выполнить колбэк после завершения промиса, не изменяя завершённое значение."
    ],
    "correctIndex": 3,
    "explanation": "finally выполняется при завершении промиса в любом случае. Возврат обычного значения из колбэка сохраняет исходное fulfilled-значение или причину отклонения.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "В async-функции что происходит, когда ожидаемый промис отклоняется?",
    "options": [
      "Отклонение преобразуется в разрешённое значение undefined.",
      "Отклонение выбрасывается в выражении await и может быть перехвачено с помощью try и catch.",
      "Функция продолжается после выражения await, не выполняя последующие строки.",
      "Цикл событий останавливается до перезапуска процесса."
    ],
    "correctIndex": 1,
    "explanation": "await распаковывает значение исполненного промиса или выбрасывает причину отклонения внутрь async-функции. Окружающие try и catch могут обработать эту выброшенную причину.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Что возвращает async-функция, если она выбрасывает исключение вместо того, чтобы вернуть значение?",
    "options": [
      "Исключение синхронно распространяется к вызывающему коду",
      "Промис, отклонённый с выброшенным значением",
      "undefined, а ошибка игнорируется",
      "Отклонённый промис только если функция также использовала await"
    ],
    "correctIndex": 1,
    "explanation": "Async-функция всегда возвращает промис. Выброс исключения внутри неё не распространяется синхронно: возвращаемый промис отклоняется с выброшенным значением, и вызывающий код обрабатывает его через await в try/catch или через .catch().",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Для чего соглашение Node.js об error-first колбэках использует первый аргумент колбэка?",
    "options": [
      "Только для результата операции.",
      "Для длительности тайм-аута.",
      "Для значения ошибки или null при отсутствии ошибки.",
      "Для фазы цикла событий."
    ],
    "correctIndex": 2,
    "explanation": "Колбэки ядра Node обычно передают ошибку в качестве первого аргумента. Успешные колбэки обычно передают туда null и предоставляют результаты в последующих аргументах.",
    "docUrl": "https://nodejs.org/api/errors.html",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Какая проблема в коде Node.js обычно называется callback hell (ад колбэков)?",
    "options": [
      "Слишком мало колбэков в асинхронной программе.",
      "Колбэк, вызываемый ровно один раз.",
      "Синхронная функция, возвращающая Promise.",
      "Глубоко вложенные колбэки, затрудняющие чтение потока управления."
    ],
    "correctIndex": 3,
    "explanation": "Callback hell относится к глубоко вложенным асинхронным колбэкам, часто с повторяющимися проверками ошибок. Промисы и async-функции могут выпрямить эту структуру.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Какой метод планирования выполняет свой колбэк после завершения текущей операции, но до таймеров, запланированных с setTimeout?",
    "options": [
      "setImmediate",
      "process.nextTick",
      "setInterval",
      "fs.readFile"
    ],
    "correctIndex": 1,
    "explanation": "Колбэки process.nextTick выполняются после того, как текущий стек JavaScript развернётся, и до перехода цикла событий к таймерам. Чрезмерное использование может голодать I/O.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Какой список соответствует основным фазам цикла событий Node.js по порядку?",
    "options": [
      "Timers, pending callbacks, poll, check, close callbacks.",
      "Poll, timers, microtasks, close callbacks, check.",
      "Check, timers, pending callbacks, poll, microtasks.",
      "Microtasks, timers, check, poll, pending callbacks."
    ],
    "correctIndex": 0,
    "explanation": "Итерация цикла обрабатывает timers, затем pending callbacks, затем poll, затем check, затем close callbacks. Микрозадачи и колбэки nextTick очищаются между отдельными колбэками.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Внутри I/O-колбэка какой API планирует работу на фазу check цикла событий?",
    "options": [
      "setImmediate",
      "setTimeout с задержкой 0",
      "process.nextTick",
      "Promise.resolve"
    ],
    "correctIndex": 0,
    "explanation": "Колбэки setImmediate выполняются в фазе check после фазы poll. Внутри I/O-колбэка он обычно выполняется раньше setTimeout с нулевой задержкой.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Что возвращает setInterval в Node.js?",
    "options": [
      "Целочисленный идентификатор, всегда равный 1.",
      "Промис, разрешающийся при каждом тике.",
      "Экземпляр EventEmitter.",
      "Объект Timeout, который можно передать в clearInterval."
    ],
    "correctIndex": 3,
    "explanation": "setInterval возвращает объект Timeout. Передача этого объекта в clearInterval отменяет будущие выполнения интервала.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Какой метод EventEmitter добавляет слушатель, удаляемый после его первого вызова?",
    "options": [
      "addListener",
      "once",
      "on",
      "emit"
    ],
    "correctIndex": 1,
    "explanation": "once регистрирует слушатель, выполняющийся для события не более одного раза. После выполнения излучатель удаляет его из массива слушателей.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Как EventEmitter.emit по умолчанию вызывает слушателей?",
    "options": [
      "Асинхронно в новом рабочем потоке.",
      "Синхронно в порядке регистрации слушателей.",
      "Только после следующей фазы timers.",
      "В случайном порядке, чтобы избежать голодания."
    ],
    "correctIndex": 1,
    "explanation": "emit вызывает слушателей синхронно в порядке регистрации. Поэтому долгоживущие слушатели задерживают текущий стек вызовов и цикл событий.",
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
    "question": "Что происходит, когда EventEmitter испускает \"error\" без зарегистрированного слушателя ошибок?",
    "options": [
      "Событие молча игнорируется.",
      "Излучатель повторяет событие.",
      "Выбрасывается Error, который может уронить процесс, если не обработан.",
      "Массив слушателей очищается."
    ],
    "correctIndex": 2,
    "explanation": "Событие \"error\" особое в Node.js. Если его не обрабатывает слушатель, ошибка выбрасывается.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Какое утверждение описывает читаемый поток (Readable) в текущем режиме (flowing mode)?",
    "options": [
      "Данные доступны только через read после вызова pause.",
      "Поток никогда нельзя поставить на паузу.",
      "Поток автоматически пишет в сокет.",
      "Данные испускаются через события data, как только потребитель подключается."
    ],
    "correctIndex": 3,
    "explanation": "В текущем режиме Readable испускает события data потребителям. В режиме паузы данные читаются явно с помощью read или асинхронного итератора.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Что должен сделать потребитель записываемого потока, когда write возвращает false?",
    "options": [
      "Приостановить производство данных и подождать события drain перед новыми записями.",
      "Немедленно снова вызывать write в плотном цикле.",
      "Проигнорировать значение, поскольку оно лишь сообщает о форматировании.",
      "Уничтожить процесс."
    ],
    "correctIndex": 0,
    "explanation": "write возвращает false, когда внутренний буфер достиг highWaterMark. Производители учитывают обратное давление, дожидаясь drain перед продолжением.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "event-loop"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Почему stream.pipeline предпочтительнее ручного соединения нескольких потоков?",
    "options": [
      "Он передаёт ошибки и очищает потоки при сбое или завершении одного из них.",
      "Он преобразует каждый поток в объект Promise.",
      "Он отключает обратное давление для более быстрых передач.",
      "Он работает только с HTTP-ответами."
    ],
    "correctIndex": 0,
    "explanation": "pipeline соединяет потоки и обрабатывает распространение ошибок и очистку. Ручным цепочкам pipe требуется дополнительная работа, чтобы избежать утечек или полузакрытых потоков.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "error-handling"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Для чего в первую очередь используется Buffer в Node.js?",
    "options": [
      "Для представления последовательности байтов фиксированной длины.",
      "Для хранения JSON-объектов с автоматической сериализацией.",
      "Для создания CSS-стилей.",
      "Для планирования асинхронных колбэков."
    ],
    "correctIndex": 0,
    "explanation": "Buffer хранит необработанные байтовые данные вне обычной строковой модели JavaScript. Он полезен для файловых, сетевых данных и данных бинарных протоколов.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Что создаёт Buffer.from(string, encoding)?",
    "options": [
      "Строку, содержащую байты в виде десятичных цифр.",
      "Промис, разрешающийся в записываемый поток.",
      "Buffer, содержащий закодированные байты строки.",
      "Глубокую копию всей памяти процесса."
    ],
    "correctIndex": 2,
    "explanation": "Buffer.from кодирует заданную строку с использованием запрошенной кодировки символов, такой как utf8. Для строк он копирует закодированные байты в новый Buffer.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Почему блок try и catch может не перехватить ошибку, выброшенную внутри колбэка таймера?",
    "options": [
      "Колбэк выполняется позже, после завершения окружающего синхронного try и catch.",
      "Таймеры никогда не выбрасывают ошибки.",
      "Node.js запрещает исключения внутри колбэков.",
      "try и catch работают только с промисами."
    ],
    "correctIndex": 0,
    "explanation": "try и catch перехватывает исключения, выброшенные во время выполнения его синхронного блока. Колбэк таймера выполняется в более позднем обороте цикла событий, поэтому ему нужна собственная обработка ошибок.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 151,
    "type": "theoretical",
    "question": "Почему обработчик uncaughtException на уровне процесса не является хорошей заменой правильной обработке ошибок?",
    "options": [
      "Он может перехватывать только синтаксические ошибки.",
      "После неожиданного исключения процесс может остаться в несогласованном состоянии.",
      "Он выполняется перед каждым колбэком.",
      "Он автоматически повторяет неудавшуюся операцию."
    ],
    "correctIndex": 1,
    "explanation": "Непойманное исключение означает, что обычный поток управления был прерван. Продолжение после него может оставить состояние частично обновлённым, поэтому предпочтительный ответ — журналирование и чистый перезапуск.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 152,
    "type": "theoretical",
    "question": "Какова основная цель модуля Node.js async_hooks?",
    "options": [
      "Создавать дополнительные фазы цикла событий.",
      "Отслеживать жизненный цикл асинхронных ресурсов и связывать колбэки с их инициаторами.",
      "Шифровать все асинхронные вызовы.",
      "Заменять промисы колбэками."
    ],
    "correctIndex": 1,
    "explanation": "async_hooks предоставляет хуки, такие как init, before, after и destroy, для асинхронных ресурсов. Он помогает диагностическим инструментам отслеживать контекст через асинхронные операции.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "debugging"
    ]
  },
  {
    "id": 153,
    "type": "theoretical",
    "question": "Когда вызывается хук init у AsyncHook?",
    "options": [
      "Только при завершении процесса.",
      "Когда промис собирается сборщиком мусора.",
      "Когда создаётся асинхронный ресурс.",
      "Только для синхронных вызовов функций."
    ],
    "correctIndex": 2,
    "explanation": "init выполняется при создании нового асинхронного ресурса, такого как таймер или операция сокета. Другие хуки сообщают о выполнении колбэков и уничтожении ресурсов.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "event-loop"
    ]
  },
  {
    "id": 154,
    "type": "theoretical",
    "question": "Какое утверждение описывает поток Transform?",
    "options": [
      "Он реализует только читаемый интерфейс.",
      "Он реализует только записываемый интерфейс.",
      "Это дуплексный поток, который может изменять данные по мере их перехода от записываемой стороны к читаемой.",
      "Он всегда хранит весь вход в памяти перед выводом."
    ],
    "correctIndex": 2,
    "explanation": "Поток Transform реализует и Readable, и Writable. Его функция transform обрабатывает фрагменты и помещает вывод на читаемую сторону.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 155,
    "type": "theoretical",
    "question": "Что делает Promise.race с несколькими промисами?",
    "options": [
      "Ждёт, пока каждый промис исполнится.",
      "Завершается с первым промисом, который завершится, — исполнением или отклонением.",
      "Всегда разрешается первым fulfilled-значением и игнорирует более ранние отклонения.",
      "Создаёт новые таймеры для каждого промиса."
    ],
    "correctIndex": 1,
    "explanation": "Promise.race принимает первое завершение среди своих входов. Если самое раннее завершение — отклонение, возвращённый промис отклоняется.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers"
    ]
  },
  {
    "id": 156,
    "type": "theoretical",
    "question": "Какой шаблон запускает несколько независимых асинхронных операций параллельно?",
    "options": [
      "Сначала создать все промисы, затем ожидать Promise.all на них.",
      "Ожидать каждый промис по одному внутри цикла.",
      "Использовать только вложенные вызовы setTimeout.",
      "Вернуться до создания любого промиса."
    ],
    "correctIndex": 0,
    "explanation": "Предварительный вызов async-функций запускает их работу. Последующее ожидание Promise.all дожидается всех запущенных операций, не сериализуя их.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 157,
    "type": "theoretical",
    "question": "Когда микрозадачи колбэков промисов выполняются в Node.js?",
    "options": [
      "Только при запуске процесса.",
      "Ровно один раз за фазу timers.",
      "Только после закрытия всех сокетов.",
      "После опустошения текущего стека JavaScript и перед продолжением следующей макрозадачи."
    ],
    "correctIndex": 3,
    "explanation": "Колбэки промисов выполняются в очереди микрозадач. Node очищает эту очередь после завершения текущей операции и перед продолжением более поздней работы цикла событий.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 158,
    "type": "theoretical",
    "question": "Что гарантирует аргумент delay у setTimeout?",
    "options": [
      "Колбэк выполняется ровно в эту миллисекунду.",
      "Колбэк выполняется в отдельном процессе.",
      "Колбэк не выполнится раньше примерно этой задержки, но может выполниться позже, если цикл событий занят.",
      "Колбэк выполняется синхронно до возврата setTimeout."
    ],
    "correctIndex": 2,
    "explanation": "Таймеры задают минимальную задержку, а не точное время выполнения. Блокирующий JavaScript или другая поставленная в очередь работа может задержать колбэк.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 159,
    "type": "theoretical",
    "question": "В чём разница между Buffer.alloc и Buffer.allocUnsafe?",
    "options": [
      "alloc заполняет буфер нулями, а allocUnsafe может содержать старое содержимое памяти.",
      "alloc создаётся из строк, а allocUnsafe — только из чисел.",
      "alloc асинхронен, а allocUnsafe синхронен.",
      "alloc может автоматически расти, а allocUnsafe нет."
    ],
    "correctIndex": 0,
    "explanation": "Buffer.alloc инициализирует память нулями. Buffer.allocUnsafe пропускает инициализацию ради скорости, поэтому вызывающие должны перезаписать буфер перед его использованием.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "security"
    ]
  },
  {
    "id": 160,
    "type": "theoretical",
    "question": "Каков обычный первый аргумент колбэка fs.readFile?",
    "options": [
      "Содержимое файла.",
      "Число записанных байтов.",
      "Путь к файлу.",
      "Значение ошибки или null при успехе."
    ],
    "correctIndex": 3,
    "explanation": "fs.readFile следует шаблону error-first колбэка. Второй аргумент содержит данные файла при отсутствии ошибки.",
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
    "question": "Что контролирует highWaterMark в потоке Node.js?",
    "options": [
      "Максимальное число слушателей на потоке.",
      "Число фаз цикла событий.",
      "Максимальный размер объекта Buffer во всех случаях.",
      "Порог буфера, используемый для сигнализации обратного давления."
    ],
    "correctIndex": 3,
    "explanation": "highWaterMark — целевое значение внутреннего буфера для читаемых и записываемых потоков. При его достижении write может возвращать false или буферизация readable ограничивается.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 162,
    "type": "theoretical",
    "question": "Что указывает событие unhandledRejection?",
    "options": [
      "Промис отклонился без обработчика отклонения до того, как об этом сообщил цикл событий.",
      "Колбэк был вызван дважды.",
      "Поток достиг своего highWaterMark.",
      "Таймер был отменён до срабатывания."
    ],
    "correctIndex": 0,
    "explanation": "Node испускает unhandledRejection, когда у отклонённого промиса к концу оборота нет прикреплённого обработчика. Его обработка может журналировать или сообщать о сбое, но отдельные промисы всё равно следует обрабатывать.",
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
    "question": "Какой комбинатор промисов ждёт каждый входной промис и сообщает о каждом исходе?",
    "options": [
      "Promise.allSettled",
      "Promise.all",
      "Promise.race",
      "Promise.any"
    ],
    "correctIndex": 0,
    "explanation": "Promise.allSettled ждёт, пока все входы завершатся, и возвращает статус и значение или причину для каждого. Он не прерывается досрочно при отклонении.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 164,
    "type": "theoretical",
    "question": "Блокирует ли await цикл событий Node.js?",
    "options": [
      "Да, он останавливает весь остальной JavaScript до завершения ожидаемого промиса.",
      "Только при ожидании отклонённого промиса.",
      "Нет, он ставит на паузу только текущую async-функцию и позволяет другой работе продолжаться.",
      "Только внутри модулей CommonJS."
    ],
    "correctIndex": 2,
    "explanation": "await приостанавливает async-функцию, возвращая управление вызывающему. Цикл событий может выполнять другие колбэки, пока ожидаемая операция находится в pending.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 165,
    "type": "theoretical",
    "question": "Какой метод является псевдонимом removeListener у EventEmitter?",
    "options": [
      "detach",
      "delete",
      "off",
      "unsubscribe"
    ],
    "correctIndex": 2,
    "explanation": "EventEmitter.off был добавлен как псевдоним removeListener. Оба удаляют ранее зарегистрированного слушателя события.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 166,
    "type": "theoretical",
    "question": "Что предоставляет асинхронный итератор по читаемому потоку?",
    "options": [
      "Синхронный массив всех фрагментов, созданный до начала итерации.",
      "Промис, который никогда не разрешается.",
      "Фрагменты по одному через await с учётом обратного давления.",
      "Только список имён событий."
    ],
    "correctIndex": 2,
    "explanation": "Читаемые потоки реализуют асинхронную итерацию, так что циклы for await могут последовательно потреблять фрагменты. Этот стиль интегрирует потребление потока с обратным давлением и распространением ошибок.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 167,
    "type": "theoretical",
    "question": "Что делает Buffer.concat?",
    "options": [
      "Сравнивает два буфера лексикографически.",
      "Преобразует буфер только в JSON-строку.",
      "Создаёт новый буфер путём объединения списка буферов.",
      "Вручную освобождает буферы."
    ],
    "correctIndex": 2,
    "explanation": "Buffer.concat объединяет массив объектов Buffer в один новый Buffer. Необязательную суммарную длину можно указать, чтобы избежать повторной работы по определению размера.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 168,
    "type": "theoretical",
    "question": "Каково главное последствие долгого синхронного цикла с интенсивными вычислениями в Node.js?",
    "options": [
      "Все промисы автоматически отменяются.",
      "Процесс запускает новый поток цикла событий.",
      "Таймеры и callback’и ввода-вывода будут отложены до завершения цикла.",
      "Буферы преобразуются в строки."
    ],
    "correctIndex": 2,
    "explanation": "Callback’и JavaScript выполняются в потоке цикла событий. Долгая синхронная работа мешает таймерам, сетевым событиям и другим callback’ам запускаться до её завершения.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "performance"
    ]
  },
  {
    "id": 169,
    "type": "theoretical",
    "question": "Что делает вызов unref у таймера?",
    "options": [
      "Заставляет таймер сработать немедленно.",
      "Не даёт этому таймеру самому по себе удерживать цикл событий активным.",
      "Преобразует таймер в setImmediate.",
      "Удаляет все остальные таймеры."
    ],
    "correctIndex": 1,
    "explanation": "Таймер с unref всё равно сработает, если процесс останется активным по другой причине. Если больше ничто не удерживает цикл активным, Node может завершиться раньше, чем сработает таймер.",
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
    "question": "В async_hooks что идентифицирует executionAsyncId?",
    "options": [
      "Идентификатор процесса.",
      "Число активных рабочих потоков.",
      "Дескриптор файла текущего сокета.",
      "Контекст асинхронного ресурса, выполняющегося в данный момент."
    ],
    "correctIndex": 3,
    "explanation": "executionAsyncId возвращает asyncId выполняющегося в данный момент ресурса. Диагностический код использует его, чтобы связать callback’и с асинхронной работой, их создавшей.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "debugging"
    ]
  },
  {
    "id": 171,
    "type": "theoretical",
    "question": "Что возвращает fs.promises.readFile?",
    "options": [
      "Только синхронный Buffer.",
      "Промис, который разрешается содержимым файла.",
      "EventEmitter с событием data.",
      "Число открытых дескрипторов файлов."
    ],
    "correctIndex": 1,
    "explanation": "API fs.promises предоставляет методы работы с файловой системой на основе промисов. readFile разрешается Buffer’ом, если не указана кодировка.",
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
    "question": "Какое событие http.Server генерирует для каждого входящего запроса?",
    "options": [
      "request",
      "connection",
      "response",
      "close"
    ],
    "correctIndex": 0,
    "explanation": "http.Server генерирует событие request, когда получен полный запрос. Обработчик получает объекты IncomingMessage и ServerResponse.",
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
    "question": "Что происходит, когда тот же модуль снова требуется позже в том же процессе Node.js?",
    "options": [
      "Модуль всегда выполняется заново с нуля.",
      "Node запускает для модуля дочерний процесс.",
      "Возвращается кэшированный объект module.exports.",
      "Модуль преобразуется в JSON."
    ],
    "correctIndex": 2,
    "explanation": "Модули CommonJS кэшируются после первой загрузки. Последующие вызовы require обычно возвращают тот же объект exports, не выполняя тело модуля повторно.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 174,
    "type": "theoretical",
    "question": "Какое утверждение об ES-модулях в Node.js верно?",
    "options": [
      "Импорты разрешаются динамически во время выполнения тела модуля.",
      "Все ES-модули разделяют один глобальный scope со всеми остальными модулями.",
      "ES-модули всегда используют require для загрузки зависимостей.",
      "Импорты и экспорты статически анализируемы до выполнения."
    ],
    "correctIndex": 3,
    "explanation": "Объявления import и export в ES-модулях статичны, что позволяет выполнять связывание до вычисления. У модулей собственный scope, и они не полагаются на CommonJS require.",
    "docUrl": "https://nodejs.org/api/esm.html",
    "topics": [
      "es-modules",
      "commonjs"
    ]
  },
  {
    "id": 175,
    "type": "theoretical",
    "question": "Как рабочие потоки в Node.js по умолчанию разделяют состояние приложения?",
    "options": [
      "Они напрямую разделяют все объекты JavaScript.",
      "Они всегда используют один и тот же экземпляр EventEmitter.",
      "Они вообще не могут взаимодействовать.",
      "Они используют обмен сообщениями, а разделяемую память — только при явной настройке."
    ],
    "correctIndex": 3,
    "explanation": "У рабочих потоков изолированные кучи JavaScript. Они взаимодействуют через сообщения, а SharedArrayBuffer можно использовать, когда разделяемая память нужна намеренно.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "event-loop"
    ]
  },
  {
    "id": 176,
    "type": "theoretical",
    "question": "Чем child_process.fork принципиально отличается от child_process.spawn?",
    "options": [
      "fork всегда создаёт рабочий поток вместо процесса.",
      "fork создаёт дочерний процесс Node с IPC-каналом для обмена сообщениями.",
      "spawn не может запускать скрипты Node.js.",
      "fork не может передавать переменные окружения."
    ],
    "correctIndex": 1,
    "explanation": "fork — это специализированный вариант spawn для скриптов Node, настраивающий IPC-канал. spawn — общий API для запуска любой команды.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 177,
    "type": "theoretical",
    "question": "Почему process.exit может обрывать незавершённую асинхронную работу?",
    "options": [
      "Он ставит цикл событий на паузу и возобновляет его после завершения.",
      "Он преобразует асинхронные операции в синхронные.",
      "Он влияет только на рабочие потоки.",
      "Он немедленно завершает процесс, а не ждёт незавершённые callback’и и записи."
    ],
    "correctIndex": 3,
    "explanation": "process.exit останавливает процесс, не дожидаясь незавершённых асинхронных операций. Установка process.exitCode позволяет циклу событий завершиться естественно перед остановкой.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "error-handling"
    ]
  },
  {
    "id": 178,
    "type": "theoretical",
    "question": "Для чего используется встроенный модуль node:test?",
    "options": [
      "Для запуска продакшн HTTP-сервера.",
      "Для написания и запуска тестов средствами Node.js.",
      "Только для компиляции TypeScript.",
      "Для управления пакетами npm."
    ],
    "correctIndex": 1,
    "explanation": "node:test предоставляет встроенный тест-раннер и определения тестов, удобные для утверждений. Он может сообщать результаты без установки внешнего тестового фреймворка.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 179,
    "type": "theoretical",
    "question": "Какой API crypto генерирует случайный UUID версии 4 по RFC 4122?",
    "options": [
      "crypto.createHash",
      "crypto.randomUUID",
      "crypto.randomBytes без аргументов",
      "crypto.getHashes"
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomUUID возвращает случайно сгенерированную строку UUID версии 4. Он подходит для идентификаторов, которым нужна высокая случайность.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 180,
    "type": "theoretical",
    "question": "Что предоставляет в Node.js глобальный класс URL?",
    "options": [
      "Только нормализатор путей файловой системы.",
      "Таймер с миллисекундной точностью.",
      "Парсер и конструктор веб-URL.",
      "Фабрику HTTP-серверов."
    ],
    "correctIndex": 2,
    "explanation": "URL разбирает и конструирует URL по стандарту WHATWG URL. Его свойства дают структурированный доступ к protocol, host, pathname, query и hash.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 181,
    "type": "theoretical",
    "question": "Каково поведение fs.writeFile по умолчанию, когда целевой файл уже существует?",
    "options": [
      "Он усекает существующий файл перед записью новых данных.",
      "Он генерирует ошибку EEXIST, если только не указан флаг wx.",
      "Он добавляет новые данные к существующему файлу.",
      "Он пишет только тогда, когда файл пуст."
    ],
    "correctIndex": 0,
    "explanation": "По умолчанию fs.writeFile создаёт файл при необходимости и заменяет его содержимое, если он существует. Используйте флаг append, если новые данные нужно добавить.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 182,
    "type": "theoretical",
    "question": "Что path.resolve в первую очередь делает с последовательностью сегментов пути?",
    "options": [
      "Он соединяет сегменты, не меняя относительные пути.",
      "Он разрешает символические ссылки в файловой системе.",
      "Он разрешает сегменты в абсолютный путь и нормализует результат.",
      "Он всегда возвращает путь относительно домашнего каталога."
    ],
    "correctIndex": 2,
    "explanation": "path.resolve обрабатывает сегменты справа налево, пока не сформируется абсолютный путь. Если абсолютный сегмент не передан, используется текущий рабочий каталог.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 183,
    "type": "theoretical",
    "question": "Какой API наблюдения за файлами периодически проверяет состояние файла вместо уведомлений операционной системы?",
    "options": [
      "fs.watch",
      "fs.watchFile",
      "fs.readdir",
      "fs.createReadStream"
    ],
    "correctIndex": 1,
    "explanation": "fs.watchFile опрашивает состояние файла через интервал и вызывает callback при обнаружении изменений. fs.watch вместо этого использует платформенные механизмы уведомлений.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 184,
    "type": "theoretical",
    "question": "Что Buffer.from(text, encoding) создаёт из строки JavaScript?",
    "options": [
      "Новую строку с экранированными значениями байтов.",
      "Поток, генерирующий по одному символу за раз.",
      "Список кодовых точек Unicode для строки.",
      "Buffer с кодированными байтами строки."
    ],
    "correctIndex": 3,
    "explanation": "Buffer.from кодирует строку указанной кодировкой символов и сохраняет полученные байты в Buffer фиксированной длины. Он не хранит строку как текстовое значение JavaScript.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 185,
    "type": "theoretical",
    "question": "Что Buffer.byteLength сообщает для строки?",
    "options": [
      "Число байтов, нужное при кодировании строки.",
      "Число единиц кода UTF-16 в строке.",
      "Максимальное допустимое число символов в Buffer.",
      "Число строк в строке."
    ],
    "correctIndex": 0,
    "explanation": "Buffer.byteLength возвращает длину в байтах после кодирования, которая может отличаться от string.length. Результат зависит от используемой кодировки символов.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 186,
    "type": "theoretical",
    "question": "Что возвращает crypto.createHash(algorithm).update(data).digest(hex)?",
    "options": [
      "Buffer с исходными входными данными.",
      "Шестнадцатеричное представление дайджеста сообщения.",
      "Подписанный сертификат для входных данных.",
      "Случайный ключ той же длины, что и вход."
    ],
    "correctIndex": 1,
    "explanation": "Объект Hash принимает вход через update и выдаёт итоговый дайджест через digest. Запрос hex кодирует байты дайджеста как шестнадцатеричную строку.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "encoding"
    ]
  },
  {
    "id": 187,
    "type": "theoretical",
    "question": "Как JSON.stringify обрабатывает свойство объекта со значением undefined?",
    "options": [
      "Записывает строку undefined.",
      "Преобразует значение в null.",
      "Опускает свойство в выводе.",
      "Генерирует TypeError."
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify опускает свойства объектов, значения которых равны undefined, являются функциями или символами. В массивах значения undefined вместо этого преобразуются в null.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 188,
    "type": "theoretical",
    "question": "Чем assert.deepStrictEqual отличается от assert.deepEqual?",
    "options": [
      "Только deepStrictEqual может сравнивать массивы.",
      "Только deepEqual проверяет типы примитивов.",
      "deepStrictEqual использует приводящие сравнения для каждого значения.",
      "deepStrictEqual использует строгие сравнения и проверяет детали, например прототипы."
    ],
    "correctIndex": 3,
    "explanation": "assert.deepStrictEqual рекурсивно сравнивает значения по правилам строгого равенства и проверяет структурные детали. Устаревший assert.deepEqual во многих случаях использует нестрогое равенство.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 189,
    "type": "theoretical",
    "question": "Что возвращает os.totalmem?",
    "options": [
      "Свободную память системы в байтах.",
      "Общий объём памяти системы в байтах.",
      "Память, используемую текущим процессом, в килобайтах.",
      "Число логических процессоров."
    ],
    "correctIndex": 1,
    "explanation": "os.totalmem возвращает общий объём памяти системы как целое число байтов. os.freemem возвращает текущую свободную часть.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 190,
    "type": "theoretical",
    "question": "Когда интерфейс readline генерирует событие line?",
    "options": [
      "Каждый раз, когда входной поток предоставляет полную строку текста.",
      "Только после закрытия интерфейса.",
      "Только когда пользователь нажимает функциональную клавишу.",
      "Каждый раз, когда вывод записывается в терминал."
    ],
    "correctIndex": 0,
    "explanation": "Событие line срабатывает для каждой строки, полученной из входного потока. Это обычный способ обрабатывать интерактивный ввод по одной строке за раз.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 191,
    "type": "theoretical",
    "question": "Что означает значение true у process.stdout.isTTY?",
    "options": [
      "Стандартный вывод подключён к файлу.",
      "Стандартный вывод подключён к терминалу.",
      "Стандартный вывод полностью буферизован.",
      "Стандартный вывод закрыт."
    ],
    "correctIndex": 1,
    "explanation": "Свойство isTTY истинно, когда поток подключён к терминалу. Его обычно используют, чтобы решить, выводить ли цвета или другой вывод, специфичный для терминала.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "process"
    ]
  },
  {
    "id": 192,
    "type": "theoretical",
    "question": "В потоках Node что сигнализирует возвращение false из метода write writable-потока?",
    "options": [
      "Поток уничтожен.",
      "Данные отклонены из-за слишком малого размера.",
      "Поток завершился и больше не может принимать фрагменты.",
      "Внутренний буфер превысил highWaterMark, и записывающему следует сделать паузу."
    ],
    "correctIndex": 3,
    "explanation": "Возвращённое false указывает на обратное давление, а не на сбой. Производителю следует дождаться события drain, прежде чем писать ещё данные.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 193,
    "type": "theoretical",
    "question": "Чем EventEmitter.once отличается от EventEmitter.on?",
    "options": [
      "once игнорирует все события error.",
      "once удаляет свой слушатель после первого соответствующего события.",
      "once можно использовать только с синхронными эмиттерами.",
      "once запускает слушателей в обратном порядке."
    ],
    "correctIndex": 1,
    "explanation": "Слушатель, зарегистрированный через once, вызывается не более одного раза для указанного события. После этого вызова эмиттер удаляет слушателя.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 194,
    "type": "theoretical",
    "question": "Почему установка process.exitCode часто безопаснее, чем немедленный вызов process.exit?",
    "options": [
      "exitCode можно установить только в ноль.",
      "process.exit не принимает код состояния.",
      "Установка exitCode позволяет незавершённой работе и буферизованному выводу завершиться до естественного выхода процесса.",
      "process.exit доступен только в рабочих потоках."
    ],
    "correctIndex": 2,
    "explanation": "process.exit немедленно завершает процесс и может оборвать асинхронную работу или буферизованные записи. Установка process.exitCode сообщает Node, какой статус использовать, когда цикл событий опустеет.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 195,
    "type": "theoretical",
    "question": "Какое утверждение о порядке process.nextTick, callback’ов промисов и setImmediate в целом верно?",
    "options": [
      "Callback’и setImmediate всегда запускаются раньше callback’ов nextTick.",
      "Callback’и промисов всегда запускаются раньше callback’ов nextTick.",
      "Все три используют в Node одну и ту же очередь.",
      "Callback’и nextTick запускаются раньше микрозадач промисов, а setImmediate выполняется в фазе check."
    ],
    "correctIndex": 3,
    "explanation": "Node опустошает очередь nextTick раньше очереди микрозадач промисов. setImmediate планируется на фазу check цикла событий.",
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
    "question": "Что позволяет fs.mkdir с опцией recursive, равной true?",
    "options": [
      "Он создаёт отсутствующие родительские каталоги по запрошенному пути.",
      "Он удаляет каталог перед его созданием.",
      "Он создаёт символическую ссылку вместо каталога.",
      "Он разрешает писать файлы без каких-либо прав на каталоги."
    ],
    "correctIndex": 0,
    "explanation": "Опция recursive заставляет fs.mkdir создавать родительские каталоги по мере необходимости. Если конечный путь уже существует как каталог, рекурсивный режим не считает это ошибкой.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 197,
    "type": "theoretical",
    "question": "Что path.join делает с сегментами пути?",
    "options": [
      "Он всегда преобразует результат в абсолютный путь.",
      "Он соединяет сегменты платформенным разделителем и нормализует результат.",
      "Он ищет в файловой системе совпадающие пути.",
      "Он удаляет каждый сегмент «точка», кроме финального сегмента."
    ],
    "correctIndex": 1,
    "explanation": "path.join объединяет сегменты с правильным для платформы разделителем и нормализует сегменты «точка». Он не делает относительный путь абсолютным.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 198,
    "type": "theoretical",
    "question": "Какое утверждение о событиях fs.watch верно?",
    "options": [
      "Каждая платформа сообщает одинаковые типы событий и имена файлов.",
      "Он сообщает только события rename и никогда — события change.",
      "Он полагается на платформенные уведомления, поэтому детали событий могут различаться по операционным системам.",
      "Он может наблюдать только один файл за раз."
    ],
    "correctIndex": 2,
    "explanation": "fs.watch использует механизмы уведомлений операционной системы, где они доступны. Тип события и аргумент имени файла не полностью согласованы между платформами.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 199,
    "type": "theoretical",
    "question": "Что является результатом Buffer.concat для списка буферов?",
    "options": [
      "Новый Buffer, содержащий все входные байты по порядку.",
      "Один Buffer, изменяющий первый входной Buffer.",
      "Массив строк, декодирующих каждый Buffer.",
      "Поток, который позже выдаст исходные буферы."
    ],
    "correctIndex": 0,
    "explanation": "Buffer.concat возвращает вновь выделенный Buffer с объединёнными байтами переданных буферов. Он не изменяет исходные буферы.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 200,
    "type": "theoretical",
    "question": "Что происходит по умолчанию, когда TextDecoder встречает недопустимые последовательности байтов?",
    "options": [
      "Он немедленно генерирует исключение для каждого недопустимого байта.",
      "Он пропускает всю декодируемую строку.",
      "Он заменяет недопустимые данные символом замены.",
      "Он преобразует байты в шестнадцатеричный текст."
    ],
    "correctIndex": 2,
    "explanation": "TextDecoder заменяет недопустимые последовательности байтов на U+FFFD, если не включён фатальный режим. При fatal, равном true, декодирование вместо этого генерирует исключение.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/TextDecoder",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Что возвращает crypto.randomBytes(size)?",
    "options": [
      "Промис, разрешающийся случайным числом.",
      "Buffer, заполненный криптографически стойкими случайными байтами.",
      "Строку со случайным шестнадцатеричным хэшем часов.",
      "Объект пары ключей для шифрования с открытым ключом."
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomBytes возвращает Buffer запрошенной длины из платформенного источника случайности. Он подходит для токенов, солей и других значений, которым нужна высокая случайность.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Зачем нужна функция reviver, передаваемая в JSON.parse?",
    "options": [
      "Она валидирует JSON по схеме.",
      "Она преобразует каждую разобранную пару ключ-значение перед возвратом итогового объекта.",
      "Она красиво форматирует разобранный объект.",
      "Она преобразует текст JSON в поток."
    ],
    "correctIndex": 1,
    "explanation": "Необязательная функция reviver вызывается для каждого ключа и значения, полученных от JSON.parse. Возврат другого значения заменяет это свойство, а финальный корневой вызов использует пустую строку в качестве ключа.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Что проверяет assert.throws?",
    "options": [
      "Что вызов функции возвращает промис.",
      "Что два объекта структурно равны.",
      "Что функция генерирует ошибку, необязательно соответствующую ожидаемому типу ошибки или сообщению.",
      "Что ни одна асинхронная операция не ожидает выполнения."
    ],
    "correctIndex": 2,
    "explanation": "assert.throws запускает переданную функцию и проверяет, что она генерирует исключение. Необязательный второй аргумент может ограничить конструктор ошибки, сообщение, регулярное выражение или валидатор.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Что такое os.EOL?",
    "options": [
      "Строка конца строки для текущей операционной системы.",
      "Переменная окружения, хранящая локаль.",
      "Маркер конца файла, используемый потоками fs.",
      "Разделитель путей, используемый path.join."
    ],
    "correctIndex": 0,
    "explanation": "os.EOL — это строка с платформенно-специфичной последовательностью конца строки. Её обычно используют при генерации текстовых файлов для текущей системы.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Что делает readline.question после записи своего запроса?",
    "options": [
      "Он немедленно закрывает интерфейс.",
      "Он ждёт одну строку ввода, а затем вызывает callback с этой строкой.",
      "Он читает весь входной поток как одну строку.",
      "Он пишет запрос в файл вместо выходного потока."
    ],
    "correctIndex": 1,
    "explanation": "readline.question записывает приглашение, затем возобновляет ввод до получения одной строки. Он передаёт эту строку переданному callback’у.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "callbacks"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Что меняет включение сырого режима на tty.ReadStream?",
    "options": [
      "Отключает все события ввода.",
      "Перенаправляет ввод в стандартный поток ошибок.",
      "Делает ввод доступным посимвольно, а не построчно.",
      "Преобразует входные байты в JSON."
    ],
    "correctIndex": 2,
    "explanation": "Сырой режим обходит обычную построчную буферизацию и обработку терминала. Он полезен для интерактивных инструментов, реагирующих на отдельные нажатия клавиш немедленно.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "readline"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "На HTTP ServerResponse в чём разница между statusCode и statusMessage?",
    "options": [
      "statusCode — это числовой код, а statusMessage — его фраза состояния (reason phrase, например, Not Found).",
      "statusCode — это объект заголовков, а statusMessage — тело.",
      "statusMessage используется только для клиентских запросов.",
      "Это синонимы с одинаковыми значениями."
    ],
    "correctIndex": 0,
    "explanation": "statusCode хранит числовой HTTP-статус, например 404. statusMessage хранит понятную человеку фразу состояния (reason phrase), например Not Found.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Почему URLSearchParams полезен для строк запроса с повторяющимися ключами?",
    "options": [
      "Он хранит только первое значение для каждого ключа.",
      "Он предоставляет getAll для получения всех значений ключа.",
      "Он автоматически преобразует строки запроса в числа JSON.",
      "Он отключает процентное кодирование ради безопасности."
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams разбирает и сериализует строки запроса, сохраняя несколько значений для одного ключа. getAll возвращает каждое значение, связанное с ключом.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Что querystring.parse возвращает из строки запроса с повторяющимися ключами?",
    "options": [
      "Map только с первым значением.",
      "Объект URL со свойством searchParams.",
      "Объект, у которого повторяющиеся ключи содержат массивы значений.",
      "Строку JSON с одним свойством на каждый ключ."
    ],
    "correctIndex": 2,
    "explanation": "querystring.parse возвращает объект с null-прототипом. Если ключ встречается более одного раза, его значением является массив разобранных значений.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Какое утверждение об API fs.promises верно?",
    "options": [
      "Он может только читать файлы, но не писать их.",
      "Он возвращает промисы вместо принятия callback’ов завершения.",
      "Его нужно использовать внутри рабочего потока.",
      "Он блокирует цикл событий для каждой операции."
    ],
    "correctIndex": 1,
    "explanation": "API fs.promises предоставляет возвращающие промисы версии методов файловой системы. Он отделен от методов модуля fs в стиле callback’ов.",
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
    "question": "Что контролирует опция highWaterMark для fs.createReadStream?",
    "options": [
      "Максимальное число открытых файлов в процессе.",
      "Число раз, которое поток можно прочитать.",
      "Порог размера внутреннего буфера при чтении данных.",
      "Кодировку символов имени файла."
    ],
    "correctIndex": 2,
    "explanation": "highWaterMark задаёт порог буфера потока, что влияет на размер чтений и момент сигнализации об обратном давлении. Для бинарных потоков он выражается в байтах.",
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
    "question": "Что path.extname возвращает для пути, такого как archive.tar.gz?",
    "options": [
      "gz",
      ".gz",
      "tar.gz",
      "archive"
    ],
    "correctIndex": 1,
    "explanation": "path.extname возвращает расширение от последней точки до конца базового имени, включая ведущую точку. Для этого пути результат — .gz.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Каков эффект использования persistent: false с fs.watch?",
    "options": [
      "Наблюдатель сообщает только о событиях создания файла.",
      "Наблюдатель перестаёт получать события rename.",
      "Наблюдатель сам по себе не удерживает цикл событий активным.",
      "Наблюдатель вынужден опрашивать каждую секунду."
    ],
    "correctIndex": 2,
    "explanation": "Опция persistent контролирует, удерживает ли наблюдатель процесс активным. При persistent, равном false, Node может завершиться, когда не останется других активных дескрипторов.",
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
    "question": "Какой метод Buffer проверяет, содержат ли два буфера в точности одинаковые байты?",
    "options": [
      "Buffer.includes",
      "Buffer.equals",
      "Buffer.indexOf",
      "Buffer.allocUnsafe"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.equals возвращает true, когда оба буфера имеют одинаковую длину в байтах и одинаковые значения байтов. Buffer.indexOf ищет значение, а не сравнивает буферы целиком.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Почему при преобразовании Buffer обратно в текст нужно использовать ту же кодировку?",
    "options": [
      "Экземпляры Buffer хранят исходную кодировку в метаданных.",
      "Node поддерживает декодирование только буферов, созданных из строк.",
      "Выбор кодировки влияет на отображение байтов в символы, поэтому несоответствие может дать неверный текст.",
      "Декодирование автоматически исправляет каждую последовательность байтов."
    ],
    "correctIndex": 2,
    "explanation": "Buffer хранит байты, а не символы. Кодировка, переданная в toString, определяет, как эти байты интерпретируются как текст.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "В чём принципиальная разница между crypto.createHash и crypto.createHmac?",
    "options": [
      "createHash асинхронен, а createHmac синхронен.",
      "createHmac требует секретный ключ, а createHash — нет.",
      "createHash поддерживает только SHA-256, а createHmac — каждый алгоритм.",
      "createHmac всегда возвращает JSON, а createHash всегда возвращает Buffer."
    ],
    "correctIndex": 1,
    "explanation": "createHash вычисляет дайджест только сообщения. createHmac вычисляет код аутентификации сообщения на основе ключевого хэша и поэтому требует секретный ключ.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Что следует ожидать, когда JSON.parse читает очень большое целое число?",
    "options": [
      "Он всегда сохраняет точное целое число как BigInt.",
      "Он отклоняет числа больше 32 бит.",
      "Он может потерять точность, поскольку значение представляется числом JavaScript Number.",
      "Он автоматически преобразует число в строку."
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse представляет числовые значения типом JavaScript Number. Целые числа за пределами безопасного диапазона целых чисел могут терять точность при разборе.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Что проверяет assert.match?",
    "options": [
      "Что два массива содержат одинаковые элементы в одинаковом порядке.",
      "Что строка соответствует регулярному выражению.",
      "Что промис отклоняется с определённой ошибкой.",
      "Что значение является экземпляром Object."
    ],
    "correctIndex": 1,
    "explanation": "assert.match проверяет входную строку по регулярному выражению. Он завершается с ошибкой, если регулярное выражение не соответствует входу.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Что измеряет os.freemem?",
    "options": [
      "Память, свободную в системе в данный момент, в байтах.",
      "Общую память, используемую всеми процессами Node.",
      "Доступное дисковое пространство на основном томе.",
      "Только память, используемую циклом событий."
    ],
    "correctIndex": 0,
    "explanation": "os.freemem возвращает объём свободной памяти системы в байтах. Это значение на определённый момент и может быстро меняться.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Что требуется при вызове readline.createInterface?",
    "options": [
      "Дескриптор файла и callback.",
      "Входной поток, например process.stdin.",
      "Строка приглашения и значение тайм-аута.",
      "Файл конфигурации JSON."
    ],
    "correctIndex": 1,
    "explanation": "readline.createInterface требует входной поток для чтения. Выходной поток необязателен, но используется при записи приглашений или эха.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Что сообщает tty.isatty(fileDescriptor)?",
    "options": [
      "Связан ли дескриптор с терминалом.",
      "Указывает ли дескриптор на обычный файл.",
      "Достиг ли дескриптор конца файла.",
      "Использует ли дескриптор сырой режим."
    ],
    "correctIndex": 0,
    "explanation": "tty.isatty проверяет, относится ли переданный дескриптор файла к терминальному устройству. Это базовая проверка, используемая родственными TTY-помощниками.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Почему SharedArrayBuffer полезен с рабочими потоками?",
    "options": [
      "Он автоматически сериализует сообщения как JSON.",
      "Он разделяет область памяти между главным потоком и рабочими потоками.",
      "Он не даёт рабочим потокам доступа к циклу событий.",
      "Он делает каждую операцию с массивами атомарной по умолчанию."
    ],
    "correctIndex": 1,
    "explanation": "SharedArrayBuffer предоставляет разделяемую память, доступную нескольким потокам. Когда нужен скоординированный доступ, следует использовать операции Atomics.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "buffers"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Что модуль cluster позволяет делать нескольким процессам Node?",
    "options": [
      "Напрямую разделять один цикл событий.",
      "Разделять серверные порты, координируя соединения через главный процесс.",
      "Заменить рабочие потоки единым глобальным кэшем модулей.",
      "Загружать модули CommonJS без какой-либо изоляции."
    ],
    "correctIndex": 1,
    "explanation": "Модуль cluster позволяет нескольким процессам Node совместно обрабатывать работу и разделять серверные порты. Главный процесс координирует соединения с порождёнными рабочими процессами.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Какое утверждение сравнивает child_process.spawn и child_process.exec?",
    "options": [
      "spawn возвращает вывод через потоки, а exec буферизует вывод и передаёт его callback’у.",
      "exec может запускать только встроенные команды оболочки, а spawn не может запускать исполняемые файлы.",
      "spawn всегда запускается через оболочку, а exec — никогда.",
      "У exec нет максимального буфера вывода, а у spawn есть."
    ],
    "correctIndex": 0,
    "explanation": "spawn ориентирован на потоки и подходит для долгоживущих процессов или процессов с большим выводом. exec буферизует полный вывод и вызывает callback, когда команда завершается.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "streams"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Что предоставляет модуль node:test?",
    "options": [
      "Встроенный инспектор кэша модулей.",
      "Синхронный наблюдатель файловой системы.",
      "Тест-раннер с функциями, такими как test, describe и it.",
      "Компилятор исходных файлов TypeScript."
    ],
    "correctIndex": 2,
    "explanation": "Модуль node:test поддерживает написание и запуск тестов средствами самого Node. Он включает API для отдельных тестов и для сгруппированных наборов тестов.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Для чего нужен vm.createContext?",
    "options": [
      "Он запускает новый рабочий поток.",
      "Он создаёт контекстифицированный объект, который может служить глобальным объектом для скриптов vm.",
      "Он преобразует модули CommonJS в ES-модули.",
      "Он открывает защищённый сетевой сокет."
    ],
    "correctIndex": 1,
    "explanation": "vm.createContext готовит объект для использования в качестве глобального окружения кода, выполняемого модулем vm. Затем скрипты могут выполняться в этом отдельном контексте.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "В какой поток console.error пишет по умолчанию?",
    "options": [
      "Стандартный ввод.",
      "Стандартный вывод.",
      "Стандартный поток ошибок.",
      "Временный файл."
    ],
    "correctIndex": 2,
    "explanation": "console.error записывает отформатированные сообщения в stderr. console.log по умолчанию пишет в stdout.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "process"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Что возвращает performance.now?",
    "options": [
      "Число миллисекунд с момента запуска текущего процесса с высоким разрешением.",
      "Текущую метку времени Unix в секундах.",
      "Остающееся время до выхода процесса.",
      "Число завершённых итераций цикла событий."
    ],
    "correctIndex": 0,
    "explanation": "performance.now возвращает монотонную метку времени с высоким разрешением в миллисекундах. Она подходит для измерения прошедшего времени.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "timers"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Что разрешает dns.promises.lookup?",
    "options": [
      "Имя хоста в адрес.",
      "Путь файла в файл DNS-зоны.",
      "Сокет в промис сырых байтов.",
      "Сертификат в его открытый ключ."
    ],
    "correctIndex": 0,
    "explanation": "dns.promises.lookup разрешает имя хоста в адрес через резолвер операционной системы. Результат включает адрес и его семейство.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Как код файловой системы может снизить риск обхода пути через имена, переданные пользователем?",
    "options": [
      "Всегда напрямую конкатенировать пользовательский ввод с базовым путём.",
      "Разрешить кандидатный путь и проверить, что он остаётся внутри разрешённого корня, прежде чем обращаться к нему.",
      "Заменять все точки пробелами и пропускать остальные проверки.",
      "Использовать path.basename только после записи файла."
    ],
    "correctIndex": 1,
    "explanation": "Обход пути происходит, когда ввод может вырваться за пределы предполагаемого каталога. Разрешите полный путь и сравните его с разрешённым корнем перед операциями с файловой системой.",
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
    "question": "Какая функция в модуле http Node.js создаёт новый экземпляр HTTP-сервера?",
    "options": [
      "http.createServer()",
      "http.createClient()",
      "http.connectServer()",
      "http.listenServer()"
    ],
    "correctIndex": 0,
    "explanation": "http.createServer() возвращает новый http.Server, событие \"request\" которого срабатывает для каждого входящего запроса. Вызовите server.listen() на возвращённом экземпляре, чтобы привязать порт и начать принимать соединения.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "В HTTP-сервере Node.js какой объект представляет HTTP-ответ, который обработчик отправляет обратно клиенту?",
    "options": [
      "Первый аргумент, передаваемый слушателю запросов",
      "Глобальную переменную с именем response",
      "Второй аргумент, передаваемый слушателю запросов",
      "Значение, возвращаемое server.listen()"
    ],
    "correctIndex": 2,
    "explanation": "Слушатель запросов получает http.IncomingMessage первым аргументом и http.ServerResponse — вторым. Объект ServerResponse используется для установки кодов состояния и заголовков и записи тела ответа.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Что происходит, если вызвать response.setHeader() после того, как response.writeHead() уже был вызван на HTTP-сервере Node.js?",
    "options": [
      "Новый заголовок молча заменяет прежнее значение",
      "Генерируется ошибка ERR_HTTP_HEADERS_SENT",
      "Node.js ставит заголовок в очередь для следующего ответа",
      "Ничего не происходит, поскольку заголовки неизменяемы"
    ],
    "correctIndex": 1,
    "explanation": "После отправки заголовков клиенту их больше нельзя изменить. Вызов setHeader() после фиксации заголовков генерирует ошибку ERR_HTTP_HEADERS_SENT.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Что из перечисленного требуется для создания HTTPS-сервера модулем https Node.js, но не нужно обычному http-серверу?",
    "options": [
      "Номер прослушиваемого порта",
      "Callback слушателя запросов",
      "Настроенный резолвер DNS",
      "Сертификат TLS и закрытый ключ"
    ],
    "correctIndex": 3,
    "explanation": "https.createServer() принимает объект опций с полями key и cert (и необязательно ca), используемыми для установления рукопожатия TLS. Обычному http-серверу ни одно из этих учётных данных не нужно.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Что контролирует опция rejectUnauthorized в клиентах TLS и HTTPS Node.js?",
    "options": [
      "Проверяется ли сертификат сервера по списку CA",
      "Закрывается ли соединение после одного запроса",
      "Кэшируются ли DNS-запросы",
      "Согласовывается ли HTTP/2"
    ],
    "correctIndex": 0,
    "explanation": "Когда rejectUnauthorized равно true (значение по умолчанию), Node.js проверяет сертификат сервера по переданным сертификатам CA и прерывает соединение при неудаче. Установка false отключает проверку сертификата, чего следует избегать в продакшне.",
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
    "question": "Какой заголовковый механизм HTTP/2 использует вместо строки запроса HTTP/1.1?",
    "options": [
      "Бинарный токен запроса",
      "Только заголовок Connection",
      "Псевдозаголовки, такие как :method и :path",
      "Chunked-кодирование передачи"
    ],
    "correctIndex": 2,
    "explanation": "HTTP/2 убирает текстовую строку запроса и представляет её псевдозаголовками, такими как :method, :scheme, :authority и :path. В Node.js они появляются в объекте заголовков запроса совместимого API с ключами, начинающимися с двоеточия.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Какая возможность HTTP/2 позволяет нескольким сообщениям запросов и ответов одновременно находиться в полёте по одному TCP-соединению?",
    "options": [
      "Конвейеризация",
      "Только сжатие заголовков",
      "Поддержание соединения (keep-alive)",
      "Мультиплексирование потоков"
    ],
    "correctIndex": 3,
    "explanation": "HTTP/2 мультиплексирует множество независимых двусторонних потоков по одному соединению, поэтому медленный ответ не блокирует остальные. Это избегает блокировки в начале очереди (head-of-line blocking), от которой страдала конвейеризация HTTP/1.1.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Какое утверждение о глобальном API fetch() в современном Node.js верно?",
    "options": [
      "Он немедленно возвращает поток Node.js",
      "Он возвращает промис, разрешающийся объектом Response",
      "Он поддерживает только HTTP, но не HTTPS",
      "Сначала требует импорта экспериментального модуля http2"
    ],
    "correctIndex": 1,
    "explanation": "Node.js предоставляет WHATWG Fetch API как глобальную функцию, возвращающую промис, разрешающийся объектом Response. Она работает и с HTTP, и с HTTPS и построена на реализации undici.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Какой метод получает разобранное тело JSON объекта Response, возвращённого fetch()?",
    "options": [
      "response.json()",
      "response.body()",
      "response.data()",
      "response.parse()"
    ],
    "correctIndex": 0,
    "explanation": "Объект Response предоставляет методы чтения тела, такие как json(), text() и arrayBuffer(), каждый из которых возвращает промис. Вызов response.json() разрешается разобранным значением JSON.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/Response",
    "topics": [
      "fetch",
      "promises"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Какая функция модуля dns Node.js асинхронно разрешает имя хоста в IP-адреса с использованием системного резолвера по умолчанию?",
    "options": [
      "dns.resolveSync()",
      "dns.getServers()",
      "dns.setServers()",
      "dns.lookup()"
    ],
    "correctIndex": 3,
    "explanation": "dns.lookup() использует службу имён операционной системы, например /etc/hosts, чтобы разрешить хост в адрес и семейство. В отличие от неё функции dns.resolve*() всегда выполняют настоящий DNS-запрос.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Какую функцию следует использовать, когда в Node.js специально нужно запросить тип DNS-записи, такой как MX или TXT?",
    "options": [
      "dns.lookup()",
      "dns.resolve() с типом записи",
      "dns.reverse()",
      "net.getAddresses()"
    ],
    "correctIndex": 1,
    "explanation": "dns.resolve(hostname, rrtype, callback) выполняет настоящий DNS-запрос и поддерживает типы записей, такие как A, MX, TXT и NS. dns.lookup() возвращает только адреса и следует поведению резолвера ОС.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Какой модуль Node.js предоставляет асинхронный API TCP-сокетов и функцию net.createServer()?",
    "options": [
      "dgram",
      "tls",
      "net",
      "http"
    ],
    "correctIndex": 2,
    "explanation": "Модуль net предоставляет net.Socket и net.createServer() для сырого TCP и локального IPC. Модуль dgram вместо этого предназначен для UDP.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Какое событие net.Server генерирует, когда подключается новый TCP-клиент?",
    "options": [
      "connection",
      "data",
      "message",
      "listening"
    ],
    "correctIndex": 0,
    "explanation": "net.Server генерирует событие \"connection\" с net.Socket при подключении клиента, а событие \"listening\" срабатывает, когда сервер начинает принимать соединения. Событие \"data\" принадлежит отдельному сокету.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "streams"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Какой метод создаёт новый TLS-сервер в модуле tls Node.js?",
    "options": [
      "tls.connect()",
      "tls.createSecureContext()",
      "tls.createSocket()",
      "tls.createServer()"
    ],
    "correctIndex": 3,
    "explanation": "tls.createServer() создаёт сервер, принимающий зашифрованные соединения с переданными учётными данными. tls.connect() — соответствующая клиентская функция.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Какой класс Node.js предоставляет соответствующий стандартам разбор абсолютных и относительных URL с записываемыми свойствами?",
    "options": [
      "url.parse()",
      "new URL()",
      "querystring.parse()",
      "path.resolve()"
    ],
    "correctIndex": 1,
    "explanation": "Класс WHATWG URL, доступный из модуля url и глобально, разбирает URL и манипулирует ими с изменяемыми свойствами. Устаревший url.parse() возвращает обычный объект и не рекомендуется для нового кода.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Какой API рекомендуется для чтения и записи строки запроса URL в современном Node.js?",
    "options": [
      "Только querystring.parse()",
      "path.query()",
      "URLSearchParams",
      "JSON.parse(location.query)"
    ],
    "correctIndex": 2,
    "explanation": "URLSearchParams предоставляет методы get, set, append и итерации для параметров запроса и доступен через url.searchParams. Устаревший модуль querystring сохранён в основном для обратной совместимости.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Что возвращает querystring.stringify() в модуле querystring Node.js?",
    "options": [
      "Строку запроса, такую как \"a=1&b=2\"",
      "Объект URL",
      "Map ключей в значения",
      "Buffer"
    ],
    "correctIndex": 0,
    "explanation": "querystring.stringify() сериализует объект в URL-кодированную строку запроса без ведущего вопросительного знака. Его пара querystring.parse() преобразует такую строку обратно в объект.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Какой HTTP-заголовок указывает на запрос клиента повысить соединение до протокола WebSocket?",
    "options": [
      "Content-Type: application/json",
      "Transfer-Encoding: chunked",
      "Accept-Encoding: gzip",
      "Upgrade: websocket"
    ],
    "correctIndex": 3,
    "explanation": "Рукопожатие WebSocket начинается с HTTP-запроса с заголовками Connection: Upgrade и Upgrade: websocket, а также Sec-WebSocket-Key. Сервер отвечает кодом состояния 101, чтобы завершить повышение.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/HTTP/Protocol_upgrade_mechanism",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "В Node.js какое событие http.Server генерируется, когда клиент запрашивает повышение протокола, например WebSocket?",
    "options": [
      "request",
      "upgrade",
      "connect",
      "socket"
    ],
    "correctIndex": 1,
    "explanation": "Событие \"upgrade\" срабатывает с запросом, сокетом и буфером head при наличии заголовка Upgrade. Библиотеки, такие как ws, используют это событие для установления соединения WebSocket, а событие \"connect\" предназначено для туннелей HTTP CONNECT.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Какая практика лучше всего защищает веб-приложение Node.js от межсайтового скриптинга (XSS)?",
    "options": [
      "Отключить все HTTP-заголовки",
      "Доверять всему пользовательскому вводу как HTML",
      "Экранировать или санитизировать ненадёжный вывод перед рендерингом",
      "Запускать приложение от root"
    ],
    "correctIndex": 2,
    "explanation": "XSS происходит, когда ненадёжные данные интерпретируются браузером как исполняемый скрипт, поэтому вывод нужно экранировать или санитизировать. Сочетание этого с Content Security Policy дополнительно снижает риск.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 251,
    "type": "theoretical",
    "question": "Почему пароли следует хранить с медленным солированным хэшем, таким как bcrypt или scrypt, а не одним хэшем SHA-256?",
    "options": [
      "Потому что медленные солированные хэши устойчивы к атакам перебора и радужных таблиц",
      "Потому что SHA-256 даёт слишком длинный вывод",
      "Потому что SHA-256 нельзя вычислить в Node.js",
      "Потому что соли делают хэши короче"
    ],
    "correctIndex": 0,
    "explanation": "Соли обеспечивают, что одинаковые пароли дают разные хэши, и побеждают радужные таблицы, а намеренный фактор работы делает офлайн-подбор дорогим. Node.js предоставляет crypto.scrypt() и randomBytes() для реализации этого.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 252,
    "type": "theoretical",
    "question": "Какая переменная окружения по соглашению используется в Node.js для выбора режима выполнения, например разработка или продакшн?",
    "options": [
      "PORT",
      "NODE_MODE",
      "APP_DEBUG",
      "NODE_ENV"
    ],
    "correctIndex": 3,
    "explanation": "Фреймворки и инструменты проверяют process.env.NODE_ENV, чтобы включать или отключать такое поведение, как подробные ошибки и кэширование. Установка её в production — обычный шаг деплоя.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 253,
    "type": "theoretical",
    "question": "Какой метод процесса Node.js немедленно завершает процесс с заданным кодом выхода?",
    "options": [
      "process.abort()",
      "process.exit()",
      "process.kill()",
      "process.stop()"
    ],
    "correctIndex": 1,
    "explanation": "process.exit(code) сразу завершает процесс: 0 означает успех, а ненулевое значение — сбой. Поскольку он останавливается немедленно, незавершённая асинхронная работа может быть оборвана.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 254,
    "type": "theoretical",
    "question": "Какой HTTP-код состояния следует возвращать API Node.js, когда запрос синтаксически верен, но запрашиваемый ресурс не существует?",
    "options": [
      "200",
      "301",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "404 Not Found означает, что сервер понял запрос, но не смог найти ресурс. Код 500 вместо этого указывал бы на неожиданный сбой на стороне сервера.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/HTTP/Status",
    "topics": [
      "http"
    ]
  },
  {
    "id": 255,
    "type": "theoretical",
    "question": "Как прочитать тело входящего HTTP-запроса на сервере Node.js?",
    "options": [
      "Слушая события \"data\" и \"end\" на IncomingMessage",
      "Читая request.body напрямую",
      "Вызывая response.read()",
      "Используя console.input()"
    ],
    "correctIndex": 0,
    "explanation": "http.IncomingMessage — это readable-поток, поэтому вы накапливаете фрагменты из его события \"data\" и завершаете в событии \"end\". Встроенного свойства request.body нет.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 256,
    "type": "theoretical",
    "question": "Какой метод потока записывает данные в writable-поток и вызывает callback, когда фрагмент сброшен?",
    "options": [
      "stream.push()",
      "stream.read()",
      "stream.end() без аргументов",
      "stream.write()"
    ],
    "correctIndex": 3,
    "explanation": "writable.write(chunk, callback) ставит данные в очередь и вызывает необязательный callback, как только фрагмент обработан. Об обратном давлении сигнализирует возвращение write() значения false.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 257,
    "type": "theoretical",
    "question": "Какое утверждение о Buffer в Node.js верно?",
    "options": [
      "Буферы изменяемого размера, как массивы",
      "Экземпляры Buffer — это память фиксированного размера, выделенная вне кучи V8",
      "Буферы могут хранить только текст UTF-8",
      "Буферы устарели в пользу строк для бинарных данных"
    ],
    "correctIndex": 1,
    "explanation": "Buffer — это последовательность байтов фиксированной длины на внешней памяти, идеальная для бинарных данных. Его размер задаётся при выделении и не может быть изменён.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 258,
    "type": "theoretical",
    "question": "Какая функция fs читает весь файл в память асинхронно?",
    "options": [
      "fs.readFileSync()",
      "fs.createReadStream()",
      "fs.readFile()",
      "fs.open()"
    ],
    "correctIndex": 2,
    "explanation": "fs.readFile() читает весь файл асинхронно и передаёт содержимое callback’у или промису. Для очень больших файлов поток избегает загрузки всего в память.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 259,
    "type": "theoretical",
    "question": "Какая функция модуля path объединяет сегменты пути в нормализованный путь межплатформенным способом?",
    "options": [
      "path.join()",
      "path.basename()",
      "path.extname()",
      "path.relative()"
    ],
    "correctIndex": 0,
    "explanation": "path.join() конкатенирует сегменты платформенным разделителем и разрешает компоненты \".\" и \"..\". path.resolve() похож, но всегда даёт абсолютный путь.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 260,
    "type": "theoretical",
    "question": "Какой метод EventEmitter регистрирует слушателя, который удаляется после его первого вызова?",
    "options": [
      "emitter.on()",
      "emitter.addListener()",
      "emitter.emit()",
      "emitter.once()"
    ],
    "correctIndex": 3,
    "explanation": "emitter.once() добавляет одноразового слушателя, которого Node.js удаляет после однократной генерации события. emitter.on() оставляет слушателя зарегистрированным для каждого излучения.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 261,
    "type": "theoretical",
    "question": "В какой фазе цикла событий Node.js выполняются callback’и, запланированные setImmediate()?",
    "options": [
      "Фаза таймеров",
      "Фаза check",
      "Фаза poll",
      "Фаза callback’ов закрытия"
    ],
    "correctIndex": 1,
    "explanation": "Callback’и setImmediate() выполняются в фазе check, которая наступает после фазы poll. Callback’и таймеров выполняются в фазе таймеров в начале каждой итерации цикла.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 262,
    "type": "theoretical",
    "question": "Какая функция таймера планирует callback не раньше указанной задержки в миллисекундах?",
    "options": [
      "setImmediate()",
      "setInterval()",
      "setTimeout()",
      "process.nextTick()"
    ],
    "correctIndex": 2,
    "explanation": "setTimeout() запускает callback один раз после минимальной задержки, а не в гарантированное точное время. setImmediate() запускается после I/O, а setInterval() повторяется.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 263,
    "type": "theoretical",
    "question": "Какое свойство объекта process Node.js содержит аргументы командной строки, переданные скрипту?",
    "options": [
      "process.argv",
      "process.args",
      "process.params",
      "process.env"
    ],
    "correctIndex": 0,
    "explanation": "process.argv — это массив, в котором первый элемент — исполняемый файл Node.js, второй — путь к скрипту, а остальные — пользовательские аргументы.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 264,
    "type": "theoretical",
    "question": "Как прочитать переменную окружения с именем API_TOKEN в Node.js?",
    "options": [
      "process.getenv('API_TOKEN')",
      "global.API_TOKEN",
      "process.config.API_TOKEN",
      "process.env.API_TOKEN"
    ],
    "correctIndex": 3,
    "explanation": "process.env предоставляет окружение процесса как строковый объект, поэтому process.env.API_TOKEN возвращает значение или undefined. Всегда проверяйте, что обязательные переменные существуют.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 265,
    "type": "theoretical",
    "question": "В CommonJS какая переменная ссылается на объект, свойства которого экспортируются из модуля?",
    "options": [
      "exports.default",
      "module.exports",
      "this.module",
      "global.exports"
    ],
    "correctIndex": 1,
    "explanation": "module.exports — это объект, возвращаемый require() для модуля. Переменная exports — сокращённая ссылка на тот же объект, пока её не переприсвоят.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 266,
    "type": "theoretical",
    "question": "Какое ключевое слово импортирует привязку из другого ES-модуля в Node.js?",
    "options": [
      "require",
      "include",
      "import",
      "load"
    ],
    "correctIndex": 2,
    "explanation": "ES-модули используют статические объявления import, и Node.js включает их через файлы .mjs или \"type\": \"module\" в package.json. require() относится к CommonJS.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 267,
    "type": "theoretical",
    "question": "Какое поле package.json говорит Node.js по умолчанию считать файлы .js ES-модулями?",
    "options": [
      "\"type\": \"module\"",
      "\"module\": true",
      "\"esm\": true",
      "\"format\": \"esm\""
    ],
    "correctIndex": 0,
    "explanation": "Поле \"type\", установленное в \"module\", заставляет файлы .js в этом пакете загружаться как ES-модули; его отсутствие по умолчанию означает CommonJS. Расширение .mjs всегда означает ESM независимо от этого поля.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "es-modules"
    ]
  },
  {
    "id": 268,
    "type": "theoretical",
    "question": "Какая команда npm устанавливает пакет и записывает его в раздел dependencies файла package.json?",
    "options": [
      "npm install --save-dev <pkg>",
      "npm link <pkg>",
      "npm uninstall <pkg>",
      "npm install <pkg>"
    ],
    "correctIndex": 3,
    "explanation": "npm install по умолчанию добавляет пакет в dependencies; флаг --save-dev вместо этого помещает его в devDependencies. Установленные пакеты находятся в node_modules.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 269,
    "type": "theoretical",
    "question": "Что делает ключевое слово await при использовании внутри асинхронной функции?",
    "options": [
      "Оно блокирует весь процесс Node.js до разрешения промиса",
      "Оно ставит эту асинхронную функцию на паузу до разрешения промиса, не блокируя цикл событий",
      "Оно автоматически преобразует callback в промис",
      "Оно отменяет промис, если он занимает слишком много времени"
    ],
    "correctIndex": 1,
    "explanation": "await приостанавливает выполнение охватывающей асинхронной функции до разрешения ожидаемого промиса, затем возобновляет её с его значением. Пока функция приостановлена, продолжается другая работа цикла событий.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 270,
    "type": "theoretical",
    "question": "Какой метод Promise возвращает промис, разрешающийся, когда разрешатся все промисы в итерируемом объекте?",
    "options": [
      "Promise.race()",
      "Promise.any()",
      "Promise.all()",
      "Promise.resolve()"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all() разрешается массивом результатов, как только каждый входной промис выполнится, и отклоняется, как только какой-либо отклонится. Promise.any() вместо этого разрешается первым выполнившимся промисом.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 271,
    "type": "theoretical",
    "question": "Как перехватить исключение, синхронно выброшенное внутри блока try в JavaScript?",
    "options": [
      "Предложением catch",
      "Только предложением finally",
      "Оператором switch",
      "Слушателем событий"
    ],
    "correctIndex": 0,
    "explanation": "Конструкция try...catch перехватывает синхронные ошибки и выполняет блок catch с выброшенным значением. Необязательный блок finally всегда запускается после для очистки.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 272,
    "type": "theoretical",
    "question": "Какой API Node.js запускает JavaScript в параллельных потоках, разделяя часть памяти через SharedArrayBuffer?",
    "options": [
      "child_process.fork()",
      "cluster",
      "Модуль vm",
      "worker_threads"
    ],
    "correctIndex": 3,
    "explanation": "Модуль worker_threads выполняет код в отдельных потоках внутри одного процесса, обеспечивая связь через SharedArrayBuffer и MessageChannel. У дочерних процессов вместо этого отдельная память.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 273,
    "type": "theoretical",
    "question": "Какова главная цель модуля cluster Node.js?",
    "options": [
      "Разбить один файл на несколько модулей",
      "Создавать дочерние процессы, разделяющие серверные порты и масштабирующиеся по ядрам CPU",
      "Сжимать HTTP-ответы",
      "Управлять зависимостями npm"
    ],
    "correctIndex": 1,
    "explanation": "cluster позволяет нескольким процессам Node.js разделять прослушиваемые порты и распределять входящие соединения, обычно по одному рабочему процессу на ядро CPU. Внутри он использует child_process.fork().",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 274,
    "type": "theoretical",
    "question": "Какая функция child_process порождает новый процесс с определённой командой и даёт потоки stdin, stdout и stderr?",
    "options": [
      "child_process.execFileSync()",
      "child_process.execSync()",
      "child_process.spawn()",
      "Только child_process.fork()"
    ],
    "correctIndex": 2,
    "explanation": "spawn() запускает команду и возвращает ChildProcess, у которого stdout и stderr являются readable-потоками. Семейство exec() буферизует вывод и вызывает callback при завершении процесса.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 275,
    "type": "theoretical",
    "question": "Какой встроенный модуль Node.js предоставляет тест-раннер с командой node --test?",
    "options": [
      "node:test",
      "assert",
      "node:bench",
      "node:check"
    ],
    "correctIndex": 0,
    "explanation": "Модуль node:test, вызываемый через node --test, обнаруживает и запускает тесты и сообщает результаты по протоколу TAP. Его можно использовать вместе с модулем assert.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 276,
    "type": "theoretical",
    "question": "Что модуль vm Node.js позволяет делать?",
    "options": [
      "Создавать виртуальные машины операционной системы",
      "Шифровать данные в покое",
      "Планировать повторяющиеся задачи",
      "Компилировать и запускать код JavaScript в изолированных контекстах V8"
    ],
    "correctIndex": 3,
    "explanation": "vm создаёт контекст V8 с собственными глобальными переменными, чтобы код можно было компилировать и выполнять в изоляции. Он не является границей безопасности и не должен использоваться для безопасного запуска недоверенного кода.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 277,
    "type": "theoretical",
    "question": "Какая функция модуля util преобразует объект в строку, полезную для отладки?",
    "options": [
      "Только util.format()",
      "util.inspect()",
      "util.promisify()",
      "util.callbackify()"
    ],
    "correctIndex": 1,
    "explanation": "util.inspect() возвращает печатное представление объекта, учитывая пользовательские хуки inspect и опции глубины. Именно эту функцию console.log использует внутри для объектов.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 278,
    "type": "theoretical",
    "question": "Какая функция модуля crypto генерирует криптографически стойкие псевдослучайные байты в Node.js?",
    "options": [
      "crypto.createHash()",
      "crypto.createCipher()",
      "crypto.randomBytes()",
      "Только crypto.randomInt()"
    ],
    "correctIndex": 2,
    "explanation": "crypto.randomBytes(size) асинхронно выдаёт Buffer безопасных случайных байтов, подходящий для солей и токенов. Также доступны синхронные варианты и варианты с callback’ом.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 279,
    "type": "theoretical",
    "question": "Какая функция perf_hooks возвращает метку времени с высоким разрешением в миллисекундах для измерения прошедшего времени?",
    "options": [
      "performance.now()",
      "Date.now()",
      "process.uptime()",
      "performance.timeOrigin()"
    ],
    "correctIndex": 0,
    "explanation": "performance.now() возвращает монотонно возрастающую метку времени с высоким разрешением, что делает её подходящей для измерения длительностей. На Date.now() могут влиять корректировки системных часов.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 280,
    "type": "theoretical",
    "question": "Какая диагностическая возможность Node.js делает снимок кучи JavaScript для анализа утечек памяти?",
    "options": [
      "Только флаг --heap-prof",
      "node --check",
      "Один лишь process.memoryUsage()",
      "Снимок кучи V8, созданный инспектором или heapdump"
    ],
    "correctIndex": 3,
    "explanation": "Снимки кучи записывают все объекты и их ссылки, чтобы можно было сравнивать снимки и находить удерживаемую память. process.memoryUsage() сообщает только сводную статистику.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "performance"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconsole.log(typeof require);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Это генерирует ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "В CommonJS require — это функция, внедряемая в scope каждого модуля, поэтому typeof возвращает строку function. В ES-модуле это было бы undefined.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconsole.log(typeof module, typeof exports);\n```",
    "options": [
      "object object",
      "undefined undefined",
      "function object",
      "object function"
    ],
    "correctIndex": 0,
    "explanation": "Каждый модуль CommonJS получает объект module и объект exports. Оба — обычные объекты, поэтому typeof сообщает object для каждого.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log(globalThis === global);\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Это генерирует ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "Node.js предоставляет глобальный объект как global, а globalThis — стандартное имя того же объекта. Проверка строгого равенства поэтому истинна.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconst x = 5;\nconsole.log(\"value:\", x, { a: 1 });\n```",
    "options": [
      "value: 5 { a: 1 }",
      "value: undefined { a: 1 }",
      "value: 5 [object Object]",
      "Только value: 5"
    ],
    "correctIndex": 0,
    "explanation": "console.log соединяет все аргументы пробелами и инспектирует объекты через util.inspect. Литеральный объект поэтому появляется как { a: 1 }, а не как [object Object].",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Какой поток получает вывод этого кода?\n\n```\nconsole.error(\"oops\");\n```",
    "options": [
      "stdout",
      "Никакой поток; он возвращает промис",
      "И stdout, и stderr",
      "stderr"
    ],
    "correctIndex": 3,
    "explanation": "console.error пишет в process.stderr, а console.log и console.info пишут в process.stdout. Это позволяет отделять сообщения об ошибках от обычного вывода программы.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Скрипт app.js запускается командой node app.js alpha beta. Что это печатает?\n\n```\nconsole.log(process.argv.slice(2).join(\",\"));\n```",
    "options": [
      "alpha,beta",
      "node,app.js,alpha,beta",
      "app.js,alpha,beta",
      "(пустая строка)"
    ],
    "correctIndex": 0,
    "explanation": "process.argv начинается с исполняемого файла Node и пути к скрипту. Пользовательские аргументы начинаются с индекса 2, поэтому срез оттуда оставляет alpha и beta.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log(process.version.startsWith(\"v\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Это генерирует TypeError"
    ],
    "correctIndex": 2,
    "explanation": "process.version хранит семантическую строку версии с префиксом строчной v, например v20.0.0. Проверка startsWith поэтому возвращает true.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "globals"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Каков порядок вывода?\n\n```\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");\n```",
    "options": [
      "A B C",
      "A C B",
      "B A C",
      "C A B"
    ],
    "correctIndex": 1,
    "explanation": "Синхронные операторы выполняются немедленно, поэтому сначала печатаются A и C. Callback таймера ставится в очередь для более поздней фазы цикла событий, поэтому B печатается последним.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Из главного модуля какое утверждение об этом коде верно?\n\n```\nsetTimeout(() => console.log(\"timeout\"), 0);\nsetImmediate(() => console.log(\"immediate\"));\n```",
    "options": [
      "timeout всегда печатается первым",
      "Ни один callback никогда не запускается",
      "immediate всегда печатается первым",
      "Порядок может меняться между запусками"
    ],
    "correctIndex": 3,
    "explanation": "На верхнем уровне таймер на 0 мс может сработать в текущей фазе таймеров или быть отложен до следующей итерации цикла. Относительный порядок двух callback’ов поэтому недетерминирован.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Каков порядок вывода?\n\n```\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "sync promise tick",
      "tick promise sync",
      "sync tick promise",
      "promise tick sync"
    ],
    "correctIndex": 2,
    "explanation": "Сначала выполняется синхронный код. Затем очередь nextTick опустошается раньше очереди микрозадач промисов, поэтому tick предшествует promise.",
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
    "question": "Каков порядок вывода?\n\n```\nconsole.log(\"A\");\nnew Promise((resolve) => { console.log(\"B\"); resolve(); }).then(() => console.log(\"C\"));\nconsole.log(\"D\");\n```",
    "options": [
      "A B C D",
      "A D B C",
      "A D C B",
      "A B D C"
    ],
    "correctIndex": 3,
    "explanation": "Исполнитель промиса выполняется синхронно, поэтому B печатается при создании. Callback then — микрозадача и запускается после того, как напечатается синхронный D.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "event-loop"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nPromise.all([\n  Promise.reject(new Error(\"bad\")),\n  Promise.resolve(1)\n]).catch((e) => console.log(e.message));\n```",
    "options": [
      "bad",
      "1",
      "undefined",
      "Callback catch никогда не вызывается"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all отклоняется, как только какой-либо входной промис отклонится, используя эту причину отклонения. Обработчик catch получает Error и печатает его сообщение.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nPromise.allSettled([\n  Promise.resolve(1),\n  Promise.reject(\"x\")\n]).then((r) => console.log(r.map((v) => v.status).join(\",\")));\n```",
    "options": [
      "rejected",
      "fulfilled",
      "fulfilled,rejected",
      "Callback then никогда не вызывается"
    ],
    "correctIndex": 2,
    "explanation": "Promise.allSettled всегда выполняется с массивом объектов результатов, как только каждый вход завершится. Каждый объект имеет статус fulfilled или rejected в порядке входа.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nPromise.race([\n  new Promise((r) => setTimeout(() => r(\"slow\"), 50)),\n  Promise.resolve(\"fast\")\n]).then((v) => console.log(v));\n```",
    "options": [
      "slow",
      "undefined",
      "fast",
      "Это генерирует Error"
    ],
    "correctIndex": 2,
    "explanation": "Promise.race завершается первым завершившимся входным промисом. Уже разрешённый промис побеждает немедленно, задолго до срабатывания таймера на 50 мс.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nasync function f() { return 42; }\nconsole.log(f() instanceof Promise);\nf().then((v) => console.log(v));\n```",
    "options": [
      "true then 42",
      "42 then true",
      "false then 42",
      "true then undefined"
    ],
    "correctIndex": 0,
    "explanation": "Асинхронная функция всегда возвращает промис, даже когда возвращает обычное значение. Этот промис выполняется со значением 42, поэтому callback then после этого печатает 42.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Каков порядок вывода?\n\n```\nasync function f() {\n  console.log(\"A\");\n  await null;\n  console.log(\"B\");\n}\nf();\nconsole.log(\"C\");\n```",
    "options": [
      "A B C",
      "C A B",
      "B A C",
      "A C B"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронная функция выполняется синхронно до await, поэтому A печатается первым. Ожидание даже непромисного значения приостанавливает остаток как микрозадачу, позволяя C напечататься раньше B.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Каков порядок вывода?\n\n```\nasync function a() { console.log(\"a1\"); await Promise.resolve(); console.log(\"a2\"); }\nasync function b() { console.log(\"b\"); }\na();\nb();\n```",
    "options": [
      "a1 a2 b",
      "b a1 a2",
      "a1 then b; a2 never runs",
      "a1 b a2"
    ],
    "correctIndex": 3,
    "explanation": "Вызов a запускает её до await и печатает a1. Управление возвращается вызывающему, поэтому следующим выполняется b, а возобновлённая микрозадача a2 печатается последней.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nasync function f() { throw new Error(\"boom\"); }\nf().catch((e) => console.log(e.message));\n```",
    "options": [
      "Uncaught Error: boom",
      "undefined",
      "Callback catch никогда не вызывается",
      "boom"
    ],
    "correctIndex": 3,
    "explanation": "Выброс внутри асинхронной функции становится отклонённым промисом, а не синхронным исключением. Обработчик catch получает Error и печатает его сообщение.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Каков порядок вывода?\n\n```\ntry {\n  throw new Error(\"stop\");\n} catch (err) {\n  console.log(err.message);\n} finally {\n  console.log(\"done\");\n}\n```",
    "options": [
      "stop then done",
      "done then stop",
      "stop only",
      "Uncaught Error: stop"
    ],
    "correctIndex": 0,
    "explanation": "Перехваченный Error предоставляет сообщение через err.message, поэтому сначала печатается stop. Блок finally всегда запускается после, печатая done.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Что происходит при запуске этого скрипта?\n\n```\ntry {\n  setTimeout(() => { throw new Error(\"late\"); }, 0);\n} catch (err) {\n  console.log(\"caught\");\n}\n```",
    "options": [
      "Он печатает caught",
      "Он ничего не печатает и завершается чисто",
      "Выброс молча игнорируется",
      "Неперехваченная ошибка Uncaught Error: late завершает процесс"
    ],
    "correctIndex": 3,
    "explanation": "Блок try охватывает только планирование таймера, а не запуск его callback’а. Более поздний выброс выходит за пределы стека вызовов и становится неперехваченным исключением.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "timers"
    ]
  },
  {
    "id": 301,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nfunction load(cb) { cb(new Error(\"fail\")); }\nload((err, data) => console.log(err ? err.message : data));\n```",
    "options": [
      "undefined",
      "fail",
      "null",
      "Это генерирует TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Это соглашение callback’ов с ошибкой первым аргументом: первый аргумент — Error, когда что-то не удалось. Поскольку err истинна, тернарный оператор печатает err.message.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 302,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconst r = [1, 2, 3].forEach((n) => n * 2);\nconsole.log(r);\n```",
    "options": [
      "[ 2, 4, 6 ]",
      "[ 1, 2, 3 ]",
      "undefined",
      "Это генерирует TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Array.prototype.forEach вызывает callback для каждого элемента, но намеренно возвращает undefined. Удвоенные значения вычисляются и отбрасываются.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 303,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log([1, 2, 3].map((n) => n * 2));\n```",
    "options": [
      "[ 2, 4, 6 ]",
      "[ 1, 2, 3 ]",
      "6",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Array.prototype.map строит новый массив из возвращаемых значений callback’а. Каждый элемент удваивается, а исходный массив остаётся без изменений.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 304,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log([0, 1, false, 2, \"\", 3].filter(Boolean));\n```",
    "options": [
      "[ 0, 1, false, 2, 3 ]",
      "[ 1, 2, 3 ]",
      "[ 0, false, \"\" ]",
      "[]"
    ],
    "correctIndex": 1,
    "explanation": "filter сохраняет только элементы, для которых callback возвращает истинное значение. Использование Boolean в качестве callback’а удаляет 0, false и пустую строку.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 305,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log([1, 2, 3].reduce((sum, n) => sum + n, 10));\n```",
    "options": [
      "6",
      "16",
      "13",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Второй аргумент reduce — начальное значение аккумулятора. Начиная с 10 и прибавляя 1, 2 и 3, получаем 16.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 306,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log(f());\nfunction f() { return \"ok\"; }\n```",
    "options": [
      "ok",
      "undefined",
      "Это генерирует ReferenceError",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "Объявления функций поднимаются вместе с их реализацией, поэтому f можно вызывать до её текстового определения. Вызов возвращает строку ok.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 307,
    "type": "practical",
    "question": "Что происходит при запуске этого скрипта?\n\n```\nconsole.log(typeof x);\nlet x = 1;\n```",
    "options": [
      "undefined",
      "number",
      "\"undefined\"",
      "ReferenceError: Cannot access x before initialization"
    ],
    "correctIndex": 3,
    "explanation": "Привязка let поднимается, но остаётся во временной мёртвой зоне до выполнения её объявления. Даже typeof генерирует ReferenceError при обращении к такой привязке.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "javascript-fundamentals",
      "error-handling"
    ]
  },
  {
    "id": 308,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log(x);\nvar x = 1;\n```",
    "options": [
      "1",
      "undefined",
      "null",
      "Это генерирует ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "Объявления var поднимаются и инициализируются как undefined. Присвоение 1 происходит только при выполнении этой более поздней строки.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 309,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log(\"5\" == 5, \"5\" === 5);\n```",
    "options": [
      "false false",
      "true true",
      "false true",
      "true false"
    ],
    "correctIndex": 3,
    "explanation": "Нестрогое равенство преобразует строку в число, поэтому первое сравнение истинно. Строгое равенство сравнивает типы без преобразования, поэтому второе ложно.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Operators/Equality",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 310,
    "type": "practical",
    "question": "При запуске с NODE_ENV=test что это печатает?\n\n```\nconsole.log(process.env.NODE_ENV ?? \"unset\");\n```",
    "options": [
      "unset",
      "undefined",
      "Это генерирует TypeError",
      "test"
    ],
    "correctIndex": 3,
    "explanation": "Переменные окружения предоставляются как строковые свойства process.env. Поскольку NODE_ENV установлен в test, оператор nullish coalescing сохраняет это значение.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 311,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log(JSON.stringify({ a: 1, b: undefined, c: () => 2 }));\n```",
    "options": [
      "{\"a\":1}",
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify опускает свойства объектов, значение которых равно undefined или является функцией. Только числовое свойство a попадает в текст JSON.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 312,
    "type": "practical",
    "question": "Что это печатает?\n\n```\ntry { JSON.parse(\"{bad}\"); } catch (e) { console.log(e.name); }\n```",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "Ничего не печатается"
    ],
    "correctIndex": 1,
    "explanation": "Некорректный JSON заставляет JSON.parse генерировать SyntaxError. Блок catch перехватывает его и печатает имя ошибки.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "error-handling"
    ]
  },
  {
    "id": 313,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconst b = Buffer.from([0xC3, 0xA9]);\nconsole.log(b.length, b.toString(\"utf8\").length);\n```",
    "options": [
      "2 2",
      "1 1",
      "1 2",
      "2 1"
    ],
    "correctIndex": 3,
    "explanation": "Buffer.length считает байты, поэтому двухбайтовый буфер имеет длину 2. Его декодирование как UTF-8 даёт один символ, поэтому длина строки равна 1.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 314,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.log(Buffer.concat([Buffer.from(\"a\"), Buffer.from(\"b\")]).toString());\n```",
    "options": [
      "a b",
      "97,98",
      "ab",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Buffer.concat объединяет два однобайтовых буфера в двухбайтовый буфер. Вызов toString без кодировки использует UTF-8 и даёт текст ab.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 315,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst path = require(\"path\");\nconsole.log(path.basename(\"/a/b/c.txt\"));\n```",
    "options": [
      "/a/b/c.txt",
      "c.txt",
      "c",
      "/a/b"
    ],
    "correctIndex": 1,
    "explanation": "path.basename возвращает последнюю часть пути. Для этого входа это имя файла c.txt, включая его расширение.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path",
      "commonjs"
    ]
  },
  {
    "id": 316,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst path = require(\"path\");\nconsole.log(path.posix.join(\"/a\", \"b\", \"..\", \"c\"));\n```",
    "options": [
      "/a/b/../c",
      "/a/b/c",
      "a/c",
      "/a/c"
    ],
    "correctIndex": 3,
    "explanation": "path.posix.join конкатенирует сегменты и разрешает сегменты «точка» по правилам POSIX. Пара b и .. сокращается, оставляя /a/c.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 317,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconst u = new URL(\"https://example.com/p?q=1\");\nconsole.log(u.hostname, u.searchParams.get(\"q\"));\n```",
    "options": [
      "example.com 1",
      "example.com/p ?q=1",
      "https://example.com q=1",
      "example.com null"
    ],
    "correctIndex": 0,
    "explanation": "Объект URL предоставляет hostname без схемы и пути. searchParams.get возвращает декодированное значение именованного параметра запроса.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 318,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst qs = require(\"querystring\");\nconsole.log(qs.parse(\"a=1&b=2\").b);\n```",
    "options": [
      "undefined",
      "1",
      "2",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "querystring.parse превращает текст запроса в объект строковых значений. Ключ b соответствует строке 2.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 319,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => console.log(\"first\"));\ne.on(\"go\", () => console.log(\"always\"));\ne.emit(\"go\"); e.emit(\"go\");\n```",
    "options": [
      "first always, then always",
      "always, then always",
      "first always, then first always",
      "Ничего не печатается"
    ],
    "correctIndex": 0,
    "explanation": "Слушатели срабатывают в порядке регистрации, поэтому первое излучение печатает first, затем always. Слушатель once удаляется после его первого вызова, оставляя для второго излучения только always.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 320,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.on(\"x\", () => {});\nconsole.log(e.emit(\"x\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Это генерирует Error"
    ],
    "correctIndex": 1,
    "explanation": "emit возвращает true, когда событие обработал хотя бы один слушатель, и false в противном случае. Здесь слушатель зарегистрирован, поэтому результат — true.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 321,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst os = require(\"os\");\nconsole.log(os.platform().length > 0, typeof os.freemem());\n```",
    "options": [
      "false string",
      "true string",
      "false number",
      "true number"
    ],
    "correctIndex": 3,
    "explanation": "os.platform возвращает непустую строку идентификатора платформы на каждой поддерживаемой системе. os.freemem возвращает доступную память как число байтов.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 322,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst util = require(\"util\");\nconsole.log(util.format(\"%s:%d\", \"a\", 5));\n```",
    "options": [
      "%s:%d",
      "a:5",
      "a:%d",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "util.format заменяет %s строкой, а %d — числом. Итоговая отформатированная строка — a:5.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 323,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst assert = require(\"assert\");\ntry { assert.strictEqual(\"1\", 1); console.log(\"ok\"); }\ncatch (e) { console.log(e.code); }\n```",
    "options": [
      "ok",
      "ERR_ASSERTION",
      "TypeError",
      "Ничего не печатается"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual сравнивает через Object.is, поэтому строка и число не равны. Выброшенный AssertionError несёт код ERR_ASSERTION.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 324,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst crypto = require(\"crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"abc\").digest(\"hex\").length);\n```",
    "options": [
      "32",
      "40",
      "128",
      "64"
    ],
    "correctIndex": 3,
    "explanation": "Дайджест SHA-256 составляет 32 байта, а шестнадцатеричное кодирование использует по два символа на байт. Длина итоговой строки поэтому равна 64.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 325,
    "type": "practical",
    "question": "Что это печатает в модуле CommonJS?\n\n```\nconst fs = require(\"fs\");\nconst data = fs.readFileSync(__filename, \"utf8\");\nconsole.log(typeof data);\n```",
    "options": [
      "object",
      "string",
      "buffer",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Когда указана кодировка, readFileSync декодирует содержимое файла в строку JavaScript вместо возврата Buffer. Проверка typeof сообщает string.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "commonjs"
    ]
  },
  {
    "id": 326,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 10);\nclearTimeout(id);\nconsole.log(\"done\");\n```",
    "options": [
      "never then done",
      "done then never",
      "Ничего не печатается",
      "done"
    ],
    "correctIndex": 3,
    "explanation": "clearTimeout отменяет ожидающий таймер, прежде чем он сможет сработать. Выполняется только синхронный console.log, печатающий done.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 327,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nlet n = 0;\nconst id = setInterval(() => {\n  console.log(++n);\n  if (n === 2) clearInterval(id);\n}, 1);\n```",
    "options": [
      "1 only",
      "1 then 2",
      "1 then 2 then 3",
      "Ничего не печатается"
    ],
    "correctIndex": 1,
    "explanation": "Каждый тик увеличивает и печатает n. Когда счётчик достигает 2, интервал отменяется изнутри его собственного callback’а, поэтому третьего тика не происходит.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "callbacks"
    ]
  },
  {
    "id": 328,
    "type": "practical",
    "question": "Каков порядок вывода?\n\n```\nsetImmediate(() => console.log(\"immediate\"));\nprocess.nextTick(() => console.log(\"tick\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "sync immediate tick",
      "tick sync immediate",
      "immediate tick sync",
      "sync tick immediate"
    ],
    "correctIndex": 3,
    "explanation": "Синхронный код всегда завершается первым. Callback’и nextTick выполняются до продолжения цикла событий, а setImmediate обрабатывается в более поздней фазе check.",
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
    "question": "Какой код выхода даёт этот скрипт?\n\n```\nprocess.exitCode = 3;\nconsole.log(\"bye\");\n```",
    "options": [
      "3",
      "0",
      "1",
      "Он завершается немедленно, ничего не напечатав"
    ],
    "correctIndex": 0,
    "explanation": "Установка process.exitCode записывает код, который Node использует, когда цикл событий опустеет. Он не завершается немедленно, поэтому bye всё равно печатается перед завершением процесса с кодом 3.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 330,
    "type": "practical",
    "question": "Что это печатает?\n\n```\nconsole.count(\"x\");\nconsole.count(\"x\");\n```",
    "options": [
      "x: 1 then x: 2",
      "x: 1 then x: 1",
      "x: 2 then x: 1",
      "Ничего не печатается"
    ],
    "correctIndex": 0,
    "explanation": "console.count ведёт счётчик для каждой метки и печатает текущий итог при каждом вызове. Общая метка x поэтому даёт значения 1, а затем 2.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 331,
    "type": "practical",
    "question": "Что печатается?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"x.txt\", \"Hi\");\nconsole.log(fs.readFileSync(\"x.txt\", \"utf8\"));\n```",
    "options": [
      "Hi",
      "x.txt",
      "<Buffer 48 69>",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "writeFileSync сохраняет строку Hi в x.txt. readFileSync с кодировкой utf8 возвращает строку JavaScript, поэтому console.log печатает Hi.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "encoding"
    ]
  },
  {
    "id": 332,
    "type": "practical",
    "question": "Что печатается?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"a.txt\", \"12345\");\nconst s = fs.statSync(\"a.txt\");\nconsole.log(s.isFile(), s.size);\n```",
    "options": [
      "false 5",
      "true 5",
      "true 0",
      "undefined 5"
    ],
    "correctIndex": 1,
    "explanation": "stats.isFile() истинно для обычного файла. Файл содержит пять однобайтовых символов, поэтому stats.size равен 5.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 333,
    "type": "practical",
    "question": "Что печатается?\n\n```\nconst fs = require(\"node:fs\");\nfs.mkdirSync(\"sub\", { recursive: true });\nfs.writeFileSync(\"sub/a.txt\", \"x\");\nconsole.log(fs.readdirSync(\"sub\").includes(\"a.txt\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "sub/a.txt"
    ],
    "correctIndex": 2,
    "explanation": "mkdirSync создаёт каталог, а writeFileSync создаёт a.txt внутри него. readdirSync возвращает массив имён записей, поэтому includes возвращает true.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 334,
    "type": "practical",
    "question": "Что печатается?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.join(\"/a\", \"b/\", \"../c\", \"d.txt\"));\n```",
    "options": [
      "/a/b/c/d.txt",
      "/a/b/../c/d.txt",
      "/a/c/../d.txt",
      "/a/c/d.txt"
    ],
    "correctIndex": 3,
    "explanation": "path.posix.join объединяет сегменты и нормализует их. Сегмент b/ следует перед ../c, что сокращает b и оставляет /a/c/d.txt.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 335,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst path = require(\"node:path\");\nconst p = \"/data/report.tar.gz\";\nconsole.log(path.posix.basename(p, \".gz\"), path.posix.extname(p));\n```",
    "options": [
      "report.tar .gz",
      "report.gz .tar",
      "report.tar.gz .gz",
      "report .gz"
    ],
    "correctIndex": 0,
    "explanation": "basename с суффиксом удаляет именно этот суффикс из последнего сегмента пути. extname возвращает последнее расширение — .gz.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 336,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.resolve(\"/a/b\", \"../c\", \"./d\"));\n```",
    "options": [
      "/a/b/c/d",
      "/a/c/d",
      "/a/b/../c/d",
      "c/d"
    ],
    "correctIndex": 1,
    "explanation": "resolve обрабатывает сегменты справа налево, пока не получится абсолютный путь. Начиная с /a/b, ../c даёт /a/c, а ./d даёт /a/c/d.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 337,
    "type": "practical",
    "question": "Что будет выведено после изменения файла?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"poll.txt\", \"a\");\nfs.watchFile(\"poll.txt\", { interval: 50 }, (curr, prev) => {\n  console.log(curr.size > prev.size);\n  fs.unwatchFile(\"poll.txt\");\n});\nsetTimeout(() => fs.writeFileSync(\"poll.txt\", \"ab\"), 20);\n```",
    "options": [
      "false",
      "undefined",
      "NaN",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "watchFile опрашивает статистику файла и вызывает слушатель с текущим и предыдущим объектами статистики. Вторая запись увеличивает размер с 1 до 2, поэтому сравнение истинно.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 338,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst b = Buffer.from(\"A\", \"utf8\");\nconsole.log(b.length, b.toString(\"hex\"), b[0]);\n```",
    "options": [
      "1 41 41",
      "1 65 41",
      "1 41 65",
      "2 41 65"
    ],
    "correctIndex": 2,
    "explanation": "Кодировка UTF-8 для A — один байт, шестнадцатеричное 41, десятичное 65. Индексирование Buffer возвращает значение байта как число.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 339,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst b = Buffer.alloc(3, 7);\nconsole.log(b.length, b.toString(\"hex\"));\n```",
    "options": [
      "3 070707",
      "3 000000",
      "7 070707",
      "3 777"
    ],
    "correctIndex": 0,
    "explanation": "Buffer.alloc выделяет три байта и заполняет каждый значением 7. Шестнадцатеричный вывод показывает каждый байт как 07, что даёт 070707.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 340,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst a = Buffer.from([1, 2]);\nconst b = Buffer.from([3]);\nconsole.log(Buffer.concat([a, b]).toString(\"hex\"));\n```",
    "options": [
      "0102",
      "010203",
      "030201",
      "10203"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.concat объединяет буферы в порядке массива. Итоговые байты — 1, 2 и 3, которые показаны как шестнадцатеричная строка 010203.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 341,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst b = Buffer.from(\"abcd\");\nconst s = b.subarray(1, 3);\ns[0] = 90;\nconsole.log(b.toString(\"hex\"), s.toString());\n```",
    "options": [
      "61626364 Zc",
      "615a6364 Zd",
      "61626364 Zd",
      "615a6364 Zc"
    ],
    "correctIndex": 3,
    "explanation": "Подмассив видит ту же память, что и исходный буфер. Запись байта 90 меняет b[1] на Z, поэтому исходный hex — 615a6364, а представление читается как Zc.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 342,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst b = Buffer.from(\"Tg==\", \"base64\");\nconsole.log(b.toString(), b.length);\n```",
    "options": [
      "N 1",
      "Tg== 4",
      "N 2",
      "null 1"
    ],
    "correctIndex": 0,
    "explanation": "Значение base64 Tg== декодируется в один байт, представляющий N. Поэтому длина буфера равна 1, а преобразование в utf8 печатает N.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 343,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconsole.log(Buffer.from(\"a\").compare(Buffer.from(\"b\")));\n```",
    "options": [
      "0",
      "-1",
      "1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.compare возвращает -1, когда первый буфер предшествует второму при сортировке. Байт для a меньше байта для b.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 344,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst b = Buffer.from(\"abcabc\");\nconsole.log(b.indexOf(\"bc\"), b.lastIndexOf(\"bc\"));\n```",
    "options": [
      "1 1",
      "0 4",
      "1 4",
      "2 4"
    ],
    "correctIndex": 2,
    "explanation": "indexOf находит первое вхождение bc по смещению байта 1. lastIndexOf находит последнее вхождение по смещению байта 4.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 345,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst b = Buffer.alloc(4);\nconst n = b.write(\"ABC\", 1, \"utf8\");\nconsole.log(n, b.toString(\"hex\"));\n```",
    "options": [
      "3 41424300",
      "4 01414243",
      "3 414243",
      "3 00414243"
    ],
    "correctIndex": 3,
    "explanation": "write начинает запись со смещения 1 и записывает три байта, поэтому возвращает 3. Ведущий байт остаётся нулевым, что даёт 00414243.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 346,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst s = String.fromCharCode(233);\nconst e = new TextEncoder();\nconsole.log(e.encode(s).length);\n```",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "TextEncoder всегда кодирует текст в UTF-8. Для символа 233 требуется два байта UTF-8, поэтому длина закодированного массива равна 2.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 347,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconsole.log(btoa(\"hi\"), atob(\"aGk=\"));\n```",
    "options": [
      "aGk= aGk=",
      "aGk= hi",
      "hi aGk=",
      "hi hi"
    ],
    "correctIndex": 1,
    "explanation": "btoa кодирует бинарную строку в base64, получая aGk= для hi. atob декодирует эту строку base64 обратно в hi.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 348,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst b = Buffer.from(String.fromCharCode(233), \"utf8\");\nconsole.log(b.length, b.toString(\"hex\"));\n```",
    "options": [
      "1 e9",
      "1 c3a9",
      "2 c3a9",
      "2 e9"
    ],
    "correctIndex": 2,
    "explanation": "UTF-8 кодирует символ 233 как два байта c3 a9. Длина буфера равна 2, а его шестнадцатеричное представление — c3a9.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 349,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst d = new TextDecoder();\nconsole.log(d.decode(new Uint8Array([0xc3, 0xa9])).length);\n```",
    "options": [
      "0",
      "2",
      "c3a9",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "TextDecoder преобразует пару байтов UTF-8 c3 a9 в один символ JavaScript. Итоговая строка имеет длину 1.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 350,
    "type": "practical",
    "question": "Что будет выведено после завершения потока?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst s = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\ns.on(\"data\", c => out += c);\ns.on(\"end\", () => console.log(out));\n```",
    "options": [
      "ab",
      "a",
      "ba",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Readable.from выдаёт каждый элемент итерируемого объекта по порядку. Обработчик data добавляет оба фрагмента, и обработчик end печатает ab.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst { Writable } = require(\"node:stream\");\nlet out = \"\";\nconst w = new Writable({ write(c, e, cb) { out += c; cb(); } });\nw.end(\"x\");\nw.on(\"finish\", () => console.log(out));\n```",
    "options": [
      "undefined",
      "x",
      "TypeError",
      "cb"
    ],
    "correctIndex": 1,
    "explanation": "finish срабатывает после вызова end и сброса всех записей. Реализация write добавляет x в out до этого события.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst { Readable, Transform } = require(\"node:stream\");\nconst up = new Transform({ transform(c, e, cb) { cb(null, c.toString().toUpperCase()); } });\nReadable.from([\"hi\"]).pipe(up).on(\"data\", c => console.log(c.toString()));\n```",
    "options": [
      "hi",
      "Hi",
      "undefined",
      "HI"
    ],
    "correctIndex": 3,
    "explanation": "transform преобразует каждый входящий фрагмент в строку в верхнем регистре. Передача readable через него приводит к тому, что событие data получает HI.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst o = { a: 1, b: undefined, c: () => 2 };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":1}",
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify опускает свойства объекта, значения которых равны undefined или являются функциями. В JSON-выводе остаётся только a.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst o = { a: 1, b: 2 };\nconsole.log(JSON.stringify(o, [\"b\"]));\n```",
    "options": [
      "{\"a\":1,\"b\":2}",
      "{\"b\":2}",
      "[\"b\"]",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "Массив-replacer действует как белый список имён свойств. В сериализованный JSON включается только b.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst j = JSON.stringify({ n: 2, m: 3 });\nconsole.log(JSON.parse(j, (k, v) => k === \"n\" ? v * 10 : v).n);\n```",
    "options": [
      "2",
      "3",
      "20",
      "30"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse вызывает reviver для каждого ключа. Когда ключ равен n, значение 2 умножается на 10, поэтому итоговое свойство равно 20.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst o = { b: 1, a: 2 };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":2,\"b\":1}",
      "{\"b\":1}",
      "undefined",
      "{\"b\":1,\"a\":2}"
    ],
    "correctIndex": 3,
    "explanation": "Строковые ключи, не похожие на целые числа, сериализуются в порядке вставки. Поскольку b был вставлен первым, он идёт перед a.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconsole.log(JSON.stringify([[1, 2], [3]]));\n```",
    "options": [
      "[[1,2],[3]]",
      "[1,2,3]",
      "[[1, 2], [3]]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify сохраняет вложенные массивы и по умолчанию не добавляет пробелы. Вывод — компактный массив [[1,2],[3]].",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Что происходит?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.strictEqual(1, \"1\");\nconsole.log(\"ok\");\n```",
    "options": [
      "Печатается ok",
      "Выбрасывается AssertionError, поскольку значения не строго равны",
      "Выбрасывается TypeError",
      "Строка молча преобразуется в 1"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual использует Object.is, поэтому число 1 и строка '1' различны. Утверждение завершается с ошибкой до выполнения console.log.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Что происходит?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.deepStrictEqual({ a: 1 }, { a: \"1\" });\n```",
    "options": [
      "Проходит, поскольку у обоих объектов есть ключ a",
      "Выбрасывается SyntaxError",
      "Выбрасывается AssertionError, поскольку вложенные значения различаются по типу",
      "Возвращает false"
    ],
    "correctIndex": 2,
    "explanation": "deepStrictEqual сравнивает перечисляемые собственные свойства и их типы. Значения 1 и '1' (строка) строго не равны, поэтому возникает исключение.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.throws(() => JSON.parse(\"nope\"), SyntaxError);\nconsole.log(\"passed\");\n```",
    "options": [
      "SyntaxError",
      "nope",
      "ничего",
      "passed"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse(\"nope\") выбрасывает SyntaxError. assert.throws проверяет этот тип ошибки, поэтому выполнение продолжается и печатается passed.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "json"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.match(\"abc123\", /\\d+$/);\nconsole.log(\"yes\");\n```",
    "options": [
      "yes",
      "abc123",
      "false",
      "no"
    ],
    "correctIndex": 0,
    "explanation": "Регулярное выражение проверяет, что строка заканчивается цифрами. Оно соответствует 123, поэтому assert.match проходит и печатается yes.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.rejects(Promise.reject(new Error(\"x\")), /x/).then(() => console.log(\"done\"));\n```",
    "options": [
      "x",
      "done",
      "Error: x",
      "ничего"
    ],
    "correctIndex": 1,
    "explanation": "assert.rejects возвращает промис, который завершается успешно, когда переданный промис отклоняется с подходящей ошибкой. После этого обработчик then печатает done.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "promises"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Что происходит?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.ok(0, \"zero\");\nconsole.log(\"end\");\n```",
    "options": [
      "Печатается end",
      "Печатается zero",
      "Выбрасывается AssertionError с сообщением zero",
      "Возвращается false"
    ],
    "correctIndex": 2,
    "explanation": "assert.ok выбрасывает ошибку, когда его значение ложно. Значение 0 ложно, поэтому выбрасывается AssertionError с переданным сообщением.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconsole.log(\"%s %d\", \"n\", 5);\n```",
    "options": [
      "n 5",
      "%s %d",
      "n %d",
      "5 n"
    ],
    "correctIndex": 0,
    "explanation": "console.log поддерживает спецификаторы формата в стиле printf. %s форматирует строковый аргумент, а %d — числовой аргумент.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nprocess.env.NODE_ENV = \"test\";\nconsole.log(process.env.NODE_ENV);\n```",
    "options": [
      "undefined",
      "test",
      "null",
      "NODE_ENV"
    ],
    "correctIndex": 1,
    "explanation": "process.env открывает переменные окружения как строки, и им можно присваивать новые значения. Присвоенное значение test считывается обратно и печатается.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconsole.log(process.version[0]);\n```",
    "options": [
      "node",
      "v",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "process.version — это строка версии, например v20.0.0. Поэтому индекс 0 — буква v.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "globals"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nlet x = 0;\nconst t = setTimeout(() => x++, 0);\nclearTimeout(t);\nsetTimeout(() => console.log(x), 10);\n```",
    "options": [
      "1",
      "5",
      "undefined",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "clearTimeout не даёт выполниться первому таймеру. Более поздний таймер печатает исходное значение 0.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nprocess.nextTick(() => console.log(\"C\"));\n```",
    "options": [
      "A C B",
      "A B C",
      "C A B",
      "B A C"
    ],
    "correctIndex": 0,
    "explanation": "Сначала выполняется синхронный вывод. Node обрабатывает очередь nextTick перед очередью микрозадач промисов, поэтому C печатается раньше B.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "process"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nPromise.resolve(1).then(v => v + 1).then(console.log);\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "Promise"
    ],
    "correctIndex": 1,
    "explanation": "Первый then получает 1 и возвращает 2. Цепочный then получает это разрешённое значение и выводит 2.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nasync function f() { return await Promise.resolve(3); }\nf().then(v => console.log(v));\n```",
    "options": [
      "undefined",
      "Promise",
      "3",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "Асинхронная функция возвращает промис, разрешённый возвращаемым значением. Ожидание уже разрешённого промиса даёт 3, что и печатает обработчик then.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"go\", v => console.log(v));\ne.emit(\"go\", 7);\n```",
    "options": [
      "undefined",
      "go",
      "0",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "emit синхронно вызывает слушателей и передаёт им дополнительные аргументы. Слушатель получает 7 и печатает его.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ a: 1 }));\n```",
    "options": [
      "{ a: 1 }",
      "{ \"a\": 1 }",
      "[object Object]",
      "a=1"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect создаёт читаемое строковое представление значения. Для этого объекта оно возвращает { a: 1 } без кавычек JSON вокруг ключа.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "console"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0);\n```",
    "options": [
      "false",
      "true",
      "0",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "os.totalmem возвращает размер системной памяти в байтах. В работающей системе это значение больше нуля, поэтому сравнение истинно.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"a\").digest(\"hex\").length);\n```",
    "options": [
      "16",
      "32",
      "64",
      "128"
    ],
    "correctIndex": 2,
    "explanation": "Дайджест SHA-256 имеет длину 32 байта. Его шестнадцатеричное кодирование использует по два символа на байт, поэтому длина строки равна 64.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "encoding"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst { URL } = require(\"node:url\");\nconst u = new URL(\"https://example.com/a?x=1\");\nconsole.log(u.pathname, u.searchParams.get(\"x\"));\n```",
    "options": [
      "/a?x=1 1",
      "/a x=1",
      "/a null",
      "/a 1"
    ],
    "correctIndex": 3,
    "explanation": "URL.pathname не включает строку запроса и равен /a. URLSearchParams.get возвращает значение x как строку 1.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.parse(\"a=1&b=2\").b);\n```",
    "options": [
      "2",
      "null",
      "undefined",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "querystring.parse возвращает объект, отображающий ключи в значения. Значение b — строка 2, и console.log печатает её без кавычек.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst readline = require(\"node:readline\");\nconsole.log(typeof readline.createInterface);\n```",
    "options": [
      "object",
      "function",
      "undefined",
      "class"
    ],
    "correctIndex": 1,
    "explanation": "Модуль readline экспортирует createInterface как вызываемую функцию. Поэтому оператор typeof возвращает function.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.runInNewContext(\"1 + 2\"));\n```",
    "options": [
      "undefined",
      "1 + 2",
      "3",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "runInNewContext вычисляет исходную строку в новом контексте. Выражение даёт 3, и это значение возвращается.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconsole.log(execFileSync(process.execPath, [\"-p\", \"2+3\"], { encoding: \"utf8\" }).trim());\n```",
    "options": [
      "2+3",
      "undefined",
      "0",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "execFileSync запускает текущий исполняемый файл Node с -p, что вычисляет и печатает 2+3. Возвращаемая строка stdout обрезается и печатается как 5.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Что будет выведено?\n\n```\nconst test = require(\"node:test\");\nconsole.log(typeof test);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "test"
    ],
    "correctIndex": 0,
    "explanation": "Модуль node:test экспортирует вызываемую тестовую функцию со вспомогательными свойствами. typeof сообщает function для вызываемых значений.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport http from \"node:http\";\nconsole.log(http.STATUS_CODES[404], http.METHODS.includes(\"PATCH\"));\n```",
    "options": [
      "Not Found false",
      "OK true",
      "Not Found true",
      "Moved Permanently true"
    ],
    "correctIndex": 2,
    "explanation": "http.STATUS_CODES отображает 404 в Not Found. http.METHODS — это список поддерживаемых методов запроса, и он включает PATCH.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport http from \"node:http\";\ntry {\n  http.validateHeaderName(\"X Test\");\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_HTTP_TOKEN",
      "ERR_INVALID_CHAR",
      "TypeError",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Имена заголовков должны быть допустимыми HTTP-токенами. Пробел не разрешён, поэтому validateHeaderName выбрасывает ошибку с кодом ERR_INVALID_HTTP_TOKEN.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport http from \"node:http\";\ntry {\n  http.validateHeaderValue(\"x-test\", \"a\" + String.fromCharCode(10) + \"b\");\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_HTTP_TOKEN",
      "undefined",
      "ERR_INVALID_ARG_TYPE",
      "ERR_INVALID_CHAR"
    ],
    "correctIndex": 3,
    "explanation": "Значения заголовков не могут содержать управляющие символы, например перевод строки. validateHeaderValue выбрасывает ошибку с кодом ERR_INVALID_CHAR, что помогает предотвратить внедрение заголовков.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport https from \"node:https\";\nconst a = new https.Agent({ keepAlive: true });\nconsole.log(a.options.keepAlive, a.maxSockets);\n```",
    "options": [
      "false Infinity",
      "true Infinity",
      "true 50",
      "false 50"
    ],
    "correctIndex": 1,
    "explanation": "Параметр, переданный в Agent, сохраняется в options, поэтому keepAlive равно true. В современных версиях Node.js значение maxSockets по умолчанию равно Infinity.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport https from \"node:https\";\nconsole.log(https.globalAgent.keepAlive, new https.Agent().keepAlive);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "https.globalAgent по умолчанию использует keep-alive в Node.js 20+. Прямо созданный https.Agent по-прежнему имеет keepAlive false, если параметр не передан.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport http2 from \"node:http2\";\nconsole.log(http2.constants.HTTP2_HEADER_STATUS, http2.constants.NGHTTP2_NO_ERROR);\n```",
    "options": [
      ":status 0",
      ":status 1",
      ":method 0",
      ":path 8"
    ],
    "correctIndex": 0,
    "explanation": "HTTP2_HEADER_STATUS — это имя псевдозаголовка :status. NGHTTP2_NO_ERROR — нулевой код ошибки nghttp2.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport http2 from \"node:http2\";\nconsole.log(http2.constants.HTTP2_HEADER_METHOD, http2.constants.HTTP2_HEADER_SCHEME);\n```",
    "options": [
      ":scheme :authority",
      ":path :status",
      ":method :path",
      ":method :scheme"
    ],
    "correctIndex": 3,
    "explanation": "Эти константы представляют имена псевдозаголовков HTTP/2 как строки. HTTP2_HEADER_METHOD — это :method, а HTTP2_HEADER_SCHEME — это :scheme.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconst r = new Response(\"hi\", { status: 201 });\nconsole.log(r.status, r.ok, await r.text());\n```",
    "options": [
      "200 false hi",
      "201 true hi",
      "201 false hi",
      "204 true hi"
    ],
    "correctIndex": 1,
    "explanation": "Статус Response равен 201. Response.ok истинно для статусов 2xx, а text возвращает тело в виде строки hi.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/Response",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconst h = new Headers({ \"X-Test\": \"a\" });\nh.append(\"x-test\", \"b\");\nconsole.log(h.get(\"X-TEST\"));\n```",
    "options": [
      "a",
      "b",
      "a, b",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "Имена заголовков нечувствительны к регистру, поэтому append добавляет второе значение к тому же заголовку. Headers.get возвращает несколько значений, объединённых запятой и пробелом.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Какую ошибку выбрасывает этот фрагмент ESM в Node.js 20+?\n\n```\nconst r = new Request(\"https://example.com\", { body: \"x\" });\nconsole.log(r.method, await r.text());\n```",
    "options": [
      "TypeError: Request with GET/HEAD method cannot have body.",
      "TypeError: Body is unusable.",
      "SyntaxError: Unexpected token",
      "Ошибки нет; печатается POST x"
    ],
    "correctIndex": 0,
    "explanation": "Request по умолчанию использует метод GET, когда method опущен. Стандарт Fetch запрещает тело в запросах GET и HEAD, поэтому создание выбрасывает TypeError.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/Request",
    "topics": [
      "fetch",
      "error-handling"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconsole.log(new URL(\"https://Example.COM:443/a/../b?q=1#f\").href);\n```",
    "options": [
      "https://example.com:443/a/../b?q=1#f",
      "https://Example.COM/b?q=1#f",
      "https://example.com/a/b?q=1#f",
      "https://example.com/b?q=1#f"
    ],
    "correctIndex": 3,
    "explanation": "Парсер URL приводит хост к нижнему регистру, удаляет порт по умолчанию 443 и разрешает точечные сегменты. Поэтому сериализованный href равен https://example.com/b?q=1#f.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconst u = new URL(\"https://x.test/p?a=1&a=2\");\nu.searchParams.set(\"a\", \"3\");\nconsole.log(u.search, u.searchParams.get(\"a\"));\n```",
    "options": [
      "?a=1&a=2 3",
      "?a=3 3",
      "?a=3 null",
      "?a=1&a=2&a=3 3"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams.set заменяет все существующие значения именованного параметра. Сериализованный запрос становится ?a=3, а get возвращает 3.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/URLSearchParams",
    "topics": [
      "url"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(querystring.stringify({ a: \"1 2\", b: [\"x\", \"y\"] }));\n```",
    "options": [
      "a=1+2&b=x&b=y",
      "a=1%202&b=%5Bx%2Cy%5D",
      "a=1%202&b=x&b=y",
      "a=1%202&b=x%2Cy"
    ],
    "correctIndex": 2,
    "explanation": "querystring.stringify кодирует пробелы как %20. Значения массивов выводятся как повторяющиеся ключи — по одной паре на каждый элемент.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(JSON.stringify(querystring.parse(\"a=1&a=2&b=\")));\n```",
    "options": [
      "{\"a\":[\"1\",\"2\"],\"b\":\"\"}",
      "{\"a\":\"1,2\",\"b\":\"\"}",
      "{\"a\":[\"1\",\"2\"],\"b\":null}",
      "{\"a\":[\"1\",\"2\"]}"
    ],
    "correctIndex": 0,
    "explanation": "Повторяющиеся ключи становятся массивом строковых значений. Пустое значение разбирается как пустая строка, поэтому JSON.stringify показывает b как пустую строку.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "json"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport dns from \"node:dns\";\nconsole.log(dns.ADDRCONFIG, dns.V4MAPPED, dns.ALL);\n```",
    "options": [
      "1 2 4",
      "1024 256 2048",
      "1 2 256",
      "1024 2048 256"
    ],
    "correctIndex": 3,
    "explanation": "Модуль dns экспортирует числовые флаги для параметров поиска. В Node.js это ADDRCONFIG 1024, V4MAPPED 2048 и ALL 256.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport dns from \"node:dns\";\ndns.setDefaultResultOrder(\"ipv4first\");\nconsole.log(dns.getDefaultResultOrder());\n```",
    "options": [
      "verbatim",
      "ipv4first",
      "ipv6first",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "setDefaultResultOrder меняет порядок результатов в dns.lookup. getDefaultResultOrder возвращает только что установленное значение — здесь ipv4first.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport net from \"node:net\";\nconsole.log(net.isIP(\"127.0.0.1\"), net.isIP(\"::1\"), net.isIP(\"999.1.1.1\"));\n```",
    "options": [
      "6 4 0",
      "4 0 6",
      "4 6 0",
      "0 6 4"
    ],
    "correctIndex": 2,
    "explanation": "net.isIP возвращает 4 для IPv4, 6 для IPv6 и 0 для недопустимого адреса. Третий адрес недопустим, поскольку 999 выходит за диапазон байта IPv4.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport net from \"node:net\";\nconsole.log(net.isIPv4(\"10.0.0.1\"), net.isIPv6(\"fe80::1\"));\n```",
    "options": [
      "true true",
      "false true",
      "true false",
      "4 6"
    ],
    "correctIndex": 0,
    "explanation": "isIPv4 и isIPv6 возвращают логические значения, а не номера семейств. Оба адреса допустимы, поэтому вывод — true true.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport tls from \"node:tls\";\nconsole.log(tls.DEFAULT_MIN_VERSION, tls.DEFAULT_MAX_VERSION);\n```",
    "options": [
      "TLSv1.0 TLSv1.3",
      "TLSv1.2 TLSv1.3",
      "TLSv1.2 TLSv1.2",
      "TLSv1.3 TLSv1.2"
    ],
    "correctIndex": 1,
    "explanation": "Эти константы описывают диапазон TLS по умолчанию. В Node.js 20+ минимум — TLSv1.2, а максимум — TLSv1.3.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport tls from \"node:tls\";\nconsole.log(typeof tls.createSecureContext().context);\n```",
    "options": [
      "string",
      "undefined",
      "number",
      "object"
    ],
    "correctIndex": 3,
    "explanation": "createSecureContext возвращает объект SecureContext. Его свойство context — внутренний объект, поэтому typeof сообщает object.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 401,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport crypto from \"node:crypto\";\nconst key = \"dGhlIHNhbXBsZSBub25jZQ==\";\nconst guid = \"258EAFA5-E914-47DA-95CA-C5AB0DC85B11\";\nconsole.log(crypto.createHash(\"sha1\").update(key + guid).digest(\"base64\"));\n```",
    "options": [
      "s3pPLMBiTxaQ9kYGzzhZRbK+xO=",
      "s3pPLMBiTxaQ9kYGzzhZRbK+xOo",
      "s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
      "dGhlIHNhbXBsZSBub25jZQ=="
    ],
    "correctIndex": 2,
    "explanation": "При установлении соединения WebSocket ключ клиента объединяется с фиксированным GUID, хешируется SHA-1, а дайджест кодируется в base64. Ожидаемое значение Sec-WebSocket-Accept равно s3pPLMBiTxaQ9kYGzzhZRbK+xOo=.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 402,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport http from \"node:http\";\nconsole.log(http.STATUS_CODES[101]);\n```",
    "options": [
      "Switching Protocols",
      "Upgrade Required",
      "OK",
      "Not Found"
    ],
    "correctIndex": 0,
    "explanation": "Рукопожатие WebSocket начинается как HTTP-запрос на обновление протокола. Сервер отвечает кодом 101, стандартная текстовая фраза которого — Switching Protocols.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 403,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport crypto from \"node:crypto\";\nconsole.log(crypto.timingSafeEqual(Buffer.from(\"abc\"), Buffer.from(\"abc\")));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH"
    ],
    "correctIndex": 1,
    "explanation": "timingSafeEqual сравнивает буферы равной длины за постоянное время. Идентичные буферы возвращают true.",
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
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport crypto from \"node:crypto\";\ntry {\n  crypto.timingSafeEqual(Buffer.from(\"a\"), Buffer.from(\"ab\"));\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_ARG_TYPE",
      "ERR_CRYPTO_INVALID_DIGEST",
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "Ошибки нет; печатается false"
    ],
    "correctIndex": 2,
    "explanation": "timingSafeEqual требует, чтобы оба буфера имели одинаковую длину в байтах. Разные длины вызывают ошибку с кодом ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH.",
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
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport crypto from \"node:crypto\";\nconst hex = crypto.createHash(\"sha256\").update(\"node\").digest(\"hex\");\nconsole.log(hex.length, hex.slice(0, 8));\n```",
    "options": [
      "32 545ea538",
      "64 545ea539",
      "64 545ea53",
      "64 545ea538"
    ],
    "correctIndex": 3,
    "explanation": "Дайджест SHA-256 занимает 32 байта, то есть 64 шестнадцатеричных символа. Первые восемь шестнадцатеричных символов для входа node — 545ea538.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 406,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport path from \"node:path\";\nconsole.log(path.posix.normalize(\"/srv/../etc/./passwd\"));\n```",
    "options": [
      "/etc/passwd",
      "/srv/etc/passwd",
      "/etc/./passwd",
      "/srv/../etc/passwd"
    ],
    "correctIndex": 0,
    "explanation": "posix.normalize разрешает точечные сегменты и схлопывает избыточные разделители. Он превращает путь в /etc/passwd.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "security",
      "path"
    ]
  },
  {
    "id": 407,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport { Readable } from \"node:stream\";\nconsole.log(JSON.stringify(await Readable.from([\"a\", \"b\"]).toArray()));\n```",
    "options": [
      "a,b",
      "[\"a\", \"b\"]",
      "[\"a\",\"b\"]",
      "[ \"a\", \"b\" ]"
    ],
    "correctIndex": 2,
    "explanation": "Readable.toArray собирает все фрагменты в массив. JSON.stringify убирает пробелы, получая [\"a\",\"b\"].",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 408,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconst b = Buffer.from(\"abc\");\nconsole.log(b.length, b.toString(\"hex\"), b.subarray(1).toString());\n```",
    "options": [
      "3 616263 abc",
      "3 616263 bc",
      "3 626361 bc",
      "2 616263 bc"
    ],
    "correctIndex": 1,
    "explanation": "Буфер содержит три байта UTF-8. Их шестнадцатеричная форма — 616263, а подмассив с индекса 1 декодируется как bc.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 409,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport path from \"node:path\";\nconsole.log(path.posix.extname(\"/a/b.tar.gz\"), path.posix.basename(\"/a/b.txt\", \".txt\"));\n```",
    "options": [
      ".txt b",
      ".gz b.txt",
      ".gz /a/b",
      ".gz b"
    ],
    "correctIndex": 3,
    "explanation": "extname возвращает последнее расширение — .gz. basename с аргументом суффикса удаляет этот суффикс, оставляя b.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 410,
    "type": "practical",
    "question": "Какие строки печатает этот фрагмент ESM в Node.js 20+?\n\n```\nimport { EventEmitter } from \"node:events\";\nconst e = new EventEmitter();\ne.on(\"x\", () => console.log(\"one\"));\ne.once(\"x\", () => console.log(\"two\"));\ne.emit(\"x\");\ne.emit(\"x\");\n```",
    "options": [
      "сначала one, затем two, затем one",
      "сначала one, затем two, затем two",
      "сначала two, затем one, затем one",
      "сначала one, затем one, затем two"
    ],
    "correctIndex": 0,
    "explanation": "Слушатели выполняются в порядке регистрации. Слушатель once срабатывает только при первом emit, а слушатель on — при обоих emit.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 411,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconsole.log(typeof process.exitCode, Array.isArray(process.argv));\n```",
    "options": [
      "number true",
      "undefined false",
      "undefined true",
      "object true"
    ],
    "correctIndex": 2,
    "explanation": "process.exitCode равен undefined, пока код его не установит. process.argv всегда является массивом строк.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 412,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconsole.log(\"%s=%d\", \"count\", 5);\n```",
    "options": [
      "count %d 5",
      "count=5",
      "%s=5",
      "count=undefined"
    ],
    "correctIndex": 1,
    "explanation": "console.log использует подстановку util.format. %s становится count, а %d становится 5, поэтому строка равна count=5.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 413,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nlet x = 0;\nsetTimeout(() => { x += 1; console.log(x); }, 0);\nqueueMicrotask(() => { x += 2; console.log(x); });\n```",
    "options": [
      "сначала 0, затем 2",
      "сначала 2, затем 2",
      "сначала 3, затем 2",
      "сначала 2, затем 3"
    ],
    "correctIndex": 3,
    "explanation": "Микрозадачи выполняются перед таймерами в цикле событий. queueMicrotask сначала делает x равным 2, затем таймер делает его равным 3.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 414,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport util from \"node:util\";\nconsole.log(util.inspect({ a: 1, b: undefined }, { depth: 0 }));\n```",
    "options": [
      "{ a: 1, b: undefined }",
      "{\"a\":1,\"b\":undefined}",
      "{ a: 1 }",
      "{ a: 1, b: null }"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect создаёт представление, похожее на JavaScript, и сохраняет свойства со значением undefined. Это отличается от JSON.stringify, который отбрасывает значения undefined.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "json"
    ]
  },
  {
    "id": 415,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport assert from \"node:assert\";\ntry {\n  assert.strictEqual(1, \"1\");\n} catch (e) {\n  console.log(e.code, e.name);\n}\n```",
    "options": [
      "ERR_ASSERTION Error",
      "ERR_ASSERTION AssertionError",
      "ERR_INVALID_ARG_TYPE AssertionError",
      "Ошибки нет; печатается undefined"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual использует Object.is и завершается с ошибкой при разных типах. Ошибки утверждения несут код ERR_ASSERTION и имя AssertionError.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 416,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport vm from \"node:vm\";\nconsole.log(vm.runInNewContext(\"1 + 2\"));\n```",
    "options": [
      "undefined",
      "NaN",
      "3",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "runInNewContext вычисляет строку как JavaScript в новом контексте. Выражение даёт 3.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 417,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconsole.log(JSON.stringify({ a: undefined, b: 1, c: () => 2 }));\n```",
    "options": [
      "{\"b\":1}",
      "{\"a\":null,\"b\":1,\"c\":null}",
      "{\"a\":undefined,\"b\":1,\"c\":()=>2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify опускает свойства объекта, значения которых равны undefined или являются функциями. В сериализованном объекте остаётся только b.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 418,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconst ps = [Promise.resolve(1), 2];\nconsole.log(await Promise.all(ps));\n```",
    "options": [
      "[1, 2]",
      "[ 2, 1 ]",
      "Promise { <pending> }",
      "[ 1, 2 ]"
    ],
    "correctIndex": 3,
    "explanation": "Promise.all оборачивает значения, не являющиеся промисами, с помощью Promise.resolve и сохраняет порядок входа. Дождавшийся результат — [ 1, 2 ], как его печатает console.log.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "async-await"
    ]
  },
  {
    "id": 419,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nasync function f() { throw new Error(\"bad\"); }\ntry {\n  await f();\n} catch (e) {\n  console.log(e.message);\n}\n```",
    "options": [
      "Error: bad",
      "bad",
      "undefined",
      "ERR_BAD"
    ],
    "correctIndex": 1,
    "explanation": "Асинхронная функция, которая выбрасывает ошибку, возвращает отклонённый промис. await превращает отклонение в выброшенное исключение, поэтому блок catch выводит сообщение bad.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 420,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\ntry {\n  JSON.parse(\"nope\");\n} catch (e) {\n  console.log(e instanceof SyntaxError);\n}\n```",
    "options": [
      "false",
      "TypeError",
      "true",
      "SyntaxError: Unexpected token"
    ],
    "correctIndex": 2,
    "explanation": "Недопустимый JSON заставляет JSON.parse выбрасывать SyntaxError. Поэтому проверка instanceof возвращает true.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "json"
    ]
  },
  {
    "id": 421,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconst m = await import(\"node:path\");\nconsole.log(typeof m.posix.join);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "Динамический import возвращает объект пространства имён модуля. posix.join — функция, экспортируемая node:path, поэтому typeof сообщает function.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 422,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport { createRequire } from \"node:module\";\nconst require = createRequire(import.meta.url);\nconsole.log(typeof require(\"node:path\").join);\n```",
    "options": [
      "object",
      "undefined",
      "TypeError",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "createRequire делает require в стиле CommonJS доступным из ES-модуля. Модуль path экспортирует join как функцию.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 423,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport url from \"node:url\";\nconsole.log(url.domainToASCII(\"b\" + String.fromCharCode(252) + \"cher.example\"));\n```",
    "options": [
      "bcher.example",
      "xn--bcher-kva.example",
      "xn--cher-zra.example",
      "xn--bcher.example"
    ],
    "correctIndex": 1,
    "explanation": "domainToASCII преобразует Unicode-домен в его punycode-форму. Домен bucher с умлаутом становится xn--bcher-kva.example.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "encoding"
    ]
  },
  {
    "id": 424,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport http from \"node:http\";\nconsole.log(http.globalAgent.keepAlive, new http.Agent().keepAlive);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "http.globalAgent включает keep-alive по умолчанию в современных версиях Node.js. У обычного экземпляра http.Agent по-прежнему keepAlive false, если он не настроен.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 425,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconst r = new Response(null, { status: 302, headers: { Location: \"/x\" } });\nconsole.log(r.status, r.headers.get(\"location\"), r.ok);\n```",
    "options": [
      "302 /x false",
      "302 /x true",
      "200 /x false",
      "302 null false"
    ],
    "correctIndex": 0,
    "explanation": "Response сохраняет статус 302 и заголовок Location. Response.ok ложно, поскольку статус находится вне диапазона от 200 до 299.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/Response",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 426,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport http2 from \"node:http2\";\nconsole.log(typeof http2.createServer, typeof http2.createSecureServer);\n```",
    "options": [
      "function undefined",
      "function function",
      "object function",
      "function object"
    ],
    "correctIndex": 1,
    "explanation": "Модуль http2 предоставляет две фабрики серверов. createServer — для HTTP/2 без шифрования, а createSecureServer — для HTTP/2, защищённого TLS.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "https"
    ]
  },
  {
    "id": 427,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport tls from \"node:tls\";\nconsole.log(tls.getCiphers().length > 0, tls.getCiphers().every((c) => typeof c === \"string\"));\n```",
    "options": [
      "false true",
      "true false",
      "false false",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "getCiphers возвращает массив поддерживаемых имён шифров SSL. Массив непуст, и каждый элемент является строкой.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 428,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(querystring.escape(\"<script>&\"));\n```",
    "options": [
      "%3Cscript%3E%26",
      "<script>%26",
      "%3Cscript%3E&",
      "%3Cscript%3E%26%3B"
    ],
    "correctIndex": 0,
    "explanation": "querystring.escape кодирует в процентном виде символы вне множества незарезервированных. Угловые скобки и амперсанд становятся %3C, %3E и %26.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 429,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nconst h = new Headers({ a: \"1\" });\nconsole.log(JSON.stringify([...h.keys()]));\n```",
    "options": [
      "[]",
      "[\"X-TEST\"]",
      "[\"a\"]",
      "[\"a\",\"a\"]"
    ],
    "correctIndex": 2,
    "explanation": "Headers.keys перебирает нормализованные имена заголовков в нижнем регистре. JSON.stringify сериализует единственное имя как [\"a\"].",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 430,
    "type": "practical",
    "question": "Что выводит этот фрагмент ESM в Node.js 20+?\n\n```\nimport http2 from \"node:http2\";\nconst u = new URL(\"https://x.test:8443/p\");\nconsole.log(http2.constants.HTTP2_HEADER_AUTHORITY, u.host);\n```",
    "options": [
      ":authority x.test",
      ":authority x.test:8443",
      ":host x.test:8443",
      ":path x.test:8443"
    ],
    "correctIndex": 1,
    "explanation": "HTTP2_HEADER_AUTHORITY — это псевдозаголовок :authority. URL.host включает хост и нестандартный порт, давая x.test:8443.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "url"
    ]
  },
  {
    "id": 431,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nimport path from \"node:path\";\nconsole.log(path.basename(\"/a/b.txt\"), path.extname(\"b.txt\"));\n```",
    "options": [
      "b .txt",
      "b.txt .txt",
      "/a/b.txt .txt",
      "b.txt txt"
    ],
    "correctIndex": 1,
    "explanation": "path.basename возвращает последний сегмент пути, а path.extname возвращает расширение вместе с точкой.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 432,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path === require(\"path\"), typeof path.join);\n```",
    "options": [
      "false function",
      "true string",
      "true function",
      "false string"
    ],
    "correctIndex": 2,
    "explanation": "CommonJS кэширует модули, а префикс node: разрешается в тот же встроенный модуль path, что и 'path'. typeof path.join равно function.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 433,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst p = JSON.parse('{\"name\":\"x\",\"type\":\"module\"}');\nconsole.log(p.type, p.main);\n```",
    "options": [
      "module undefined",
      "module commonjs",
      "undefined module",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "Разобранный объект имеет type, равное 'module', и не имеет свойства main, поэтому чтение p.main даёт undefined.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "json"
    ]
  },
  {
    "id": 434,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst p = JSON.parse('{\"scripts\":{\"test\":\"node --test\",\"start\":\"node app.js\"}}');\nconsole.log(Object.keys(p.scripts).join(\",\"), p.scripts.start);\n```",
    "options": [
      "start,test node --test",
      "test node --test",
      "start node app.js",
      "test,start node app.js"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys здесь сохраняет порядок вставки, давая test,start, а p.scripts.start равно node app.js.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 435,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconsole.log(require.resolve(\"node:fs\"), require.resolve(\"path\"));\n```",
    "options": [
      "fs path",
      "node:fs path",
      "node:fs /usr/lib/node/path.js",
      "fs /path.js"
    ],
    "correctIndex": 1,
    "explanation": "require.resolve возвращает сам встроенный спецификатор для базовых модулей, поэтому результаты — node:fs и path.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "commonjs"
    ]
  },
  {
    "id": 436,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconsole.log(execFileSync(process.execPath, [\"-p\", \"2+3\"], { encoding: \"utf8\" }).trim());\n```",
    "options": [
      "5",
      "2+3",
      "undefined",
      "ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Дочерний процесс запускает node -p 2+3, что вычисляет выражение и записывает 5 с последующим переводом строки, который удаляет trim.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 437,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst { spawnSync } = require(\"node:child_process\");\nconst r = spawnSync(process.execPath, [\"-e\", \"process.exit(7)\"], { encoding: \"utf8\" });\nconsole.log(r.status, r.error === undefined);\n```",
    "options": [
      "7 false",
      "null true",
      "7 true",
      "error 7"
    ],
    "correctIndex": 2,
    "explanation": "Дочерний процесс завершается с кодом 7 без ошибки запуска, поэтому status равен 7, а error — undefined.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 438,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst w = new Worker(\"const { parentPort } = require('node:worker_threads'); parentPort.postMessage(21*2);\", { eval: true });\nw.once('message', m => { console.log(m); w.terminate(); });\n```",
    "options": [
      "0",
      "null",
      "84",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "Рабочий поток вычисляет строку, отправляет 21 * 2, и родитель получает 42 в обработчике сообщения.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 439,
    "type": "practical",
    "question": "Что печатает этот код в главном процессе?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.isPrimary, typeof cluster.fork, typeof cluster.setupPrimary);\n```",
    "options": [
      "false function function",
      "true function function",
      "true undefined function",
      "true function undefined"
    ],
    "correctIndex": 1,
    "explanation": "У главного процесса isPrimary равно true, и он предоставляет как fork, так и setupPrimary в виде функций.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 440,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst ah = require(\"node:async_hooks\");\nconst id = ah.executionAsyncId();\nconsole.log(typeof id, id > 0);\n```",
    "options": [
      "number true",
      "number false",
      "string true",
      "undefined true"
    ],
    "correctIndex": 0,
    "explanation": "executionAsyncId возвращает числовой идентификатор асинхронного ресурса, а у активных контекстов выполнения положительный идентификатор.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "globals"
    ]
  },
  {
    "id": 441,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({ x: 2 });\nconsole.log(vm.runInContext(\"x + 40\", ctx), typeof ctx.x);\n```",
    "options": [
      "42 string",
      "0 number",
      "42 number",
      "undefined number"
    ],
    "correctIndex": 2,
    "explanation": "runInContext вычисляет x + 40 при песочничном значении 2, и свойство песочницы остаётся числом.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 442,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst repl = require(\"node:repl\");\nconsole.log(typeof repl.start, typeof repl.REPLServer);\n```",
    "options": [
      "object function",
      "function object",
      "undefined function",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Модуль repl экспортирует функцию start и класс REPLServer, оба из которых являются функциями.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 443,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.throws(() => { null.x; }, TypeError);\nconsole.log(\"ok\");\n```",
    "options": [
      "ничего",
      "ok",
      "TypeError",
      "ERR_ASSERTION"
    ],
    "correctIndex": 1,
    "explanation": "Чтение свойства у null выбрасывает TypeError, assert.throws принимает его, и затем выводится ok.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 444,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst base = console.log;\nconsole.log = (...args) => base(\"LOG:\", ...args);\nconsole.log(\"hi\");\nconsole.log = base;\n```",
    "options": [
      "LOG: hi",
      "hi",
      "LOG: LOG: hi",
      "ничего"
    ],
    "correctIndex": 0,
    "explanation": "Обёртка передаёт один дополнительный аргумент-префикс сохранённой функции вывода, поэтому строка равна LOG: hi.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 445,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst a = [1, 2, 3];\nconsole.log(a.map(x => x * 2).join(\"-\"), typeof null);\n```",
    "options": [
      "1-2-3 object",
      "2-4-6 null",
      "2-4-6 object",
      "2-4-6 number"
    ],
    "correctIndex": 2,
    "explanation": "map удваивает каждый элемент, а join создаёт 2-4-6, тогда как typeof null — устаревшее значение object.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 446,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nPromise.resolve(3).then(x => x + 1).then(console.log);\n```",
    "options": [
      "3",
      "undefined",
      "Promise",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "Первый then получает 3 и возвращает 4, который следующий then передаёт в console.log.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 447,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nasync function f() { return await Promise.resolve(5); }\nf().then(v => console.log(v + 1));\n```",
    "options": [
      "5",
      "6",
      "undefined",
      "Promise"
    ],
    "correctIndex": 1,
    "explanation": "Асинхронная функция разрешается значением 5, затем обработчик завершения печатает 5 + 1.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 448,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nfunction apply(x, cb) { return cb(x); }\nconsole.log(apply(4, n => n * 3));\n```",
    "options": [
      "12",
      "4",
      "7",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "apply вызывает обратный вызов с аргументом 4, обратный вызов возвращает 12, и это выводится.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 449,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\ntry { throw new Error(\"bad\"); } catch (e) { console.log(e.name, e.message); }\n```",
    "options": [
      "bad Error",
      "TypeError bad",
      "Error bad",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "Выброшенная ошибка Error имеет имя Error и сообщение bad, и оба передаются в console.log.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 450,
    "type": "practical",
    "question": "Что печатает этот код, когда инспектор не подключён?\n\n```\nlet x = 1;\ndebugger;\nx += 1;\nconsole.log(x);\n```",
    "options": [
      "1",
      "undefined",
      "debugger",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Оператор debugger ничего не делает без подключённого отладчика, поэтому перед выводом x становится равным 2.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst s = JSON.stringify({ a: 1, b: undefined, c: [null] });\nconsole.log(s);\n```",
    "options": [
      "{\"a\":1,\"b\":undefined,\"c\":[null]}",
      "{\"a\":1,\"c\":[null]}",
      "{\"a\":1,\"c\":[]}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JSON.stringify опускает свойства объекта со значением undefined, но сохраняет null внутри массивов.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconsole.log(typeof globalThis, globalThis === global, typeof Buffer);\n```",
    "options": [
      "object true function",
      "object false function",
      "undefined true function",
      "object true object"
    ],
    "correctIndex": 0,
    "explanation": "globalThis — это объект, в Node.js это тот же объект, что и global, а Buffer — функция-конструктор.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Что печатает этот код в обычном процессе Node.js?\n\n```\nconsole.log(process.version.startsWith(\"v\"), typeof process.argv, process.exitCode);\n```",
    "options": [
      "false object undefined",
      "true array undefined",
      "true object undefined",
      "true object 0"
    ],
    "correctIndex": 2,
    "explanation": "Версии Node начинаются с v, process.argv — массив, но typeof массивов — object, а exitCode равен undefined, пока его не установят.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nprocess.env.QUIZ = \"7\";\nconsole.log(typeof process.env.QUIZ, Number(process.env.QUIZ) + 1);\n```",
    "options": [
      "number 8",
      "string 7",
      "undefined 8",
      "string 8"
    ],
    "correctIndex": 3,
    "explanation": "Значения переменных окружения являются строками, а Number преобразует '7' в 7 перед прибавлением 1.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconsole.log(\"%s=%d\", \"x\", 5);\n```",
    "options": [
      "%s=%d",
      "x=5",
      "x 5",
      "x=NaN"
    ],
    "correctIndex": 1,
    "explanation": "console.log использует заполнители формата, заменяя %s на x, а %d на 5.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Что печатает этот код сразу же?\n\n```\nlet n = 0;\nconst t = setTimeout(() => n++, 0);\nconsole.log(n, typeof t);\n```",
    "options": [
      "0 object",
      "1 object",
      "0 number",
      "0 undefined"
    ],
    "correctIndex": 0,
    "explanation": "Обратный вызов таймера выполняется после текущего кода, поэтому n по-прежнему равно 0, а setTimeout в Node.js возвращает объект Timeout.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Каков порядок вывода?\n\n```\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nsetImmediate(() => console.log(\"C\"));\nconsole.log(\"D\");\n```",
    "options": [
      "A B C D",
      "A C B D",
      "A D B C",
      "A D C B"
    ],
    "correctIndex": 2,
    "explanation": "Сначала идут синхронные выводы, затем микрозадачи, затем обратный вызов фазы check от setImmediate.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.cpus, os.availableParallelism() > 0);\n```",
    "options": [
      "object true",
      "function false",
      "object false",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "os.cpus — это функция, а availableParallelism возвращает положительную оценку доступного параллелизма.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "os"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst EventEmitter = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"x\", v => console.log(v * 2));\ne.emit(\"x\", 4);\n```",
    "options": [
      "4",
      "8",
      "undefined",
      "error"
    ],
    "correctIndex": 1,
    "explanation": "emit вызывает слушателя с аргументом 4, и слушатель выводит 4 * 2.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst EventEmitter = require(\"node:events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => console.log(\"once\"));\ne.emit(\"go\"); e.emit(\"go\");\n```",
    "options": [
      "once",
      "once once",
      "ничего",
      "ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Слушатель once выполняется только при первом emit, поэтому печатается только одна строка.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"a:%s n:%d\", \"x\", 3), typeof util.promisify);\n```",
    "options": [
      "a:x n:3 object",
      "a:%s n:%d function",
      "a:x n:3 function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "util.format применяет строковые и числовые заполнители, а util.promisify является функцией.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "logging"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\nr.on(\"data\", c => out += c);\nr.on(\"end\", () => console.log(out));\n```",
    "options": [
      "a",
      "b",
      "ba",
      "ab"
    ],
    "correctIndex": 3,
    "explanation": "Readable.from выдаёт строки по порядку, и обработчик data объединяет их в ab.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "events"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst b = Buffer.from(\"héllo\");\nconsole.log(b.length, b.toString(\"utf8\"));\n```",
    "options": [
      "5 héllo",
      "6 héllo",
      "6 h?llo",
      "7 héllo"
    ],
    "correctIndex": 1,
    "explanation": "Длина буфера — это длина в байтах, а é занимает два байта UTF-8, что даёт суммарно шесть байтов.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(typeof fs.readFileSync, typeof fs.promises.readFile);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "И метод модуля в стиле обратных вызовов, и метод на основе промисов являются функциями.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.join(\"/a\", \"b\", \"../c\"), path.posix.basename(\"/x/y.txt\"));\n```",
    "options": [
      "/a/b/c y.txt",
      "/a/c x.txt",
      "/a/c y.txt",
      "/b/c y.txt"
    ],
    "correctIndex": 2,
    "explanation": "posix.join нормализует родительский сегмент до /a/c, а basename возвращает y.txt.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst fs = require(\"node:fs\");\nconst cb = () => {};\nfs.watchFile(\"x.txt\", cb);\nconsole.log(typeof cb, typeof fs.unwatchFile);\nfs.unwatchFile(\"x.txt\");\n```",
    "options": [
      "object function",
      "function undefined",
      "undefined function",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "cb — стрелочная функция, а fs.unwatchFile экспортируется как функция, снимающая наблюдение.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst http = require(\"node:http\");\nconsole.log(http.STATUS_CODES[200], http.STATUS_CODES[404]);\n```",
    "options": [
      "OK 404",
      "OK Not Found",
      "200 Not Found",
      "undefined undefined"
    ],
    "correctIndex": 1,
    "explanation": "http.STATUS_CODES отображает числовые коды состояния в их стандартные текстовые фразы.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst https = require(\"node:https\");\nconsole.log(typeof https.createServer, typeof https.request);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "Модуль https экспортирует как createServer, так и request в виде функций.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(typeof http2.createServer, typeof http2.constants);\n```",
    "options": [
      "function function",
      "object object",
      "function object",
      "undefined object"
    ],
    "correctIndex": 2,
    "explanation": "http2.createServer — это функция, тогда как http2.constants — объект протокольных констант.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst u = new URL(\"https://example.com/a?x=1\");\nconsole.log(u.pathname, u.searchParams.get(\"x\"));\n```",
    "options": [
      "/a?x=1 1",
      "/a null",
      "/a?x=1 null",
      "/a 1"
    ],
    "correctIndex": 3,
    "explanation": "Путь URL не включает строку запроса, а searchParams.get возвращает значение x как строку.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "url"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.lookup, typeof dns.promises.resolve4);\n```",
    "options": [
      "function object",
      "function function",
      "object function",
      "undefined function"
    ],
    "correctIndex": 1,
    "explanation": "dns.lookup и dns.promises.resolve4 — обе вызываемые функции.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst net = require(\"node:net\");\nconsole.log(typeof net.createServer, typeof net.Socket);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "net.createServer — фабричная функция, а net.Socket — функция-конструктор.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.createServer, typeof tls.connect);\n```",
    "options": [
      "function object",
      "object function",
      "function function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "Модуль tls предоставляет createServer и connect в виде функций.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst { URL } = require(\"node:url\");\nconst u = new URL(\"../b\", \"https://x.test/a/c\");\nconsole.log(u.pathname);\n```",
    "options": [
      "/a/b",
      "/a/c/b",
      "https://x.test/b",
      "/b"
    ],
    "correctIndex": 3,
    "explanation": "Разрешение ../b относительно /a/c поднимается от /a/c к /a, а затем к /b.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.stringify({ a: 1, b: \"x y\" }));\n```",
    "options": [
      "a=1&b=x+y",
      "a=1&b=x%20y",
      "a=1&b=x%2520y",
      "a=1,b=x y"
    ],
    "correctIndex": 1,
    "explanation": "querystring.stringify объединяет пары амперсандами и кодирует пробел в процентном виде как %20.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst u = new URL(\"ws://example.com/chat\");\nconsole.log(u.protocol, u.hostname);\n```",
    "options": [
      "ws: example.com",
      "ws example.com",
      "http: example.com",
      "ws: chat"
    ],
    "correctIndex": 0,
    "explanation": "URL сохраняет схему с завершающим двоеточием в protocol и хранит только хост в hostname.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"a\").digest(\"hex\").length);\n```",
    "options": [
      "32",
      "128",
      "64",
      "sha256"
    ],
    "correctIndex": 2,
    "explanation": "Дайджест SHA-256 занимает 32 байта, что становится 64 шестнадцатеричными символами.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconsole.log(Buffer.from(\"A\").toString(\"base64\"), Buffer.from(\"QQ==\", \"base64\").toString());\n```",
    "options": [
      "QQ A",
      "QQ== QQ==",
      "A A",
      "QQ== A"
    ],
    "correctIndex": 3,
    "explanation": "Байт 65 кодируется в QQ== в base64, а декодирование QQ== даёт A как текст UTF-8.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.equal(1, \"1\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "AssertionError",
      "ERR_ASSERTION",
      "ERR_ASSERT",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Строгий assert.equal отклоняет разные типы и выбрасывает AssertionError с кодом ERR_ASSERTION.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "testing"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Что печатает этот код?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(typeof performance.now(), typeof performance.mark);\n```",
    "options": [
      "number function",
      "number number",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "performance.now возвращает числовую метку времени высокой точности, а performance.mark — функция.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { createHash } = require(\"node:crypto\");\nconsole.log(createHash(\"sha256\").update(\"abc\").digest(\"hex\").slice(0, 4));\n```",
    "options": [
      "ba78",
      "9001",
      "a999",
      "e3b0"
    ],
    "correctIndex": 0,
    "explanation": "createHash('sha256').update('abc').digest('hex') возвращает полный шестнадцатеричный дайджест SHA-256 для 'abc', который начинается с ba7816bf. Срез первых четырёх символов даёт 'ba78'.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Какую длину печатает этот скрипт на Node.js 20+?\n\n```\nconst { randomUUID } = require(\"node:crypto\");\nconsole.log(randomUUID().length);\n```",
    "options": [
      "32",
      "36",
      "40",
      "16"
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomUUID() возвращает UUID версии 4 по RFC 4122 в виде строки в каноническом формате 8-4-4-4-12. Этот формат имеет длину ровно 36 символов, включая дефисы.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst os = require(\"node:os\");\nconsole.log(Array.isArray(os.cpus()), typeof os.hostname());\n```",
    "options": [
      "false string",
      "true number",
      "true string",
      "true object"
    ],
    "correctIndex": 2,
    "explanation": "os.cpus() возвращает массив объектов, описывающих каждое логическое ядро ЦП. os.hostname() возвращает имя хоста операционной системы как строку.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.homedir() === os.tmpdir(), typeof os.userInfo().username);\n```",
    "options": [
      "true string",
      "false number",
      "false string",
      "false undefined"
    ],
    "correctIndex": 2,
    "explanation": "os.homedir() и os.tmpdir() указывают на разные каталоги, поэтому строгое равенство ложно. os.userInfo().username на поддерживаемых платформах всегда является строкой.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst readline = require(\"node:readline\");\nconst rl = readline.createInterface({ input: process.stdin });\nconsole.log(typeof rl.question, typeof rl.on);\nrl.close();\n```",
    "options": [
      "undefined function",
      "function function",
      "function object",
      "object function"
    ],
    "correctIndex": 1,
    "explanation": "readline.createInterface() возвращает экземпляр Interface с методом question() для запроса пользователя. Он также является EventEmitter, поэтому наследует метод on().",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "process"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst readline = require(\"node:readline\");\nconst rl = readline.createInterface({ input: process.stdin });\nlet seen = 0;\nrl.on(\"line\", () => seen++);\nrl.emit(\"line\", \"x\");\nconsole.log(seen);\nrl.close();\n```",
    "options": [
      "0",
      "2",
      "1",
      "Выбрасывает ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Interface является EventEmitter, поэтому ручное излучение 'line' синхронно вызывает зарегистрированного слушателя. Счётчик увеличивается один раз и печатается 1.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "event-loop"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(99), tty.isatty(-1));\n```",
    "options": [
      "false false",
      "true false",
      "false true",
      "Выбрасывает RangeError"
    ],
    "correctIndex": 0,
    "explanation": "tty.isatty(fd) возвращает true только когда заданный файловый дескриптор подключён к терминалу. Недопустимые дескрипторы, такие как 99 и -1, просто возвращают false, а не выбрасывают ошибку.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst t = performance.now();\nconsole.log(typeof t, performance.now() >= t, typeof performance.timeOrigin);\n```",
    "options": [
      "string true number",
      "number false number",
      "number true string",
      "number true number"
    ],
    "correctIndex": 3,
    "explanation": "performance.now() возвращает число с плавающей точкой в миллисекундах; более поздний вызов не может быть меньше. performance.timeOrigin — также числовая метка времени в миллисекундах.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.mark(\"a\");\nperformance.mark(\"b\");\nperformance.measure(\"m\", \"a\", \"b\");\nconsole.log(performance.getEntriesByName(\"m\")[0].name, performance.getEntriesByType(\"mark\").length);\n```",
    "options": [
      "a 2",
      "m 2",
      "m 1",
      "b 3"
    ],
    "correctIndex": 1,
    "explanation": "performance.measure() создаёт запись PerformanceMeasure с именем 'm' между двумя метками. getEntriesByType('mark') возвращает две ранее созданные метки.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst m = process.memoryUsage();\nconsole.log(Object.keys(m).includes(\"rss\"), m.heapTotal >= m.heapUsed);\n```",
    "options": [
      "false true",
      "true false",
      "true true",
      "Выбрасывает TypeError"
    ],
    "correctIndex": 2,
    "explanation": "process.memoryUsage() всегда включает поле rss, сообщающее о размере резидентного множества. Общая куча V8 всегда не меньше кучи, используемой в данный момент.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Если скрипт запущен обычным node (без флагов), что он печатает на Node.js 20+?\n\n```\nconsole.log(typeof global.gc, typeof globalThis.gc);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "function undefined",
      "object object"
    ],
    "correctIndex": 0,
    "explanation": "Вспомогательная функция сборщика мусора global.gc доступна только при запуске Node с --expose-gc. Без этого флага не существует ни global.gc, ни globalThis.gc.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Если NODE_DEBUG не задана, что печатает этот скрипт на Node.js 20+?\n\n```\nconst util = require(\"node:util\");\nconst debug = util.debuglog(\"MYAPP\");\nconsole.log(typeof debug, debug(\"hello\"));\n```",
    "options": [
      "object undefined",
      "function string",
      "undefined undefined",
      "function undefined"
    ],
    "correctIndex": 3,
    "explanation": "util.debuglog() всегда возвращает функцию, но записывает в stderr только когда NODE_DEBUG включает заданное имя секции. Вызов этой функции возвращает undefined.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "debugging",
      "util"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst e = {};\nError.captureStackTrace(e);\nconsole.log(e.stack.startsWith(\"Error\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Выбрасывает TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Error.captureStackTrace() прикрепляет отформатированную строку стека к целевому объекту. Стек начинается со строки имени и сообщения Error, поэтому он начинается с 'Error'.",
    "docUrl": "https://nodejs.org/api/errors.html",
    "topics": [
      "debugging",
      "error-handling"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\ntry {\n  JSON.parse(\"nope\");\n} catch (e) {\n  console.log(e instanceof SyntaxError, e.name);\n}\n```",
    "options": [
      "false SyntaxError",
      "true TypeError",
      "true SyntaxError",
      "Ничего не печатается"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse() выбрасывает SyntaxError, когда его вход не является допустимым JSON. Пойманная ошибка — экземпляр SyntaxError, свойство name которого равно 'SyntaxError'.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+ для err instanceof Error и data === undefined?\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(\"/no/such/file/xyz\", (err, data) => {\n  console.log(err instanceof Error, data === undefined);\n});\n```",
    "options": [
      "true undefined",
      "false undefined",
      "true true",
      "Выбрасывает синхронно"
    ],
    "correctIndex": 2,
    "explanation": "fs.readFile() сообщает об отсутствующем пути через обратный вызов с ошибкой первым аргументом: err — объект Error, а data равен undefined. Неверный путь не выбрасывает ошибку синхронно из самого вызова.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "error-handling",
      "fs"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\nr.on(\"data\", c => out += c);\nr.on(\"end\", () => console.log(out));\n```",
    "options": [
      "a",
      "b",
      "ab undefined",
      "ab"
    ],
    "correctIndex": 3,
    "explanation": "В текучем режиме readable выдаёт каждый строковый фрагмент, поэтому накопитель становится 'ab' до события end. Readable.from() перебирает массив по порядку.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { Readable, Writable } = require(\"node:stream\");\nconst { pipeline } = require(\"node:stream/promises\");\nconst chunks = [];\nconst w = new Writable({ write(c, e, cb) { chunks.push(c.toString()); cb(); } });\npipeline(Readable.from([\"x\", \"y\"]), w).then(() => console.log(chunks.join(\"\")));\n```",
    "options": [
      "x",
      "xy",
      "yx",
      "Ничего не печатается"
    ],
    "correctIndex": 1,
    "explanation": "stream.promises.pipeline() соединяет readable с writable и разрешается, когда все фрагменты сброшены. Writable получает 'x', затем 'y', что объединяется в 'xy'.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Каков точный порядок вывода этого скрипта на Node.js 20+?\n\n```\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "tick, promise, sync",
      "sync, promise, tick",
      "sync, tick, promise",
      "promise, tick, sync"
    ],
    "correctIndex": 2,
    "explanation": "Сначала выполняется синхронный код, затем очередь nextTick обрабатывается перед очередью микрозадач промисов. Поэтому 'sync' появляется перед 'tick' и 'promise'.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Каков точный порядок вывода этого скрипта на Node.js 20+?\n\n```\nsetImmediate(() => console.log(\"immediate\"));\nprocess.nextTick(() => console.log(\"tick\"));\nqueueMicrotask(() => console.log(\"micro\"));\n```",
    "options": [
      "tick, micro, immediate",
      "micro, tick, immediate",
      "immediate, tick, micro",
      "tick, immediate, micro"
    ],
    "correctIndex": 0,
    "explanation": "Обратные вызовы process.nextTick выполняются перед очередью микрозадач, и обе обрабатываются до того, как цикл событий достигнет фазы check, где выполняются обратные вызовы setImmediate.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Какая строка гарантированно будет выведена первой этим скриптом на Node.js 20+?\n\n```\nsetTimeout(() => console.log(\"a\"), 0);\nsetImmediate(() => console.log(\"b\"));\nconsole.log(\"c\");\n```",
    "options": [
      "a",
      "b",
      "a и b — одновременно",
      "Только c гарантированно выводится первой"
    ],
    "correctIndex": 3,
    "explanation": "Синхронный console.log('c') всегда выполняется перед любым обратным вызовом. На верхнем уровне относительный порядок таймера 0 мс и setImmediate недетерминирован.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 501,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 10);\nclearTimeout(id);\nconsole.log(typeof id, id.hasRef());\n```",
    "options": [
      "number true",
      "object true",
      "object false",
      "undefined false"
    ],
    "correctIndex": 1,
    "explanation": "setTimeout() возвращает объект Timeout, поэтому typeof равно 'object'. clearTimeout() отменяет таймер, но не снимает ссылку на объект, поэтому hasRef() остаётся true.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 502,
    "type": "practical",
    "question": "Когда этот скрипт на Node.js 20+ сохранён и запущен как файл, что он печатает?\n\n```\nconsole.log(process.argv.length >= 2, typeof process.argv[0], typeof process.argv[1]);\n```",
    "options": [
      "true string undefined",
      "false string string",
      "true number string",
      "true string string"
    ],
    "correctIndex": 3,
    "explanation": "process.argv всегда содержит как минимум путь к исполняемому файлу Node и путь к скрипту. Обе записи являются строками, когда код запускается как файл.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 503,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nprocess.exitCode = 3;\nconsole.log(process.exitCode, typeof process.exitCode);\n```",
    "options": [
      "3 number",
      "3 string",
      "undefined number",
      "0 number"
    ],
    "correctIndex": 0,
    "explanation": "Присваивание process.exitCode сохраняет числовой код, который процесс будет использовать при естественном завершении. Немедленное чтение возвращает число 3.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 504,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"%s-%d\", \"a\", 5));\n```",
    "options": [
      "%s-%d",
      "a-%d",
      "a-5.0",
      "a-5"
    ],
    "correctIndex": 3,
    "explanation": "util.format() заменяет %s строкой, а %d — числом по правилам форматирования Node. Итоговая строка равна 'a-5'.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 505,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ a: 1 }, { colors: false, depth: 0 }));\n```",
    "options": [
      "{ a: 1 }",
      "[object Object]",
      "\"{ a: 1 }\"",
      "{ a: undefined }"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect() создаёт читаемое представление объекта. При одном примитивном свойстве и отключённых цветах вывод равен { a: 1 }.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 506,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst util = require(\"node:util\");\nconst f = util.promisify(cb => cb(null, 42));\nf().then(v => console.log(v));\n```",
    "options": [
      "null",
      "undefined",
      "42",
      "Отклоняется с ошибкой"
    ],
    "correctIndex": 2,
    "explanation": "util.promisify() оборачивает функцию обратного вызова в стиле Node в функцию, возвращающую промис. Исходный обратный вызов получает (null, 42), поэтому промис разрешается значением 42.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 507,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { createHmac } = require(\"node:crypto\");\nconsole.log(createHmac(\"sha256\", \"key\").update(\"msg\").digest(\"hex\").length);\n```",
    "options": [
      "64",
      "32",
      "40",
      "128"
    ],
    "correctIndex": 0,
    "explanation": "Дайджест HMAC-SHA256 занимает 32 байта, а шестнадцатеричное кодирование использует по два символа на байт. Поэтому печатаемая длина равна 64.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 508,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { timingSafeEqual } = require(\"node:crypto\");\nconst a = Buffer.from(\"aa\");\nconst b = Buffer.from(\"ab\");\ntry {\n  console.log(timingSafeEqual(a, b));\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "true",
      "undefined",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "timingSafeEqual() выбрасывает ошибку только когда буферы имеют разную длину в байтах. Здесь оба занимают два байта, поэтому он сравнивает их и возвращает false без исключения.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 509,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst os = require(\"node:os\");\nconst n = os.networkInterfaces();\nconsole.log(typeof n, Object.values(n).every(Array.isArray));\n```",
    "options": [
      "object false",
      "object true",
      "array true",
      "string true"
    ],
    "correctIndex": 1,
    "explanation": "os.networkInterfaces() возвращает объект, отображающий имена интерфейсов в массивы записей адресов. Поэтому каждое значение в этом объекте является массивом.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 510,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.uptime(), os.uptime() >= 0, os.constants.signals.SIGHUP > 0);\n```",
    "options": [
      "number false true",
      "string true true",
      "number true true",
      "number true false"
    ],
    "correctIndex": 2,
    "explanation": "os.uptime() возвращает неотрицательное число секунд. Номера сигналов находятся в os.constants.signals, где SIGHUP — положительное целое число.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "process"
    ]
  },
  {
    "id": 511,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.on(\"line\", l => console.log(l.toUpperCase()));\ninput.write(\"hi\\n\");\n```",
    "options": [
      "HI",
      "hi",
      "undefined",
      "Ничего не печатается"
    ],
    "correctIndex": 0,
    "explanation": "Запись строки, завершённой переводом строки, во входной поток заставляет readline излучить событие 'line' с 'hi'. Слушатель переводит её в верхний регистр и печатает HI.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 512,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst tty = require(\"node:tty\");\nconst { Readable } = require(\"node:stream\");\nconst r = new Readable({ read() {} });\nconsole.log(tty.isatty(r), r.isTTY === undefined);\n```",
    "options": [
      "true false",
      "false false",
      "true true",
      "false true"
    ],
    "correctIndex": 3,
    "explanation": "Обычный Readable не является терминалом, поэтому tty.isatty() возвращает false. В отличие от tty.ReadStream, у него нет свойства isTTY, поэтому строгое равенство с undefined истинно.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "streams"
    ]
  },
  {
    "id": 513,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst f = performance.timerify(function add(a, b) { return a + b; });\nconsole.log(f(2, 3), typeof f);\n```",
    "options": [
      "5 object",
      "5 function",
      "NaN function",
      "undefined function"
    ],
    "correctIndex": 1,
    "explanation": "performance.timerify() возвращает обёрнутую функцию, которая записывает время, сохраняя исходное возвращаемое значение. Вызов с 2 и 3 возвращает 5, а typeof равно 'function'.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 514,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nlet obj = { x: 1 };\nconst ref = new WeakRef(obj);\nconsole.log(ref.deref() === obj, typeof FinalizationRegistry);\n```",
    "options": [
      "false function",
      "true object",
      "true function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "Пока на obj есть сильная ссылка, WeakRef.prototype.deref() возвращает тот же объект. FinalizationRegistry — встроенный конструктор, поэтому typeof равно 'function'.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 515,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst util = require(\"node:util\");\nconst o = { [util.inspect.custom]() { return \"SECRET\"; } };\nconsole.log(util.inspect(o));\n```",
    "options": [
      "SECRET",
      "{ [Symbol(nodejs.util.inspect.custom)]: [Function] }",
      "undefined",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect() учитывает пользовательскую инспектирующую функцию, хранящуюся под символом util.inspect.custom. Её возвращаемое значение используется дословно как строка инспекции.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 516,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nfunction f() {\n  try { return \"try\"; }\n  finally { return \"finally\"; }\n}\nconsole.log(f());\n```",
    "options": [
      "try",
      "undefined",
      "try finally",
      "finally"
    ],
    "correctIndex": 3,
    "explanation": "Оператор return в блоке finally перекрывает ожидающий return из блока try. Поэтому f() возвращает 'finally'.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 517,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { Readable } = require(\"node:stream\");\nconsole.log(new Readable({ read() {} }).readableHighWaterMark);\n```",
    "options": [
      "8192",
      "16384",
      "65536",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Для Readable в байтовом режиме highWaterMark по умолчанию равен 16 KiB, то есть 16384 байта. Свойство readableHighWaterMark открывает этот настроенный порог.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 518,
    "type": "practical",
    "question": "Каков точный порядок вывода этого скрипта на Node.js 20+?\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(__filename, () => {\n  setTimeout(() => console.log(\"timeout\"), 0);\n  setImmediate(() => console.log(\"immediate\"));\n});\n```",
    "options": [
      "timeout, immediate",
      "Порядок регистрации сохраняется",
      "immediate, timeout",
      "Выводится только timeout"
    ],
    "correctIndex": 2,
    "explanation": "Внутри обратного вызова ввода-вывода setImmediate планируется на фазе check текущей итерации цикла, тогда как таймер на 0 мс допускается только на следующей итерации. Поэтому 'immediate' печатается первым.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "event-loop",
      "fs"
    ]
  },
  {
    "id": 519,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst id = setInterval(() => {}, 1000);\nid.unref();\nconsole.log(id.hasRef());\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Выбрасывает TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Timeout.prototype.unref() убирает таймер из множества активных дескрипторов, поэтому он больше не удерживает цикл событий. Следовательно, hasRef() возвращает false.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 520,
    "type": "practical",
    "question": "Каков точный порядок вывода этого скрипта на Node.js 20+?\n\n```\nprocess.on(\"exit\", () => console.log(\"exit\"));\nconsole.log(\"main\");\n```",
    "options": [
      "exit, main",
      "main, exit",
      "Только main",
      "Только exit"
    ],
    "correctIndex": 1,
    "explanation": "Событие 'exit' излучается только после завершения всего синхронного кода скрипта. Поэтому синхронный вывод 'main' всегда происходит первым.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "event-loop"
    ]
  },
  {
    "id": 521,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.types.isDate(new Date()), util.types.isDate({}));\n```",
    "options": [
      "false true",
      "true undefined",
      "true false",
      "false false"
    ],
    "correctIndex": 2,
    "explanation": "util.types предоставляет проверки типов, работающие с объектами из других миров. isDate() возвращает true для экземпляра Date и false для обычного объекта.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 522,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { randomBytes } = require(\"node:crypto\");\nconsole.log(randomBytes(4).length, randomBytes(4).toString(\"hex\").length);\n```",
    "options": [
      "4 4",
      "8 8",
      "4 8",
      "8 16"
    ],
    "correctIndex": 2,
    "explanation": "randomBytes(4) создаёт Buffer из четырёх байтов. Шестнадцатеричное кодирование использует по два символа на байт, создавая строку из восьми символов.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 523,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0, os.freemem() <= os.totalmem());\n```",
    "options": [
      "true true",
      "true false",
      "false true",
      "false false"
    ],
    "correctIndex": 0,
    "explanation": "os.totalmem() сообщает общий объём системной памяти в байтах и положителен. os.freemem() сообщает о неиспользуемой памяти, которая не может превышать общий объём.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 524,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nlet n = 0;\nrequire(\"node:readline\").createInterface({ input, terminal: false }).on(\"line\", () => n++);\ninput.end(\"a\\nb\\nc\\n\");\nsetImmediate(() => console.log(n));\n```",
    "options": [
      "0",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Readline излучает одно событие 'line' на каждую входную строку, завершённую переводом строки. Вход содержит три строки, и поставленные в очередь данные уже обработаны к моменту выполнения setImmediate.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 525,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(-1), typeof tty.ReadStream.prototype.setRawMode);\n```",
    "options": [
      "true function",
      "false function",
      "false undefined",
      "true undefined"
    ],
    "correctIndex": 1,
    "explanation": "Недопустимый файловый дескриптор, например -1, не является терминалом, поэтому isatty() возвращает false. tty.ReadStream.prototype определяет setRawMode как функцию.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 526,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { monitorEventLoopDelay } = require(\"node:perf_hooks\");\nconst h = monitorEventLoopDelay({ resolution: 10 });\nh.enable();\nconsole.log(typeof h.mean, typeof h.disable);\nh.disable();\n```",
    "options": [
      "number false",
      "string function",
      "number function",
      "object function"
    ],
    "correctIndex": 2,
    "explanation": "monitorEventLoopDelay() возвращает IntervalHistogram, чьё mean — числовая оценка задержки. Гистограмма предоставляет enable() и disable() как методы, поэтому typeof h.disable равно 'function'.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 527,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconsole.log(typeof process.memoryUsage.rss(), process.memoryUsage.rss() > 0);\n```",
    "options": [
      "number true",
      "number false",
      "string true",
      "object true"
    ],
    "correctIndex": 0,
    "explanation": "process.memoryUsage.rss() — лёгкий доступ, возвращающий размер резидентного множества как число байтов. Работающий процесс всегда занимает некоторую память.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 528,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconsole.log(typeof process.report.getReport, Object.keys(process.report.getReport().header).length > 0);\n```",
    "options": [
      "object true",
      "function false",
      "undefined true",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "process.report.getReport() — функция, которая синхронно создаёт структурированный диагностический отчёт. Его секция header содержит поля метаданных, например reportVersion и nodeVersion.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 529,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nprocess.on(\"uncaughtException\", e => console.log(\"caught\", e.message));\nthrow new Error(\"boom\");\nconsole.log(\"after\");\n```",
    "options": [
      "сначала caught boom, затем after",
      "только caught boom",
      "только after",
      "Необработанная ошибка всегда завершает процесс"
    ],
    "correctIndex": 1,
    "explanation": "Слушатель uncaughtException обрабатывает выброшенную ошибку и выводит 'caught boom'. Выполнение текущего скрипта после throw не возобновляется, поэтому 'after' никогда не печатается.",
    "docUrl": "https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 530,
    "type": "practical",
    "question": "Что печатает этот скрипт на Node.js 20+?\n\n```\nconst { Transform } = require(\"node:stream\");\nconst t = new Transform({\n  transform(c, e, cb) { cb(null, c.toString().toUpperCase()); }\n});\nt.on(\"data\", d => console.log(d.toString()));\nt.end(\"hi\");\n```",
    "options": [
      "hi",
      "Hi",
      "HI",
      "Ничего не печатается"
    ],
    "correctIndex": 2,
    "explanation": "Поток Transform преобразует каждый входящий фрагмент в строку в верхнем регистре и помещает её на читаемую сторону. Поэтому слушатель 'data' получает 'HI'.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  }
];
