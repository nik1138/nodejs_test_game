// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 31,
    "type": "theoretical",
    "question": "Que garantit une liaison const en JavaScript ?",
    "options": [
      "Elle empêche la réaffectation de la liaison après l'initialisation",
      "Elle rend la valeur liée profondément immuable",
      "Elle garantit que la valeur est un type primitif",
      "Elle empêche la déclaration d'être hissée (hoisted)"
    ],
    "correctIndex": 0,
    "explanation": "const crée une liaison qui ne peut pas être réaffectée, mais cela ne rend pas les valeurs objets immuables. Les propriétés d'un objet const peuvent toujours être modifiées.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Quel est le résultat de typeof null en JavaScript ?",
    "options": [
      "undefined",
      "null",
      "object",
      "boolean"
    ],
    "correctIndex": 2,
    "explanation": "typeof null renvoie object pour des raisons de compatibilité historique. Utilisez value === null pour tester la valeur null.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Quelle comparaison considère null et undefined comme égaux ?",
    "options": [
      "===",
      "==",
      "Object.is",
      "Math.equal"
    ],
    "correctIndex": 1,
    "explanation": "L'égalité faible (==) considère null et undefined comme égaux entre eux. L'égalité stricte ne le fait pas.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'on lit une liaison let ou const avant sa déclaration dans la même portée ?",
    "options": [
      "Cela renvoie undefined",
      "Cela renvoie null",
      "Cela lève une ReferenceError en raison de la zone morte temporelle (temporal dead zone)",
      "Cela crée une variable globale"
    ],
    "correctIndex": 2,
    "explanation": "Les liaisons let et const existent dans la portée avant leur déclaration, mais ne peuvent pas être consultées avant leur initialisation. Y accéder pendant cette période lève une ReferenceError.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Quelle syntaxe récupère correctement les arguments restants d'une fonction dans un tableau ?",
    "options": [
      "function f(...args) { return args; }",
      "function f(args...) { return args; }",
      "function f([...args]) { return args; }",
      "function f(args*) { return args; }"
    ],
    "correctIndex": 0,
    "explanation": "La syntaxe rest utilise trois points avant le nom du dernier paramètre et collecte les arguments restants dans un tableau. La syntaxe spread déploie les itérables en position d'appel ou de littéral.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Que renvoie Array.prototype.map() ?",
    "options": [
      "Le même tableau après mutation",
      "Un nouveau tableau contenant les résultats du callback",
      "Le premier élément correspondant",
      "Un booléen indiquant le succès"
    ],
    "correctIndex": 1,
    "explanation": "map appelle le callback pour chaque élément et construit un nouveau tableau à partir des valeurs renvoyées. Il ne mute pas le tableau d'origine.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Quelle expression s'évalue à true ?",
    "options": [
      "NaN === NaN",
      "Object.is(0, -0)",
      "null instanceof Object",
      "Object.is(NaN, NaN)"
    ],
    "correctIndex": 3,
    "explanation": "Object.is considère NaN comme égal à NaN et distingue 0 de -0. L'égalité stricte considère NaN comme différent de lui-même.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une fermeture (closure) ?",
    "options": [
      "Une fonction qui conserve l'accès à son environnement lexical après le retour de la fonction externe",
      "Un objet spécial créé uniquement par les fonctions async",
      "Une erreur de syntaxe causée par des fonctions imbriquées",
      "Une méthode intégrée qui fige un objet"
    ],
    "correctIndex": 0,
    "explanation": "Une fermeture se forme lorsqu'une fonction conserve l'accès à des variables de sa portée de définition. Les liaisons capturées restent utilisables après le retour de la fonction externe.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un callback en Node.js et en JavaScript ?",
    "options": [
      "Une fonction transmise à une autre fonction pour être appelée plus tard",
      "Un type de gestionnaire de rejet de promesse",
      "Une exportation de module déclarée avec export default",
      "Un indicateur de ligne de commande qui arrête la boucle d'événements"
    ],
    "correctIndex": 0,
    "explanation": "Un callback est une fonction fournie comme argument afin qu'une autre fonction puisse l'invoquer lorsque le travail est terminé ou qu'un événement se produit. Node.js utilise des callbacks dans de nombreuses API asynchrones.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Dans la convention de callback « error-first » de Node.js, que signifie un premier argument à null ?",
    "options": [
      "L'opération a échoué sans objet d'erreur",
      "L'opération a réussi",
      "Le callback n'a jamais été invoqué",
      "Le callback doit être réessayé"
    ],
    "correctIndex": 1,
    "explanation": "Les callbacks error-first placent un objet d'erreur dans le premier argument et utilisent null lorsqu'aucune erreur ne s'est produite. Les valeurs de résultat suivent dans les arguments suivants.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Quel problème principal les promesses et les fonctions async résolvent-elles par rapport aux callbacks imbriqués ?",
    "options": [
      "Elles suppriment tout comportement asynchrone",
      "Elles garantissent un ordre d'exécution synchrone",
      "Elles désactivent la boucle d'événements",
      "Elles rendent les flux asynchrones plus faciles à composer et à gérer les erreurs"
    ],
    "correctIndex": 3,
    "explanation": "Les callbacks imbriqués peuvent produire du code très indenté et des vérifications d'erreur répétées. Les promesses et les fonctions async offrent une composition plus claire et une gestion d'erreurs centralisée.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Lorsqu'une API Node.js invoque un callback asynchrone, quand ce callback s'exécute-t-il ?",
    "options": [
      "Avant la fin de la pile synchrone actuelle",
      "Immédiatement au point d'appel",
      "Après la fin du code synchrone actuel, lorsque la boucle d'événements y arrive",
      "Uniquement lorsque process.exit est appelé"
    ],
    "correctIndex": 2,
    "explanation": "Les callbacks asynchrones sont planifiés pour un tour ultérieur de la boucle d'événements. Le code synchrone actuel se termine avant l'exécution de ces callbacks.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "callbacks",
      "event-loop"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Un helper synchrone appelle un callback mais n'intercepte pas les erreurs. Si le callback lève une exception, que se passe-t-il ?",
    "options": [
      "L'exception se propage hors de l'appel du helper, sauf si l'appelant l'intercepte",
      "L'exception devient une promesse résolue",
      "L'exception est convertie en argument d'erreur null",
      "Le runtime ignore l'exception"
    ],
    "correctIndex": 0,
    "explanation": "Un callback synchrone s'exécute sur la pile d'appels actuelle. Si le helper n'intercepte pas l'exception, elle se propage jusqu'à l'appelant du helper.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Callback_function",
    "topics": [
      "callbacks"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Quel ensemble représente les états standard d'une promesse ?",
    "options": [
      "idle, running, stopped",
      "open, closed, cancelled",
      "resolved, rejected, skipped",
      "pending, fulfilled, rejected"
    ],
    "correctIndex": 3,
    "explanation": "Une promesse commence en pending et devient soit fulfilled avec une valeur, soit rejected avec une raison. Une fois réglée, elle ne change plus d'état.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Que fait Promise.all lorsqu'une promesse d'entrée est rejetée ?",
    "options": [
      "Il attend toutes les promesses et renvoie tous les rejets",
      "Il se résout avec la première valeur de rejet",
      "Il est rejeté immédiatement avec cette raison, tandis que d'autres opérations peuvent continuer",
      "Il convertit le rejet en valeur fulfilled"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all est rejeté dès qu'une promesse est rejetée, en utilisant cette raison de rejet. Les autres opérations ne sont pas annulées, mais leurs résultats ne sont pas utilisés par Promise.all.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Quel combinateur de promesses attend que toutes les promesses d'entrée soient réglées et rapporte à la fois les fulfilled et les rejected ?",
    "options": [
      "Promise.all",
      "Promise.race",
      "Promise.any",
      "Promise.allSettled"
    ],
    "correctIndex": 3,
    "explanation": "Promise.allSettled attend que toutes les promesses d'entrée soient réglées et renvoie des objets avec le statut ainsi que la valeur ou la raison. Il n'est jamais rejeté en raison du rejet d'une entrée.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Dans une chaîne de promesses, que se passe-t-il lorsqu'un gestionnaire catch renvoie une valeur normale ?",
    "options": [
      "La chaîne reste rejetée",
      "La promesse d'origine est annulée",
      "Une SyntaxError est levée",
      "La chaîne devient fulfilled avec cette valeur"
    ],
    "correctIndex": 3,
    "explanation": "Renvoyer une valeur normale depuis catch permet de récupérer du rejet. La promesse renvoyée par catch devient fulfilled avec cette valeur.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Quel énoncé à propos de Promise.prototype.finally est exact ?",
    "options": [
      "Il reçoit la valeur fulfilled comme argument",
      "Il ne s'exécute qu'après un rejet",
      "Il s'exécute lorsque la promesse est réglée et conserve normalement le résultat d'origine",
      "Il convertit toujours la promesse en promesse fulfilled"
    ],
    "correctIndex": 2,
    "explanation": "Le callback finally s'exécute lorsque la promesse est réglée et ne reçoit aucune valeur. La promesse renvoyée conserve le règlement d'origine, sauf si le callback lève une exception ou renvoie une promesse rejetée.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Sur quelle file les tâches de réaction de promesse telles que then et catch sont-elles planifiées ?",
    "options": [
      "La file des microtâches (microtask queue)",
      "La file des timers",
      "La file de sondage des E/S",
      "La file immediate"
    ],
    "correctIndex": 0,
    "explanation": "Les réactions de promesse s'exécutent comme des microtâches. Les microtâches se vident avant la prochaine macrotâche, comme un callback de timer.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Que renvoie une fonction async lorsqu'elle atteint une instruction return ?",
    "options": [
      "La valeur renvoyée brute, de manière synchrone",
      "Toujours undefined",
      "Une promesse résolue avec la valeur renvoyée",
      "Un objet d'enregistrement de callback"
    ],
    "correctIndex": 2,
    "explanation": "Une fonction async renvoie toujours une promesse. Une valeur renvoyée devient la valeur de fulfillment de cette promesse.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 51,
    "type": "theoretical",
    "question": "Que fait le mot-clé await dans une fonction async ?",
    "options": [
      "Il bloque tout le processus Node.js jusqu'à ce que la promesse soit réglée",
      "Il convertit chaque valeur en promesse rejetée",
      "Il exécute la fonction dans un thread worker",
      "Il met cette fonction async en pause et reprend avec la valeur fulfilled, ou lève la raison du rejet"
    ],
    "correctIndex": 3,
    "explanation": "await suspend uniquement la fonction async actuelle jusqu'à ce que la valeur attendue soit réglée. Une valeur fulfilled est renvoyée à la fonction et un rejet est levé à l'expression await.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 52,
    "type": "theoretical",
    "question": "Quelle construction intercepte une promesse rejetée attendue avec await dans une fonction async ?",
    "options": [
      "Un try/catch autour de l'expression await",
      "Un bloc finally sans catch",
      "Un wrapper Promise.resolve",
      "Un wrapper setTimeout"
    ],
    "correctIndex": 0,
    "explanation": "Un rejet issu de await est levé dans la fonction async. Un try/catch environnant l'intercepte comme une exception synchrone.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await"
    ]
  },
  {
    "id": 53,
    "type": "theoretical",
    "question": "Comment faut-il attendre des promesses indépendantes pour que leur travail asynchrone s'exécute simultanément ?",
    "options": [
      "Attendre chaque promesse dans des instructions séquentielles séparées",
      "Appeler await dans une boucle for",
      "Les placer dans Promise.all et attendre la promesse combinée",
      "Envelopper chaque promesse dans un callback"
    ],
    "correctIndex": 2,
    "explanation": "Créez les promesses sans attendre chacune d'elles, transmettez-les à Promise.all et attendez la promesse combinée. Le travail asynchrone peut alors être en cours simultanément.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 54,
    "type": "theoretical",
    "question": "Où le top-level await est-il pris en charge dans Node.js 20 ?",
    "options": [
      "Dans les modules ES uniquement",
      "Dans les modules CommonJS uniquement",
      "Dans tous les scripts, y compris les scripts classiques de navigateur",
      "Uniquement dans les corps de classes"
    ],
    "correctIndex": 0,
    "explanation": "Node.js prend en charge le top-level await dans les modules ES. Les fichiers CommonJS ne peuvent pas utiliser await au niveau supérieur.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "es-modules"
    ]
  },
  {
    "id": 55,
    "type": "theoretical",
    "question": "Pourquoi utiliser return await promise dans un try/catch d'une fonction async ?",
    "options": [
      "Cela rend la fonction synchrone",
      "Cela empêche l'adoption de la promesse",
      "Cela garantit qu'une microtâche ne s'exécutera pas",
      "Cela permet au bloc catch de gérer un rejet issu de cette promesse"
    ],
    "correctIndex": 3,
    "explanation": "Avec return await, un rejet est levé dans le bloc try et peut être intercepté localement. Avec return promise, le rejet contourne ce bloc catch.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 56,
    "type": "theoretical",
    "question": "Quel bloc s'exécute après try et catch, qu'une erreur ait été levée ou non ?",
    "options": [
      "finally",
      "else",
      "switch",
      "default"
    ],
    "correctIndex": 0,
    "explanation": "Un bloc finally s'exécute après la fin de try et catch. Un return ou un throw dans finally peut outrepasser l'achèvement antérieur.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 57,
    "type": "theoretical",
    "question": "Quelle propriété d'un objet Error contient généralement une trace de pile dans Node.js ?",
    "options": [
      "message",
      "code",
      "name",
      "stack"
    ],
    "correctIndex": 3,
    "explanation": "La propriété stack enregistre l'endroit où un Error a été créé. La propriété message contient le texte de l'erreur et name identifie le type d'erreur.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 58,
    "type": "theoretical",
    "question": "Quelle est une manière courante de définir un type d'erreur personnalisé en JavaScript ?",
    "options": [
      "Créer une chaîne simple et la lever",
      "Renvoyer depuis une fonction un objet nommé error",
      "Étendre Error, appeler super avec un message, et définir name",
      "Utiliser JSON.stringify sur un Error"
    ],
    "correctIndex": 2,
    "explanation": "Une erreur personnalisée étend généralement Error, appelle le constructeur parent avec un message et attribue un nom significatif. Cela préserve le comportement de message et de stack.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 59,
    "type": "theoretical",
    "question": "Quel est le comportement par défaut dans Node.js 20 lorsqu'un rejet de promesse n'a aucun gestionnaire ?",
    "options": [
      "Il est silencieusement ignoré",
      "Il n'est imprimé qu'à la sortie du processus",
      "Il lève un rejet non géré sous forme d'exception non interceptée",
      "Il redémarre la boucle d'événements"
    ],
    "correctIndex": 2,
    "explanation": "Node.js 20 utilise par défaut le mode throw pour les rejets non gérés. Un rejet non géré devient une exception non interceptée, sauf configuration contraire.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 60,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un throw synchrone survient dans une fonction async ?",
    "options": [
      "Cela fait sortir le processus immédiatement",
      "Cela devient une SyntaxError",
      "Cela n'est signalé que par un bloc finally",
      "Cela est fourni sous forme de promesse rejetée par cette fonction async"
    ],
    "correctIndex": 3,
    "explanation": "Une fonction async convertit les exceptions levées en promesse renvoyée rejetée. Les appelants gèrent l'échec avec catch ou un try/catch autour de await.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 61,
    "type": "theoretical",
    "question": "Que fait l'instruction debugger lorsqu'un débogueur est attaché ?",
    "options": [
      "Elle journalise une trace de pile et continue",
      "Elle lève une SyntaxError en mode strict",
      "Elle crée une pause sur un point d'arrêt à cet endroit",
      "Elle supprime tous les points d'arrêt"
    ],
    "correctIndex": 2,
    "explanation": "L'instruction debugger agit comme un point d'arrêt lorsque des outils de débogage sont actifs. Si aucun débogueur n'est attaché, elle n'a aucun effet visible.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 62,
    "type": "theoretical",
    "question": "Que fait node --inspect-brk app.js ?",
    "options": [
      "Il exécute app.js sans prise en charge du débogage",
      "Il compile app.js en binaire",
      "Il n'imprime que les erreurs de syntaxe",
      "Il démarre l'inspecteur et met en pause avant l'exécution du code utilisateur"
    ],
    "correctIndex": 3,
    "explanation": "L'indicateur --inspect-brk active l'inspecteur Node.js et s'arrête avant la première ligne de code utilisateur. Cela laisse le temps à un débogueur de s'attacher avant la reprise de l'exécution.",
    "docUrl": "https://nodejs.org/api/cli.html",
    "topics": [
      "debugging"
    ]
  },
  {
    "id": 63,
    "type": "theoretical",
    "question": "Quelle méthode de console imprime une trace de pile pour aider à localiser un point d'appel ?",
    "options": [
      "console.log",
      "console.table",
      "console.trace",
      "console.clear"
    ],
    "correctIndex": 2,
    "explanation": "console.trace imprime un message accompagné d'une trace de pile. Elle aide à identifier comment l'exécution a atteint une ligne particulière.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 64,
    "type": "theoretical",
    "question": "Que fait JSON.parse en présence d'un texte JSON invalide ?",
    "options": [
      "Il renvoie undefined",
      "Il renvoie null",
      "Il lève une SyntaxError",
      "Il crée un objet vide"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse valide le texte et lève une SyntaxError lorsqu'il ne s'agit pas d'un JSON valide. Un texte JSON valide produit la valeur JavaScript correspondante.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 65,
    "type": "theoretical",
    "question": "Comment JSON.stringify traite-t-il une propriété dont la valeur est undefined dans un objet ?",
    "options": [
      "Il la convertit en null",
      "Il émet la chaîne undefined",
      "Il omet la propriété",
      "Il lève une TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Les propriétés d'objet ayant pour valeur undefined, des fonctions ou des symboles sont omises de la sortie JSON. Dans les tableaux, ces valeurs deviennent null.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 66,
    "type": "theoretical",
    "question": "Que devient une instance Date transmise à JSON.stringify ?",
    "options": [
      "Elle est sérialisée sous forme de chaîne de date ISO",
      "Elle est sérialisée sous forme d'horodatage numérique",
      "Elle est sérialisée sous forme d'objet vide",
      "Elle lève une erreur car les dates ne sont pas prises en charge"
    ],
    "correctIndex": 0,
    "explanation": "Date fournit une méthode toJSON qui renvoie une chaîne au format ISO. JSON.stringify émet donc cette chaîne plutôt qu'un objet Date.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 67,
    "type": "theoretical",
    "question": "Quel énoncé à propos des exportations de modules ES est vrai ?",
    "options": [
      "Les exportations nommées sont copiées une fois et ne se mettent jamais à jour",
      "Chaque module exporte automatiquement toutes ses variables",
      "Les exportations ne peuvent être que des chaînes",
      "Les exportations sont des liaisons vivantes vers les valeurs déclarées"
    ],
    "correctIndex": 3,
    "explanation": "Les exportations de modules ES sont des liaisons vivantes, de sorte que les importateurs observent les mises à jour ultérieures de la liaison exportée. Les importateurs ne peuvent pas réaffecter une liaison appartenant au module exportateur.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 68,
    "type": "theoretical",
    "question": "Comment importe-t-on une exportation par défaut ?",
    "options": [
      "Il faut utiliser le nom exact exporté",
      "Elle ne peut être importée qu'avec require",
      "Elle peut être importée avec n'importe quel nom local",
      "Elle doit être importée avec un objet d'espace de noms"
    ],
    "correctIndex": 2,
    "explanation": "Une exportation par défaut n'a pas de nom externe, le module importateur choisit donc la liaison locale. Les exportations nommées exigent des noms correspondants, sauf renommage lors de l'import.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 69,
    "type": "theoretical",
    "question": "Quel énoncé à propos des déclarations d'import statiques est exact ?",
    "options": [
      "Elles sont résolues avant l'évaluation du module et ne peuvent pas être conditionnelles",
      "Elles peuvent être placées dans des blocs if à l'exécution",
      "Elles renvoient toujours des promesses",
      "Elles ne fonctionnent que dans les fichiers CommonJS"
    ],
    "correctIndex": 0,
    "explanation": "Les déclarations d'import statiques font partie de la structure du module et sont résolues avant l'évaluation. Un chargement conditionnel requiert à la place un import dynamique.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 70,
    "type": "theoretical",
    "question": "Dans Node.js 20, quelle configuration fait qu'un fichier .js est traité comme un module ES ?",
    "options": [
      "Ajouter une instruction module en haut",
      "Renommer le fichier en .cjs",
      "Le placer dans node_modules",
      "Définir le champ type à module dans le package.json le plus proche"
    ],
    "correctIndex": 3,
    "explanation": "Node.js utilise le champ type du package.json le plus proche pour choisir la syntaxe de module des fichiers .js. Un fichier .mjs est toujours un module ES, tandis que .cjs est CommonJS.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "es-modules",
      "package-json"
    ]
  },
  {
    "id": 71,
    "type": "theoretical",
    "question": "Que fournit import.meta.url dans un module ES ?",
    "options": [
      "La version du paquet sous forme d'URL",
      "L'URL du registre npm",
      "L'URL de fichier du module actuel",
      "Une promesse pour l'exportation par défaut"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.url est une URL de fichier du fichier du module actuel. Le code Node.js le convertit souvent en chemin avec fileURLToPath de node:url.",
    "docUrl": "https://nodejs.org/api/esm.html",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 72,
    "type": "theoretical",
    "question": "Que renvoie un import dynamique import() ?",
    "options": [
      "Une promesse qui se résout vers un objet d'espace de noms du module",
      "Un objet de module synchrone",
      "Un booléen indiquant si un fichier existe",
      "Un flux Node.js"
    ],
    "correctIndex": 0,
    "explanation": "Un import dynamique renvoie une promesse qui se résout vers l'objet d'espace de noms du module chargé. Il peut être utilisé de manière conditionnelle et à l'intérieur de fonctions.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 73,
    "type": "theoretical",
    "question": "Que renvoie require() lors du chargement d'un module CommonJS ?",
    "options": [
      "La valeur de module.exports",
      "Toujours l'exportation par défaut",
      "Une promesse pour le module",
      "Le code source sous forme de chaîne"
    ],
    "correctIndex": 0,
    "explanation": "require est synchrone et renvoie la valeur présente sur module.exports. Les exportations par défaut des modules ES ne relèvent pas du même mécanisme.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 74,
    "type": "theoretical",
    "question": "Quel est l'effet de l'affectation d'un nouvel objet à exports en CommonJS ?",
    "options": [
      "Cela remplace automatiquement module.exports",
      "Cela lève une TypeError",
      "Cela ne modifie que la variable locale exports, et non la valeur exportée",
      "Cela convertit le fichier en module ES"
    ],
    "correctIndex": 2,
    "explanation": "exports commence comme une référence à module.exports, mais affecter à exports ne fait que réaffecter la variable locale. Pour remplacer la valeur exportée, affectez à module.exports.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 75,
    "type": "theoretical",
    "question": "Comment Node.js gère-t-il les appels require répétés pour le même fichier CommonJS résolu ?",
    "options": [
      "Il réexécute le fichier à chaque fois",
      "Il renvoie undefined après le premier appel",
      "Il crée une copie fraîche dans un thread worker",
      "Il renvoie l'objet module.exports mis en cache"
    ],
    "correctIndex": 3,
    "explanation": "Les modules CommonJS sont mis en cache par nom de fichier résolu après le premier chargement. Les appels require ultérieurs renvoient la même valeur module.exports, sauf modification du cache.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 76,
    "type": "theoretical",
    "question": "Quel champ de package.json identifie traditionnellement le point d'entrée principal d'un paquet ?",
    "options": [
      "main",
      "start",
      "browser",
      "engines"
    ],
    "correctIndex": 0,
    "explanation": "Le champ main nomme le fichier d'entrée par défaut lorsque exports n'est pas utilisé. Les paquets modernes utilisent souvent exports pour définir les points d'entrée publics.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 77,
    "type": "theoretical",
    "question": "Que fournit le champ exports dans package.json ?",
    "options": [
      "Une liste de dépendances à installer",
      "Un paramètre de cible de compilation",
      "Un format de fichier de verrouillage",
      "Des points d'entrée publics définis et des restrictions sur les imports profonds"
    ],
    "correctIndex": 3,
    "explanation": "Le champ exports contrôle ce que les consommateurs du paquet peuvent importer. Les chemins non répertoriés peuvent être bloqués même si ces fichiers existent dans le paquet.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json"
    ]
  },
  {
    "id": 78,
    "type": "theoretical",
    "question": "Pour une plage de dépendance ^1.2.3, quelle mise à jour le versionnement sémantique npm autorise-t-il ?",
    "options": [
      "1.2.2",
      "2.0.0",
      "1.9.0",
      "0.9.0"
    ],
    "correctIndex": 2,
    "explanation": "Une plage caret avec une version majeure de 1 autorise les versions à partir de 1.2.3 jusqu'à, sans inclure, 2.0.0. Elle fixe la version majeure tout en autorisant des mises à jour mineures et correctives compatibles.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm"
    ]
  },
  {
    "id": 79,
    "type": "theoretical",
    "question": "Comment Node.js résout-il un spécifieur nu tel que require('left-pad') ?",
    "options": [
      "Il recherche dans les répertoires node_modules ancêtres et les points d'entrée du paquet",
      "Il lit toujours uniquement depuis le fichier actuel",
      "Il télécharge le paquet depuis npm à l'exécution",
      "Il le traite comme un module intégré nommé left-pad"
    ],
    "correctIndex": 0,
    "explanation": "Les spécifieurs nus sont résolus en recherchant les répertoires node_modules depuis le lieu d'import vers le haut. Les métadonnées du paquet déterminent ensuite le point d'entrée ou la cible exports.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules"
    ]
  },
  {
    "id": 80,
    "type": "theoretical",
    "question": "Quel énoncé à propos de globalThis dans les modules Node.js est exact ?",
    "options": [
      "Il n'est disponible que dans les navigateurs",
      "C'est un alias de require",
      "Il contient toutes les variables de niveau supérieur de tous les modules",
      "Il désigne l'objet global et donne accès à des globaux tels que setTimeout"
    ],
    "correctIndex": 3,
    "explanation": "globalThis fournit un moyen standard d'accéder à l'objet global dans tous les environnements. Les déclarations de niveau supérieur en CommonJS et en modules ES restent limitées au module au lieu de devenir des propriétés globales.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 81,
    "type": "theoretical",
    "question": "Dans Node.js, quel identifiant standard désigne l'objet global et fonctionne aussi dans les navigateurs ?",
    "options": [
      "globalThis",
      "window",
      "self",
      "root"
    ],
    "correctIndex": 0,
    "explanation": "globalThis est le nom standard de l'objet global et est disponible dans Node.js comme dans les navigateurs. Node.js expose aussi l'alias hérité global, tandis que window et self sont spécifiques aux navigateurs.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 82,
    "type": "theoretical",
    "question": "Quelle paire d'identifiants est injectée dans un module CommonJS pour exposer le répertoire et le chemin du fichier du module ?",
    "options": [
      "dirname et filename",
      "process.cwd() et process.argv",
      "__dirname et __filename",
      "module.dir et module.file"
    ],
    "correctIndex": 2,
    "explanation": "Les modules CommonJS reçoivent __dirname et __filename comme globaux locaux contenant le répertoire et le chemin complet du fichier du module. Ils ne sont pas définis dans les modules ES, où import.meta.url est utilisé à la place.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "globals",
      "commonjs"
    ]
  },
  {
    "id": 83,
    "type": "theoretical",
    "question": "Lorsqu'on exécute node app.js --port 3000, que contient process.argv[1] ?",
    "options": [
      "Le chemin vers l'exécutable Node.js",
      "Le chemin vers app.js",
      "La chaîne --port",
      "Le nombre 3000"
    ],
    "correctIndex": 1,
    "explanation": "process.argv[0] est le chemin vers l'exécutable Node.js et process.argv[1] est le chemin vers le script exécuté. Les arguments fournis par l'utilisateur tels que --port commencent à process.argv[2].",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 84,
    "type": "theoretical",
    "question": "Quelle méthode de process termine immédiatement le processus Node.js actuel avec un code de sortie spécifié ?",
    "options": [
      "process.quit(code)",
      "process.stop(code)",
      "process.kill(code)",
      "process.exit(code)"
    ],
    "correctIndex": 3,
    "explanation": "process.exit(code) termine immédiatement le processus avec le code numérique donné, par défaut 0. Il peut interrompre un travail asynchrone en attente ; définir process.exitCode et laisser la boucle d'événements se vider est souvent plus sûr.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 85,
    "type": "theoretical",
    "question": "Quel événement de process se déclenche lorsqu'une exception se propage jusqu'à la boucle d'événements sans être interceptée ?",
    "options": [
      "uncaughtException",
      "unhandledRejection",
      "beforeExit",
      "warning"
    ],
    "correctIndex": 0,
    "explanation": "L'événement uncaughtException est émis lorsqu'une exception n'est interceptée nulle part dans la pile d'appels synchrone. C'est un recours de dernier ressort pour le nettoyage et la journalisation, et le processus doit normalement être redémarré ensuite.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "error-handling"
    ]
  },
  {
    "id": 86,
    "type": "theoretical",
    "question": "Comment lit-on les variables d'environnement depuis un programme Node.js ?",
    "options": [
      "Via un objet env global",
      "Via process.config.env",
      "Via process.env sous forme de propriétés chaînes",
      "En requérant un module env"
    ],
    "correctIndex": 2,
    "explanation": "process.env contient les variables d'environnement sous forme de paires clé-valeur, et toutes les valeurs sont des chaînes. Lire ou définir une propriété telle que process.env.PORT affecte le processus actuel et les processus enfants qu'il lance.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 87,
    "type": "theoretical",
    "question": "Quelle est une convention courante pour l'utilisation de la variable d'environnement NODE_ENV dans les applications Node.js ?",
    "options": [
      "Elle définit la version de Node.js à l'exécution",
      "Elle indique l'environnement d'exécution, comme le développement ou la production",
      "Elle force l'arrêt de la boucle d'événements",
      "Elle configure directement le ramasse-miettes"
    ],
    "correctIndex": 1,
    "explanation": "NODE_ENV est une convention plutôt qu'une fonctionnalité intégrée de Node.js, utilisée pour signaler l'environnement d'exécution tel que développement, test ou production. Les bibliothèques et frameworks la lisent pour ajuster la journalisation, la mise en cache et d'autres comportements.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 88,
    "type": "theoretical",
    "question": "Vers quels flux console.log et console.error écrivent-ils par défaut dans Node.js ?",
    "options": [
      "console.log écrit sur stdout et console.error sur stderr",
      "Les deux écrivent sur stdout",
      "console.log écrit sur stderr et console.error sur stdout",
      "Les deux écrivent sur stderr"
    ],
    "correctIndex": 0,
    "explanation": "console.log écrit sur la sortie standard et console.error sur l'erreur standard. Cette séparation permet aux shells et aux outils de journalisation de router indépendamment la sortie normale et les diagnostics.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 89,
    "type": "theoretical",
    "question": "Quelle paire de méthodes de console mesure et imprime le temps écoulé d'une opération ?",
    "options": [
      "console.start(label) et console.stop(label)",
      "console.begin(label) et console.finish(label)",
      "console.timer(label) et console.timerEnd(label)",
      "console.time(label) et console.timeEnd(label)"
    ],
    "correctIndex": 3,
    "explanation": "console.time(label) démarre un minuteur nommé et console.timeEnd(label) l'arrête et imprime le temps écoulé. Les étiquettes doivent correspondre, et plusieurs minuteurs peuvent tourner simultanément avec des étiquettes distinctes.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "debugging"
    ]
  },
  {
    "id": 90,
    "type": "theoretical",
    "question": "Quel énoncé décrit le mieux setTimeout(fn, 0) comparé à setImmediate(fn) au niveau supérieur d'un script ?",
    "options": [
      "Ils s'exécutent toujours dans un ordre fixe",
      "setTimeout est garanti de s'exécuter en premier",
      "Leur ordre relatif n'est pas garanti lorsqu'ils sont planifiés depuis le module principal",
      "setImmediate est synonyme de setTimeout avec un délai nul"
    ],
    "correctIndex": 2,
    "explanation": "Au niveau supérieur, l'ordre d'un setTimeout à délai nul et d'un callback setImmediate n'est pas déterministe et peut varier entre exécutions. Dans un callback d'E/S, en revanche, setImmediate s'exécute toujours avant un timer à délai nul.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 91,
    "type": "theoretical",
    "question": "Quelle fonction annule un timer précédemment créé avec setInterval ?",
    "options": [
      "cancelInterval(timer)",
      "clearInterval(timer)",
      "stopInterval(timer)",
      "clearTimeout(timer) uniquement"
    ],
    "correctIndex": 1,
    "explanation": "clearInterval(timer) arrête le timer répétitif renvoyé par setInterval. En interne, clearTimeout et clearInterval sont interchangeables, mais utiliser la fonction correspondante exprime clairement l'intention.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 92,
    "type": "theoretical",
    "question": "Que fournit le module timers/promises dans Node.js ?",
    "options": [
      "Une fonction sleep synchrone qui bloque le thread",
      "Un moyen de mettre en pause la boucle d'événements",
      "L'annulation automatique de tous les timers",
      "Des versions basées sur les promesses de setTimeout, setInterval et setImmediate"
    ],
    "correctIndex": 3,
    "explanation": "Le module timers/promises exporte des variantes basées sur les promesses telles que setTimeout, setInterval, setImmediate et setIdle. Les promesses renvoyées peuvent être attendues avec await et les timers sous-jacents prennent en charge ref et unref.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "promises"
    ]
  },
  {
    "id": 93,
    "type": "theoretical",
    "question": "Quelle séquence liste correctement les phases principales de la boucle d'événements Node.js dans l'ordre ?",
    "options": [
      "timers, pending callbacks, poll, check, close callbacks",
      "poll, timers, check, microtasks, close",
      "check, timers, poll, pending callbacks, close",
      "timers, check, poll, pending callbacks, close callbacks"
    ],
    "correctIndex": 0,
    "explanation": "Chaque itération de la boucle d'événements exécute timers, puis pending callbacks, puis poll, puis check, et enfin close callbacks. Les microtâches de process.nextTick et les promesses résolues sont vidées entre les phases et les callbacks.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 94,
    "type": "theoretical",
    "question": "Quelle est une différence clé entre process.nextTick et queueMicrotask dans Node.js ?",
    "options": [
      "nextTick s'exécute après les timers tandis que queueMicrotask s'exécute avant",
      "queueMicrotask est synchrone tandis que nextTick est asynchrone",
      "Les callbacks nextTick s'exécutent avant les microtâches de promesses, et la récursion nextTick peut affamer la boucle d'événements",
      "Ils sont exactement identiques avec des noms différents"
    ],
    "correctIndex": 2,
    "explanation": "La file nextTick est vidée avant la file des microtâches de promesses, et planifier récursivement des callbacks nextTick peut empêcher la boucle d'événements de progresser. queueMicrotask et les callbacks de promesses partagent la même file de microtâches.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 95,
    "type": "theoretical",
    "question": "Quel rôle joue le pool de threads libuv dans Node.js ?",
    "options": [
      "Il exécute tous les callbacks JavaScript en parallèle",
      "Il décharge des opérations telles que le travail du système de fichiers et les résolutions DNS pour laisser la boucle d'événements libre",
      "Il planifie les timers avant la boucle d'événements",
      "Il effectue uniquement le ramassage des déchets sur un thread d'arrière-plan"
    ],
    "correctIndex": 1,
    "explanation": "libuv utilise un pool de threads workers pour les opérations qui ne peuvent pas être effectuées de façon non bloquante au niveau du système d'exploitation, comme de nombreux appels au système de fichiers et la résolution DNS. Les callbacks JavaScript s'exécutent toujours sur l'unique thread principal de la boucle d'événements.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv"
    ]
  },
  {
    "id": 96,
    "type": "theoretical",
    "question": "Pourquoi une boucle synchrone intensive en CPU peut-elle empêcher un serveur Node.js de traiter d'autres requêtes ?",
    "options": [
      "Parce que chaque requête obtient son propre thread qui doit attendre",
      "Parce que libuv désactive le pool de threads pendant le calcul",
      "Parce que les timers cessent de se déclencher lorsque le serveur est inactif",
      "Parce que Node.js exécute JavaScript sur un unique thread principal et ne peut pas basculer tant que la tâche actuelle n'est pas terminée"
    ],
    "correctIndex": 3,
    "explanation": "Les callbacks JavaScript s'exécutent sur un unique thread principal ; un long calcul synchrone occupe donc ce thread et empêche la boucle d'événements de traiter les autres callbacks. Le travail lié au CPU est généralement déplacé vers des threads workers ou des processus enfants.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "event-loop"
    ]
  },
  {
    "id": 97,
    "type": "theoretical",
    "question": "Quelle API Node.js implémente l'interface EventTarget pour émettre et écouter des événements ?",
    "options": [
      "EventTarget depuis le scope global",
      "events.EventEmitter uniquement",
      "stream.Readable",
      "util.types"
    ],
    "correctIndex": 0,
    "explanation": "Node.js fournit un EventTarget global compatible avec l'API du navigateur, et des objets centraux tels qu'AbortSignal l'implémentent. EventEmitter est l'ancienne API d'événements propre à Node et constitue une interface distincte.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events"
    ]
  },
  {
    "id": 98,
    "type": "theoretical",
    "question": "Lorsqu'on utilise EventTarget dans Node.js, que fait le passage de { once: true } à addEventListener ?",
    "options": [
      "Cela émet immédiatement un événement",
      "Cela supprime tous les écouteurs d'un événement",
      "Cela ajoute un écouteur supprimé après sa première invocation",
      "Cela convertit un emitter en flux"
    ],
    "correctIndex": 2,
    "explanation": "L'option once enregistre un écouteur qui se déclenche au plus une fois et est supprimé automatiquement ensuite. EventEmitter fournit le même comportement via sa méthode once.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 99,
    "type": "theoretical",
    "question": "Quelle méthode EventEmitter enregistre un écouteur qui s'exécute à chaque émission de l'événement nommé ?",
    "options": [
      "emitter.listen(fn)",
      "emitter.on(event, fn)",
      "emitter.subscribe(fn)",
      "emitter.add(fn)"
    ],
    "correctIndex": 1,
    "explanation": "emitter.on enregistre un écouteur persistant pour un nom d'événement, et emitter.emit invoque tous les écouteurs enregistrés de manière synchrone. La méthode once enregistre un écouteur supprimé après un seul appel.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 100,
    "type": "theoretical",
    "question": "Que renvoie EventEmitter.emit lorsqu'il est appelé dans Node.js ?",
    "options": [
      "Une promesse",
      "La valeur de retour du dernier écouteur",
      "Toujours undefined",
      "Un booléen indiquant si l'événement avait des écouteurs"
    ],
    "correctIndex": 3,
    "explanation": "emit renvoie true si au moins un écouteur était enregistré pour l'événement et false sinon. Les valeurs de retour des écouteurs sont ignorées, et les écouteurs eux-mêmes sont invoqués de manière synchrone dans l'ordre d'enregistrement.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un EventEmitter émet l'événement error sans aucun écouteur d'erreur enregistré ?",
    "options": [
      "Une exception est levée",
      "Il est silencieusement ignoré",
      "Il est réémis plus tard",
      "Il est écrit sur stdout"
    ],
    "correctIndex": 0,
    "explanation": "L'événement error est spécial : l'émettre sans écouteur enregistré lève une exception non interceptée. Enregistrer un écouteur d'erreur est donc requis lorsqu'un emitter peut échouer.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Quel est l'objet de emitter.setMaxListeners(n) dans Node.js ?",
    "options": [
      "Il limite le nombre de noms d'événements distincts",
      "Il plafonne le nombre d'émissions par seconde",
      "Il ajuste le seuil d'avertissement pour un trop grand nombre d'écouteurs sur un seul événement",
      "Il supprime les écouteurs en double"
    ],
    "correctIndex": 2,
    "explanation": "EventEmitter avertit par défaut lorsque plus de dix écouteurs sont attachés à un événement, car cela indique souvent une fuite. setMaxListeners relève ou abaisse ce seuil d'avertissement pour un emitter.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "À quoi sert principalement AsyncLocalStorage dans Node.js ?",
    "options": [
      "À stocker des données dans le système de fichiers",
      "À transporter un contexte entre appels asynchrones sans le passer explicitement",
      "À créer des threads workers",
      "À sérialiser des objets en JSON"
    ],
    "correctIndex": 1,
    "explanation": "AsyncLocalStorage stocke un contexte qui suit une chaîne d'exécution asynchrone à travers callbacks et promesses. Il est couramment utilisé pour les identifiants de requête et le traçage sans faire passer les valeurs par chaque fonction.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Que permet d'observer le module async_hooks dans Node.js ?",
    "options": [
      "Uniquement les durées des timers",
      "Les codes de statut HTTP",
      "Les allocations mémoire par fonction",
      "Le cycle de vie des ressources asynchrones et leurs relations de déclenchement"
    ],
    "correctIndex": 3,
    "explanation": "async_hooks fournit des hooks tels que init, before, after et destroy qui se déclenchent pendant la durée de vie des ressources asynchrones. Chaque ressource enregistre l'asyncId de la ressource qui l'a déclenchée.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Que fait vm.runInNewContext dans Node.js ?",
    "options": [
      "Il compile et exécute du code dans un contexte V8 nouvellement créé",
      "Il exécute du code uniquement dans le contexte global actuel",
      "Il démarre un nouveau processus Node.js",
      "Il crée un thread worker"
    ],
    "correctIndex": 0,
    "explanation": "vm.runInNewContext compile un script et l'exécute dans un contexte V8 frais avec son propre objet global. L'objet sandbox optionnel fournit les globaux visibles par ce contexte.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Quel énoncé à propos des contextes vm de Node.js est exact ?",
    "options": [
      "Ce sont une frontière de sécurité forte pour le code non fiable",
      "Ils ne peuvent accéder à aucun builtin JavaScript",
      "Ils offrent une isolation mais ne constituent pas un bac à sable sécurisé pour du code non fiable",
      "Ils s'exécutent toujours dans un processus système séparé"
    ],
    "correctIndex": 2,
    "explanation": "Le module vm isole les contextes d'exécution mais n'est explicitement pas un mécanisme de sécurité pour du code hostile. Le code non fiable doit plutôt s'exécuter dans un processus séparé avec des privilèges restreints.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Dans le REPL Node.js, que contient la variable spéciale _ ?",
    "options": [
      "Le répertoire de travail actuel",
      "Le résultat de la dernière expression évaluée",
      "L'objet process",
      "Une chaîne vide"
    ],
    "correctIndex": 1,
    "explanation": "Le REPL affecte le résultat de l'expression la plus récente à la variable underscore. L'affecter explicitement désactive ce comportement spécial pour la session.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quelle commande à point du REPL imprime la liste des commandes à point disponibles ?",
    "options": [
      ".exit",
      ".clear",
      ".save",
      ".help"
    ],
    "correctIndex": 3,
    "explanation": "Taper .help dans le REPL Node.js liste les commandes à point disponibles. Parmi les autres commandes figurent .exit pour quitter le REPL et .clear pour réinitialiser le contexte.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Que convertit util.promisify dans Node.js ?",
    "options": [
      "Une fonction à callback error-first en une fonction qui renvoie une promesse",
      "Une promesse en callback",
      "Un flux en Buffer",
      "Une chaîne JSON en objet"
    ],
    "correctIndex": 0,
    "explanation": "util.promisify enveloppe une fonction dont le dernier argument est un callback error-first afin qu'elle renvoie une promesse à la place. Les rejets portent l'erreur qui aurait été passée comme premier argument du callback.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "À quoi sert principalement util.inspect dans Node.js ?",
    "options": [
      "À analyser une entrée JSON",
      "À comparer des objets par identité",
      "À créer une représentation textuelle lisible d'un objet pour le débogage",
      "À mesurer le temps écoulé"
    ],
    "correctIndex": 2,
    "explanation": "util.inspect renvoie une représentation textuelle d'une valeur avec une profondeur, des couleurs et une gestion des références circulaires configurables. console.log l'utilise en interne lors du formatage des objets.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Que renvoie util.format dans Node.js ?",
    "options": [
      "Un Buffer",
      "Une chaîne formatée utilisant des espaces réservés de type printf",
      "Une promesse",
      "Un objet JSON analysé"
    ],
    "correctIndex": 1,
    "explanation": "util.format construit une chaîne en remplaçant des espaces réservés tels que %s et %d par les arguments fournis. Les arguments supplémentaires sont ajoutés à la chaîne résultante.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Que fournit util.debuglog(name) ?",
    "options": [
      "Une fonction qui journalise toujours sur stdout",
      "Un helper de point d'arrêt de débogueur",
      "Un point de terminaison de débogage HTTP",
      "Une fonction qui écrit sur stderr uniquement lorsque NODE_DEBUG inclut name"
    ],
    "correctIndex": 3,
    "explanation": "util.debuglog renvoie une fonction de journalisation active uniquement lorsque la variable d'environnement NODE_DEBUG contient le nom de section donné. Les appels inactifs deviennent des no-ops avec un surcoût minimal.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Que fournit le module util.types dans Node.js ?",
    "options": [
      "Des prédicats pour les types V8 internes tels que isDate et isPromise",
      "Des helpers qui convertissent des valeurs en chaînes",
      "Un validateur de schéma JSON",
      "Un compilateur TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "util.types expose des prédicats qui identifient les types d'objets V8 internes, par exemple isDate, isPromise et isMap. Ils sont utiles lorsqu'une valeur doit être vérifiée au-delà de ce que instanceof peut détecter de façon fiable.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Que fait Promise.all lorsqu'on lui donne un tableau de promesses ?",
    "options": [
      "Il se résout dès qu'une promesse se résout",
      "Il exécute les promesses séquentiellement",
      "Il se résout avec un tableau de valeurs lorsque toutes se résolvent et est rejeté si l'une d'elles est rejetée",
      "Il ignore les promesses rejetées"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all démarre les promesses ensemble et se réalise avec un tableau de résultats dans l'ordre d'entrée une fois que chaque promesse est fulfilled. Si une promesse est rejetée, la promesse combinée est rejetée avec cette raison.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Que renvoie toujours une fonction async en JavaScript ?",
    "options": [
      "Une valeur synchrone",
      "Une promesse",
      "Une fonction callback",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction async renvoie toujours une promesse, même lorsqu'elle renvoie une valeur simple ou rien du tout. La promesse renvoyée se résout vers le résultat de la fonction ou est rejetée si la fonction lève une exception.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quel énoncé à propos des imports de modules ES est correct ?",
    "options": [
      "Les imports sont des valeurs copiées évaluées au moment de l'appel",
      "import ne fonctionne que dans les fichiers CommonJS",
      "Les modules ne hissent jamais les déclarations",
      "Les liaisons importées sont vivantes et les imports sont hissés"
    ],
    "correctIndex": 3,
    "explanation": "Les imports de modules ES sont hissés et créent des liaisons vivantes qui reflètent les changements ultérieurs dans le module exportateur. Cela diffère de CommonJS, où require lit un instantané de l'objet exporté au chargement.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un même module est requis plusieurs fois dans Node.js ?",
    "options": [
      "Il est chargé une fois et les exportations mises en cache sont renvoyées lors des appels ultérieurs",
      "Il est réexécuté à chaque appel",
      "Il lève une erreur",
      "Il crée une instance distincte par appel"
    ],
    "correctIndex": 0,
    "explanation": "Node.js met en cache les modules CommonJS chargés par nom de fichier résolu, de sorte que les appels require ultérieurs renvoient le même objet d'exportations sans réexécuter le corps du module. Supprimer l'entrée de cache est nécessaire pour forcer une réexécution.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Quelle méthode convertit un objet JavaScript en chaîne JSON ?",
    "options": [
      "JSON.parse",
      "Object.toJSON",
      "JSON.stringify",
      "JSON.convert"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify sérialise une valeur en chaîne JSON et JSON.parse effectue l'opération inverse. Les fonctions et les propriétés undefined sont omises de la sortie sérialisée.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Quelle clause intercepte les erreurs levées dans un bloc try en JavaScript ?",
    "options": [
      "finally",
      "catch",
      "then",
      "except"
    ],
    "correctIndex": 1,
    "explanation": "La clause catch reçoit la valeur levée et s'exécute lorsqu'une exception survient dans le bloc try. La clause finally s'exécute ensuite, qu'une erreur ait été levée ou non.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quel est l'ordre conventionnel des arguments d'un callback error-first Node.js ?",
    "options": [
      "callback(result, error)",
      "callback(error)",
      "callback(success, result)",
      "callback(error, result)"
    ],
    "correctIndex": 3,
    "explanation": "Par convention, le premier argument d'un callback est une erreur ou null et les arguments suivants portent le résultat. Ce schéma permet aux API centrales de signaler les échecs de manière cohérente sans lever d'exception de façon asynchrone.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Quelle liste nomme les quatre principaux types de flux dans Node.js ?",
    "options": [
      "Readable, Writable, Duplex, Transform",
      "Input, Output, Error, Debug",
      "Sync, Async, Buffered, Unbuffered",
      "File, Network, Memory, Console"
    ],
    "correctIndex": 0,
    "explanation": "Node.js définit les flux Readable pour la lecture, Writable pour l'écriture, Duplex pour les deux, et Transform qui modifient les données à leur passage.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un Buffer dans Node.js ?",
    "options": [
      "Un analyseur JSON",
      "Une file de promesses",
      "Un tampon de données binaires brutes de taille fixe alloué hors du tas V8",
      "Un type d'en-tête HTTP"
    ],
    "correctIndex": 2,
    "explanation": "Buffer représente une séquence d'octets de longueur fixe adossée à une mémoire allouée hors du tas V8. Il sert pour les données binaires telles que le contenu de fichiers et les charges réseau.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Que fournit le module fs/promises dans Node.js ?",
    "options": [
      "Uniquement des API de fichiers synchrones",
      "Des versions basées sur les promesses des méthodes du système de fichiers",
      "Une API d'observation uniquement",
      "Exclusivement des flux"
    ],
    "correctIndex": 1,
    "explanation": "Le module fs/promises expose des méthodes du système de fichiers qui renvoient des promesses au lieu de prendre des callbacks. Elles s'intègrent à async et await et sont rejetées en cas d'erreurs du système de fichiers.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "promises"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Quelle méthode de path joint des segments de chemin tout en normalisant les séparateurs ?",
    "options": [
      "path.basename",
      "path.parse",
      "path.resolve",
      "path.join"
    ],
    "correctIndex": 3,
    "explanation": "path.join concatène des segments de chemin et les normalise en un seul chemin. path.resolve normalise également mais produit toujours un chemin absolu basé sur le répertoire de travail actuel.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Quelle fonction du module http crée un serveur HTTP dans Node.js ?",
    "options": [
      "http.createServer",
      "http.createClient",
      "http.listen",
      "http.newServer"
    ],
    "correctIndex": 0,
    "explanation": "http.createServer accepte un écouteur de requêtes et renvoie une instance http.Server. Le serveur commence à accepter des connexions dès l'appel de sa méthode listen.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Quelle fonction crypto génère un UUID RFC 4122 cryptographiquement aléatoire ?",
    "options": [
      "crypto.createHash",
      "crypto.randomBytes",
      "crypto.randomUUID",
      "crypto.uuid"
    ],
    "correctIndex": 2,
    "explanation": "crypto.randomUUID renvoie un UUID aléatoire de version 4 généré par le générateur de nombres aléatoires cryptographique. crypto.randomBytes renvoie des octets aléatoires bruts et requiert un formatage manuel pour former un UUID.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Que fournit le module os dans Node.js ?",
    "options": [
      "Des helpers de routage HTTP",
      "Des utilitaires et informations liés au système d'exploitation",
      "Des API de manipulation du DOM",
      "Des fonctions de traitement d'images"
    ],
    "correctIndex": 1,
    "explanation": "Le module os expose des informations telles que la plateforme, l'architecture, les détails du CPU, la mémoire libre et les chemins du répertoire temporaire. Il ne fournit aucune fonctionnalité web ou DOM.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Quelle est une différence clé entre child_process.spawn et child_process.exec ?",
    "options": [
      "spawn renvoie une sortie mise en tampon tandis qu'exec la diffuse en flux",
      "exec ne peut exécuter que des builtins du shell",
      "spawn est synchrone tandis qu'exec est asynchrone",
      "spawn diffuse la sortie via des événements tandis qu'exec met la sortie en tampon et la transmet à un callback"
    ],
    "correctIndex": 3,
    "explanation": "spawn démarre un processus et expose ses stdout et stderr comme des flux pour un traitement incrémental. exec met toute la sortie en tampon et la livre à un callback une fois la commande terminée.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Comment les threads workers communiquent-ils par défaut avec le thread principal ?",
    "options": [
      "Par échange de messages avec postMessage et MessagePort, éventuellement avec SharedArrayBuffer",
      "En partageant directement toutes leurs variables",
      "Via des variables globales",
      "Ils ne peuvent pas communiquer du tout"
    ],
    "correctIndex": 0,
    "explanation": "Les threads workers ont des isolates V8 séparés et échangent des données via des canaux MessagePort avec postMessage. SharedArrayBuffer peut être utilisé lorsque les deux threads ont besoin d'accéder à la même mémoire partagée.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Quel espace du tas V8 contient les objets nouvellement alloués et de courte durée ?",
    "options": [
      "Old space",
      "Code space",
      "Young generation, aussi appelé new space",
      "Large object space"
    ],
    "correctIndex": 2,
    "explanation": "Les nouveaux objets sont alloués dans la young generation, où des ramassages mineurs fréquents récupèrent à moindre coût les valeurs de courte durée. Les objets qui survivent à suffisamment de collectes sont promus dans old space.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quel énoncé à propos d'une Promise est correct ?",
    "options": [
      "Une Promise est toujours résolue immédiatement après sa création.",
      "Une Promise ne peut représenter que du travail synchrone.",
      "Une Promise doit avoir exactement deux gestionnaires then.",
      "Une Promise commence en pending et peut se régler une fois, par fulfillment ou rejet."
    ],
    "correctIndex": 3,
    "explanation": "Une Promise commence dans l'état pending et passe à fulfilled ou rejected une seule fois. Après son règlement, son état ne change plus.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque n'importe quelle promesse d'entrée transmise à Promise.all est rejetée ?",
    "options": [
      "La promesse renvoyée est rejetée avec cette raison de rejet.",
      "La promesse renvoyée attend que toutes les autres promesses soient fulfilled.",
      "La promesse renvoyée se réalise avec un tableau ne contenant que les valeurs fulfilled.",
      "La promesse d'entrée rejetée est automatiquement réessayée."
    ],
    "correctIndex": 0,
    "explanation": "Promise.all est rejeté dès qu'une promesse d'entrée est rejetée. Les autres opérations peuvent continuer, mais la promesse agrégée ne les attend pas.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Quel est l'objectif principal de Promise.prototype.finally ?",
    "options": [
      "Remplacer un rejet par un fulfillment.",
      "Exécuter un nettoyage uniquement lorsque la promesse est rejetée.",
      "Créer une promesse qui ne se règle jamais.",
      "Exécuter un callback après le règlement de la promesse, sans changer la valeur réglée."
    ],
    "correctIndex": 3,
    "explanation": "finally s'exécute lorsqu'une promesse est réglée, dans un sens comme dans l'autre. Renvoyer une valeur normale depuis le callback conserve la valeur de fulfillment ou la raison de rejet d'origine.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Dans une fonction async, que se passe-t-il lorsqu'une promesse attendue avec await est rejetée ?",
    "options": [
      "Le rejet est converti en valeur undefined résolue.",
      "Le rejet est levé à l'expression await et peut être intercepté avec try et catch.",
      "La fonction continue après l'expression await sans exécuter les lignes suivantes.",
      "La boucle d'événements s'arrête jusqu'au redémarrage du processus."
    ],
    "correctIndex": 1,
    "explanation": "await dépaquette une valeur de promesse fulfilled ou lève la raison du rejet dans la fonction async. Un try et catch environnant peut gérer cette raison levée.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Que renvoie une fonction async lorsqu'elle lève une exception au lieu de retourner une valeur ?",
    "options": [
      "L'exception se propage de façon synchrone à l'appelant",
      "Une promesse rejetée avec la valeur levée",
      "undefined, et l'erreur est ignorée",
      "Une promesse rejetée uniquement si la fonction a aussi utilisé await"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction async renvoie toujours une promesse. Lever une exception en son sein ne se propage pas de façon synchrone : la promesse renvoyée est rejetée avec la valeur levée, que l'appelant traite avec await dans un try/catch ou avec .catch().",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "À quoi sert le premier argument du callback dans la convention error-first de Node.js ?",
    "options": [
      "Uniquement au résultat de l'opération.",
      "À la durée du timeout.",
      "À la valeur d'erreur, ou à null lorsqu'il n'y a pas d'erreur.",
      "À la phase de la boucle d'événements."
    ],
    "correctIndex": 2,
    "explanation": "Les callbacks centraux de Node transmettent couramment une erreur comme premier argument. Les callbacks réussis y passent généralement null et fournissent les résultats dans les arguments suivants.",
    "docUrl": "https://nodejs.org/api/errors.html",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quel problème appelle-t-on couramment l'enfer des callbacks (callback hell) dans le code Node.js ?",
    "options": [
      "Un nombre trop faible de callbacks dans un programme asynchrone.",
      "Un callback invoqué exactement une fois.",
      "Une fonction synchrone qui renvoie une Promise.",
      "Des callbacks profondément imbriqués qui rendent le flux de contrôle difficile à lire."
    ],
    "correctIndex": 3,
    "explanation": "L'enfer des callbacks désigne des callbacks asynchrones profondément imbriqués, souvent avec des vérifications d'erreur répétées. Les promesses et les fonctions async peuvent aplatir cette structure.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "async-await"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Quelle méthode de planification exécute son callback après la fin de l'opération actuelle mais avant les timers planifiés avec setTimeout ?",
    "options": [
      "setImmediate",
      "process.nextTick",
      "setInterval",
      "fs.readFile"
    ],
    "correctIndex": 1,
    "explanation": "Les callbacks de process.nextTick s'exécutent après le dépilage de la pile JavaScript actuelle et avant que la boucle d'événements ne passe aux timers. Un usage excessif peut affamer les E/S.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Quelle liste correspond aux phases principales de la boucle d'événements Node.js dans l'ordre ?",
    "options": [
      "Timers, pending callbacks, poll, check, close callbacks.",
      "Poll, timers, microtasks, close callbacks, check.",
      "Check, timers, pending callbacks, poll, microtasks.",
      "Microtasks, timers, check, poll, pending callbacks."
    ],
    "correctIndex": 0,
    "explanation": "Une itération de boucle traite timers, puis pending callbacks, puis poll, puis check, puis close callbacks. Les microtâches et les callbacks nextTick sont vidés entre les callbacks individuels.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Dans un callback d'E/S, quelle API planifie du travail pour la phase check de la boucle d'événements ?",
    "options": [
      "setImmediate",
      "setTimeout avec un délai de 0",
      "process.nextTick",
      "Promise.resolve"
    ],
    "correctIndex": 0,
    "explanation": "Les callbacks setImmediate s'exécutent dans la phase check, après la phase poll. Dans un callback d'E/S, ils s'exécutent généralement avant un setTimeout de délai nul.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Que renvoie setInterval dans Node.js ?",
    "options": [
      "Un identifiant entier toujours égal à 1.",
      "Une Promise qui se résout à chaque tick.",
      "Une instance EventEmitter.",
      "Un objet Timeout pouvant être passé à clearInterval."
    ],
    "correctIndex": 3,
    "explanation": "setInterval renvoie un objet Timeout. Passer cet objet à clearInterval annule les exécutions futures de l'intervalle.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quelle méthode EventEmitter ajoute un écouteur supprimé après sa première invocation ?",
    "options": [
      "addListener",
      "once",
      "on",
      "emit"
    ],
    "correctIndex": 1,
    "explanation": "once enregistre un écouteur qui s'exécute au plus une fois pour l'événement. Après son exécution, l'emitter le supprime du tableau des écouteurs.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Comment EventEmitter.emit invoque-t-il les écouteurs par défaut ?",
    "options": [
      "De manière asynchrone dans un nouveau thread worker.",
      "De manière synchrone dans l'ordre d'enregistrement des écouteurs.",
      "Uniquement après la prochaine phase timers.",
      "Dans un ordre aléatoire pour éviter l'affamement."
    ],
    "correctIndex": 1,
    "explanation": "emit appelle les écouteurs de manière synchrone dans l'ordre d'enregistrement. Les écouteurs longs retardent donc la pile d'appels actuelle et la boucle d'événements.",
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
    "question": "Que se passe-t-il lorsqu'un EventEmitter émet \"error\" sans écouteur d'erreur enregistré ?",
    "options": [
      "L'événement est silencieusement ignoré.",
      "L'emitter réessaie l'événement.",
      "Un Error est levé, ce qui peut faire planter le processus s'il n'est pas géré.",
      "Le tableau des écouteurs est vidé."
    ],
    "correctIndex": 2,
    "explanation": "L'événement \"error\" est spécial dans Node.js. Si aucun écouteur ne le gère, l'erreur est levée.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "error-handling"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Quel énoncé décrit un flux Readable en mode flowing ?",
    "options": [
      "Les données ne sont disponibles que via read après un appel à pause.",
      "Le flux ne peut jamais être mis en pause.",
      "Le flux écrit automatiquement vers un socket.",
      "Les données sont émises via des événements data dès qu'un consommateur s'attache."
    ],
    "correctIndex": 3,
    "explanation": "En mode flowing, un Readable émet des événements data vers les consommateurs. En mode paused, les données sont lues explicitement avec read ou par un itérateur asynchrone.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Que doit faire le consommateur d'un flux writable lorsque write renvoie false ?",
    "options": [
      "Mettre la production de données en pause et attendre l'événement drain avant d'autres écritures.",
      "Rappeler write immédiatement dans une boucle serrée.",
      "Ignorer la valeur car elle ne signale que le formatage.",
      "Détruire le processus."
    ],
    "correctIndex": 0,
    "explanation": "write renvoie false lorsque le tampon interne a atteint son highWaterMark. Les producteurs respectent la contre-pression (backpressure) en attendant drain avant de continuer.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "event-loop"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Pourquoi stream.pipeline est-il préférable à l'assemblage manuel de plusieurs flux ?",
    "options": [
      "Il propage les erreurs et nettoie les flux lorsqu'un flux échoue ou se termine.",
      "Il convertit chaque flux en objet Promise.",
      "Il désactive la contre-pression pour des transferts plus rapides.",
      "Il ne fonctionne qu'avec les réponses HTTP."
    ],
    "correctIndex": 0,
    "explanation": "pipeline connecte les flux et gère la propagation des erreurs et le nettoyage. Les chaînes pipe manuelles exigent un travail supplémentaire pour éviter les flux fuis ou semi-fermés.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "error-handling"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "À quoi sert principalement un Buffer Node.js ?",
    "options": [
      "À représenter une séquence d'octets de longueur fixe.",
      "À stocker des objets JSON avec une sérialisation automatique.",
      "À créer des feuilles de style CSS.",
      "À planifier des callbacks asynchrones."
    ],
    "correctIndex": 0,
    "explanation": "Un Buffer contient des données d'octets bruts hors du modèle de chaînes JavaScript ordinaire. Il est utile pour les données de fichiers, réseau et protocoles binaires.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Que crée Buffer.from(string, encoding) ?",
    "options": [
      "Une chaîne contenant les octets sous forme de chiffres décimaux.",
      "Une Promise qui se résout vers un flux writable.",
      "Un Buffer contenant les octets encodés de la chaîne.",
      "Un clonage profond de toute la mémoire du processus."
    ],
    "correctIndex": 2,
    "explanation": "Buffer.from encode la chaîne donnée avec l'encodage de caractères demandé, tel que utf8. Pour les chaînes, il copie les octets encodés dans un nouveau Buffer.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Pourquoi un bloc try et catch peut-il échouer à intercepter une erreur levée dans un callback de timer ?",
    "options": [
      "Le callback s'exécute plus tard, après la fin du try et catch synchrone environnant.",
      "Les timers ne lèvent jamais d'erreurs.",
      "Node.js interdit les exceptions dans les callbacks.",
      "try et catch ne fonctionnent qu'avec les Promises."
    ],
    "correctIndex": 0,
    "explanation": "try et catch intercepte les exceptions levées pendant l'exécution de son bloc synchrone. Un callback de timer s'exécute lors d'un tour ultérieur de la boucle d'événements et a donc besoin de sa propre gestion d'erreurs.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 151,
    "type": "theoretical",
    "question": "Pourquoi un gestionnaire uncaughtException au niveau du processus ne remplace-t-il pas bien une gestion d'erreurs appropriée ?",
    "options": [
      "Il ne peut intercepter que les erreurs de syntaxe.",
      "Le processus peut se retrouver dans un état incohérent après une exception inattendue.",
      "Il s'exécute avant chaque callback.",
      "Il réessaie automatiquement l'opération échouée."
    ],
    "correctIndex": 1,
    "explanation": "Une exception non interceptée signifie que le flux de contrôle normal a été interrompu. Continuer ensuite peut laisser l'état partiellement mis à jour ; la réponse préférable est la journalisation et un redémarrage propre.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "error-handling",
      "process"
    ]
  },
  {
    "id": 152,
    "type": "theoretical",
    "question": "Quel est l'objectif principal du module async_hooks de Node.js ?",
    "options": [
      "Créer des phases supplémentaires de la boucle d'événements.",
      "Suivre la durée de vie des ressources asynchrones et relier les callbacks à leurs initiateurs.",
      "Chiffrer tous les appels asynchrones.",
      "Remplacer les Promises par des callbacks."
    ],
    "correctIndex": 1,
    "explanation": "async_hooks fournit des hooks tels que init, before, after et destroy pour les ressources asynchrones. Il aide les outils de diagnostic à suivre le contexte à travers les opérations asynchrones.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "debugging"
    ]
  },
  {
    "id": 153,
    "type": "theoretical",
    "question": "Quand le hook init d'un AsyncHook est-il appelé ?",
    "options": [
      "Uniquement à la sortie du processus.",
      "Lorsqu'une Promise est ramassée par le ramasse-miettes.",
      "Lorsqu'une ressource asynchrone est créée.",
      "Uniquement pour les appels de fonction synchrones."
    ],
    "correctIndex": 2,
    "explanation": "init s'exécute lorsqu'une nouvelle ressource asynchrone est créée, comme un timer ou une opération de socket. D'autres hooks signalent l'exécution des callbacks et la destruction des ressources.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "event-loop"
    ]
  },
  {
    "id": 154,
    "type": "theoretical",
    "question": "Quel énoncé décrit un flux Transform ?",
    "options": [
      "Il n'implémente qu'une interface readable.",
      "Il n'implémente qu'une interface writable.",
      "C'est un flux duplex qui peut modifier les données lors de leur passage du côté writable au côté readable.",
      "Il stocke toujours toutes les entrées en mémoire avant la sortie."
    ],
    "correctIndex": 2,
    "explanation": "Un flux Transform implémente à la fois Readable et Writable. Sa fonction transform traite les morceaux (chunks) et pousse la sortie vers le côté readable.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 155,
    "type": "theoretical",
    "question": "Que fait Promise.race avec plusieurs promesses ?",
    "options": [
      "Il attend que chaque promesse soit fulfilled.",
      "Il se règle avec la première promesse qui se règle, qu'elle soit fulfilled ou rejected.",
      "Il se résout toujours vers la première valeur fulfilled et ignore les rejets antérieurs.",
      "Il crée de nouveaux timers pour chaque promesse."
    ],
    "correctIndex": 1,
    "explanation": "Promise.race adopte le premier règlement parmi ses entrées. Si le premier règlement est un rejet, la promesse renvoyée est rejetée.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers"
    ]
  },
  {
    "id": 156,
    "type": "theoretical",
    "question": "Quel schéma démarre plusieurs opérations async indépendantes simultanément ?",
    "options": [
      "Créer d'abord toutes les promesses, puis attendre Promise.all dessus.",
      "Attendre chaque promesse une à une dans une boucle.",
      "Utiliser uniquement des appels setTimeout imbriqués.",
      "Renvoyer avant la création de toute promesse."
    ],
    "correctIndex": 0,
    "explanation": "Appeler d'abord les fonctions async démarre leur travail. Attendre ensuite Promise.all attend toutes les opérations démarrées sans les sérialiser.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 157,
    "type": "theoretical",
    "question": "Quand les microtâches de callbacks de promesses s'exécutent-elles dans Node.js ?",
    "options": [
      "Uniquement au démarrage du processus.",
      "Exactement une fois par phase timers.",
      "Uniquement après la fermeture de tous les sockets.",
      "Après le vidage de la pile JavaScript actuelle et avant la continuation de la prochaine macrotâche."
    ],
    "correctIndex": 3,
    "explanation": "Les callbacks de promesses s'exécutent dans la file des microtâches. Node vide cette file après la fin de l'opération actuelle et avant de continuer avec le travail ultérieur de la boucle d'événements.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "promises"
    ]
  },
  {
    "id": 158,
    "type": "theoretical",
    "question": "Que garantit l'argument delay de setTimeout ?",
    "options": [
      "Le callback s'exécute exactement à cette milliseconde.",
      "Le callback s'exécute dans un processus séparé.",
      "Le callback ne s'exécutera pas avant environ ce délai, mais peut s'exécuter plus tard si la boucle d'événements est occupée.",
      "Le callback s'exécute de manière synchrone avant le retour de setTimeout."
    ],
    "correctIndex": 2,
    "explanation": "Les timers spécifient un délai minimal plutôt qu'une heure d'exécution précise. Du JavaScript bloquant ou d'autre travail en file peut retarder le callback.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 159,
    "type": "theoretical",
    "question": "Quelle est la différence entre Buffer.alloc et Buffer.allocUnsafe ?",
    "options": [
      "alloc remplit le buffer de zéros, tandis qu'allocUnsafe peut contenir d'ancien contenu mémoire.",
      "alloc crée à partir de chaînes, tandis qu'allocUnsafe crée uniquement à partir de nombres.",
      "alloc est asynchrone, tandis qu'allocUnsafe est synchrone.",
      "alloc peut grandir automatiquement, tandis qu'allocUnsafe ne le peut pas."
    ],
    "correctIndex": 0,
    "explanation": "Buffer.alloc initialise la mémoire à zéro. Buffer.allocUnsafe saute l'initialisation pour la vitesse ; les appelants doivent donc écraser le buffer avant de l'utiliser.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "security"
    ]
  },
  {
    "id": 160,
    "type": "theoretical",
    "question": "Quel est le premier argument habituel du callback de fs.readFile ?",
    "options": [
      "Le contenu du fichier.",
      "Le nombre d'octets écrits.",
      "Le chemin du fichier.",
      "Une valeur d'erreur, ou null en cas de succès."
    ],
    "correctIndex": 3,
    "explanation": "fs.readFile suit le schéma de callback error-first. Le deuxième argument contient les données du fichier lorsqu'aucune erreur ne s'est produite.",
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
    "question": "Que contrôle highWaterMark dans un flux Node.js ?",
    "options": [
      "Le nombre maximal d'écouteurs sur un flux.",
      "Le nombre de phases de la boucle d'événements.",
      "La taille maximale d'un objet Buffer dans tous les cas.",
      "Le seuil de tampon utilisé pour signaler la contre-pression."
    ],
    "correctIndex": 3,
    "explanation": "highWaterMark est la cible du tampon interne pour les flux lisibles et inscriptibles. Lorsqu'elle est atteinte, write peut renvoyer false ou la mise en tampon lisible est limitée.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 162,
    "type": "theoretical",
    "question": "Qu'indique l'événement unhandledRejection ?",
    "options": [
      "Une promesse a été rejetée sans gestionnaire de rejet avant que la boucle d'événements ne le signale.",
      "Un callback a été appelé deux fois.",
      "Un flux a atteint son highWaterMark.",
      "Un timer a été annulé avant son déclenchement."
    ],
    "correctIndex": 0,
    "explanation": "Node émet unhandledRejection lorsqu'une promesse rejetée n'a aucun gestionnaire attaché à la fin d'un tour. Le gérer peut journaliser ou signaler l'échec, mais les promesses individuelles doivent quand même être gérées.",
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
    "question": "Quel combinateur de promesses attend chaque promesse d'entrée et rapporte chaque résultat ?",
    "options": [
      "Promise.allSettled",
      "Promise.all",
      "Promise.race",
      "Promise.any"
    ],
    "correctIndex": 0,
    "explanation": "Promise.allSettled attend le règlement de toutes les entrées et renvoie le statut et la valeur ou la raison pour chacune. Il ne court-circuite pas en cas de rejet.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 164,
    "type": "theoretical",
    "question": "await bloque-t-il la boucle d'événements Node.js ?",
    "options": [
      "Oui, il arrête tout autre JavaScript jusqu'au règlement de la promesse attendue.",
      "Uniquement lorsqu'on attend une promesse rejetée.",
      "Non, il ne met en pause que la fonction async actuelle et laisse le reste du travail continuer.",
      "Uniquement dans les modules CommonJS."
    ],
    "correctIndex": 2,
    "explanation": "await suspend la fonction async tout en rendant le contrôle à l'appelant. La boucle d'événements peut exécuter d'autres callbacks pendant que l'opération attendue est en attente.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 165,
    "type": "theoretical",
    "question": "Quelle méthode est un alias de removeListener sur EventEmitter ?",
    "options": [
      "detach",
      "delete",
      "off",
      "unsubscribe"
    ],
    "correctIndex": 2,
    "explanation": "EventEmitter.off a été ajouté comme alias de removeListener. Les deux suppriment un écouteur précédemment enregistré pour un événement.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 166,
    "type": "theoretical",
    "question": "Que fournit un itérateur asynchrone sur un flux lisible ?",
    "options": [
      "Un tableau synchrone de tous les morceaux créé avant le début de l'itération.",
      "Une promesse qui ne se résout jamais.",
      "Des morceaux un par un via await, avec prise en charge de la contre-pression.",
      "Une liste de noms d'événements uniquement."
    ],
    "correctIndex": 2,
    "explanation": "Les flux lisibles implémentent l'itération asynchrone afin que les boucles for await puissent consommer les morceaux séquentiellement. Ce style intègre la consommation du flux à la contre-pression et à la propagation des erreurs.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 167,
    "type": "theoretical",
    "question": "Que fait Buffer.concat ?",
    "options": [
      "Il compare deux buffers lexicographiquement.",
      "Il convertit un buffer en chaîne JSON uniquement.",
      "Il crée un nouveau buffer en joignant une liste de buffers.",
      "Il libère manuellement les buffers."
    ],
    "correctIndex": 2,
    "explanation": "Buffer.concat joint un tableau d'objets Buffer en un seul nouveau Buffer. Une longueur totale optionnelle peut être fournie pour éviter un travail répété de dimensionnement.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 168,
    "type": "theoretical",
    "question": "Quelle est la principale conséquence d'une longue boucle synchrone bloquante pour le CPU dans Node.js ?",
    "options": [
      "Toutes les Promises sont annulées automatiquement.",
      "Le processus démarre un nouveau thread pour la boucle d'événements.",
      "Les minuteurs et les rappels d'E/S sont retardés jusqu'à la fin de la boucle.",
      "Les Buffers sont convertis en chaînes de caractères."
    ],
    "correctIndex": 2,
    "explanation": "Les rappels JavaScript s'exécutent sur le thread de la boucle d'événements. Un long travail synchrone empêche les minuteurs, les événements réseau et les autres rappels de s'exécuter tant qu'il n'est pas terminé.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "performance"
    ]
  },
  {
    "id": 169,
    "type": "theoretical",
    "question": "Que fait l'appel à unref sur un minuteur ?",
    "options": [
      "Il fait se déclencher le minuteur immédiatement.",
      "Il empêche ce minuteur de maintenir seule la boucle d'événements active.",
      "Il transforme le minuteur en setImmediate.",
      "Il supprime tous les autres minuteurs."
    ],
    "correctIndex": 1,
    "explanation": "Un minuteur marqué unref se déclenche toujours si le processus reste actif pour une autre raison. Si rien d'autre ne maintient la boucle active, Node peut se terminer avant le déclenchement du minuteur.",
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
    "question": "Dans async_hooks, qu'identifie executionAsyncId ?",
    "options": [
      "L'identifiant du processus.",
      "Le nombre de threads workers actifs.",
      "Le descripteur de fichier du socket actuel.",
      "La ressource asynchrone actuellement en cours d'exécution."
    ],
    "correctIndex": 3,
    "explanation": "executionAsyncId retourne l'asyncId de la ressource actuellement en cours d'exécution. Le code de diagnostic l'utilise pour relier les rappels au travail asynchrone qui les a créés.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "debugging"
    ]
  },
  {
    "id": 171,
    "type": "theoretical",
    "question": "Que retourne fs.promises.readFile ?",
    "options": [
      "Un Buffer synchrone uniquement.",
      "Une promesse qui se résout avec le contenu du fichier.",
      "Un EventEmitter avec un événement data.",
      "Le nombre de descripteurs de fichiers ouverts."
    ],
    "correctIndex": 1,
    "explanation": "L'API fs.promises fournit des méthodes de système de fichiers basées sur les promesses. readFile se résout avec un Buffer, sauf si un encodage est précisé.",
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
    "question": "Quel événement un http.Server émet-il pour chaque requête entrante ?",
    "options": [
      "request",
      "connection",
      "response",
      "close"
    ],
    "correctIndex": 0,
    "explanation": "http.Server émet request lorsqu'une requête complète a été reçue. Le gestionnaire reçoit un IncomingMessage et un objet ServerResponse.",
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
    "question": "Que se passe-t-il lorsque le même module est requis à nouveau plus tard dans le même processus Node.js ?",
    "options": [
      "Le module est toujours réexécuté depuis le début.",
      "Node démarre un processus enfant pour le module.",
      "L'objet module.exports mis en cache est retourné.",
      "Le module est converti en JSON."
    ],
    "correctIndex": 2,
    "explanation": "Les modules CommonJS sont mis en cache après leur premier chargement. Les appels ultérieurs à require retournent généralement le même objet d'exports sans réexécuter le corps du module.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 174,
    "type": "theoretical",
    "question": "Quelle affirmation sur les modules ES dans Node.js est correcte ?",
    "options": [
      "Les imports sont résolus dynamiquement pendant l'exécution du corps du module.",
      "Chaque module ES partage une seule portée globale avec tous les autres modules.",
      "Les modules ES utilisent toujours require pour charger les dépendances.",
      "Les imports et les exports sont analysables statiquement avant l'exécution."
    ],
    "correctIndex": 3,
    "explanation": "Les déclarations d'import et d'export des modules ES sont statiques, ce qui permet la liaison avant l'évaluation. Les modules ont leur propre portée et ne dépendent pas de require de CommonJS.",
    "docUrl": "https://nodejs.org/api/esm.html",
    "topics": [
      "es-modules",
      "commonjs"
    ]
  },
  {
    "id": 175,
    "type": "theoretical",
    "question": "Comment les threads workers de Node.js partagent-ils l'état de l'application par défaut ?",
    "options": [
      "Ils partagent directement tous les objets JavaScript.",
      "Ils utilisent toujours la même instance d'EventEmitter.",
      "Ils ne peuvent pas communiquer du tout.",
      "Ils utilisent le passage de messages et la mémoire partagée uniquement lorsque c'est explicitement configuré."
    ],
    "correctIndex": 3,
    "explanation": "Les threads workers ont des tas JavaScript isolés. Ils communiquent par messages, et SharedArrayBuffer peut être utilisé lorsque de la mémoire partagée est réellement nécessaire.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "event-loop"
    ]
  },
  {
    "id": 176,
    "type": "theoretical",
    "question": "Quelle est une différence clé entre child_process.fork et child_process.spawn ?",
    "options": [
      "fork crée toujours un thread worker au lieu d'un processus.",
      "fork crée un processus enfant Node avec un canal IPC pour les messages.",
      "spawn ne peut pas exécuter de scripts Node.js.",
      "fork ne peut pas transmettre de variables d'environnement."
    ],
    "correctIndex": 1,
    "explanation": "fork est un spawn spécialisé pour les scripts Node qui met en place un canal IPC. spawn est l'API générale pour lancer n'importe quelle commande.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 177,
    "type": "theoretical",
    "question": "Pourquoi process.exit peut-il interrompre le travail asynchrone en attente ?",
    "options": [
      "Il met la boucle d'événements en pause et la reprend après la sortie.",
      "Il convertit les opérations asynchrones en opérations synchrones.",
      "Il n'affecte que les threads workers.",
      "Il termine le processus immédiatement au lieu d'attendre les rappels et écritures en attente."
    ],
    "correctIndex": 3,
    "explanation": "process.exit arrête le processus sans vider les opérations asynchrones en attente. Définir process.exitCode laisse la boucle d'événements se terminer naturellement avant l'arrêt.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "error-handling"
    ]
  },
  {
    "id": 178,
    "type": "theoretical",
    "question": "À quoi sert le module intégré node:test ?",
    "options": [
      "À démarrer un serveur HTTP de production.",
      "À écrire et exécuter des tests avec Node.js.",
      "À compiler uniquement TypeScript.",
      "À gérer les paquets npm."
    ],
    "correctIndex": 1,
    "explanation": "node:test fournit un exécuteur de tests intégré et des définitions de tests compatibles avec les assertions. Il peut rapporter les résultats sans installer de framework de test externe.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 179,
    "type": "theoretical",
    "question": "Quelle API crypto génère un UUID aléatoire RFC 4122 version 4 ?",
    "options": [
      "crypto.createHash",
      "crypto.randomUUID",
      "crypto.randomBytes sans arguments",
      "crypto.getHashes"
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomUUID retourne une chaîne UUID version 4 générée aléatoirement. Il convient aux identifiants qui nécessitent un aléa important.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "security"
    ]
  },
  {
    "id": 180,
    "type": "theoretical",
    "question": "Que fournit la classe globale URL dans Node.js ?",
    "options": [
      "Uniquement un normalisateur de chemins de fichiers.",
      "Un minuteur avec une précision en millisecondes.",
      "Un analyseur et un constructeur pour les URL web.",
      "Une fabrique de serveurs HTTP."
    ],
    "correctIndex": 2,
    "explanation": "URL analyse et construit des URL selon le standard WHATWG URL. Ses propriétés donnent un accès structuré au protocole, à l'hôte, au pathname, à la requête et au hash.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 181,
    "type": "theoretical",
    "question": "Quel est le comportement par défaut de fs.writeFile lorsque le fichier cible existe déjà ?",
    "options": [
      "Il tronque le fichier existant avant d'écrire les nouvelles données.",
      "Il lève une erreur EEXIST sauf si le drapeau est wx.",
      "Il ajoute les nouvelles données au fichier existant.",
      "Il écrit uniquement lorsque le fichier est vide."
    ],
    "correctIndex": 0,
    "explanation": "Par défaut, fs.writeFile crée le fichier si nécessaire et remplace son contenu lorsqu'il existe. Utilisez le drapeau append lorsque les nouvelles données doivent être ajoutées.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 182,
    "type": "theoretical",
    "question": "Que fait principalement path.resolve avec une séquence de segments de chemin ?",
    "options": [
      "Il joint les segments sans modifier les chemins relatifs.",
      "Il résout les liens symboliques sur le système de fichiers.",
      "Il résout les segments en un chemin absolu et normalise le résultat.",
      "Il retourne toujours un chemin relatif au répertoire personnel."
    ],
    "correctIndex": 2,
    "explanation": "path.resolve traite les segments de droite à gauche jusqu'à former un chemin absolu. Si aucun segment absolu n'est fourni, le répertoire de travail actuel est utilisé.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 183,
    "type": "theoretical",
    "question": "Quelle API de surveillance de fichiers vérifie périodiquement l'état des fichiers au lieu de s'appuyer sur les notifications du système d'exploitation ?",
    "options": [
      "fs.watch",
      "fs.watchFile",
      "fs.readdir",
      "fs.createReadStream"
    ],
    "correctIndex": 1,
    "explanation": "fs.watchFile interroge l'état du fichier à intervalle régulier et appelle un rappel lorsque des changements sont détectés. fs.watch utilise plutôt les mécanismes de notification de la plateforme.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 184,
    "type": "theoretical",
    "question": "Que produit Buffer.from(text, encoding) à partir d'une chaîne JavaScript ?",
    "options": [
      "Une nouvelle chaîne contenant les valeurs d'octets échappées.",
      "Un flux qui émet un caractère à la fois.",
      "Une liste des points de code Unicode de la chaîne.",
      "Un Buffer contenant les octets encodés de la chaîne."
    ],
    "correctIndex": 3,
    "explanation": "Buffer.from encode la chaîne avec l'encodage de caractères donné et stocke les octets résultants dans un Buffer de longueur fixe. Il ne stocke pas la chaîne comme valeur texte JavaScript.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 185,
    "type": "theoretical",
    "question": "Que rapporte Buffer.byteLength pour une chaîne ?",
    "options": [
      "Le nombre d'octets requis lorsque la chaîne est encodée.",
      "Le nombre d'unités de code UTF-16 dans la chaîne.",
      "Le nombre maximal de caractères autorisés dans un Buffer.",
      "Le nombre de lignes dans la chaîne."
    ],
    "correctIndex": 0,
    "explanation": "Buffer.byteLength retourne la longueur encodée en octets, qui peut différer de string.length. Le résultat dépend de l'encodage de caractères utilisé.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 186,
    "type": "theoretical",
    "question": "Que retourne crypto.createHash(algorithm).update(data).digest(hex) ?",
    "options": [
      "Un Buffer contenant les données d'origine.",
      "Une représentation hexadécimale de l'empreinte du message.",
      "Un certificat signé pour les données en entrée.",
      "Une clé aléatoire de même longueur que l'entrée."
    ],
    "correctIndex": 1,
    "explanation": "Un objet Hash consomme l'entrée avec update et produit l'empreinte finale avec digest. Demander hex encode les octets de l'empreinte sous forme de chaîne hexadécimale.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "encoding"
    ]
  },
  {
    "id": 187,
    "type": "theoretical",
    "question": "Que fait JSON.stringify d'une propriété d'objet dont la valeur est undefined ?",
    "options": [
      "Il écrit la chaîne undefined.",
      "Il convertit la valeur en null.",
      "Il omet la propriété du résultat.",
      "Il lève une TypeError."
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify omet les propriétés d'objet dont les valeurs sont undefined, des fonctions ou des symboles. Dans les tableaux, les valeurs undefined sont en revanche converties en null.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 188,
    "type": "theoretical",
    "question": "Qu'est-ce qui distingue assert.deepStrictEqual de assert.deepEqual ?",
    "options": [
      "Seul deepStrictEqual peut comparer des tableaux.",
      "Seul deepEqual vérifie les types primitifs.",
      "deepStrictEqual utilise des comparaisons avec coercition pour chaque valeur.",
      "deepStrictEqual utilise des comparaisons strictes et vérifie des détails tels que les prototypes."
    ],
    "correctIndex": 3,
    "explanation": "assert.deepStrictEqual compare les valeurs récursivement selon les règles d'égalité stricte et vérifie les détails structurels. L'ancien assert.deepEqual utilise l'égalité lâche dans de nombreux cas.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 189,
    "type": "theoretical",
    "question": "Que retourne os.totalmem ?",
    "options": [
      "La mémoire système libre en octets.",
      "La mémoire système totale en octets.",
      "La mémoire utilisée par le processus actuel en kilooctets.",
      "Le nombre de processeurs logiques."
    ],
    "correctIndex": 1,
    "explanation": "os.totalmem retourne la quantité totale de mémoire système sous forme d'entier en octets. os.freemem retourne la partie actuellement libre.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 190,
    "type": "theoretical",
    "question": "Quand une Interface readline émet-elle l'événement line ?",
    "options": [
      "Chaque fois que le flux d'entrée fournit une ligne de texte complète.",
      "Uniquement après la fermeture de l'interface.",
      "Uniquement lorsque l'utilisateur appuie sur une touche de fonction.",
      "Chaque fois que de la sortie est écrite dans le terminal."
    ],
    "correctIndex": 0,
    "explanation": "L'événement line se déclenche pour chaque ligne reçue du flux d'entrée. C'est le moyen courant de traiter l'entrée interactive une ligne à la fois.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 191,
    "type": "theoretical",
    "question": "Que signifie une valeur true pour process.stdout.isTTY ?",
    "options": [
      "La sortie standard est connectée à un fichier.",
      "La sortie standard est connectée à un terminal.",
      "La sortie standard est entièrement mise en mémoire tampon.",
      "La sortie standard est fermée."
    ],
    "correctIndex": 1,
    "explanation": "La propriété isTTY vaut true lorsque le flux est connecté à un terminal. Elle sert couramment à décider s'il faut émettre des couleurs ou d'autres sorties propres au terminal.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "process"
    ]
  },
  {
    "id": 192,
    "type": "theoretical",
    "question": "Dans les flux Node, que signale le retour de false par la méthode write d'un flux inscriptible ?",
    "options": [
      "Le flux a été détruit.",
      "Les données ont été rejetées parce qu'elles étaient trop petites.",
      "Le flux est terminé et ne peut plus accepter de morceaux.",
      "Le tampon interne dépasse son highWaterMark et l'écrivain doit faire une pause."
    ],
    "correctIndex": 3,
    "explanation": "Une valeur de retour false indique une contre-pression, et non un échec. Le producteur doit attendre l'événement drain avant d'écrire d'autres données.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 193,
    "type": "theoretical",
    "question": "En quoi EventEmitter.once diffère-t-il de EventEmitter.on ?",
    "options": [
      "once ignore tous les événements error.",
      "once retire son écouteur après le premier événement correspondant.",
      "once ne peut être utilisé qu'avec des émetteurs synchrones.",
      "once exécute les écouteurs dans l'ordre inverse."
    ],
    "correctIndex": 1,
    "explanation": "Un écouteur enregistré avec once est invoqué au plus une fois pour l'événement nommé. Après cette invocation, l'émetteur retire l'écouteur.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 194,
    "type": "theoretical",
    "question": "Pourquoi définir process.exitCode est-il souvent plus sûr que d'appeler immédiatement process.exit ?",
    "options": [
      "exitCode ne peut être défini qu'à zéro.",
      "process.exit n'accepte pas de code de statut.",
      "Définir exitCode laisse le travail en attente et la sortie mise en tampon se terminer avant la sortie naturelle du processus.",
      "process.exit n'est disponible que dans les threads workers."
    ],
    "correctIndex": 2,
    "explanation": "process.exit termine le processus immédiatement et peut interrompre le travail asynchrone ou les écritures mises en tampon. Définir process.exitCode indique à Node le statut à utiliser lorsque la boucle d'événements se vide.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 195,
    "type": "theoretical",
    "question": "Quelle affirmation sur l'ordre entre process.nextTick, les rappels de promesses et setImmediate est généralement correcte ?",
    "options": [
      "Les rappels setImmediate s'exécutent toujours avant les rappels nextTick.",
      "Les rappels de promesses s'exécutent toujours avant les rappels nextTick.",
      "Les trois utilisent la même file dans Node.",
      "Les rappels nextTick s'exécutent avant les microtâches de promesses, tandis que setImmediate s'exécute dans la phase check."
    ],
    "correctIndex": 3,
    "explanation": "Node vide la file nextTick avant la file de microtâches des promesses. setImmediate est planifié pour la phase check de la boucle d'événements.",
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
    "question": "Que permet fs.mkdir avec l'option recursive définie à true ?",
    "options": [
      "Il crée les répertoires parents manquants le long du chemin demandé.",
      "Il supprime le répertoire avant de le créer.",
      "Il crée un lien symbolique au lieu d'un répertoire.",
      "Il permet d'écrire des fichiers sans aucune permission sur les répertoires."
    ],
    "correctIndex": 0,
    "explanation": "L'option recursive fait créer à fs.mkdir les répertoires parents au besoin. Si le chemin final existe déjà comme répertoire, le mode récursif ne le considère pas comme une erreur.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 197,
    "type": "theoretical",
    "question": "Que fait path.join avec les segments de chemin ?",
    "options": [
      "Il convertit toujours le résultat en chemin absolu.",
      "Il joint les segments avec le séparateur de la plateforme et normalise le résultat.",
      "Il recherche dans le système de fichiers les chemins correspondants.",
      "Il supprime chaque segment point sauf le dernier segment."
    ],
    "correctIndex": 1,
    "explanation": "path.join combine les segments avec le séparateur correct pour la plateforme et normalise les segments point. Il ne rend pas un chemin relatif absolu.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 198,
    "type": "theoretical",
    "question": "Quelle affirmation sur les événements de fs.watch est exacte ?",
    "options": [
      "Chaque plateforme rapporte des types d'événements et des noms de fichiers identiques.",
      "Il ne rapporte que les événements rename et jamais les événements change.",
      "Il repose sur les notifications de la plateforme, les détails des événements peuvent donc varier selon le système d'exploitation.",
      "Il ne peut surveiller qu'un seul fichier à la fois."
    ],
    "correctIndex": 2,
    "explanation": "fs.watch utilise les mécanismes de notification du système d'exploitation lorsqu'ils sont disponibles. Le type d'événement et l'argument de nom de fichier ne sont pas entièrement cohérents entre les plateformes.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 199,
    "type": "theoretical",
    "question": "Quel est le résultat de Buffer.concat sur une liste de Buffers ?",
    "options": [
      "Un nouveau Buffer contenant tous les octets d'entrée dans l'ordre.",
      "Un seul Buffer qui modifie le premier Buffer d'entrée.",
      "Un tableau de chaînes décodant chaque Buffer.",
      "Un flux qui émettra plus tard les Buffers d'origine."
    ],
    "correctIndex": 0,
    "explanation": "Buffer.concat retourne un Buffer nouvellement alloué avec les octets combinés des Buffers fournis. Il ne modifie pas les Buffers d'origine.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 200,
    "type": "theoretical",
    "question": "Que se passe-t-il par défaut lorsqu'un TextDecoder rencontre des séquences d'octets invalides ?",
    "options": [
      "Il lève immédiatement une erreur pour chaque octet invalide.",
      "Il ignore toute la chaîne décodée.",
      "Il remplace les données invalides par le caractère de remplacement.",
      "Il convertit les octets en texte hexadécimal."
    ],
    "correctIndex": 2,
    "explanation": "TextDecoder remplace les séquences d'octets invalides par U+FFFD sauf si le mode fatal est activé. Avec fatal défini à true, le décodage lève une erreur à la place.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/TextDecoder",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Que retourne crypto.randomBytes(size) ?",
    "options": [
      "Une Promise qui se résout avec un nombre aléatoire.",
      "Un Buffer rempli d'octets aléatoires cryptographiquement forts.",
      "Une chaîne contenant un hachage hexadécimal aléatoire de l'horloge.",
      "Un objet paire de clés pour le chiffrement à clé publique."
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomBytes retourne un Buffer de la longueur demandée en utilisant la source aléatoire de la plateforme. Il convient aux jetons, aux sels et aux autres valeurs nécessitant un aléa important.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quel est le rôle de la fonction reviver passée à JSON.parse ?",
    "options": [
      "Elle valide le JSON par rapport à un schéma.",
      "Elle transforme chaque clé et valeur analysées avant le retour de l'objet final.",
      "Elle met en forme l'objet analysé.",
      "Elle convertit le texte JSON en flux."
    ],
    "correctIndex": 1,
    "explanation": "Le reviver optionnel est appelé pour chaque clé et valeur produites par JSON.parse. Retourner une autre valeur remplace cette propriété, et l'appel final à la racine utilise une clé chaîne vide.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Que vérifie assert.throws ?",
    "options": [
      "Qu'un appel de fonction retourne une Promise.",
      "Que deux objets sont structurellement égaux.",
      "Qu'une fonction lève une erreur, correspondant éventuellement à un type d'erreur ou à un message attendu.",
      "Qu'aucune opération asynchrone n'est en attente."
    ],
    "correctIndex": 2,
    "explanation": "assert.throws exécute la fonction fournie et vérifie qu'elle lève une erreur. Le deuxième argument optionnel peut contraindre le constructeur d'erreur, le message, l'expression régulière ou le validateur.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Qu'est-ce que os.EOL ?",
    "options": [
      "La chaîne de fin de ligne pour le système d'exploitation actuel.",
      "La variable d'environnement qui stocke la locale.",
      "Le marqueur de fin de fichier utilisé par les flux fs.",
      "Le séparateur de chemin utilisé par path.join."
    ],
    "correctIndex": 0,
    "explanation": "os.EOL est une chaîne contenant la séquence de fin de ligne propre à la plateforme. Elle est couramment utilisée lors de la génération de fichiers texte pour le système actuel.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Que fait readline.question après avoir écrit sa requête ?",
    "options": [
      "Il ferme immédiatement l'interface.",
      "Il attend une ligne d'entrée puis invoque un rappel avec cette ligne.",
      "Il lit tout le flux d'entrée comme une seule chaîne.",
      "Il écrit la requête dans un fichier au lieu du flux de sortie."
    ],
    "correctIndex": 1,
    "explanation": "readline.question écrit l'invite, puis reprend l'entrée jusqu'à ce qu'une ligne soit reçue. Il transmet cette ligne au rappel fourni.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "callbacks"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Que modifie l'activation du mode brut sur un tty.ReadStream ?",
    "options": [
      "Il désactive tous les événements d'entrée.",
      "Il redirige l'entrée vers l'erreur standard.",
      "Il rend l'entrée disponible caractère par caractère au lieu de ligne par ligne.",
      "Il convertit les octets d'entrée en JSON."
    ],
    "correctIndex": 2,
    "explanation": "Le mode brut contourne la mise en tampon par ligne normale du terminal et son traitement. Il est utile pour les outils interactifs qui réagissent immédiatement à chaque frappe.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "readline"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Sur un HTTP ServerResponse, quelle est la différence entre statusCode et statusMessage ?",
    "options": [
      "statusCode est le code numérique, tandis que statusMessage est son message de statut.",
      "statusCode est un objet d'en-têtes, tandis que statusMessage est le corps.",
      "statusMessage n'est utilisé que pour les requêtes client.",
      "Ce sont des alias de valeurs identiques."
    ],
    "correctIndex": 0,
    "explanation": "statusCode contient le statut HTTP numérique tel que 404. statusMessage contient le message de statut lisible par l'humain tel que Not Found.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Pourquoi URLSearchParams est-il utile pour les chaînes de requête avec des clés répétées ?",
    "options": [
      "Il ne stocke que la première valeur pour chaque clé.",
      "Il fournit getAll pour récupérer toutes les valeurs d'une clé.",
      "Il convertit automatiquement les chaînes de requête en nombres JSON.",
      "Il désactive l'encodage en pourcentage pour la sécurité."
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams analyse et sérialise les chaînes de requête tout en préservant plusieurs valeurs pour la même clé. getAll retourne chaque valeur associée à une clé.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Que retourne querystring.parse à partir d'une chaîne de requête avec des clés répétées ?",
    "options": [
      "Une Map avec uniquement la première valeur.",
      "Un objet URL avec une propriété searchParams.",
      "Un objet dont les clés répétées contiennent des tableaux de valeurs.",
      "Une chaîne JSON contenant une propriété par clé."
    ],
    "correctIndex": 2,
    "explanation": "querystring.parse retourne un objet avec un prototype null. Lorsqu'une clé apparaît plus d'une fois, sa valeur est un tableau des valeurs analysées.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quelle affirmation sur l'API fs.promises est correcte ?",
    "options": [
      "Elle ne peut que lire des fichiers, pas les écrire.",
      "Elle retourne des Promises au lieu d'accepter des rappels de fin.",
      "Elle doit être utilisée dans un thread worker.",
      "Elle bloque la boucle d'événements pour chaque opération."
    ],
    "correctIndex": 1,
    "explanation": "L'API fs.promises fournit des versions retournant des promesses des méthodes du système de fichiers. Elle est distincte des méthodes basées sur les rappels du module fs.",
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
    "question": "Que contrôle l'option highWaterMark pour fs.createReadStream ?",
    "options": [
      "Le nombre maximal de fichiers ouverts dans le processus.",
      "Le nombre de fois où le flux peut être lu.",
      "Le seuil de taille du tampon interne utilisé lors de la lecture des données.",
      "L'encodage de caractères du nom de fichier."
    ],
    "correctIndex": 2,
    "explanation": "highWaterMark définit le seuil du tampon du flux, qui influence la taille des lectures et le moment où la contre-pression est signalée. Il est exprimé en octets pour les flux binaires.",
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
    "question": "Que retourne path.extname pour un chemin tel que archive.tar.gz ?",
    "options": [
      "gz",
      ".gz",
      "tar.gz",
      "archive"
    ],
    "correctIndex": 1,
    "explanation": "path.extname retourne l'extension du dernier point jusqu'à la fin du nom de base, point initial inclus. Pour ce chemin, le résultat est .gz.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Quel est l'effet de l'utilisation de persistent false avec fs.watch ?",
    "options": [
      "Le surveillant ne rapporte que les événements de création de fichier.",
      "Le surveillant cesse de recevoir les événements rename.",
      "Le surveillant ne maintient pas la boucle d'événements active par lui-même.",
      "Le surveillant est forcé d'interroger chaque seconde."
    ],
    "correctIndex": 2,
    "explanation": "L'option persistent contrôle si le surveillant maintient le processus en vie. Avec persistent défini à false, Node peut se terminer lorsqu'il ne reste aucun autre descripteur actif.",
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
    "question": "Quelle méthode Buffer teste si deux Buffers contiennent exactement les mêmes octets ?",
    "options": [
      "Buffer.includes",
      "Buffer.equals",
      "Buffer.indexOf",
      "Buffer.allocUnsafe"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.equals retourne true lorsque les deux Buffers ont la même longueur en octets et des valeurs d'octets identiques. Buffer.indexOf recherche une valeur au lieu de comparer des Buffers entiers.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Pourquoi doit-on utiliser le même encodage pour reconvertir un Buffer en texte ?",
    "options": [
      "Les instances Buffer stockent leur encodage d'origine dans les métadonnées.",
      "Node ne sait décoder que les Buffers créés à partir de chaînes.",
      "Les choix d'encodage affectent la correspondance entre octets et caractères, une incohérence peut donc produire un texte incorrect.",
      "Le décodage répare automatiquement chaque séquence d'octets."
    ],
    "correctIndex": 2,
    "explanation": "Un Buffer stocke des octets plutôt que des caractères. L'encodage fourni à toString détermine comment ces octets sont interprétés comme du texte.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Quelle est la différence essentielle entre crypto.createHash et crypto.createHmac ?",
    "options": [
      "createHash est asynchrone tandis que createHmac est synchrone.",
      "createHmac requiert une clé secrète alors que createHash non.",
      "createHash ne prend en charge que SHA-256 tandis que createHmac prend en charge tous les algorithmes.",
      "createHmac retourne toujours du JSON tandis que createHash retourne toujours un Buffer."
    ],
    "correctIndex": 1,
    "explanation": "createHash calcule l'empreinte d'un message seul. createHmac calcule un code d'authentification de message basé sur une clé et requiert donc une clé secrète.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "À quoi doit-on s'attendre lorsque JSON.parse lit un très grand littéral entier ?",
    "options": [
      "Il préserve toujours l'entier exact sous forme de BigInt.",
      "Il rejette les nombres supérieurs à 32 bits.",
      "Il peut perdre en précision car la valeur est représentée comme un Number JavaScript.",
      "Il convertit automatiquement le nombre en chaîne."
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse représente les valeurs numériques à l'aide du type Number JavaScript. Les entiers au-delà de la plage des entiers sûrs peuvent perdre en précision lors de l'analyse.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Que vérifie assert.match ?",
    "options": [
      "Que deux tableaux contiennent les mêmes éléments dans le même ordre.",
      "Qu'une chaîne correspond à une expression régulière.",
      "Qu'une Promise est rejetée avec une erreur précise.",
      "Qu'une valeur est une instance de Object."
    ],
    "correctIndex": 1,
    "explanation": "assert.match teste une chaîne d'entrée par rapport à une expression régulière. Il échoue lorsque l'expression régulière ne correspond pas à l'entrée.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Que mesure os.freemem ?",
    "options": [
      "La mémoire actuellement libre sur le système en octets.",
      "La mémoire totale utilisée par tous les processus Node.",
      "L'espace disque disponible sur le volume principal.",
      "La mémoire utilisée uniquement par la boucle d'événements."
    ],
    "correctIndex": 0,
    "explanation": "os.freemem retourne la quantité de mémoire système libre en octets. C'est une valeur instantanée qui peut changer rapidement.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Qu'est-ce qui est requis lors de l'appel à readline.createInterface ?",
    "options": [
      "Un descripteur de fichier et un rappel.",
      "Un flux d'entrée tel que process.stdin.",
      "Une chaîne d'invite et une valeur de délai.",
      "Un fichier de configuration JSON."
    ],
    "correctIndex": 1,
    "explanation": "readline.createInterface requiert un flux d'entrée à lire. Un flux de sortie est optionnel mais sert à écrire les invites ou les échos.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Que rapporte tty.isatty(fileDescriptor) ?",
    "options": [
      "Si le descripteur est associé à un terminal.",
      "Si le descripteur pointe vers un fichier ordinaire.",
      "Si le descripteur a atteint la fin du fichier.",
      "Si le descripteur utilise le mode brut."
    ],
    "correctIndex": 0,
    "explanation": "tty.isatty vérifie si le descripteur de fichier fourni désigne un périphérique terminal. C'est la vérification sous-jacente utilisée par les utilitaires TTY associés.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Pourquoi SharedArrayBuffer est-il utile avec les threads workers ?",
    "options": [
      "Il sérialise automatiquement les messages en JSON.",
      "Il partage une région de mémoire entre le thread principal et les workers.",
      "Il empêche les workers d'accéder à la boucle d'événements.",
      "Il rend chaque opération sur Array atomique par défaut."
    ],
    "correctIndex": 1,
    "explanation": "SharedArrayBuffer fournit une mémoire partagée à laquelle plusieurs threads peuvent accéder. Les opérations Atomics doivent être utilisées lorsque l'accès coordonné est nécessaire.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads",
      "buffers"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Que le module cluster permet-il à plusieurs processus Node de faire ?",
    "options": [
      "Partager directement une seule boucle d'événements.",
      "Partager des ports de serveur en coordonnant les connexions via le processus principal.",
      "Remplacer les threads workers par un seul cache de modules global.",
      "Charger des modules CommonJS sans aucune isolation."
    ],
    "correctIndex": 1,
    "explanation": "Le module cluster permet à plusieurs processus Node de gérer le travail ensemble et de partager des ports de serveur. Le processus principal coordonne les connexions vers les workers créés.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster",
      "child-process"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Quelle affirmation compare child_process.spawn et child_process.exec ?",
    "options": [
      "spawn retourne la sortie via des flux, tandis qu'exec met la sortie en tampon et la transmet à un rappel.",
      "exec ne peut lancer que des commandes intégrées du shell, tandis que spawn ne peut pas lancer d'exécutables.",
      "spawn passe toujours par un shell, tandis qu'exec ne le fait jamais.",
      "exec n'a pas de tampon de sortie maximal alors que spawn en a un."
    ],
    "correctIndex": 0,
    "explanation": "spawn est orienté flux et convient aux processus de longue durée ou à sortie importante. exec met en tampon la sortie complète et invoque un rappel lorsque la commande se termine.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "streams"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Que fournit le module node:test ?",
    "options": [
      "Un inspecteur de cache de modules intégré.",
      "Un surveillant de système de fichiers synchrone.",
      "Un exécuteur de tests avec des fonctions telles que test, describe et it.",
      "Un compilateur pour les fichiers source TypeScript."
    ],
    "correctIndex": 2,
    "explanation": "Le module node:test permet d'écrire et d'exécuter des tests avec Node lui-même. Il inclut des API pour les tests individuels et pour les suites de tests groupées.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quel est le rôle de vm.createContext ?",
    "options": [
      "Il démarre un nouveau thread worker.",
      "Il crée un objet contextualisé pouvant servir d'objet global pour les scripts vm.",
      "Il convertit les modules CommonJS en modules ES.",
      "Il ouvre un socket réseau sûr."
    ],
    "correctIndex": 1,
    "explanation": "vm.createContext prépare un objet à utiliser comme environnement global pour le code exécuté par le module vm. Les scripts peuvent alors s'exécuter dans ce contexte séparé.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Vers quel flux console.error écrit-il par défaut ?",
    "options": [
      "L'entrée standard.",
      "La sortie standard.",
      "L'erreur standard.",
      "Un fichier temporaire."
    ],
    "correctIndex": 2,
    "explanation": "console.error écrit les messages formatés vers stderr. console.log écrit vers stdout par défaut.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "process"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Que retourne performance.now ?",
    "options": [
      "Le nombre de millisecondes écoulées depuis le démarrage du processus actuel, avec une haute résolution.",
      "L'horodatage Unix actuel en secondes.",
      "Le temps restant avant la sortie du processus.",
      "Le nombre d'itérations de boucle d'événements terminées."
    ],
    "correctIndex": 0,
    "explanation": "performance.now retourne un horodatage monotone à haute résolution mesuré en millisecondes. Il convient à la mesure du temps écoulé.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "timers"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Que résout dns.promises.lookup ?",
    "options": [
      "Un nom d'hôte en une adresse.",
      "Un chemin de fichier en un fichier de zone DNS.",
      "Un socket en une promesse d'octets bruts.",
      "Un certificat en sa clé publique."
    ],
    "correctIndex": 0,
    "explanation": "dns.promises.lookup résout un nom d'hôte en adresse à l'aide du résolveur du système d'exploitation. Le résultat inclut l'adresse et sa famille.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns",
      "promises"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Comment le code du système de fichiers peut-il réduire le risque d'injection de chemin à partir de noms fournis par l'utilisateur ?",
    "options": [
      "Toujours concaténer directement l'entrée utilisateur à un chemin de base.",
      "Résoudre le chemin candidat et vérifier qu'il reste à l'intérieur d'une racine autorisée avant d'y accéder.",
      "Remplacer tous les points par des espaces et ignorer les autres vérifications.",
      "Utiliser path.basename uniquement après avoir écrit le fichier."
    ],
    "correctIndex": 1,
    "explanation": "L'injection de chemin se produit lorsque l'entrée peut échapper au répertoire prévu. Résolvez le chemin complet et comparez-le à la racine autorisée avant d'effectuer les opérations sur le système de fichiers.",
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
    "question": "Quelle fonction du module http de Node.js crée une nouvelle instance de serveur HTTP ?",
    "options": [
      "http.createServer()",
      "http.createClient()",
      "http.connectServer()",
      "http.listenServer()"
    ],
    "correctIndex": 0,
    "explanation": "http.createServer() retourne un nouveau http.Server dont l'événement \"request\" se déclenche pour chaque requête entrante. Appelez server.listen() sur l'instance retournée pour lier un port et commencer à accepter des connexions.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Dans un serveur http Node.js, quel objet représente la réponse HTTP qu'un gestionnaire renvoie au client ?",
    "options": [
      "Le premier argument passé à l'écouteur de requêtes",
      "Une variable globale nommée response",
      "Le deuxième argument passé à l'écouteur de requêtes",
      "La valeur retournée par server.listen()"
    ],
    "correctIndex": 2,
    "explanation": "L'écouteur de requêtes reçoit un http.IncomingMessage comme premier argument et un http.ServerResponse comme deuxième. L'objet ServerResponse sert à définir les codes de statut et les en-têtes et à écrire le corps de la réponse.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Que se passe-t-il si vous appelez response.setHeader() après que response.writeHead() a déjà été appelé dans un serveur http Node.js ?",
    "options": [
      "Le nouvel en-tête remplace silencieusement la valeur précédente",
      "Une erreur ERR_HTTP_HEADERS_SENT est levée",
      "Node.js met l'en-tête en file pour la réponse suivante",
      "Rien ne se passe car les en-têtes sont immuables"
    ],
    "correctIndex": 1,
    "explanation": "Une fois les en-têtes envoyés au client, ils ne peuvent plus être modifiés. Appeler setHeader() après que les en-têtes ont été validés lève une erreur ERR_HTTP_HEADERS_SENT.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Lequel des éléments suivants est requis pour créer un serveur HTTPS avec le module https de Node.js mais n'est pas nécessaire pour un serveur http simple ?",
    "options": [
      "Un numéro de port d'écoute",
      "Un rappel d'écouteur de requêtes",
      "Un résolveur DNS configuré",
      "Un certificat TLS et une clé privée"
    ],
    "correctIndex": 3,
    "explanation": "https.createServer() accepte un objet d'options contenant key et cert (et éventuellement ca) utilisés pour établir la négociation TLS. Un serveur http simple n'a besoin d'aucun de ces identifiants.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Que contrôle l'option rejectUnauthorized dans les clients TLS et HTTPS de Node.js ?",
    "options": [
      "Si un certificat de serveur est vérifié par rapport à la liste des CA",
      "Si la connexion est fermée après une seule requête",
      "Si les recherches DNS sont mises en cache",
      "Si HTTP/2 est négocié"
    ],
    "correctIndex": 0,
    "explanation": "Lorsque rejectUnauthorized vaut true (la valeur par défaut), Node.js vérifie le certificat du serveur par rapport aux certificats CA fournis et interrompt la connexion en cas d'échec. Le définir à false désactive la vérification des certificats et devrait être évité en production.",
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
    "question": "Quel mécanisme basé sur les en-têtes HTTP/2 utilise-t-il pour remplacer la ligne de requête HTTP/1.1 ?",
    "options": [
      "Un jeton de requête binaire",
      "L'en-tête Connection seul",
      "Des pseudo-en-têtes tels que :method et :path",
      "L'encodage de transfert par morceaux"
    ],
    "correctIndex": 2,
    "explanation": "HTTP/2 supprime la ligne de requête textuelle et la représente avec des pseudo-en-têtes comme :method, :scheme, :authority et :path. Dans Node.js, ils apparaissent dans l'objet headers d'une requête de l'API de compatibilité avec des clés préfixées par deux-points.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Quelle fonctionnalité HTTP/2 permet à plusieurs messages de requête et de réponse d'être en vol simultanément sur une seule connexion TCP ?",
    "options": [
      "Le pipelining",
      "Uniquement la compression des en-têtes",
      "La conservation de la connexion",
      "Le multiplexage des flux"
    ],
    "correctIndex": 3,
    "explanation": "HTTP/2 multiplexe de nombreux flux bidirectionnels indépendants sur une seule connexion, de sorte qu'une réponse lente n'en bloque pas d'autres. Cela évite le blocage en tête de ligne dont souffrait le pipelining HTTP/1.1.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Quelle affirmation sur l'API globale fetch() dans Node.js moderne est correcte ?",
    "options": [
      "Elle retourne immédiatement un flux Node.js",
      "Elle retourne une Promise qui se résout avec un objet Response",
      "Elle ne prend en charge que HTTP, pas HTTPS",
      "Elle nécessite d'importer d'abord le module http2 expérimental"
    ],
    "correctIndex": 1,
    "explanation": "Node.js expose l'API Fetch WHATWG comme une fonction globale qui retourne une Promise se résolvant avec une Response. Elle fonctionne avec HTTP et HTTPS et repose sur l'implémentation undici.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/Fetch_API",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Quelle méthode obtient le corps JSON analysé d'une Response retournée par fetch() ?",
    "options": [
      "response.json()",
      "response.body()",
      "response.data()",
      "response.parse()"
    ],
    "correctIndex": 0,
    "explanation": "L'objet Response expose des méthodes de lecture du corps telles que json(), text() et arrayBuffer(), chacune retournant une Promise. Appeler response.json() se résout avec la valeur JSON analysée.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/Response",
    "topics": [
      "fetch",
      "promises"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quelle fonction du module dns de Node.js résout un nom d'hôte en adresses IP de façon asynchrone en utilisant le résolveur système par défaut ?",
    "options": [
      "dns.resolveSync()",
      "dns.getServers()",
      "dns.setServers()",
      "dns.lookup()"
    ],
    "correctIndex": 3,
    "explanation": "dns.lookup() utilise le service de noms du système d'exploitation, tel que /etc/hosts, pour résoudre un hôte en adresse et famille. En revanche, les fonctions dns.resolve*() effectuent toujours une véritable requête DNS.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Quelle fonction utiliser lorsque vous devez précisément interroger un type d'enregistrement DNS tel que MX ou TXT dans Node.js ?",
    "options": [
      "dns.lookup()",
      "dns.resolve() avec un type d'enregistrement",
      "dns.reverse()",
      "net.getAddresses()"
    ],
    "correctIndex": 1,
    "explanation": "dns.resolve(hostname, rrtype, callback) effectue une véritable requête DNS et prend en charge des types d'enregistrement tels que A, MX, TXT et NS. dns.lookup() ne retourne que des adresses et suit le comportement du résolveur du système d'exploitation.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quel module Node.js fournit une API de socket TCP asynchrone et la fonction net.createServer() ?",
    "options": [
      "dgram",
      "tls",
      "net",
      "http"
    ],
    "correctIndex": 2,
    "explanation": "Le module net expose net.Socket et net.createServer() pour la communication TCP brute et IPC locale. Le module dgram est destiné à UDP à la place.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Quel événement un net.Server émet-il lorsqu'un nouveau client TCP se connecte ?",
    "options": [
      "connection",
      "data",
      "message",
      "listening"
    ],
    "correctIndex": 0,
    "explanation": "Un net.Server émet \"connection\" avec un net.Socket lorsqu'un client se connecte, tandis que \"listening\" se déclenche lorsque le serveur commence à accepter des connexions. L'événement \"data\" appartient au socket individuel.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net",
      "streams"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Quelle méthode crée un nouveau serveur TLS dans le module tls de Node.js ?",
    "options": [
      "tls.connect()",
      "tls.createSecureContext()",
      "tls.createSocket()",
      "tls.createServer()"
    ],
    "correctIndex": 3,
    "explanation": "tls.createServer() crée un serveur qui accepte des connexions chiffrées à l'aide des identifiants fournis. tls.connect() est la fonction client correspondante.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Quelle classe Node.js fournit une analyse conforme aux standards des URL absolues et relatives avec des propriétés modifiables ?",
    "options": [
      "url.parse()",
      "new URL()",
      "querystring.parse()",
      "path.resolve()"
    ],
    "correctIndex": 1,
    "explanation": "La classe URL WHATWG disponible depuis le module url, et globalement, analyse et manipule les URL avec des propriétés modifiables. L'ancien url.parse() retourne un objet simple et est déprécié pour le nouveau code.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Quelle API est recommandée pour lire et écrire la chaîne de requête d'une URL dans Node.js moderne ?",
    "options": [
      "querystring.parse() uniquement",
      "path.query()",
      "URLSearchParams",
      "JSON.parse(location.query)"
    ],
    "correctIndex": 2,
    "explanation": "URLSearchParams fournit des méthodes get, set, append et d'itération pour les paramètres de requête et est disponible sur url.searchParams. L'ancien module querystring est conservé principalement pour la compatibilité ascendante.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Quel est le type de retour de querystring.stringify() dans le module querystring de Node.js ?",
    "options": [
      "Une chaîne de requête telle que \"a=1&b=2\"",
      "Un objet URL",
      "Une Map de clés vers des valeurs",
      "Un Buffer"
    ],
    "correctIndex": 0,
    "explanation": "querystring.stringify() sérialise un objet en une chaîne de requête encodée en URL sans point d'interrogation initial. Son homologue querystring.parse() convertit une telle chaîne en objet.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Quel en-tête HTTP indique la demande d'un client de mettre à niveau une connexion vers le protocole WebSocket ?",
    "options": [
      "Content-Type: application/json",
      "Transfer-Encoding: chunked",
      "Accept-Encoding: gzip",
      "Upgrade: websocket"
    ],
    "correctIndex": 3,
    "explanation": "Une négociation WebSocket commence par une requête HTTP portant les en-têtes Connection: Upgrade et Upgrade: websocket ainsi qu'une Sec-WebSocket-Key. Le serveur répond avec un code de statut 101 pour achever la mise à niveau.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/HTTP/Protocol_upgrade_mechanism",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Dans Node.js, quel événement sur un http.Server est émis lorsqu'un client demande une mise à niveau de protocole telle que WebSocket ?",
    "options": [
      "request",
      "upgrade",
      "connect",
      "socket"
    ],
    "correctIndex": 1,
    "explanation": "L'événement \"upgrade\" se déclenche avec la requête, le socket et le tampon head lorsqu'un en-tête Upgrade est présent. Des bibliothèques comme ws utilisent cet événement pour établir la connexion WebSocket, tandis que \"connect\" est destiné aux tunnels HTTP CONNECT.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Quelle pratique protège le mieux une application web Node.js contre le cross-site scripting (XSS) ?",
    "options": [
      "Désactiver tous les en-têtes HTTP",
      "Faire confiance à toute l'entrée utilisateur comme du HTML",
      "Échapper ou assainir la sortie non fiable avant le rendu",
      "Exécuter l'application en root"
    ],
    "correctIndex": 2,
    "explanation": "Le XSS se produit lorsque des données non fiables sont interprétées comme un script exécutable par le navigateur, la sortie doit donc être échappée ou assainie. Combiner cela avec une Content Security Policy réduit encore le risque.",
    "docUrl": "https://nodejs.org/learn/getting-started/security-best-practices",
    "topics": [
      "security"
    ]
  },
  {
    "id": 251,
    "type": "theoretical",
    "question": "Pourquoi les mots de passe doivent-ils être stockés à l'aide d'un hachage salé lent tel que bcrypt ou scrypt plutôt que d'un seul hachage SHA-256 ?",
    "options": [
      "Parce que les hachages salés lents résistent aux attaques par force brute et aux tables arc-en-ciel",
      "Parce que SHA-256 produit une sortie trop longue",
      "Parce que SHA-256 ne peut pas être calculé dans Node.js",
      "Parce que les sels rendent les hachages plus courts"
    ],
    "correctIndex": 0,
    "explanation": "Les sels garantissent que des mots de passe identiques produisent des hachages différents et défont les tables arc-en-ciel, tandis qu'un facteur de travail délibéré rend la devinette hors ligne coûteuse. Node.js fournit crypto.scrypt() et randomBytes() pour mettre cela en œuvre.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 252,
    "type": "theoretical",
    "question": "Quelle variable d'environnement est couramment utilisée dans Node.js pour choisir le mode d'exécution, tel que développement ou production ?",
    "options": [
      "PORT",
      "NODE_MODE",
      "APP_DEBUG",
      "NODE_ENV"
    ],
    "correctIndex": 3,
    "explanation": "Les frameworks et les outils vérifient process.env.NODE_ENV pour activer ou désactiver des comportements tels que les erreurs détaillées et la mise en cache. La définir à production est une étape courante du déploiement.",
    "docUrl": "https://nodejs.org/learn/getting-started/nodejs-the-difference-between-development-and-production",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 253,
    "type": "theoretical",
    "question": "Quelle méthode du processus Node.js termine immédiatement le processus avec un code de sortie donné ?",
    "options": [
      "process.abort()",
      "process.exit()",
      "process.kill()",
      "process.stop()"
    ],
    "correctIndex": 1,
    "explanation": "process.exit(code) termine immédiatement le processus, 0 indiquant le succès et une valeur non nulle indiquant l'échec. Comme il s'arrête immédiatement, le travail asynchrone en attente peut être interrompu.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "deployment",
      "process"
    ]
  },
  {
    "id": 254,
    "type": "theoretical",
    "question": "Quel code de statut HTTP une API Node.js doit-elle retourner lorsqu'une requête est syntaxiquement valide mais que la ressource demandée n'existe pas ?",
    "options": [
      "200",
      "301",
      "404",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "404 Not Found indique que le serveur a compris la requête mais n'a pas pu localiser la ressource. Un 500 signalerait plutôt une défaillance inattendue côté serveur.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/HTTP/Status",
    "topics": [
      "http"
    ]
  },
  {
    "id": 255,
    "type": "theoretical",
    "question": "Comment lire le corps d'une requête HTTP entrante dans un serveur Node.js ?",
    "options": [
      "En écoutant les événements \"data\" et \"end\" sur l'IncomingMessage",
      "En lisant directement request.body",
      "En appelant response.read()",
      "En utilisant console.input()"
    ],
    "correctIndex": 0,
    "explanation": "http.IncomingMessage est un flux lisible, vous accumulez donc les morceaux à partir de son événement \"data\" et finalisez dans l'événement \"end\". Il n'existe pas de propriété intégrée request.body.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "streams"
    ]
  },
  {
    "id": 256,
    "type": "theoretical",
    "question": "Quelle méthode de flux écrit des données dans un flux inscriptible et invoque un rappel lorsque le morceau est vidé ?",
    "options": [
      "stream.push()",
      "stream.read()",
      "stream.end() sans arguments",
      "stream.write()"
    ],
    "correctIndex": 3,
    "explanation": "writable.write(chunk, callback) met les données en file et appelle le rappel optionnel une fois le morceau traité. La contre-pression est signalée par le retour de false de write().",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 257,
    "type": "theoretical",
    "question": "Quelle affirmation sur Buffer de Node.js est correcte ?",
    "options": [
      "Les Buffers sont redimensionnables comme les tableaux",
      "Les instances Buffer sont une mémoire brute de taille fixe allouée hors du tas V8",
      "Les Buffers ne peuvent contenir que du texte UTF-8",
      "Les Buffers sont dépréciés au profit des chaînes pour les données binaires"
    ],
    "correctIndex": 1,
    "explanation": "Un Buffer est une séquence d'octets de longueur fixe adossée à une mémoire externe, idéale pour les données binaires. Sa taille est définie à l'allocation et ne peut pas être modifiée.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 258,
    "type": "theoretical",
    "question": "Quelle fonction fs lit un fichier entier en mémoire de façon asynchrone ?",
    "options": [
      "fs.readFileSync()",
      "fs.createReadStream()",
      "fs.readFile()",
      "fs.open()"
    ],
    "correctIndex": 2,
    "explanation": "fs.readFile() lit un fichier entier de façon asynchrone et livre le contenu à un rappel ou une Promise. Pour les très gros fichiers, un flux évite de tout charger en mémoire.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 259,
    "type": "theoretical",
    "question": "Quelle fonction du module path combine des segments de chemin en un chemin normalisé de manière multiplateforme ?",
    "options": [
      "path.join()",
      "path.basename()",
      "path.extname()",
      "path.relative()"
    ],
    "correctIndex": 0,
    "explanation": "path.join() concatène les segments avec le séparateur de la plateforme et résout les composants \".\" et \"..\". path.resolve() est similaire mais produit toujours un chemin absolu.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 260,
    "type": "theoretical",
    "question": "Quelle méthode EventEmitter enregistre un écouteur retiré après sa première invocation ?",
    "options": [
      "emitter.on()",
      "emitter.addListener()",
      "emitter.emit()",
      "emitter.once()"
    ],
    "correctIndex": 3,
    "explanation": "emitter.once() ajoute un écouteur unique que Node.js retire après l'émission unique de l'événement. emitter.on() maintient l'écouteur enregistré pour chaque émission.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 261,
    "type": "theoretical",
    "question": "Quelle phase de la boucle d'événements Node.js exécute les rappels planifiés par setImmediate() ?",
    "options": [
      "Phase timers",
      "Phase check",
      "Phase poll",
      "Phase des rappels de fermeture"
    ],
    "correctIndex": 1,
    "explanation": "Les rappels setImmediate() s'exécutent dans la phase check, qui survient après la phase poll. Les rappels de minuteurs s'exécutent dans la phase timers au début de chaque itération de boucle.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 262,
    "type": "theoretical",
    "question": "Quelle fonction de minuteur planifie un rappel à exécuter après au moins un délai précisé en millisecondes ?",
    "options": [
      "setImmediate()",
      "setInterval()",
      "setTimeout()",
      "process.nextTick()"
    ],
    "correctIndex": 2,
    "explanation": "setTimeout() exécute un rappel une fois après un délai minimal, et non à un moment exact garanti. setImmediate() s'exécute après les E/S, et setInterval() se répète.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 263,
    "type": "theoretical",
    "question": "Quelle propriété de l'objet process de Node.js contient les arguments de ligne de commande passés au script ?",
    "options": [
      "process.argv",
      "process.args",
      "process.params",
      "process.env"
    ],
    "correctIndex": 0,
    "explanation": "process.argv est un tableau dont le premier élément est l'exécutable Node.js, le deuxième le chemin du script, et le reste les arguments fournis par l'utilisateur.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 264,
    "type": "theoretical",
    "question": "Comment lire une variable d'environnement nommée API_TOKEN dans Node.js ?",
    "options": [
      "process.getenv('API_TOKEN')",
      "global.API_TOKEN",
      "process.config.API_TOKEN",
      "process.env.API_TOKEN"
    ],
    "correctIndex": 3,
    "explanation": "process.env expose l'environnement du processus comme un objet de chaînes, process.env.API_TOKEN retourne donc la valeur ou undefined. Validez toujours que les variables requises existent.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 265,
    "type": "theoretical",
    "question": "En CommonJS, quelle variable désigne l'objet dont les propriétés sont exportées depuis un module ?",
    "options": [
      "exports.default",
      "module.exports",
      "this.module",
      "global.exports"
    ],
    "correctIndex": 1,
    "explanation": "module.exports est l'objet retourné par require() pour un module. La variable exports est une référence abrégée au même objet tant qu'elle n'est pas réassignée.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs"
    ]
  },
  {
    "id": 266,
    "type": "theoretical",
    "question": "Quel mot-clé importe une liaison depuis un autre module ES dans Node.js ?",
    "options": [
      "require",
      "include",
      "import",
      "load"
    ],
    "correctIndex": 2,
    "explanation": "Les modules ES utilisent des déclarations d'import statiques, et Node.js les active via les fichiers .mjs ou \"type\": \"module\" dans package.json. require() appartient à CommonJS.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules"
    ]
  },
  {
    "id": 267,
    "type": "theoretical",
    "question": "Quel champ package.json indique à Node.js de traiter les fichiers .js comme des modules ES par défaut ?",
    "options": [
      "\"type\": \"module\"",
      "\"module\": true",
      "\"esm\": true",
      "\"format\": \"esm\""
    ],
    "correctIndex": 0,
    "explanation": "Le champ \"type\" défini à \"module\" fait charger les fichiers .js de ce paquet comme des modules ES ; son absence vaut CommonJS par défaut. L'extension .mjs signifie toujours ESM quel que soit ce champ.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "es-modules"
    ]
  },
  {
    "id": 268,
    "type": "theoretical",
    "question": "Quelle commande npm installe un paquet et l'enregistre dans la section dependencies de package.json ?",
    "options": [
      "npm install --save-dev <pkg>",
      "npm link <pkg>",
      "npm uninstall <pkg>",
      "npm install <pkg>"
    ],
    "correctIndex": 3,
    "explanation": "npm install ajoute un paquet aux dependencies par défaut ; le drapeau --save-dev le place plutôt dans devDependencies. Les paquets installés vivent dans node_modules.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 269,
    "type": "theoretical",
    "question": "Que fait le mot-clé await lorsqu'il est utilisé dans une fonction async ?",
    "options": [
      "Il bloque tout le processus Node.js jusqu'à ce que la promesse se règle",
      "Il met cette fonction async en pause jusqu'à ce que la promesse se règle sans bloquer la boucle d'événements",
      "Il convertit automatiquement un rappel en promesse",
      "Il annule la promesse si elle prend trop de temps"
    ],
    "correctIndex": 1,
    "explanation": "await suspend l'exécution de la fonction async englobante jusqu'à ce que la promesse attendue se règle, puis reprend avec sa valeur. Les autres travaux de boucle d'événements continuent pendant la suspension de la fonction.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 270,
    "type": "theoretical",
    "question": "Quelle méthode Promise retourne une promesse qui se résout lorsque toutes les promesses d'un itérable se sont résolues ?",
    "options": [
      "Promise.race()",
      "Promise.any()",
      "Promise.all()",
      "Promise.resolve()"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all() se résout avec un tableau de résultats lorsque chaque promesse d'entrée s'est remplie, et se rejette dès qu'une seule se rejette. Promise.any() se résout plutôt avec la première promesse remplie.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 271,
    "type": "theoretical",
    "question": "Comment attraper une exception levée de façon synchrone dans un bloc try en JavaScript ?",
    "options": [
      "Avec une clause catch",
      "Avec uniquement une clause finally",
      "Avec une instruction switch",
      "Avec un écouteur d'événements"
    ],
    "correctIndex": 0,
    "explanation": "Une instruction try...catch intercepte les erreurs synchrones et exécute le bloc catch avec la valeur levée. Le bloc finally optionnel s'exécute toujours ensuite pour le nettoyage.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 272,
    "type": "theoretical",
    "question": "Quelle API Node.js exécute JavaScript dans des threads parallèles tout en partageant une partie de la mémoire via SharedArrayBuffer ?",
    "options": [
      "child_process.fork()",
      "cluster",
      "module vm",
      "worker_threads"
    ],
    "correctIndex": 3,
    "explanation": "Le module worker_threads exécute du code dans des threads séparés au sein du même processus, permettant la communication par SharedArrayBuffer et MessageChannel. Les processus enfants ont plutôt une mémoire séparée.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 273,
    "type": "theoretical",
    "question": "Quel est l'objectif principal du module cluster de Node.js ?",
    "options": [
      "Diviser un seul fichier en plusieurs modules",
      "Créer des processus enfants qui partagent des ports de serveur et passent à l'échelle sur les cœurs CPU",
      "Compresser les réponses HTTP",
      "Gérer les dépendances npm"
    ],
    "correctIndex": 1,
    "explanation": "cluster permet à plusieurs processus Node.js de partager des ports d'écoute et de distribuer les connexions entrantes, généralement un worker par cœur CPU. Il utilise child_process.fork() en interne.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 274,
    "type": "theoretical",
    "question": "Quelle fonction child_process lance un nouveau processus avec une commande précise et vous donne des flux pour stdin, stdout et stderr ?",
    "options": [
      "child_process.execFileSync()",
      "child_process.execSync()",
      "child_process.spawn()",
      "child_process.fork() uniquement"
    ],
    "correctIndex": 2,
    "explanation": "spawn() lance une commande et retourne un ChildProcess dont stdout et stderr sont des flux lisibles. La famille exec() met la sortie en tampon et invoque un rappel à la sortie du processus.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 275,
    "type": "theoretical",
    "question": "Quel module intégré Node.js fournit un exécuteur de tests avec la commande node --test ?",
    "options": [
      "node:test",
      "assert",
      "node:bench",
      "node:check"
    ],
    "correctIndex": 0,
    "explanation": "Le module node:test, invoqué avec node --test, découvre et exécute les tests et rapporte les résultats via le protocole TAP. Il peut être utilisé aux côtés du module assert.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 276,
    "type": "theoretical",
    "question": "Que permet de faire le module vm de Node.js ?",
    "options": [
      "Créer des machines virtuelles du système d'exploitation",
      "Chiffrer les données au repos",
      "Planifier des tâches récurrentes",
      "Compiler et exécuter du code JavaScript dans des contextes V8 isolés"
    ],
    "correctIndex": 3,
    "explanation": "vm crée un contexte V8 avec ses propres globaux afin que le code puisse être compilé et exécuté en isolation. Ce n'est pas une frontière de sécurité et ne doit pas être utilisé pour exécuter du code non fiable en toute sécurité.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm",
      "security"
    ]
  },
  {
    "id": 277,
    "type": "theoretical",
    "question": "Quelle fonction du module util convertit un objet en chaîne utile pour le débogage ?",
    "options": [
      "util.format() uniquement",
      "util.inspect()",
      "util.promisify()",
      "util.callbackify()"
    ],
    "correctIndex": 1,
    "explanation": "util.inspect() retourne une représentation imprimable d'un objet, en honorant les crochets d'inspection personnalisés et les options de profondeur. C'est la fonction que console.log utilise en interne pour les objets.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 278,
    "type": "theoretical",
    "question": "Quelle fonction du module crypto génère des octets pseudo-aléatoires cryptographiquement forts dans Node.js ?",
    "options": [
      "crypto.createHash()",
      "crypto.createCipher()",
      "crypto.randomBytes()",
      "crypto.randomInt() uniquement"
    ],
    "correctIndex": 2,
    "explanation": "crypto.randomBytes(size) produit de façon asynchrone un Buffer d'octets aléatoires sûrs, adapté aux sels et aux jetons. Des variantes synchrones et par rappel sont également disponibles.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 279,
    "type": "theoretical",
    "question": "Quelle fonction perf_hooks retourne un horodatage haute résolution en millisecondes pour mesurer le temps écoulé ?",
    "options": [
      "performance.now()",
      "Date.now()",
      "process.uptime()",
      "performance.timeOrigin()"
    ],
    "correctIndex": 0,
    "explanation": "performance.now() retourne un horodatage monotone croissant à haute résolution, ce qui convient à la mesure des durées. Date.now() peut être affecté par les ajustements de l'horloge système.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 280,
    "type": "theoretical",
    "question": "Quelle fonctionnalité de diagnostic Node.js capture un instantané du tas JavaScript pour analyser les fuites de mémoire ?",
    "options": [
      "Le drapeau --heap-prof uniquement",
      "node --check",
      "process.memoryUsage() seul",
      "L'instantané du tas V8 produit par l'inspecteur ou heapdump"
    ],
    "correctIndex": 3,
    "explanation": "Les instantanés de tas enregistrent tous les objets et leurs références afin que vous puissiez les comparer et trouver la mémoire retenue. process.memoryUsage() ne rapporte que des statistiques récapitulatives.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "performance"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconsole.log(typeof require);\n```",
    "options": [
      "undefined",
      "function",
      "object",
      "Il lève une ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "En CommonJS, require est une fonction injectée dans chaque portée de module, typeof retourne donc la chaîne function. Dans un module ES, ce serait undefined.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconsole.log(typeof module, typeof exports);\n```",
    "options": [
      "object object",
      "undefined undefined",
      "function object",
      "object function"
    ],
    "correctIndex": 0,
    "explanation": "Chaque module CommonJS reçoit un objet module et un objet exports. Les deux sont des objets simples, typeof rapporte donc object pour chacun.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "globals"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log(globalThis === global);\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Il lève une ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "Node.js expose son objet global sous le nom global, et globalThis est le nom standard du même objet. La vérification d'égalité stricte vaut donc true.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconst x = 5;\nconsole.log(\"value:\", x, { a: 1 });\n```",
    "options": [
      "value: 5 { a: 1 }",
      "value: undefined { a: 1 }",
      "value: 5 [object Object]",
      "Uniquement value: 5"
    ],
    "correctIndex": 0,
    "explanation": "console.log joint tous les arguments avec des espaces et inspecte les objets avec util.inspect. L'objet littéral apparaît donc sous la forme { a: 1 }, et non [object Object].",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Quel flux reçoit la sortie de ce code ?\n\n```\nconsole.error(\"oops\");\n```",
    "options": [
      "stdout",
      "Aucun flux ; il retourne une Promise",
      "stdout et stderr",
      "stderr"
    ],
    "correctIndex": 3,
    "explanation": "console.error écrit vers process.stderr, tandis que console.log et console.info écrivent vers process.stdout. Cela rend les messages d'erreur séparables de la sortie normale du programme.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Un script app.js est exécuté avec node app.js alpha beta. Qu'affiche ceci ?\n\n```\nconsole.log(process.argv.slice(2).join(\",\"));\n```",
    "options": [
      "alpha,beta",
      "node,app.js,alpha,beta",
      "app.js,alpha,beta",
      "(chaîne vide)"
    ],
    "correctIndex": 0,
    "explanation": "process.argv commence par l'exécutable Node et le chemin du script. Les arguments utilisateur commencent à l'indice 2, les découper là laisse alpha et beta.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log(process.version.startsWith(\"v\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "Il lève une TypeError"
    ],
    "correctIndex": 2,
    "explanation": "process.version contient une chaîne de version semver préfixée d'un v minuscule, telle que v20.0.0. La vérification startsWith retourne donc true.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "globals"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Quel est l'ordre de sortie ?\n\n```\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");\n```",
    "options": [
      "A B C",
      "A C B",
      "B A C",
      "C A B"
    ],
    "correctIndex": 1,
    "explanation": "Les instructions synchrones s'exécutent immédiatement, A et C s'affichent donc en premier. Le rappel du minuteur est mis en file pour une phase ultérieure de la boucle d'événements, B s'affiche donc en dernier.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Depuis le module principal, quelle affirmation sur ce code est correcte ?\n\n```\nsetTimeout(() => console.log(\"timeout\"), 0);\nsetImmediate(() => console.log(\"immediate\"));\n```",
    "options": [
      "timeout s'affiche toujours en premier",
      "Aucun des rappels ne s'exécute jamais",
      "immediate s'affiche toujours en premier",
      "L'ordre peut varier d'une exécution à l'autre"
    ],
    "correctIndex": 3,
    "explanation": "Au niveau supérieur, un minuteur de 0 ms peut se déclencher dans la phase timers actuelle ou être reporté à l'itération suivante de la boucle. L'ordre relatif des deux rappels n'est donc pas déterministe.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Quel est l'ordre de sortie ?\n\n```\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "sync promise tick",
      "tick promise sync",
      "sync tick promise",
      "promise tick sync"
    ],
    "correctIndex": 2,
    "explanation": "Le code synchrone s'exécute en premier. Ensuite la file nextTick est vidée avant la file de microtâches des promesses, tick précède donc promise.",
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
    "question": "Quel est l'ordre de sortie ?\n\n```\nconsole.log(\"A\");\nnew Promise((resolve) => { console.log(\"B\"); resolve(); }).then(() => console.log(\"C\"));\nconsole.log(\"D\");\n```",
    "options": [
      "A B C D",
      "A D B C",
      "A D C B",
      "A B D C"
    ],
    "correctIndex": 3,
    "explanation": "Un exécuteur de promesse s'exécute de façon synchrone, B s'affiche donc pendant la construction. Le rappel then est une microtâche et s'exécute après l'affichage du D synchrone.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "event-loop"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nPromise.all([\n  Promise.reject(new Error(\"bad\")),\n  Promise.resolve(1)\n]).catch((e) => console.log(e.message));\n```",
    "options": [
      "bad",
      "1",
      "undefined",
      "Le rappel catch n'est jamais appelé"
    ],
    "correctIndex": 0,
    "explanation": "Promise.all se rejette dès qu'une promesse d'entrée se rejette, en utilisant cette raison de rejet. Le gestionnaire catch reçoit l'Error et affiche son message.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
    "topics": [
      "promises",
      "error-handling"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nPromise.allSettled([\n  Promise.resolve(1),\n  Promise.reject(\"x\")\n]).then((r) => console.log(r.map((v) => v.status).join(\",\")));\n```",
    "options": [
      "rejected",
      "fulfilled",
      "fulfilled,rejected",
      "Le rappel then n'est jamais appelé"
    ],
    "correctIndex": 2,
    "explanation": "Promise.allSettled se remplit toujours avec un tableau d'objets de résultats une fois chaque entrée réglée. Chaque objet a un statut fulfilled ou rejected dans l'ordre d'entrée.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nPromise.race([\n  new Promise((r) => setTimeout(() => r(\"slow\"), 50)),\n  Promise.resolve(\"fast\")\n]).then((v) => console.log(v));\n```",
    "options": [
      "slow",
      "undefined",
      "fast",
      "Il lève une Error"
    ],
    "correctIndex": 2,
    "explanation": "Promise.race se règle avec la première promesse d'entrée à se régler. La promesse déjà résolue gagne immédiatement, bien avant le déclenchement du minuteur de 50 ms.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
    "topics": [
      "promises",
      "timers"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nasync function f() { return 42; }\nconsole.log(f() instanceof Promise);\nf().then((v) => console.log(v));\n```",
    "options": [
      "true puis 42",
      "42 puis true",
      "false puis 42",
      "true puis undefined"
    ],
    "correctIndex": 0,
    "explanation": "Une fonction async retourne toujours une Promise, même lorsqu'elle retourne une valeur simple. Cette Promise se remplit avec 42, le rappel then affiche donc ensuite 42.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Quel est l'ordre de sortie ?\n\n```\nasync function f() {\n  console.log(\"A\");\n  await null;\n  console.log(\"B\");\n}\nf();\nconsole.log(\"C\");\n```",
    "options": [
      "A B C",
      "C A B",
      "B A C",
      "A C B"
    ],
    "correctIndex": 3,
    "explanation": "La fonction async s'exécute de façon synchrone jusqu'à await, A s'affiche donc en premier. Attendre même une valeur non-promesse suspend le reste comme une microtâche, laissant C s'afficher avant B.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "event-loop"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Quel est l'ordre de sortie ?\n\n```\nasync function a() { console.log(\"a1\"); await Promise.resolve(); console.log(\"a2\"); }\nasync function b() { console.log(\"b\"); }\na();\nb();\n```",
    "options": [
      "a1 a2 b",
      "b a1 a2",
      "a1 puis b ; a2 ne s'exécute jamais",
      "a1 b a2"
    ],
    "correctIndex": 3,
    "explanation": "Appeler a l'exécute jusqu'à await et affiche a1. Le contrôle retourne à l'appelant, b s'exécute donc ensuite, et la microtâche reprise de a2 s'affiche en dernier.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/await",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nasync function f() { throw new Error(\"boom\"); }\nf().catch((e) => console.log(e.message));\n```",
    "options": [
      "Uncaught Error: boom",
      "undefined",
      "Le rappel catch n'est jamais appelé",
      "boom"
    ],
    "correctIndex": 3,
    "explanation": "Un throw dans une fonction async devient une Promise rejetée plutôt qu'une exception synchrone. Le gestionnaire catch reçoit l'Error et affiche son message.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Quel est l'ordre de sortie ?\n\n```\ntry {\n  throw new Error(\"stop\");\n} catch (err) {\n  console.log(err.message);\n} finally {\n  console.log(\"done\");\n}\n```",
    "options": [
      "stop puis done",
      "done puis stop",
      "stop uniquement",
      "Uncaught Error: stop"
    ],
    "correctIndex": 0,
    "explanation": "L'Error attrapée expose son message via err.message, stop s'affiche donc en premier. Le bloc finally s'exécute toujours ensuite, affichant done.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce script s'exécute ?\n\n```\ntry {\n  setTimeout(() => { throw new Error(\"late\"); }, 0);\n} catch (err) {\n  console.log(\"caught\");\n}\n```",
    "options": [
      "Il affiche caught",
      "Il n'affiche rien et se termine proprement",
      "Le throw est silencieusement ignoré",
      "Une Error non attrapée : late termine le processus"
    ],
    "correctIndex": 3,
    "explanation": "Le bloc try ne couvre que la planification du minuteur, pas l'exécution de son rappel. Le throw ultérieur échappe à la pile d'appels et devient une exception non attrapée.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "timers"
    ]
  },
  {
    "id": 301,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nfunction load(cb) { cb(new Error(\"fail\")); }\nload((err, data) => console.log(err ? err.message : data));\n```",
    "options": [
      "undefined",
      "fail",
      "null",
      "Il lève une TypeError"
    ],
    "correctIndex": 1,
    "explanation": "C'est la convention de rappel error-first : le premier argument est une Error lorsqu'un échec s'est produit. Comme err est truthy, l'opérateur ternaire affiche err.message.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "error-handling"
    ]
  },
  {
    "id": 302,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconst r = [1, 2, 3].forEach((n) => n * 2);\nconsole.log(r);\n```",
    "options": [
      "[ 2, 4, 6 ]",
      "[ 1, 2, 3 ]",
      "undefined",
      "Il lève une TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Array.prototype.forEach invoque le rappel pour chaque élément mais retourne délibérément undefined. Les valeurs doublées sont calculées puis jetées.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 303,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log([1, 2, 3].map((n) => n * 2));\n```",
    "options": [
      "[ 2, 4, 6 ]",
      "[ 1, 2, 3 ]",
      "6",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Array.prototype.map construit un nouveau tableau à partir des valeurs retournées par le rappel. Chaque élément est doublé tandis que le tableau d'origine reste inchangé.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 304,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log([0, 1, false, 2, \"\", 3].filter(Boolean));\n```",
    "options": [
      "[ 0, 1, false, 2, 3 ]",
      "[ 1, 2, 3 ]",
      "[ 0, false, \"\" ]",
      "[]"
    ],
    "correctIndex": 1,
    "explanation": "filter ne conserve que les éléments pour lesquels le rappel retourne une valeur truthy. Utiliser Boolean comme rappel retire 0, false et la chaîne vide.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 305,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log([1, 2, 3].reduce((sum, n) => sum + n, 10));\n```",
    "options": [
      "6",
      "16",
      "13",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Le deuxième argument de reduce est la valeur initiale de l'accumulateur. Partir de 10 et ajouter 1, 2 et 3 produit 16.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 306,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log(f());\nfunction f() { return \"ok\"; }\n```",
    "options": [
      "ok",
      "undefined",
      "Il lève une ReferenceError",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "Les déclarations de fonction sont hissées avec leur implémentation, f est donc appelable avant sa définition textuelle. L'appeler retourne la chaîne ok.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Functions",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 307,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce script s'exécute ?\n\n```\nconsole.log(typeof x);\nlet x = 1;\n```",
    "options": [
      "undefined",
      "number",
      "\"undefined\"",
      "ReferenceError: Cannot access x before initialization"
    ],
    "correctIndex": 3,
    "explanation": "Une liaison let est hissée mais reste dans la zone morte temporelle jusqu'à l'exécution de sa déclaration. Même typeof lève une ReferenceError lorsqu'on touche une telle liaison.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/let",
    "topics": [
      "javascript-fundamentals",
      "error-handling"
    ]
  },
  {
    "id": 308,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log(x);\nvar x = 1;\n```",
    "options": [
      "1",
      "undefined",
      "null",
      "Il lève une ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "Les déclarations var sont hissées et initialisées à undefined. L'affectation à 1 se produit uniquement lorsque cette ligne ultérieure s'exécute.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/var",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 309,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log(\"5\" == 5, \"5\" === 5);\n```",
    "options": [
      "false false",
      "true true",
      "false true",
      "true false"
    ],
    "correctIndex": 3,
    "explanation": "L'égalité lâche convertit la chaîne en nombre, la première comparaison vaut donc true. L'égalité stricte compare les types sans conversion, la deuxième vaut donc false.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Equality",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 310,
    "type": "practical",
    "question": "Exécuté avec NODE_ENV=test, qu'affiche ceci ?\n\n```\nconsole.log(process.env.NODE_ENV ?? \"unset\");\n```",
    "options": [
      "unset",
      "undefined",
      "Il lève une TypeError",
      "test"
    ],
    "correctIndex": 3,
    "explanation": "Les variables d'environnement sont exposées comme propriétés chaîne sur process.env. Comme NODE_ENV est défini à test, l'opérateur de coalescence nulle conserve cette valeur.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 311,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log(JSON.stringify({ a: 1, b: undefined, c: () => 2 }));\n```",
    "options": [
      "{\"a\":1}",
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify omet les propriétés d'objet dont la valeur est undefined ou une fonction. Seule la propriété numérique a survit dans le texte JSON.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 312,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\ntry { JSON.parse(\"{bad}\"); } catch (e) { console.log(e.name); }\n```",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "Rien n'est affiché"
    ],
    "correctIndex": 1,
    "explanation": "Un JSON malformé fait lever une SyntaxError à JSON.parse. Le bloc catch l'intercepte et affiche le nom de l'erreur.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
    "topics": [
      "json",
      "error-handling"
    ]
  },
  {
    "id": 313,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconst b = Buffer.from([0xC3, 0xA9]);\nconsole.log(b.length, b.toString(\"utf8\").length);\n```",
    "options": [
      "2 2",
      "1 1",
      "1 2",
      "2 1"
    ],
    "correctIndex": 3,
    "explanation": "Buffer.length compte les octets, le tampon de deux octets a donc une longueur de 2. Le décoder en UTF-8 produit un seul caractère, la longueur de chaîne vaut donc 1.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 314,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.log(Buffer.concat([Buffer.from(\"a\"), Buffer.from(\"b\")]).toString());\n```",
    "options": [
      "a b",
      "97,98",
      "ab",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Buffer.concat fusionne les deux tampons d'un octet en un tampon de deux octets. Appeler toString sans encodage utilise UTF-8 et produit le texte ab.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 315,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst path = require(\"path\");\nconsole.log(path.basename(\"/a/b/c.txt\"));\n```",
    "options": [
      "/a/b/c.txt",
      "c.txt",
      "c",
      "/a/b"
    ],
    "correctIndex": 1,
    "explanation": "path.basename retourne la dernière partie d'un chemin. Pour cette entrée, c'est le nom de fichier c.txt, extension incluse.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path",
      "commonjs"
    ]
  },
  {
    "id": 316,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst path = require(\"path\");\nconsole.log(path.posix.join(\"/a\", \"b\", \"..\", \"c\"));\n```",
    "options": [
      "/a/b/../c",
      "/a/b/c",
      "a/c",
      "/a/c"
    ],
    "correctIndex": 3,
    "explanation": "path.posix.join concatène les segments et résout les segments point selon les règles POSIX. La paire b et .. s'annule, laissant /a/c.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 317,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconst u = new URL(\"https://example.com/p?q=1\");\nconsole.log(u.hostname, u.searchParams.get(\"q\"));\n```",
    "options": [
      "example.com 1",
      "example.com/p ?q=1",
      "https://example.com q=1",
      "example.com null"
    ],
    "correctIndex": 0,
    "explanation": "L'objet URL expose hostname sans le schéma ni le chemin. searchParams.get retourne la valeur décodée du paramètre de requête nommé.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 318,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst qs = require(\"querystring\");\nconsole.log(qs.parse(\"a=1&b=2\").b);\n```",
    "options": [
      "undefined",
      "1",
      "2",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "querystring.parse transforme le texte de requête en un objet de valeurs chaînes. La clé b correspond à la chaîne 2.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 319,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => console.log(\"first\"));\ne.on(\"go\", () => console.log(\"always\"));\ne.emit(\"go\"); e.emit(\"go\");\n```",
    "options": [
      "first always, puis always",
      "always, puis always",
      "first always, puis first always",
      "Rien n'est affiché"
    ],
    "correctIndex": 0,
    "explanation": "Les écouteurs se déclenchent dans l'ordre d'enregistrement, la première émission affiche donc first puis always. Un écouteur once est retiré après son premier appel, ne laissant que always pour la deuxième émission.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 320,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.on(\"x\", () => {});\nconsole.log(e.emit(\"x\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Il lève une Error"
    ],
    "correctIndex": 1,
    "explanation": "emit retourne true lorsqu'au moins un écouteur a traité l'événement et false sinon. Ici un écouteur est enregistré, le résultat vaut donc true.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 321,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst os = require(\"os\");\nconsole.log(os.platform().length > 0, typeof os.freemem());\n```",
    "options": [
      "false string",
      "true string",
      "false number",
      "true number"
    ],
    "correctIndex": 3,
    "explanation": "os.platform retourne une chaîne d'identifiant de plateforme non vide sur chaque système pris en charge. os.freemem retourne la mémoire disponible sous forme de nombre d'octets.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 322,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst util = require(\"util\");\nconsole.log(util.format(\"%s:%d\", \"a\", 5));\n```",
    "options": [
      "%s:%d",
      "a:5",
      "a:%d",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "util.format remplace %s par une chaîne et %d par un nombre. La chaîne formatée résultante est a:5.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 323,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst assert = require(\"assert\");\ntry { assert.strictEqual(\"1\", 1); console.log(\"ok\"); }\ncatch (e) { console.log(e.code); }\n```",
    "options": [
      "ok",
      "ERR_ASSERTION",
      "TypeError",
      "Rien n'est affiché"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual compare avec Object.is, la chaîne et le nombre ne sont donc pas égaux. L'AssertionError levée porte le code ERR_ASSERTION.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 324,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst crypto = require(\"crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"abc\").digest(\"hex\").length);\n```",
    "options": [
      "32",
      "40",
      "128",
      "64"
    ],
    "correctIndex": 3,
    "explanation": "Une empreinte SHA-256 fait 32 octets, et l'encodage hexadécimal utilise deux caractères par octet. La longueur de la chaîne résultante vaut donc 64.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 325,
    "type": "practical",
    "question": "Dans un module CommonJS, qu'affiche ceci ?\n\n```\nconst fs = require(\"fs\");\nconst data = fs.readFileSync(__filename, \"utf8\");\nconsole.log(typeof data);\n```",
    "options": [
      "object",
      "string",
      "buffer",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Lorsqu'un encodage est fourni, readFileSync décode le contenu du fichier en chaîne JavaScript au lieu de retourner un Buffer. La vérification typeof rapporte string.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "commonjs"
    ]
  },
  {
    "id": 326,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 10);\nclearTimeout(id);\nconsole.log(\"done\");\n```",
    "options": [
      "never puis done",
      "done puis never",
      "Rien n'est affiché",
      "done"
    ],
    "correctIndex": 3,
    "explanation": "clearTimeout annule le minuteur en attente avant qu'il puisse se déclencher. Seul le console.log synchrone s'exécute, affichant done.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 327,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nlet n = 0;\nconst id = setInterval(() => {\n  console.log(++n);\n  if (n === 2) clearInterval(id);\n}, 1);\n```",
    "options": [
      "1 uniquement",
      "1 puis 2",
      "1 puis 2 puis 3",
      "Rien n'est affiché"
    ],
    "correctIndex": 1,
    "explanation": "Chaque tick incrémente et affiche n. Lorsque le compteur atteint 2, l'intervalle est annulé depuis son propre rappel, aucun troisième tick ne se produit donc.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "callbacks"
    ]
  },
  {
    "id": 328,
    "type": "practical",
    "question": "Quel est l'ordre de sortie ?\n\n```\nsetImmediate(() => console.log(\"immediate\"));\nprocess.nextTick(() => console.log(\"tick\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "sync immediate tick",
      "tick sync immediate",
      "immediate tick sync",
      "sync tick immediate"
    ],
    "correctIndex": 3,
    "explanation": "Le code synchrone se termine toujours en premier. Les rappels nextTick s'exécutent avant la poursuite de la boucle d'événements, tandis que setImmediate est traité dans la phase check ultérieure.",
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
    "question": "Quel code de sortie ce script produit-il ?\n\n```\nprocess.exitCode = 3;\nconsole.log(\"bye\");\n```",
    "options": [
      "3",
      "0",
      "1",
      "Il se termine immédiatement avant l'affichage"
    ],
    "correctIndex": 0,
    "explanation": "Définir process.exitCode enregistre le code que Node utilisera lorsque la boucle d'événements se videra. Cela ne termine pas immédiatement, bye s'affiche donc toujours avant la fin du processus avec le code 3.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 330,
    "type": "practical",
    "question": "Qu'affiche ceci ?\n\n```\nconsole.count(\"x\");\nconsole.count(\"x\");\n```",
    "options": [
      "x: 1 puis x: 2",
      "x: 1 puis x: 1",
      "x: 2 puis x: 1",
      "Rien n'est affiché"
    ],
    "correctIndex": 0,
    "explanation": "console.count maintient un compteur par étiquette et affiche le total actuel à chaque appel. L'étiquette partagée x produit donc les comptes 1 puis 2.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 331,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"x.txt\", \"Hi\");\nconsole.log(fs.readFileSync(\"x.txt\", \"utf8\"));\n```",
    "options": [
      "Hi",
      "x.txt",
      "<Buffer 48 69>",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "writeFileSync stocke la chaîne Hi dans x.txt. readFileSync avec l'encodage utf8 retourne une chaîne JavaScript, console.log affiche donc Hi.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs",
      "encoding"
    ]
  },
  {
    "id": 332,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"a.txt\", \"12345\");\nconst s = fs.statSync(\"a.txt\");\nconsole.log(s.isFile(), s.size);\n```",
    "options": [
      "false 5",
      "true 5",
      "true 0",
      "undefined 5"
    ],
    "correctIndex": 1,
    "explanation": "stats.isFile() vaut true pour un fichier ordinaire. Le fichier contient cinq caractères d'un octet, stats.size vaut donc 5.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 333,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst fs = require(\"node:fs\");\nfs.mkdirSync(\"sub\", { recursive: true });\nfs.writeFileSync(\"sub/a.txt\", \"x\");\nconsole.log(fs.readdirSync(\"sub\").includes(\"a.txt\"));\n```",
    "options": [
      "false",
      "undefined",
      "true",
      "sub/a.txt"
    ],
    "correctIndex": 2,
    "explanation": "mkdirSync crée le répertoire et writeFileSync crée a.txt à l'intérieur. readdirSync retourne un tableau de noms d'entrées, includes retourne donc true.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 334,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.join(\"/a\", \"b/\", \"../c\", \"d.txt\"));\n```",
    "options": [
      "/a/b/c/d.txt",
      "/a/b/../c/d.txt",
      "/a/c/../d.txt",
      "/a/c/d.txt"
    ],
    "correctIndex": 3,
    "explanation": "path.posix.join combine les segments et les normalise. Le segment b/ est suivi de ../c, qui annule b et laisse /a/c/d.txt.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 335,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst path = require(\"node:path\");\nconst p = \"/data/report.tar.gz\";\nconsole.log(path.posix.basename(p, \".gz\"), path.posix.extname(p));\n```",
    "options": [
      "report.tar .gz",
      "report.gz .tar",
      "report.tar.gz .gz",
      "report .gz"
    ],
    "correctIndex": 0,
    "explanation": "basename avec un suffixe supprime exactement ce suffixe du dernier segment du chemin. extname renvoie la dernière extension, à savoir .gz.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 336,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.resolve(\"/a/b\", \"../c\", \"./d\"));\n```",
    "options": [
      "/a/b/c/d",
      "/a/c/d",
      "/a/b/../c/d",
      "c/d"
    ],
    "correctIndex": 1,
    "explanation": "resolve traite les segments de droite à gauche jusqu'à obtenir un chemin absolu. En partant de /a/b, ../c donne /a/c et ./d donne /a/c/d.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 337,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après la modification du fichier ?\n\n```\nconst fs = require(\"node:fs\");\nfs.writeFileSync(\"poll.txt\", \"a\");\nfs.watchFile(\"poll.txt\", { interval: 50 }, (curr, prev) => {\n  console.log(curr.size > prev.size);\n  fs.unwatchFile(\"poll.txt\");\n});\nsetTimeout(() => fs.writeFileSync(\"poll.txt\", \"ab\"), 20);\n```",
    "options": [
      "false",
      "undefined",
      "NaN",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "watchFile surveille les statistiques du fichier par sondage et appelle l'écouteur avec les objets stat courant et précédent. La deuxième écriture fait passer la taille de 1 à 2, la comparaison vaut donc true.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 338,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst b = Buffer.from(\"A\", \"utf8\");\nconsole.log(b.length, b.toString(\"hex\"), b[0]);\n```",
    "options": [
      "1 41 41",
      "1 65 41",
      "1 41 65",
      "2 41 65"
    ],
    "correctIndex": 2,
    "explanation": "L'encodage UTF-8 de A occupe un octet, 41 en hexadécimal et 65 en décimal. L'indexation d'un Buffer renvoie la valeur de l'octet sous forme de nombre.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 339,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst b = Buffer.alloc(3, 7);\nconsole.log(b.length, b.toString(\"hex\"));\n```",
    "options": [
      "3 070707",
      "3 000000",
      "7 070707",
      "3 777"
    ],
    "correctIndex": 0,
    "explanation": "Buffer.alloc alloue trois octets et remplit chacun avec 7. La sortie hexadécimale affiche chaque octet sous la forme 07, ce qui donne 070707.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 340,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst a = Buffer.from([1, 2]);\nconst b = Buffer.from([3]);\nconsole.log(Buffer.concat([a, b]).toString(\"hex\"));\n```",
    "options": [
      "0102",
      "010203",
      "030201",
      "10203"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.concat concatène les buffers dans l'ordre du tableau. Les octets résultants sont 1, 2 et 3, affichés sous la forme hexadécimale 010203.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 341,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst b = Buffer.from(\"abcd\");\nconst s = b.subarray(1, 3);\ns[0] = 90;\nconsole.log(b.toString(\"hex\"), s.toString());\n```",
    "options": [
      "61626364 Zc",
      "615a6364 Zd",
      "61626364 Zd",
      "615a6364 Zc"
    ],
    "correctIndex": 3,
    "explanation": "Un subarray partage la même mémoire que le buffer d'origine. L'écriture de l'octet 90 remplace b[1] par Z : l'hexadécimal d'origine devient 615a6364 et la vue se lit Zc.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 342,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst b = Buffer.from(\"Tg==\", \"base64\");\nconsole.log(b.toString(), b.length);\n```",
    "options": [
      "N 1",
      "Tg== 4",
      "N 2",
      "null 1"
    ],
    "correctIndex": 0,
    "explanation": "La valeur base64 Tg== se décode en un seul octet représentant N. La longueur du buffer est donc 1 et la conversion utf8 affiche N.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 343,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(Buffer.from(\"a\").compare(Buffer.from(\"b\")));\n```",
    "options": [
      "0",
      "-1",
      "1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Buffer.compare renvoie -1 lorsque le premier buffer précède le second dans l'ordre. L'octet de a est inférieur à celui de b.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 344,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst b = Buffer.from(\"abcabc\");\nconsole.log(b.indexOf(\"bc\"), b.lastIndexOf(\"bc\"));\n```",
    "options": [
      "1 1",
      "0 4",
      "1 4",
      "2 4"
    ],
    "correctIndex": 2,
    "explanation": "indexOf trouve la première occurrence de bc à l'offset 1 octet. lastIndexOf trouve la dernière occurrence à l'offset 4 octets.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 345,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst b = Buffer.alloc(4);\nconst n = b.write(\"ABC\", 1, \"utf8\");\nconsole.log(n, b.toString(\"hex\"));\n```",
    "options": [
      "3 41424300",
      "4 01414243",
      "3 414243",
      "3 00414243"
    ],
    "correctIndex": 3,
    "explanation": "write commence à l'offset 1 et écrit trois octets, il renvoie donc 3. Le premier octet reste à zéro, ce qui donne 00414243.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 346,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst s = String.fromCharCode(233);\nconst e = new TextEncoder();\nconsole.log(e.encode(s).length);\n```",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "TextEncoder encode toujours le texte en UTF-8. Le caractère 233 nécessite deux octets UTF-8, le tableau encodé a donc une longueur de 2.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 347,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(btoa(\"hi\"), atob(\"aGk=\"));\n```",
    "options": [
      "aGk= aGk=",
      "aGk= hi",
      "hi aGk=",
      "hi hi"
    ],
    "correctIndex": 1,
    "explanation": "btoa encode une chaîne binaire en base64, ce qui donne aGk= pour hi. atob décode cette chaîne base64 et redonne hi.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Character_encoding",
    "topics": [
      "encoding"
    ]
  },
  {
    "id": 348,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst b = Buffer.from(String.fromCharCode(233), \"utf8\");\nconsole.log(b.length, b.toString(\"hex\"));\n```",
    "options": [
      "1 e9",
      "1 c3a9",
      "2 c3a9",
      "2 e9"
    ],
    "correctIndex": 2,
    "explanation": "L'UTF-8 encode le caractère 233 en deux octets c3 a9. La longueur du buffer est 2 et sa représentation hexadécimale est c3a9.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 349,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst d = new TextDecoder();\nconsole.log(d.decode(new Uint8Array([0xc3, 0xa9])).length);\n```",
    "options": [
      "0",
      "2",
      "c3a9",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "TextDecoder transforme la paire d'octets UTF-8 c3 a9 en un seul caractère JavaScript. La chaîne résultante a une longueur de 1.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 350,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après la fin du flux ?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst s = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\ns.on(\"data\", c => out += c);\ns.on(\"end\", () => console.log(out));\n```",
    "options": [
      "ab",
      "a",
      "ba",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Readable.from émet chaque élément de l'itérable dans l'ordre. Le gestionnaire data ajoute les deux blocs, et le gestionnaire end affiche ab.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { Writable } = require(\"node:stream\");\nlet out = \"\";\nconst w = new Writable({ write(c, e, cb) { out += c; cb(); } });\nw.end(\"x\");\nw.on(\"finish\", () => console.log(out));\n```",
    "options": [
      "undefined",
      "x",
      "TypeError",
      "cb"
    ],
    "correctIndex": 1,
    "explanation": "finish se déclenche après l'appel à end et une fois toutes les écritures vidées. L'implémentation de write ajoute x à out avant cet événement.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { Readable, Transform } = require(\"node:stream\");\nconst up = new Transform({ transform(c, e, cb) { cb(null, c.toString().toUpperCase()); } });\nReadable.from([\"hi\"]).pipe(up).on(\"data\", c => console.log(c.toString()));\n```",
    "options": [
      "hi",
      "Hi",
      "undefined",
      "HI"
    ],
    "correctIndex": 3,
    "explanation": "La transformation convertit chaque bloc entrant en chaîne en majuscules. En y connectant le flux lisible, l'événement data reçoit HI.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst o = { a: 1, b: undefined, c: () => 2 };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":1}",
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify omet les propriétés d'objet dont la valeur est undefined ou une fonction. Seule a subsiste dans la sortie JSON.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst o = { a: 1, b: 2 };\nconsole.log(JSON.stringify(o, [\"b\"]));\n```",
    "options": [
      "{\"a\":1,\"b\":2}",
      "{\"b\":2}",
      "[\"b\"]",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "Un tableau replacer agit comme une liste blanche de noms de propriétés. Seule b est incluse dans le JSON sérialisé.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst j = JSON.stringify({ n: 2, m: 3 });\nconsole.log(JSON.parse(j, (k, v) => k === \"n\" ? v * 10 : v).n);\n```",
    "options": [
      "2",
      "3",
      "20",
      "30"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse appelle le reviver pour chaque clé. Lorsque la clé est n, la valeur 2 est multipliée par 10, la propriété finale vaut donc 20.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst o = { b: 1, a: 2 };\nconsole.log(JSON.stringify(o));\n```",
    "options": [
      "{\"a\":2,\"b\":1}",
      "{\"b\":1}",
      "undefined",
      "{\"b\":1,\"a\":2}"
    ],
    "correctIndex": 3,
    "explanation": "Les clés chaîne qui ne ressemblent pas à des entiers sont sérialisées dans l'ordre d'insertion. Comme b a été insérée en premier, elle apparaît avant a.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(JSON.stringify([[1, 2], [3]]));\n```",
    "options": [
      "[[1,2],[3]]",
      "[1,2,3]",
      "[[1, 2], [3]]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify conserve les tableaux imbriqués et n'ajoute pas d'espaces par défaut. La sortie est le tableau compact [[1,2],[3]].",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Que se passe-t-il ?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.strictEqual(1, \"1\");\nconsole.log(\"ok\");\n```",
    "options": [
      "Il affiche ok",
      "Il lève une AssertionError parce que les valeurs ne sont pas strictement égales",
      "Il lève une TypeError",
      "Il convertit silencieusement la chaîne en 1"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual utilise Object.is, le nombre 1 et la chaîne 1 sont donc différents. L'assertion échoue avant l'exécution de console.log.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Que se passe-t-il ?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.deepStrictEqual({ a: 1 }, { a: \"1\" });\n```",
    "options": [
      "Elle réussit parce que les deux objets ont la clé a",
      "Elle lève une SyntaxError",
      "Elle lève une AssertionError parce que les valeurs imbriquées diffèrent en type",
      "Elle renvoie false"
    ],
    "correctIndex": 2,
    "explanation": "deepStrictEqual compare les propriétés propres énumérables et leurs types. Les valeurs 1 et \"1\" ne sont pas strictement égales, l'assertion lève donc une erreur.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.throws(() => JSON.parse(\"nope\"), SyntaxError);\nconsole.log(\"passed\");\n```",
    "options": [
      "SyntaxError",
      "nope",
      "nothing",
      "passed"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse(\"nope\") lève une SyntaxError. assert.throws vérifie ce type d'erreur, l'exécution continue et passed est affiché.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "json"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.match(\"abc123\", /\\d+$/);\nconsole.log(\"yes\");\n```",
    "options": [
      "yes",
      "abc123",
      "false",
      "no"
    ],
    "correctIndex": 0,
    "explanation": "L'expression régulière vérifie que la chaîne se termine par des chiffres. Elle correspond à 123, assert.match réussit donc et yes est affiché.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.rejects(Promise.reject(new Error(\"x\")), /x/).then(() => console.log(\"done\"));\n```",
    "options": [
      "x",
      "done",
      "Error: x",
      "nothing"
    ],
    "correctIndex": 1,
    "explanation": "assert.rejects renvoie une promesse qui se réalise lorsque la promesse fournie rejette avec une erreur correspondante. Le callback then affiche ensuite done.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "promises"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Que se passe-t-il ?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.ok(0, \"zero\");\nconsole.log(\"end\");\n```",
    "options": [
      "Il affiche end",
      "Il affiche zero",
      "Il lève une AssertionError avec le message zero",
      "Il renvoie false"
    ],
    "correctIndex": 2,
    "explanation": "assert.ok lève une erreur lorsque sa valeur est falsy. La valeur 0 est falsy, une AssertionError portant le message fourni est donc levée.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(\"%s %d\", \"n\", 5);\n```",
    "options": [
      "n 5",
      "%s %d",
      "n %d",
      "5 n"
    ],
    "correctIndex": 0,
    "explanation": "console.log prend en charge les spécificateurs de format de type printf. %s formate l'argument chaîne et %d formate l'argument numérique.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nprocess.env.NODE_ENV = \"test\";\nconsole.log(process.env.NODE_ENV);\n```",
    "options": [
      "undefined",
      "test",
      "null",
      "NODE_ENV"
    ],
    "correctIndex": 1,
    "explanation": "process.env expose les variables d'environnement sous forme de chaînes et accepte de nouvelles valeurs. La valeur affectée test est relue et affichée.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(process.version[0]);\n```",
    "options": [
      "node",
      "v",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "process.version est une chaîne de version comme v20.0.0. L'index 0 est donc la lettre v.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "globals"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nlet x = 0;\nconst t = setTimeout(() => x++, 0);\nclearTimeout(t);\nsetTimeout(() => console.log(x), 10);\n```",
    "options": [
      "1",
      "5",
      "undefined",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "clearTimeout empêche l'exécution du premier callback du timer. Le timer ultérieur affiche la valeur d'origine 0.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nprocess.nextTick(() => console.log(\"C\"));\n```",
    "options": [
      "A C B",
      "A B C",
      "C A B",
      "B A C"
    ],
    "correctIndex": 0,
    "explanation": "Le log synchrone s'exécute en premier. Node vide la file nextTick avant la file de microtâches des promesses, C est donc affiché avant B.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "process"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nPromise.resolve(1).then(v => v + 1).then(console.log);\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "Promise"
    ],
    "correctIndex": 1,
    "explanation": "Le premier then reçoit 1 et renvoie 2. Le then enchaîné reçoit cette valeur résolue et affiche 2.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nasync function f() { return await Promise.resolve(3); }\nf().then(v => console.log(v));\n```",
    "options": [
      "undefined",
      "Promise",
      "3",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "Une fonction async renvoie une promesse résolue avec sa valeur de retour. L'attente d'une promesse déjà résolue donne 3, que le gestionnaire then affiche.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { EventEmitter } = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"go\", v => console.log(v));\ne.emit(\"go\", 7);\n```",
    "options": [
      "undefined",
      "go",
      "0",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "emit appelle les écouteurs de façon synchrone et leur transmet des arguments supplémentaires. L'écouteur reçoit 7 et l'affiche.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ a: 1 }));\n```",
    "options": [
      "{ a: 1 }",
      "{ \"a\": 1 }",
      "[object Object]",
      "a=1"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect crée une représentation lisible d'une valeur sous forme de chaîne. Pour cet objet, il renvoie { a: 1 } sans guillemets JSON autour de la clé.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "console"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0);\n```",
    "options": [
      "false",
      "true",
      "0",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "os.totalmem renvoie la taille de la mémoire système en octets. Sur un système en marche, cette valeur est supérieure à zéro, la comparaison vaut donc true.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"a\").digest(\"hex\").length);\n```",
    "options": [
      "16",
      "32",
      "64",
      "128"
    ],
    "correctIndex": 2,
    "explanation": "Un condensé SHA-256 mesure 32 octets. Son encodage hexadécimal utilise deux caractères par octet, la longueur de la chaîne est donc 64.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "encoding"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { URL } = require(\"node:url\");\nconst u = new URL(\"https://example.com/a?x=1\");\nconsole.log(u.pathname, u.searchParams.get(\"x\"));\n```",
    "options": [
      "/a?x=1 1",
      "/a x=1",
      "/a null",
      "/a 1"
    ],
    "correctIndex": 3,
    "explanation": "URL.pathname exclut la chaîne de requête et vaut /a. URLSearchParams.get renvoie la valeur de x sous la forme de la chaîne 1.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "querystring"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.parse(\"a=1&b=2\").b);\n```",
    "options": [
      "2",
      "null",
      "undefined",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "querystring.parse renvoie un objet associant les clés aux valeurs. La valeur de b est la chaîne 2, et console.log l'affiche sans guillemets.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "url"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst readline = require(\"node:readline\");\nconsole.log(typeof readline.createInterface);\n```",
    "options": [
      "object",
      "function",
      "undefined",
      "class"
    ],
    "correctIndex": 1,
    "explanation": "Le module readline exporte createInterface comme une fonction appelable. L'opérateur typeof renvoie donc function.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst vm = require(\"node:vm\");\nconsole.log(vm.runInNewContext(\"1 + 2\"));\n```",
    "options": [
      "undefined",
      "1 + 2",
      "3",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "runInNewContext évalue la chaîne source dans un contexte neuf. L'expression s'évalue à 3 et cette valeur est renvoyée.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconsole.log(execFileSync(process.execPath, [\"-p\", \"2+3\"], { encoding: \"utf8\" }).trim());\n```",
    "options": [
      "2+3",
      "undefined",
      "0",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "execFileSync lance l'exécutable Node courant avec -p, qui évalue et affiche 2+3. La chaîne stdout renvoyée est tronquée de ses espaces et affichée sous la forme 5.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst test = require(\"node:test\");\nconsole.log(typeof test);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "test"
    ],
    "correctIndex": 0,
    "explanation": "Le module node:test exporte une fonction de test appelable dotée de propriétés auxiliaires. typeof renvoie function pour les valeurs appelables.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport http from \"node:http\";\nconsole.log(http.STATUS_CODES[404], http.METHODS.includes(\"PATCH\"));\n```",
    "options": [
      "Not Found false",
      "OK true",
      "Not Found true",
      "Moved Permanently true"
    ],
    "correctIndex": 2,
    "explanation": "http.STATUS_CODES associe 404 à Not Found. http.METHODS est la liste des méthodes de requête prises en charge et inclut PATCH.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport http from \"node:http\";\ntry {\n  http.validateHeaderName(\"X Test\");\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_HTTP_TOKEN",
      "ERR_INVALID_CHAR",
      "TypeError",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les noms d'en-tête doivent être des jetons HTTP valides. Un espace n'est pas autorisé, validateHeaderName lève donc une erreur portant le code ERR_INVALID_HTTP_TOKEN.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport http from \"node:http\";\ntry {\n  http.validateHeaderValue(\"x-test\", \"a\" + String.fromCharCode(10) + \"b\");\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_HTTP_TOKEN",
      "undefined",
      "ERR_INVALID_ARG_TYPE",
      "ERR_INVALID_CHAR"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs d'en-tête ne peuvent pas contenir de caractères de contrôle comme le saut de ligne. validateHeaderValue lève une erreur portant le code ERR_INVALID_CHAR, ce qui aide à prévenir l'injection d'en-têtes.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http",
      "security"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport https from \"node:https\";\nconst a = new https.Agent({ keepAlive: true });\nconsole.log(a.options.keepAlive, a.maxSockets);\n```",
    "options": [
      "false Infinity",
      "true Infinity",
      "true 50",
      "false 50"
    ],
    "correctIndex": 1,
    "explanation": "L'option passée à l'Agent est stockée dans options, keepAlive vaut donc true. Dans le Node.js moderne, maxSockets vaut par défaut Infinity.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport https from \"node:https\";\nconsole.log(https.globalAgent.keepAlive, new https.Agent().keepAlive);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "https.globalAgent utilise le keep-alive par défaut dans Node.js 20+. Un https.Agent construit directement garde keepAlive à false sauf si l'option est fournie.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport http2 from \"node:http2\";\nconsole.log(http2.constants.HTTP2_HEADER_STATUS, http2.constants.NGHTTP2_NO_ERROR);\n```",
    "options": [
      ":status 0",
      ":status 1",
      ":method 0",
      ":path 8"
    ],
    "correctIndex": 0,
    "explanation": "HTTP2_HEADER_STATUS est le nom de pseudo-en-tête :status. NGHTTP2_NO_ERROR est le code d'erreur nghttp2 valant zéro.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport http2 from \"node:http2\";\nconsole.log(http2.constants.HTTP2_HEADER_METHOD, http2.constants.HTTP2_HEADER_SCHEME);\n```",
    "options": [
      ":scheme :authority",
      ":path :status",
      ":method :path",
      ":method :scheme"
    ],
    "correctIndex": 3,
    "explanation": "Les constantes exposent les noms de pseudo-en-têtes HTTP/2 sous forme de chaînes. HTTP2_HEADER_METHOD vaut :method et HTTP2_HEADER_SCHEME vaut :scheme.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconst r = new Response(\"hi\", { status: 201 });\nconsole.log(r.status, r.ok, await r.text());\n```",
    "options": [
      "200 false hi",
      "201 true hi",
      "201 false hi",
      "204 true hi"
    ],
    "correctIndex": 1,
    "explanation": "Le statut de la Response est 201. Response.ok vaut true pour les statuts 2xx, et text renvoie le corps hi sous forme de chaîne.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/Response",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconst h = new Headers({ \"X-Test\": \"a\" });\nh.append(\"x-test\", \"b\");\nconsole.log(h.get(\"X-TEST\"));\n```",
    "options": [
      "a",
      "b",
      "a, b",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "Les noms d'en-tête ignorent la casse, append ajoute donc une deuxième valeur au même en-tête. Headers.get renvoie les valeurs multiples jointes par une virgule et un espace.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Quelle erreur cet extrait ESM Node.js 20+ lève-t-il ?\n\n```\nconst r = new Request(\"https://example.com\", { body: \"x\" });\nconsole.log(r.method, await r.text());\n```",
    "options": [
      "TypeError: Request with GET/HEAD method cannot have body.",
      "TypeError: Body is unusable.",
      "SyntaxError: Unexpected token",
      "Aucune erreur ; il affiche POST x"
    ],
    "correctIndex": 0,
    "explanation": "Request utilise par défaut la méthode GET lorsque method est omise. Le standard Fetch interdit un corps pour les requêtes GET et HEAD, la construction lève donc une TypeError.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/Request",
    "topics": [
      "fetch",
      "error-handling"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconsole.log(new URL(\"https://Example.COM:443/a/../b?q=1#f\").href);\n```",
    "options": [
      "https://example.com:443/a/../b?q=1#f",
      "https://Example.COM/b?q=1#f",
      "https://example.com/a/b?q=1#f",
      "https://example.com/b?q=1#f"
    ],
    "correctIndex": 3,
    "explanation": "Le parseur d'URL passe l'hôte en minuscules, supprime le port par défaut 443 et résout les segments point. Le href sérialisé est donc https://example.com/b?q=1#f.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconst u = new URL(\"https://x.test/p?a=1&a=2\");\nu.searchParams.set(\"a\", \"3\");\nconsole.log(u.search, u.searchParams.get(\"a\"));\n```",
    "options": [
      "?a=1&a=2 3",
      "?a=3 3",
      "?a=3 null",
      "?a=1&a=2&a=3 3"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams.set remplace toutes les valeurs existantes du paramètre nommé. La requête sérialisée devient ?a=3 et get renvoie 3.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/URLSearchParams",
    "topics": [
      "url"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(querystring.stringify({ a: \"1 2\", b: [\"x\", \"y\"] }));\n```",
    "options": [
      "a=1+2&b=x&b=y",
      "a=1%202&b=%5Bx%2Cy%5D",
      "a=1%202&b=x&b=y",
      "a=1%202&b=x%2Cy"
    ],
    "correctIndex": 2,
    "explanation": "querystring.stringify encode les espaces en %20. Les valeurs tableau sont émises sous forme de clés répétées, une paire par élément.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(JSON.stringify(querystring.parse(\"a=1&a=2&b=\")));\n```",
    "options": [
      "{\"a\":[\"1\",\"2\"],\"b\":\"\"}",
      "{\"a\":\"1,2\",\"b\":\"\"}",
      "{\"a\":[\"1\",\"2\"],\"b\":null}",
      "{\"a\":[\"1\",\"2\"]}"
    ],
    "correctIndex": 0,
    "explanation": "Les clés répétées deviennent un tableau de chaînes. Une valeur vide est analysée comme une chaîne vide, JSON.stringify affiche donc b sous la forme \"\".",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "json"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport dns from \"node:dns\";\nconsole.log(dns.ADDRCONFIG, dns.V4MAPPED, dns.ALL);\n```",
    "options": [
      "1 2 4",
      "1024 256 2048",
      "1 2 256",
      "1024 2048 256"
    ],
    "correctIndex": 3,
    "explanation": "Le module dns exporte des drapeaux numériques pour les options de recherche. Dans Node.js, ADDRCONFIG vaut 1024, V4MAPPED 2048 et ALL 256.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport dns from \"node:dns\";\ndns.setDefaultResultOrder(\"ipv4first\");\nconsole.log(dns.getDefaultResultOrder());\n```",
    "options": [
      "verbatim",
      "ipv4first",
      "ipv6first",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "setDefaultResultOrder modifie l'ordre des résultats de dns.lookup. getDefaultResultOrder renvoie la valeur nouvellement définie, ici ipv4first.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport net from \"node:net\";\nconsole.log(net.isIP(\"127.0.0.1\"), net.isIP(\"::1\"), net.isIP(\"999.1.1.1\"));\n```",
    "options": [
      "6 4 0",
      "4 0 6",
      "4 6 0",
      "0 6 4"
    ],
    "correctIndex": 2,
    "explanation": "net.isIP renvoie 4 pour IPv4, 6 pour IPv6 et 0 pour une adresse invalide. La troisième adresse est invalide car 999 dépasse la plage d'un octet IPv4.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport net from \"node:net\";\nconsole.log(net.isIPv4(\"10.0.0.1\"), net.isIPv6(\"fe80::1\"));\n```",
    "options": [
      "true true",
      "false true",
      "true false",
      "4 6"
    ],
    "correctIndex": 0,
    "explanation": "isIPv4 et isIPv6 renvoient des booléens plutôt que des numéros de famille. Les deux adresses fournies sont valides, la sortie est donc true true.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport tls from \"node:tls\";\nconsole.log(tls.DEFAULT_MIN_VERSION, tls.DEFAULT_MAX_VERSION);\n```",
    "options": [
      "TLSv1.0 TLSv1.3",
      "TLSv1.2 TLSv1.3",
      "TLSv1.2 TLSv1.2",
      "TLSv1.3 TLSv1.2"
    ],
    "correctIndex": 1,
    "explanation": "Ces constantes décrivent la plage TLS prise en charge par défaut. Dans Node.js 20+, le minimum est TLSv1.2 et le maximum TLSv1.3.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport tls from \"node:tls\";\nconsole.log(typeof tls.createSecureContext().context);\n```",
    "options": [
      "string",
      "undefined",
      "number",
      "object"
    ],
    "correctIndex": 3,
    "explanation": "createSecureContext renvoie un objet SecureContext. Sa propriété context est un objet interne, typeof renvoie donc object.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 401,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport crypto from \"node:crypto\";\nconst key = \"dGhlIHNhbXBsZSBub25jZQ==\";\nconst guid = \"258EAFA5-E914-47DA-95CA-C5AB0DC85B11\";\nconsole.log(crypto.createHash(\"sha1\").update(key + guid).digest(\"base64\"));\n```",
    "options": [
      "s3pPLMBiTxaQ9kYGzzhZRbK+xO=",
      "s3pPLMBiTxaQ9kYGzzhZRbK+xOo",
      "s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
      "dGhlIHNhbXBsZSBub25jZQ=="
    ],
    "correctIndex": 2,
    "explanation": "La poignée de main d'ouverture WebSocket concatène la clé du client avec le GUID fixe, hache le résultat avec SHA-1 et encode le condensé en base64. La valeur Sec-WebSocket-Accept attendue est s3pPLMBiTxaQ9kYGzzhZRbK+xOo=.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "crypto"
    ]
  },
  {
    "id": 402,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport http from \"node:http\";\nconsole.log(http.STATUS_CODES[101]);\n```",
    "options": [
      "Switching Protocols",
      "Upgrade Required",
      "OK",
      "Not Found"
    ],
    "correctIndex": 0,
    "explanation": "Une poignée de main WebSocket commence par une requête de montée en version HTTP. Le serveur répond avec 101, dont la phrase de statut standard est Switching Protocols.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "websockets",
      "http"
    ]
  },
  {
    "id": 403,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport crypto from \"node:crypto\";\nconsole.log(crypto.timingSafeEqual(Buffer.from(\"abc\"), Buffer.from(\"abc\")));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH"
    ],
    "correctIndex": 1,
    "explanation": "timingSafeEqual compare des buffers de même longueur en temps constant. Des buffers identiques renvoient true.",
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
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport crypto from \"node:crypto\";\ntry {\n  crypto.timingSafeEqual(Buffer.from(\"a\"), Buffer.from(\"ab\"));\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_INVALID_ARG_TYPE",
      "ERR_CRYPTO_INVALID_DIGEST",
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "Aucune erreur ; il affiche false"
    ],
    "correctIndex": 2,
    "explanation": "timingSafeEqual exige que les deux buffers aient la même longueur en octets. Des longueurs différentes lèvent une erreur portant le code ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH.",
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
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport crypto from \"node:crypto\";\nconst hex = crypto.createHash(\"sha256\").update(\"node\").digest(\"hex\");\nconsole.log(hex.length, hex.slice(0, 8));\n```",
    "options": [
      "32 545ea538",
      "64 545ea539",
      "64 545ea53",
      "64 545ea538"
    ],
    "correctIndex": 3,
    "explanation": "Un condensé SHA-256 mesure 32 octets, soit 64 caractères hexadécimaux. Les huit premiers caractères hexadécimaux pour l'entrée node sont 545ea538.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "security",
      "crypto"
    ]
  },
  {
    "id": 406,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport path from \"node:path\";\nconsole.log(path.posix.normalize(\"/srv/../etc/./passwd\"));\n```",
    "options": [
      "/etc/passwd",
      "/srv/etc/passwd",
      "/etc/./passwd",
      "/srv/../etc/passwd"
    ],
    "correctIndex": 0,
    "explanation": "posix.normalize résout les segments point et élimine les séparateurs redondants. Il transforme le chemin en /etc/passwd.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "security",
      "path"
    ]
  },
  {
    "id": 407,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport { Readable } from \"node:stream\";\nconsole.log(JSON.stringify(await Readable.from([\"a\", \"b\"]).toArray()));\n```",
    "options": [
      "a,b",
      "[\"a\", \"b\"]",
      "[\"a\",\"b\"]",
      "[ \"a\", \"b\" ]"
    ],
    "correctIndex": 2,
    "explanation": "Readable.toArray collecte tous les blocs dans un tableau. JSON.stringify supprime les espaces, ce qui donne [\"a\",\"b\"].",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "async-await"
    ]
  },
  {
    "id": 408,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconst b = Buffer.from(\"abc\");\nconsole.log(b.length, b.toString(\"hex\"), b.subarray(1).toString());\n```",
    "options": [
      "3 616263 abc",
      "3 616263 bc",
      "3 626361 bc",
      "2 616263 bc"
    ],
    "correctIndex": 1,
    "explanation": "Le buffer contient trois octets UTF-8. Leur forme hexadécimale est 616263, et le subarray commençant à l'index 1 se décode en bc.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers"
    ]
  },
  {
    "id": 409,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport path from \"node:path\";\nconsole.log(path.posix.extname(\"/a/b.tar.gz\"), path.posix.basename(\"/a/b.txt\", \".txt\"));\n```",
    "options": [
      ".txt b",
      ".gz b.txt",
      ".gz /a/b",
      ".gz b"
    ],
    "correctIndex": 3,
    "explanation": "extname renvoie la dernière extension, .gz. basename avec un argument suffixe supprime ce suffixe, laissant b.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 410,
    "type": "practical",
    "question": "Quelles lignes cet extrait ESM Node.js 20+ affiche-t-il ?\n\n```\nimport { EventEmitter } from \"node:events\";\nconst e = new EventEmitter();\ne.on(\"x\", () => console.log(\"one\"));\ne.once(\"x\", () => console.log(\"two\"));\ne.emit(\"x\");\ne.emit(\"x\");\n```",
    "options": [
      "one, puis two, puis one",
      "one, puis two, puis two",
      "two, puis one, puis one",
      "one, puis one, puis two"
    ],
    "correctIndex": 0,
    "explanation": "Les écouteurs s'exécutent dans l'ordre d'enregistrement. L'écouteur once se déclenche uniquement lors du premier emit, tandis que l'écouteur on se déclenche aux deux emit.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 411,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconsole.log(typeof process.exitCode, Array.isArray(process.argv));\n```",
    "options": [
      "number true",
      "undefined false",
      "undefined true",
      "object true"
    ],
    "correctIndex": 2,
    "explanation": "process.exitCode vaut undefined tant que le code ne le définit pas. process.argv est toujours un tableau de chaînes.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 412,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconsole.log(\"%s=%d\", \"count\", 5);\n```",
    "options": [
      "count %d 5",
      "count=5",
      "%s=5",
      "count=undefined"
    ],
    "correctIndex": 1,
    "explanation": "console.log utilise la substitution de util.format. %s devient count et %d devient 5, la ligne est donc count=5.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console"
    ]
  },
  {
    "id": 413,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nlet x = 0;\nsetTimeout(() => { x += 1; console.log(x); }, 0);\nqueueMicrotask(() => { x += 2; console.log(x); });\n```",
    "options": [
      "0 puis 2",
      "2 puis 2",
      "3 puis 2",
      "2 puis 3"
    ],
    "correctIndex": 3,
    "explanation": "Les microtâches s'exécutent avant les timers dans la boucle d'événements. queueMicrotask fait d'abord passer x à 2, puis le timer le fait passer à 3.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 414,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport util from \"node:util\";\nconsole.log(util.inspect({ a: 1, b: undefined }, { depth: 0 }));\n```",
    "options": [
      "{ a: 1, b: undefined }",
      "{\"a\":1,\"b\":undefined}",
      "{ a: 1 }",
      "{ a: 1, b: null }"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect produit une représentation semblable à du JavaScript et conserve les propriétés undefined. Cela diffère de JSON.stringify, qui supprime les valeurs undefined.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "json"
    ]
  },
  {
    "id": 415,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport assert from \"node:assert\";\ntry {\n  assert.strictEqual(1, \"1\");\n} catch (e) {\n  console.log(e.code, e.name);\n}\n```",
    "options": [
      "ERR_ASSERTION Error",
      "ERR_ASSERTION AssertionError",
      "ERR_INVALID_ARG_TYPE AssertionError",
      "Aucune erreur ; il affiche undefined"
    ],
    "correctIndex": 1,
    "explanation": "strictEqual utilise Object.is et échoue pour des types différents. Les erreurs d'assertion portent le code ERR_ASSERTION et le nom AssertionError.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "error-handling"
    ]
  },
  {
    "id": 416,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport vm from \"node:vm\";\nconsole.log(vm.runInNewContext(\"1 + 2\"));\n```",
    "options": [
      "undefined",
      "NaN",
      "3",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "runInNewContext évalue la chaîne comme du JavaScript dans un contexte neuf. L'expression s'évalue à 3.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 417,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconsole.log(JSON.stringify({ a: undefined, b: 1, c: () => 2 }));\n```",
    "options": [
      "{\"b\":1}",
      "{\"a\":null,\"b\":1,\"c\":null}",
      "{\"a\":undefined,\"b\":1,\"c\":()=>2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify omet les propriétés d'objet dont la valeur est undefined ou une fonction. Seule b subsiste dans l'objet sérialisé.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json"
    ]
  },
  {
    "id": 418,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconst ps = [Promise.resolve(1), 2];\nconsole.log(await Promise.all(ps));\n```",
    "options": [
      "[1, 2]",
      "[ 2, 1 ]",
      "Promise { <pending> }",
      "[ 1, 2 ]"
    ],
    "correctIndex": 3,
    "explanation": "Promise.all enveloppe les valeurs non-promesses avec Promise.resolve et conserve l'ordre d'entrée. Le résultat attendu est [ 1, 2 ] tel qu'affiché par console.log.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises",
      "async-await"
    ]
  },
  {
    "id": 419,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nasync function f() { throw new Error(\"bad\"); }\ntry {\n  await f();\n} catch (e) {\n  console.log(e.message);\n}\n```",
    "options": [
      "Error: bad",
      "bad",
      "undefined",
      "ERR_BAD"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction async qui lève une erreur renvoie une promesse rejetée. Await transforme le rejet en exception levée, le bloc catch affiche donc le message bad.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "error-handling"
    ]
  },
  {
    "id": 420,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\ntry {\n  JSON.parse(\"nope\");\n} catch (e) {\n  console.log(e instanceof SyntaxError);\n}\n```",
    "options": [
      "false",
      "TypeError",
      "true",
      "SyntaxError: Unexpected token"
    ],
    "correctIndex": 2,
    "explanation": "Un JSON invalide fait lever une SyntaxError à JSON.parse. Le test instanceof renvoie donc true.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "json"
    ]
  },
  {
    "id": 421,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconst m = await import(\"node:path\");\nconsole.log(typeof m.posix.join);\n```",
    "options": [
      "function",
      "object",
      "undefined",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "L'import dynamique renvoie un objet d'espace de noms de module. posix.join est une fonction exportée par node:path, typeof renvoie donc function.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 422,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport { createRequire } from \"node:module\";\nconst require = createRequire(import.meta.url);\nconsole.log(typeof require(\"node:path\").join);\n```",
    "options": [
      "object",
      "undefined",
      "TypeError",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "createRequire rend un require de style CommonJS disponible depuis un module ES. Le module path exporte join comme une fonction.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "es-modules"
    ]
  },
  {
    "id": 423,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport url from \"node:url\";\nconsole.log(url.domainToASCII(\"b\" + String.fromCharCode(252) + \"cher.example\"));\n```",
    "options": [
      "bcher.example",
      "xn--bcher-kva.example",
      "xn--cher-zra.example",
      "xn--bcher.example"
    ],
    "correctIndex": 1,
    "explanation": "domainToASCII convertit un domaine Unicode en sa forme punycode. Le domaine bücher devient xn--bcher-kva.example.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url",
      "encoding"
    ]
  },
  {
    "id": 424,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport http from \"node:http\";\nconsole.log(http.globalAgent.keepAlive, new http.Agent().keepAlive);\n```",
    "options": [
      "false false",
      "true true",
      "true false",
      "false true"
    ],
    "correctIndex": 2,
    "explanation": "http.globalAgent active le keep-alive par défaut dans le Node.js moderne. Une instance http.Agent ordinaire garde keepAlive à false sauf configuration.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 425,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconst r = new Response(null, { status: 302, headers: { Location: \"/x\" } });\nconsole.log(r.status, r.headers.get(\"location\"), r.ok);\n```",
    "options": [
      "302 /x false",
      "302 /x true",
      "200 /x false",
      "302 null false"
    ],
    "correctIndex": 0,
    "explanation": "La Response conserve le statut 302 et son en-tête Location. Response.ok vaut false car le statut est hors de la plage 200 à 299.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/Response",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 426,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport http2 from \"node:http2\";\nconsole.log(typeof http2.createServer, typeof http2.createSecureServer);\n```",
    "options": [
      "function undefined",
      "function function",
      "object function",
      "function object"
    ],
    "correctIndex": 1,
    "explanation": "Le module http2 fournit deux fabriques de serveurs. createServer sert au HTTP/2 en clair et createSecureServer au HTTP/2 protégé par TLS.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "https"
    ]
  },
  {
    "id": 427,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport tls from \"node:tls\";\nconsole.log(tls.getCiphers().length > 0, tls.getCiphers().every((c) => typeof c === \"string\"));\n```",
    "options": [
      "false true",
      "true false",
      "false false",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "getCiphers renvoie un tableau de noms de chiffrement SSL pris en charge. Le tableau n'est pas vide et chaque entrée est une chaîne.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 428,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport querystring from \"node:querystring\";\nconsole.log(querystring.escape(\"<script>&\"));\n```",
    "options": [
      "%3Cscript%3E%26",
      "<script>%26",
      "%3Cscript%3E&",
      "%3Cscript%3E%26%3B"
    ],
    "correctIndex": 0,
    "explanation": "querystring.escape encode en pourcentage les caractères hors de l'ensemble non réservé. Les chevrons et l'esperluette deviennent %3C, %3E et %26.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring",
      "security"
    ]
  },
  {
    "id": 429,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nconst h = new Headers({ a: \"1\" });\nconsole.log(JSON.stringify([...h.keys()]));\n```",
    "options": [
      "[]",
      "[\"X-TEST\"]",
      "[\"a\"]",
      "[\"a\",\"a\"]"
    ],
    "correctIndex": 2,
    "explanation": "Headers.keys itère sur les noms d'en-tête normalisés en minuscules. JSON.stringify sérialise le seul nom sous la forme [\"a\"].",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/Headers",
    "topics": [
      "fetch"
    ]
  },
  {
    "id": 430,
    "type": "practical",
    "question": "Qu'affiche cet extrait ESM Node.js 20+ ?\n\n```\nimport http2 from \"node:http2\";\nconst u = new URL(\"https://x.test:8443/p\");\nconsole.log(http2.constants.HTTP2_HEADER_AUTHORITY, u.host);\n```",
    "options": [
      ":authority x.test",
      ":authority x.test:8443",
      ":host x.test:8443",
      ":path x.test:8443"
    ],
    "correctIndex": 1,
    "explanation": "HTTP2_HEADER_AUTHORITY est le pseudo-en-tête :authority. URL.host inclut l'hôte et le port non par défaut, ce qui donne x.test:8443.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2",
      "url"
    ]
  },
  {
    "id": 431,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nimport path from \"node:path\";\nconsole.log(path.basename(\"/a/b.txt\"), path.extname(\"b.txt\"));\n```",
    "options": [
      "b .txt",
      "b.txt .txt",
      "/a/b.txt .txt",
      "b.txt txt"
    ],
    "correctIndex": 1,
    "explanation": "path.basename renvoie le dernier segment du chemin, et path.extname renvoie l'extension avec le point.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Modules",
    "topics": [
      "es-modules",
      "path"
    ]
  },
  {
    "id": 432,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path === require(\"path\"), typeof path.join);\n```",
    "options": [
      "false function",
      "true string",
      "true function",
      "false string"
    ],
    "correctIndex": 2,
    "explanation": "CommonJS met les modules en cache, et le préfixe node: résout vers le même module intégré path que \"path\". typeof path.join vaut function.",
    "docUrl": "https://nodejs.org/api/modules.html",
    "topics": [
      "commonjs",
      "node-modules"
    ]
  },
  {
    "id": 433,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst p = JSON.parse('{\"name\":\"x\",\"type\":\"module\"}');\nconsole.log(p.type, p.main);\n```",
    "options": [
      "module undefined",
      "module commonjs",
      "undefined module",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "L'objet analysé a type égal à \"module\" et aucune propriété main, la lecture de p.main donne donc undefined.",
    "docUrl": "https://nodejs.org/api/packages.html",
    "topics": [
      "package-json",
      "json"
    ]
  },
  {
    "id": 434,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst p = JSON.parse('{\"scripts\":{\"test\":\"node --test\",\"start\":\"node app.js\"}}');\nconsole.log(Object.keys(p.scripts).join(\",\"), p.scripts.start);\n```",
    "options": [
      "start,test node --test",
      "test node --test",
      "start node app.js",
      "test,start node app.js"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys conserve ici l'ordre d'insertion, ce qui donne test,start, et p.scripts.start vaut node app.js.",
    "docUrl": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
    "topics": [
      "npm",
      "package-json"
    ]
  },
  {
    "id": 435,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(require.resolve(\"node:fs\"), require.resolve(\"path\"));\n```",
    "options": [
      "fs path",
      "node:fs path",
      "node:fs /usr/lib/node/path.js",
      "fs /path.js"
    ],
    "correctIndex": 1,
    "explanation": "require.resolve renvoie le spécifieur intégré lui-même pour les modules centraux, les résultats sont donc node:fs et path.",
    "docUrl": "https://nodejs.org/learn/modules/publishing-node-api-modules",
    "topics": [
      "node-modules",
      "commonjs"
    ]
  },
  {
    "id": 436,
    "type": "practical",
    "question": "Qu'affiche ce code ?\n\n```\nconst { execFileSync } = require(\"node:child_process\");\nconsole.log(execFileSync(process.execPath, [\"-p\", \"2+3\"], { encoding: \"utf8\" }).trim());\n```",
    "options": [
      "5",
      "2+3",
      "undefined",
      "une Error"
    ],
    "correctIndex": 0,
    "explanation": "L'enfant exécute node -p 2+3, qui évalue l'expression et écrit 5 suivi d'un saut de ligne que trim supprime.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process"
    ]
  },
  {
    "id": 437,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { spawnSync } = require(\"node:child_process\");\nconst r = spawnSync(process.execPath, [\"-e\", \"process.exit(7)\"], { encoding: \"utf8\" });\nconsole.log(r.status, r.error === undefined);\n```",
    "options": [
      "7 false",
      "null true",
      "7 true",
      "error 7"
    ],
    "correctIndex": 2,
    "explanation": "L'enfant se termine avec le code 7 sans échec de lancement, status vaut donc 7 et error vaut undefined.",
    "docUrl": "https://nodejs.org/api/child_process.html",
    "topics": [
      "child-process",
      "process"
    ]
  },
  {
    "id": 438,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { Worker } = require(\"node:worker_threads\");\nconst w = new Worker(\"const { parentPort } = require('node:worker_threads'); parentPort.postMessage(21*2);\", { eval: true });\nw.once('message', m => { console.log(m); w.terminate(); });\n```",
    "options": [
      "0",
      "null",
      "84",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "Le worker évalue la chaîne, envoie 21 * 2, et le parent reçoit 42 dans son gestionnaire de message.",
    "docUrl": "https://nodejs.org/api/worker_threads.html",
    "topics": [
      "worker-threads"
    ]
  },
  {
    "id": 439,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché dans le processus principal ?\n\n```\nconst cluster = require(\"node:cluster\");\nconsole.log(cluster.isPrimary, typeof cluster.fork, typeof cluster.setupPrimary);\n```",
    "options": [
      "false function function",
      "true function function",
      "true undefined function",
      "true function undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le processus principal a isPrimary à true et expose à la fois fork et setupPrimary comme des fonctions.",
    "docUrl": "https://nodejs.org/api/cluster.html",
    "topics": [
      "cluster"
    ]
  },
  {
    "id": 440,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst ah = require(\"node:async_hooks\");\nconst id = ah.executionAsyncId();\nconsole.log(typeof id, id > 0);\n```",
    "options": [
      "number true",
      "number false",
      "string true",
      "undefined true"
    ],
    "correctIndex": 0,
    "explanation": "executionAsyncId renvoie un identifiant de ressource asynchrone numérique, et les contextes d'exécution actifs ont un identifiant positif.",
    "docUrl": "https://nodejs.org/api/async_hooks.html",
    "topics": [
      "async-hooks",
      "globals"
    ]
  },
  {
    "id": 441,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst vm = require(\"node:vm\");\nconst ctx = vm.createContext({ x: 2 });\nconsole.log(vm.runInContext(\"x + 40\", ctx), typeof ctx.x);\n```",
    "options": [
      "42 string",
      "0 number",
      "42 number",
      "undefined number"
    ],
    "correctIndex": 2,
    "explanation": "runInContext évalue x + 40 avec la valeur de bac à sable 2, et la propriété du bac à sable reste un nombre.",
    "docUrl": "https://nodejs.org/api/vm.html",
    "topics": [
      "vm"
    ]
  },
  {
    "id": 442,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst repl = require(\"node:repl\");\nconsole.log(typeof repl.start, typeof repl.REPLServer);\n```",
    "options": [
      "object function",
      "function object",
      "undefined function",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "Le module repl exporte la fonction start et la classe REPLServer, qui sont toutes deux des fonctions.",
    "docUrl": "https://nodejs.org/api/repl.html",
    "topics": [
      "repl"
    ]
  },
  {
    "id": 443,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst assert = require(\"node:assert/strict\");\nassert.throws(() => { null.x; }, TypeError);\nconsole.log(\"ok\");\n```",
    "options": [
      "rien",
      "ok",
      "TypeError",
      "ERR_ASSERTION"
    ],
    "correctIndex": 1,
    "explanation": "La lecture d'une propriété de null lève une TypeError, assert.throws l'accepte, puis ok est affiché.",
    "docUrl": "https://nodejs.org/api/test.html",
    "topics": [
      "testing",
      "assert"
    ]
  },
  {
    "id": 444,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst base = console.log;\nconsole.log = (...args) => base(\"LOG:\", ...args);\nconsole.log(\"hi\");\nconsole.log = base;\n```",
    "options": [
      "LOG: hi",
      "hi",
      "LOG: LOG: hi",
      "rien"
    ],
    "correctIndex": 0,
    "explanation": "L'enveloppe transmet un argument préfixe supplémentaire à la fonction de log sauvegardée, la ligne est donc LOG: hi.",
    "docUrl": "https://nodejs.org/learn/command-line/output-to-the-command-line-using-nodejs",
    "topics": [
      "logging",
      "console"
    ]
  },
  {
    "id": 445,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst a = [1, 2, 3];\nconsole.log(a.map(x => x * 2).join(\"-\"), typeof null);\n```",
    "options": [
      "1-2-3 object",
      "2-4-6 null",
      "2-4-6 object",
      "2-4-6 number"
    ],
    "correctIndex": 2,
    "explanation": "map double chaque élément et join crée 2-4-6, tandis que typeof null vaut la valeur héritée object.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Introduction",
    "topics": [
      "javascript-fundamentals"
    ]
  },
  {
    "id": 446,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nPromise.resolve(3).then(x => x + 1).then(console.log);\n```",
    "options": [
      "3",
      "undefined",
      "Promise",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "Le premier then reçoit 3 et renvoie 4, que le then suivant transmet à console.log.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    "topics": [
      "promises"
    ]
  },
  {
    "id": 447,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nasync function f() { return await Promise.resolve(5); }\nf().then(v => console.log(v + 1));\n```",
    "options": [
      "5",
      "6",
      "undefined",
      "Promise"
    ],
    "correctIndex": 1,
    "explanation": "La fonction async se résout à 5, puis le callback de réalisation affiche 5 + 1.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function",
    "topics": [
      "async-await",
      "promises"
    ]
  },
  {
    "id": 448,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nfunction apply(x, cb) { return cb(x); }\nconsole.log(apply(4, n => n * 3));\n```",
    "options": [
      "12",
      "4",
      "7",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "apply appelle le callback avec 4, et le callback renvoie 12, qui est affiché.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Callback_function",
    "topics": [
      "callbacks",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 449,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\ntry { throw new Error(\"bad\"); } catch (e) { console.log(e.name, e.message); }\n```",
    "options": [
      "bad Error",
      "TypeError bad",
      "Error bad",
      "Error"
    ],
    "correctIndex": 2,
    "explanation": "L'Error levée a pour nom Error et pour message bad, et les deux sont passés à console.log.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 450,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché lorsqu'aucun inspecteur n'est attaché ?\n\n```\nlet x = 1;\ndebugger;\nx += 1;\nconsole.log(x);\n```",
    "options": [
      "1",
      "undefined",
      "debugger",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "L'instruction debugger est sans effet sans débogueur attaché, x devient donc 2 avant l'affichage.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/debugger",
    "topics": [
      "debugging",
      "console"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst s = JSON.stringify({ a: 1, b: undefined, c: [null] });\nconsole.log(s);\n```",
    "options": [
      "{\"a\":1,\"b\":undefined,\"c\":[null]}",
      "{\"a\":1,\"c\":[null]}",
      "{\"a\":1,\"c\":[]}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JSON.stringify omet les propriétés d'objet dont la valeur est undefined mais conserve null dans les tableaux.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON",
    "topics": [
      "json",
      "javascript-fundamentals"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(typeof globalThis, globalThis === global, typeof Buffer);\n```",
    "options": [
      "object true function",
      "object false function",
      "undefined true function",
      "object true object"
    ],
    "correctIndex": 0,
    "explanation": "globalThis est un objet, c'est le même objet que global dans Node.js, et Buffer est une fonction constructeur.",
    "docUrl": "https://nodejs.org/api/globals.html",
    "topics": [
      "globals"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché dans un processus Node.js normal ?\n\n```\nconsole.log(process.version.startsWith(\"v\"), typeof process.argv, process.exitCode);\n```",
    "options": [
      "false object undefined",
      "true array undefined",
      "true object undefined",
      "true object 0"
    ],
    "correctIndex": 2,
    "explanation": "Les versions Node commencent par v, process.argv est un tableau mais typeof un tableau vaut object, et exitCode vaut undefined tant qu'il n'est pas défini.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nprocess.env.QUIZ = \"7\";\nconsole.log(typeof process.env.QUIZ, Number(process.env.QUIZ) + 1);\n```",
    "options": [
      "number 8",
      "string 7",
      "undefined 8",
      "string 8"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs des variables d'environnement sont des chaînes, et Number convertit \"7\" en 7 avant l'ajout de 1.",
    "docUrl": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
    "topics": [
      "environment-variables",
      "process"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(\"%s=%d\", \"x\", 5);\n```",
    "options": [
      "%s=%d",
      "x=5",
      "x 5",
      "x=NaN"
    ],
    "correctIndex": 1,
    "explanation": "console.log utilise des espaces réservés de format, en remplaçant %s par x et %d par 5.",
    "docUrl": "https://nodejs.org/api/console.html",
    "topics": [
      "console",
      "logging"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché immédiatement ?\n\n```\nlet n = 0;\nconst t = setTimeout(() => n++, 0);\nconsole.log(n, typeof t);\n```",
    "options": [
      "0 object",
      "1 object",
      "0 number",
      "0 undefined"
    ],
    "correctIndex": 0,
    "explanation": "Le callback du timer s'exécute après le code courant, n vaut donc toujours 0, et setTimeout renvoie un objet Timeout dans Node.js.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Quel est l'ordre de sortie ?\n\n```\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nsetImmediate(() => console.log(\"C\"));\nconsole.log(\"D\");\n```",
    "options": [
      "A B C D",
      "A C B D",
      "A D B C",
      "A D C B"
    ],
    "correctIndex": 2,
    "explanation": "Les logs synchrones viennent en premier, puis les microtâches, puis le callback de la phase check issu de setImmediate.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.cpus, os.availableParallelism() > 0);\n```",
    "options": [
      "object true",
      "function false",
      "object false",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "os.cpus est une fonction et availableParallelism renvoie une estimation positive du parallélisme disponible.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
    "topics": [
      "libuv",
      "os"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst EventEmitter = require(\"node:events\");\nconst e = new EventEmitter();\ne.on(\"x\", v => console.log(v * 2));\ne.emit(\"x\", 4);\n```",
    "options": [
      "4",
      "8",
      "undefined",
      "error"
    ],
    "correctIndex": 1,
    "explanation": "emit appelle l'écouteur avec 4, et l'écouteur affiche 4 * 2.",
    "docUrl": "https://nodejs.org/api/events.html",
    "topics": [
      "events",
      "event-emitter"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst EventEmitter = require(\"node:events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => console.log(\"once\"));\ne.emit(\"go\"); e.emit(\"go\");\n```",
    "options": [
      "once",
      "once once",
      "rien",
      "error"
    ],
    "correctIndex": 0,
    "explanation": "Un écouteur once ne s'exécute qu'au premier emit, une seule ligne est donc affichée.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
    "topics": [
      "event-emitter",
      "events"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"a:%s n:%d\", \"x\", 3), typeof util.promisify);\n```",
    "options": [
      "a:x n:3 object",
      "a:%s n:%d function",
      "a:x n:3 function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "util.format applique les espaces réservés chaîne et nombre, et util.promisify est une fonction.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "logging"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\nr.on(\"data\", c => out += c);\nr.on(\"end\", () => console.log(out));\n```",
    "options": [
      "a",
      "b",
      "ba",
      "ab"
    ],
    "correctIndex": 3,
    "explanation": "Readable.from émet les chaînes dans l'ordre, et le gestionnaire data les concatène en ab.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "events"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst b = Buffer.from(\"héllo\");\nconsole.log(b.length, b.toString(\"utf8\"));\n```",
    "options": [
      "5 héllo",
      "6 héllo",
      "6 h?llo",
      "7 héllo"
    ],
    "correctIndex": 1,
    "explanation": "La longueur du buffer est sa longueur en octets, et é utilise deux octets UTF-8, soit six octets au total.",
    "docUrl": "https://nodejs.org/api/buffer.html",
    "topics": [
      "buffers",
      "encoding"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst fs = require(\"node:fs\");\nconsole.log(typeof fs.readFileSync, typeof fs.promises.readFile);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "La méthode de module à callbacks et la méthode basée sur les promesses sont toutes deux des fonctions.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "fs"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst path = require(\"node:path\");\nconsole.log(path.posix.join(\"/a\", \"b\", \"../c\"), path.posix.basename(\"/x/y.txt\"));\n```",
    "options": [
      "/a/b/c y.txt",
      "/a/c x.txt",
      "/a/c y.txt",
      "/b/c y.txt"
    ],
    "correctIndex": 2,
    "explanation": "posix.join normalise le segment parent en /a/c, et basename renvoie y.txt.",
    "docUrl": "https://nodejs.org/api/path.html",
    "topics": [
      "path"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst fs = require(\"node:fs\");\nconst cb = () => {};\nfs.watchFile(\"x.txt\", cb);\nconsole.log(typeof cb, typeof fs.unwatchFile);\nfs.unwatchFile(\"x.txt\");\n```",
    "options": [
      "object function",
      "function undefined",
      "undefined function",
      "function function"
    ],
    "correctIndex": 3,
    "explanation": "cb est une fonction fléchée et fs.unwatchFile est exporté comme une fonction qui supprime la surveillance.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "file-watching",
      "fs"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst http = require(\"node:http\");\nconsole.log(http.STATUS_CODES[200], http.STATUS_CODES[404]);\n```",
    "options": [
      "OK 404",
      "OK Not Found",
      "200 Not Found",
      "undefined undefined"
    ],
    "correctIndex": 1,
    "explanation": "http.STATUS_CODES associe les codes de statut numériques à leurs phrases de statut standard.",
    "docUrl": "https://nodejs.org/api/http.html",
    "topics": [
      "http"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst https = require(\"node:https\");\nconsole.log(typeof https.createServer, typeof https.request);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "Le module https exporte à la fois createServer et request comme des fonctions.",
    "docUrl": "https://nodejs.org/api/https.html",
    "topics": [
      "https"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst http2 = require(\"node:http2\");\nconsole.log(typeof http2.createServer, typeof http2.constants);\n```",
    "options": [
      "function function",
      "object object",
      "function object",
      "undefined object"
    ],
    "correctIndex": 2,
    "explanation": "http2.createServer est une fonction, tandis que http2.constants est un objet de constantes de protocole.",
    "docUrl": "https://nodejs.org/api/http2.html",
    "topics": [
      "http2"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst u = new URL(\"https://example.com/a?x=1\");\nconsole.log(u.pathname, u.searchParams.get(\"x\"));\n```",
    "options": [
      "/a?x=1 1",
      "/a null",
      "/a?x=1 null",
      "/a 1"
    ],
    "correctIndex": 3,
    "explanation": "Le pathname d'une URL exclut la chaîne de requête, et searchParams.get renvoie la valeur de x sous forme de chaîne.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/API/Fetch_API",
    "topics": [
      "fetch",
      "url"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst dns = require(\"node:dns\");\nconsole.log(typeof dns.lookup, typeof dns.promises.resolve4);\n```",
    "options": [
      "function object",
      "function function",
      "object function",
      "undefined function"
    ],
    "correctIndex": 1,
    "explanation": "dns.lookup et dns.promises.resolve4 sont tous deux des fonctions appelables.",
    "docUrl": "https://nodejs.org/api/dns.html",
    "topics": [
      "dns"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst net = require(\"node:net\");\nconsole.log(typeof net.createServer, typeof net.Socket);\n```",
    "options": [
      "function function",
      "function object",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "net.createServer est une fonction fabrique et net.Socket est une fonction constructeur.",
    "docUrl": "https://nodejs.org/api/net.html",
    "topics": [
      "net"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst tls = require(\"node:tls\");\nconsole.log(typeof tls.createServer, typeof tls.connect);\n```",
    "options": [
      "function object",
      "object function",
      "function function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "Le module tls expose createServer et connect comme des fonctions.",
    "docUrl": "https://nodejs.org/api/tls.html",
    "topics": [
      "tls"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { URL } = require(\"node:url\");\nconst u = new URL(\"../b\", \"https://x.test/a/c\");\nconsole.log(u.pathname);\n```",
    "options": [
      "/a/b",
      "/a/c/b",
      "https://x.test/b",
      "/b"
    ],
    "correctIndex": 3,
    "explanation": "La résolution de ../b par rapport à /a/c remonte de /a/c à /a puis à /b.",
    "docUrl": "https://nodejs.org/api/url.html",
    "topics": [
      "url"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst qs = require(\"node:querystring\");\nconsole.log(qs.stringify({ a: 1, b: \"x y\" }));\n```",
    "options": [
      "a=1&b=x+y",
      "a=1&b=x%20y",
      "a=1&b=x%2520y",
      "a=1,b=x y"
    ],
    "correctIndex": 1,
    "explanation": "querystring.stringify joint les paires par des esperluettes et encode l'espace en pourcentage sous la forme %20.",
    "docUrl": "https://nodejs.org/api/querystring.html",
    "topics": [
      "querystring"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst u = new URL(\"ws://example.com/chat\");\nconsole.log(u.protocol, u.hostname);\n```",
    "options": [
      "ws: example.com",
      "ws example.com",
      "http: example.com",
      "ws: chat"
    ],
    "correctIndex": 0,
    "explanation": "URL conserve le schéma avec son deux-points final dans protocol et ne stocke que l'hôte dans hostname.",
    "docUrl": "https://nodejs.org/learn/getting-started/websocket",
    "topics": [
      "websockets",
      "url"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Qu'affiche ce code ?\n\n```\nconst crypto = require(\"node:crypto\");\nconsole.log(crypto.createHash(\"sha256\").update(\"a\").digest(\"hex\").length);\n```",
    "options": [
      "32",
      "128",
      "64",
      "sha256"
    ],
    "correctIndex": 2,
    "explanation": "Un condensé SHA-256 mesure 32 octets, ce qui devient 64 caractères hexadécimaux.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconsole.log(Buffer.from(\"A\").toString(\"base64\"), Buffer.from(\"QQ==\", \"base64\").toString());\n```",
    "options": [
      "QQ A",
      "QQ== QQ==",
      "A A",
      "QQ== A"
    ],
    "correctIndex": 3,
    "explanation": "L'octet 65 s'encode en QQ== en base64, et le décodage de QQ== produit A comme texte UTF-8.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Glossary/Character_encoding",
    "topics": [
      "encoding",
      "buffers"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst assert = require(\"node:assert/strict\");\ntry { assert.equal(1, \"1\"); } catch (e) { console.log(e.code); }\n```",
    "options": [
      "AssertionError",
      "ERR_ASSERTION",
      "ERR_ASSERT",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "assert.equal strict rejette les types différents et lève une AssertionError portant le code ERR_ASSERTION.",
    "docUrl": "https://nodejs.org/api/assert.html",
    "topics": [
      "assert",
      "testing"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconsole.log(typeof performance.now(), typeof performance.mark);\n```",
    "options": [
      "number function",
      "number number",
      "object function",
      "undefined function"
    ],
    "correctIndex": 0,
    "explanation": "performance.now renvoie un horodatage haute résolution numérique, et performance.mark est une fonction.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { createHash } = require(\"node:crypto\");\nconsole.log(createHash(\"sha256\").update(\"abc\").digest(\"hex\").slice(0, 4));\n```",
    "options": [
      "ba78",
      "9001",
      "a999",
      "e3b0"
    ],
    "correctIndex": 0,
    "explanation": "createHash(\"sha256\").update(\"abc\").digest(\"hex\") renvoie le condensé SHA-256 hexadécimal complet de \"abc\", qui commence par ba7816bf. Le découpage des quatre premiers caractères donne \"ba78\".",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Quelle longueur ce script Node.js 20+ affiche-t-il ?\n\n```\nconst { randomUUID } = require(\"node:crypto\");\nconsole.log(randomUUID().length);\n```",
    "options": [
      "32",
      "36",
      "40",
      "16"
    ],
    "correctIndex": 1,
    "explanation": "crypto.randomUUID() renvoie un UUID version 4 RFC 4122 sous forme de chaîne au format canonique 8-4-4-4-12. Ce format mesure exactement 36 caractères, traits d'union inclus.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst os = require(\"node:os\");\nconsole.log(Array.isArray(os.cpus()), typeof os.hostname());\n```",
    "options": [
      "false string",
      "true number",
      "true string",
      "true object"
    ],
    "correctIndex": 2,
    "explanation": "os.cpus() renvoie un tableau d'objets décrivant chaque cœur CPU logique. os.hostname() renvoie le nom d'hôte du système d'exploitation sous forme de chaîne.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.homedir() === os.tmpdir(), typeof os.userInfo().username);\n```",
    "options": [
      "true string",
      "false number",
      "false string",
      "false undefined"
    ],
    "correctIndex": 2,
    "explanation": "os.homedir() et os.tmpdir() pointent vers des répertoires différents, l'égalité stricte vaut donc false. os.userInfo().username est toujours une chaîne sur les plateformes prises en charge.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst readline = require(\"node:readline\");\nconst rl = readline.createInterface({ input: process.stdin });\nconsole.log(typeof rl.question, typeof rl.on);\nrl.close();\n```",
    "options": [
      "undefined function",
      "function function",
      "function object",
      "object function"
    ],
    "correctIndex": 1,
    "explanation": "readline.createInterface() renvoie une instance Interface dotée d'une méthode question() pour interroger l'utilisateur. C'est aussi un EventEmitter, elle hérite donc de la méthode on().",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "process"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst readline = require(\"node:readline\");\nconst rl = readline.createInterface({ input: process.stdin });\nlet seen = 0;\nrl.on(\"line\", () => seen++);\nrl.emit(\"line\", \"x\");\nconsole.log(seen);\nrl.close();\n```",
    "options": [
      "0",
      "2",
      "1",
      "Il lève une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Interface est un EventEmitter, émettre manuellement \"line\" invoque donc l'écouteur enregistré de façon synchrone. Le compteur s'incrémente une fois et affiche 1.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "event-loop"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(99), tty.isatty(-1));\n```",
    "options": [
      "false false",
      "true false",
      "false true",
      "Il lève une RangeError"
    ],
    "correctIndex": 0,
    "explanation": "tty.isatty(fd) renvoie true uniquement lorsque le descripteur de fichier donné est connecté à un terminal. Les descripteurs invalides comme 99 et -1 renvoient simplement false au lieu de lever une erreur.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst t = performance.now();\nconsole.log(typeof t, performance.now() >= t, typeof performance.timeOrigin);\n```",
    "options": [
      "string true number",
      "number false number",
      "number true string",
      "number true number"
    ],
    "correctIndex": 3,
    "explanation": "performance.now() renvoie un nombre de millisecondes en virgule flottante ; un appel ultérieur ne peut pas être plus petit. performance.timeOrigin est également un horodatage numérique en millisecondes.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nperformance.mark(\"a\");\nperformance.mark(\"b\");\nperformance.measure(\"m\", \"a\", \"b\");\nconsole.log(performance.getEntriesByName(\"m\")[0].name, performance.getEntriesByType(\"mark\").length);\n```",
    "options": [
      "a 2",
      "m 2",
      "m 1",
      "b 3"
    ],
    "correctIndex": 1,
    "explanation": "performance.measure() crée une entrée PerformanceMeasure nommée \"m\" entre les deux marques. getEntriesByType(\"mark\") renvoie les deux marques créées précédemment.",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst m = process.memoryUsage();\nconsole.log(Object.keys(m).includes(\"rss\"), m.heapTotal >= m.heapUsed);\n```",
    "options": [
      "false true",
      "true false",
      "true true",
      "Il lève une TypeError"
    ],
    "correctIndex": 2,
    "explanation": "process.memoryUsage() inclut toujours un champ rss rapportant la taille de l'ensemble résident. Le tas V8 total est toujours au moins aussi grand que le tas actuellement utilisé.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "En supposant que le script est lancé avec node ordinaire (sans indicateur), qu'affiche ce script Node.js 20+ ?\n\n```\nconsole.log(typeof global.gc, typeof globalThis.gc);\n```",
    "options": [
      "undefined undefined",
      "function function",
      "function undefined",
      "object object"
    ],
    "correctIndex": 0,
    "explanation": "L'assistant du ramasse-miettes global.gc n'est exposé que lorsque Node est démarré avec --expose-gc. Sans cet indicateur, ni global.gc ni globalThis.gc n'existent.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "debugging"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "En supposant que NODE_DEBUG n'est pas défini, qu'affiche ce script Node.js 20+ ?\n\n```\nconst util = require(\"node:util\");\nconst debug = util.debuglog(\"MYAPP\");\nconsole.log(typeof debug, debug(\"hello\"));\n```",
    "options": [
      "object undefined",
      "function string",
      "undefined undefined",
      "function undefined"
    ],
    "correctIndex": 3,
    "explanation": "util.debuglog() renvoie toujours une fonction, mais elle n'écrit sur stderr que lorsque NODE_DEBUG inclut le nom de section donné. L'appel à cette fonction renvoie undefined.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "debugging",
      "util"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst e = {};\nError.captureStackTrace(e);\nconsole.log(e.stack.startsWith(\"Error\"));\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Il lève une TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Error.captureStackTrace() attache une chaîne de pile formatée à l'objet cible. La pile commence par la ligne du nom et du message de l'Error, elle commence donc par \"Error\".",
    "docUrl": "https://nodejs.org/api/errors.html",
    "topics": [
      "debugging",
      "error-handling"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\ntry {\n  JSON.parse(\"nope\");\n} catch (e) {\n  console.log(e instanceof SyntaxError, e.name);\n}\n```",
    "options": [
      "false SyntaxError",
      "true TypeError",
      "true SyntaxError",
      "Rien n'est affiché"
    ],
    "correctIndex": 2,
    "explanation": "JSON.parse() lève une SyntaxError lorsque son entrée n'est pas un JSON valide. L'erreur interceptée est une instance de SyntaxError dont la propriété name vaut \"SyntaxError\".",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ pour err instanceof Error et data === undefined ?\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(\"/no/such/file/xyz\", (err, data) => {\n  console.log(err instanceof Error, data === undefined);\n});\n```",
    "options": [
      "true undefined",
      "false undefined",
      "true true",
      "Il lève une erreur de façon synchrone"
    ],
    "correctIndex": 2,
    "explanation": "fs.readFile() signale un chemin absent via son callback erreur en premier : err est une Error et data vaut undefined. Un mauvais chemin ne lève pas d'erreur de façon synchrone depuis l'appel lui-même.",
    "docUrl": "https://nodejs.org/api/fs.html",
    "topics": [
      "error-handling",
      "fs"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { Readable } = require(\"node:stream\");\nconst r = Readable.from([\"a\", \"b\"]);\nlet out = \"\";\nr.on(\"data\", c => out += c);\nr.on(\"end\", () => console.log(out));\n```",
    "options": [
      "a",
      "b",
      "ab undefined",
      "ab"
    ],
    "correctIndex": 3,
    "explanation": "En mode fluide, le flux lisible émet chaque bloc chaîne, l'accumulateur devient donc \"ab\" avant le déclenchement de l'événement end. Readable.from() itère le tableau dans l'ordre.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { Readable, Writable } = require(\"node:stream\");\nconst { pipeline } = require(\"node:stream/promises\");\nconst chunks = [];\nconst w = new Writable({ write(c, e, cb) { chunks.push(c.toString()); cb(); } });\npipeline(Readable.from([\"x\", \"y\"]), w).then(() => console.log(chunks.join(\"\")));\n```",
    "options": [
      "x",
      "xy",
      "yx",
      "Rien n'est affiché"
    ],
    "correctIndex": 1,
    "explanation": "stream.promises.pipeline() connecte le flux lisible au flux inscriptible et se résout une fois tous les blocs vidés. Le flux inscriptible reçoit \"x\" puis \"y\", qui se joignent en \"xy\".",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Quel est l'ordre de sortie exact de ce script Node.js 20+ ?\n\n```\nprocess.nextTick(() => console.log(\"tick\"));\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"sync\");\n```",
    "options": [
      "tick, promise, sync",
      "sync, promise, tick",
      "sync, tick, promise",
      "promise, tick, sync"
    ],
    "correctIndex": 2,
    "explanation": "Le code synchrone s'exécute en premier, puis la file nextTick est vidée avant la file de microtâches des promesses. \"sync\" apparaît donc avant \"tick\" et \"promise\".",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Quel est l'ordre de sortie exact de ce script Node.js 20+ ?\n\n```\nsetImmediate(() => console.log(\"immediate\"));\nprocess.nextTick(() => console.log(\"tick\"));\nqueueMicrotask(() => console.log(\"micro\"));\n```",
    "options": [
      "tick, micro, immediate",
      "micro, tick, immediate",
      "immediate, tick, micro",
      "tick, immediate, micro"
    ],
    "correctIndex": 0,
    "explanation": "Les callbacks process.nextTick s'exécutent avant la file de microtâches, et les deux sont vidés avant que la boucle d'événements n'atteigne la phase check où s'exécutent les callbacks setImmediate.",
    "docUrl": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "topics": [
      "event-loop",
      "timers"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Quelle ligne est garantie d'être affichée en premier par ce script Node.js 20+ ?\n\n```\nsetTimeout(() => console.log(\"a\"), 0);\nsetImmediate(() => console.log(\"b\"));\nconsole.log(\"c\");\n```",
    "options": [
      "a",
      "b",
      "a et b à égalité",
      "Seul c est garanti d'être affiché en premier"
    ],
    "correctIndex": 3,
    "explanation": "Le console.log(\"c\") synchrone s'exécute toujours avant tout callback. Au niveau supérieur, l'ordre relatif d'un timer de 0 ms et de setImmediate n'est pas déterministe.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers",
      "event-loop"
    ]
  },
  {
    "id": 501,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst id = setTimeout(() => console.log(\"never\"), 10);\nclearTimeout(id);\nconsole.log(typeof id, id.hasRef());\n```",
    "options": [
      "number true",
      "object true",
      "object false",
      "undefined false"
    ],
    "correctIndex": 1,
    "explanation": "setTimeout() renvoie un objet Timeout, typeof vaut donc \"object\". clearTimeout() annule le timer mais ne déréférence pas l'objet, hasRef() reste donc true.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 502,
    "type": "practical",
    "question": "Enregistré et exécuté comme fichier script, qu'affiche ce script Node.js 20+ ?\n\n```\nconsole.log(process.argv.length >= 2, typeof process.argv[0], typeof process.argv[1]);\n```",
    "options": [
      "true string undefined",
      "false string string",
      "true number string",
      "true string string"
    ],
    "correctIndex": 3,
    "explanation": "process.argv contient toujours au moins le chemin de l'exécutable Node et le chemin du script. Les deux entrées sont des chaînes lorsque le code est exécuté comme un fichier.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 503,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nprocess.exitCode = 3;\nconsole.log(process.exitCode, typeof process.exitCode);\n```",
    "options": [
      "3 number",
      "3 string",
      "undefined number",
      "0 number"
    ],
    "correctIndex": 0,
    "explanation": "L'affectation de process.exitCode stocke le code numérique que le processus utilisera lorsqu'il se terminera naturellement. Sa lecture immédiate renvoie le nombre 3.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process"
    ]
  },
  {
    "id": 504,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.format(\"%s-%d\", \"a\", 5));\n```",
    "options": [
      "%s-%d",
      "a-%d",
      "a-5.0",
      "a-5"
    ],
    "correctIndex": 3,
    "explanation": "util.format() remplace %s par une chaîne et %d par un nombre selon les règles de formatage de Node. La chaîne résultante est \"a-5\".",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 505,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.inspect({ a: 1 }, { colors: false, depth: 0 }));\n```",
    "options": [
      "{ a: 1 }",
      "[object Object]",
      "\"{ a: 1 }\"",
      "{ a: undefined }"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect() produit une représentation lisible de l'objet. Avec une seule propriété primitive et les couleurs désactivées, la sortie est { a: 1 }.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 506,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst util = require(\"node:util\");\nconst f = util.promisify(cb => cb(null, 42));\nf().then(v => console.log(v));\n```",
    "options": [
      "null",
      "undefined",
      "42",
      "Il rejette avec une erreur"
    ],
    "correctIndex": 2,
    "explanation": "util.promisify() enveloppe une fonction à callback de style Node dans une fonction renvoyant une promesse. Le callback d'origine reçoit (null, 42), la promesse se résout donc à 42.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "promises"
    ]
  },
  {
    "id": 507,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { createHmac } = require(\"node:crypto\");\nconsole.log(createHmac(\"sha256\", \"key\").update(\"msg\").digest(\"hex\").length);\n```",
    "options": [
      "64",
      "32",
      "40",
      "128"
    ],
    "correctIndex": 0,
    "explanation": "Un condensé HMAC-SHA256 mesure 32 octets, et l'encodage hexadécimal utilise deux caractères par octet. La longueur affichée est donc 64.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto"
    ]
  },
  {
    "id": 508,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { timingSafeEqual } = require(\"node:crypto\");\nconst a = Buffer.from(\"aa\");\nconst b = Buffer.from(\"ab\");\ntry {\n  console.log(timingSafeEqual(a, b));\n} catch (e) {\n  console.log(e.code);\n}\n```",
    "options": [
      "ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
      "true",
      "undefined",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "timingSafeEqual() ne lève une erreur que lorsque les buffers ont des longueurs en octets différentes. Ici les deux buffers mesurent deux octets, la comparaison renvoie donc false sans lever d'erreur.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 509,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst os = require(\"node:os\");\nconst n = os.networkInterfaces();\nconsole.log(typeof n, Object.values(n).every(Array.isArray));\n```",
    "options": [
      "object false",
      "object true",
      "array true",
      "string true"
    ],
    "correctIndex": 1,
    "explanation": "os.networkInterfaces() renvoie un objet associant les noms d'interface à des tableaux d'enregistrements d'adresses. Chaque valeur de cet objet est donc un tableau.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 510,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst os = require(\"node:os\");\nconsole.log(typeof os.uptime(), os.uptime() >= 0, os.constants.signals.SIGHUP > 0);\n```",
    "options": [
      "number false true",
      "string true true",
      "number true true",
      "number true false"
    ],
    "correctIndex": 2,
    "explanation": "os.uptime() renvoie un nombre non négatif de secondes. Les numéros de signaux se trouvent sous os.constants.signals, où SIGHUP est un entier positif.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os",
      "process"
    ]
  },
  {
    "id": 511,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nconst rl = require(\"node:readline\").createInterface({ input, terminal: false });\nrl.on(\"line\", l => console.log(l.toUpperCase()));\ninput.write(\"hi\\n\");\n```",
    "options": [
      "HI",
      "hi",
      "undefined",
      "Rien n'est affiché"
    ],
    "correctIndex": 0,
    "explanation": "L'écriture d'une chaîne terminée par un saut de ligne dans le flux d'entrée fait émettre à readline un événement \"line\" avec \"hi\". L'écouteur la convertit en majuscules et affiche HI.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 512,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst tty = require(\"node:tty\");\nconst { Readable } = require(\"node:stream\");\nconst r = new Readable({ read() {} });\nconsole.log(tty.isatty(r), r.isTTY === undefined);\n```",
    "options": [
      "true false",
      "false false",
      "true true",
      "false true"
    ],
    "correctIndex": 3,
    "explanation": "Un Readable ordinaire n'est pas un terminal, tty.isatty() renvoie donc false. Contrairement à un tty.ReadStream, il n'a pas de propriété isTTY, l'égalité stricte avec undefined est donc vérifiée.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty",
      "streams"
    ]
  },
  {
    "id": 513,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { performance } = require(\"node:perf_hooks\");\nconst f = performance.timerify(function add(a, b) { return a + b; });\nconsole.log(f(2, 3), typeof f);\n```",
    "options": [
      "5 object",
      "5 function",
      "NaN function",
      "undefined function"
    ],
    "correctIndex": 1,
    "explanation": "performance.timerify() renvoie une fonction enveloppée qui enregistre le chronométrage tout en préservant la valeur de retour d'origine. Son appel avec 2 et 3 renvoie 5, et typeof vaut \"function\".",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 514,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nlet obj = { x: 1 };\nconst ref = new WeakRef(obj);\nconsole.log(ref.deref() === obj, typeof FinalizationRegistry);\n```",
    "options": [
      "false function",
      "true object",
      "true function",
      "undefined function"
    ],
    "correctIndex": 2,
    "explanation": "Tant que obj est encore fortement référencé, WeakRef.prototype.deref() renvoie ce même objet. FinalizationRegistry est un constructeur intégré, typeof vaut donc \"function\".",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management"
    ]
  },
  {
    "id": 515,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst util = require(\"node:util\");\nconst o = { [util.inspect.custom]() { return \"SECRET\"; } };\nconsole.log(util.inspect(o));\n```",
    "options": [
      "SECRET",
      "{ [Symbol(nodejs.util.inspect.custom)]: [Function] }",
      "undefined",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "util.inspect() respecte une fonction d'inspection personnalisée stockée sous le symbole util.inspect.custom. Sa valeur de retour est utilisée telle quelle comme chaîne d'inspection.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util",
      "debugging"
    ]
  },
  {
    "id": 516,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nfunction f() {\n  try { return \"try\"; }\n  finally { return \"finally\"; }\n}\nconsole.log(f());\n```",
    "options": [
      "try",
      "undefined",
      "try finally",
      "finally"
    ],
    "correctIndex": 3,
    "explanation": "Une instruction return dans un bloc finally écrase un return en attente du bloc try. f() renvoie donc \"finally\".",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 517,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { Readable } = require(\"node:stream\");\nconsole.log(new Readable({ read() {} }).readableHighWaterMark);\n```",
    "options": [
      "8192",
      "16384",
      "65536",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Pour un Readable en mode octets, le highWaterMark par défaut est 16 Kio, soit 16384 octets. La propriété readableHighWaterMark expose ce seuil configuré.",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams",
      "buffers"
    ]
  },
  {
    "id": 518,
    "type": "practical",
    "question": "Quel est l'ordre de sortie exact de ce script Node.js 20+ ?\n\n```\nconst fs = require(\"node:fs\");\nfs.readFile(__filename, () => {\n  setTimeout(() => console.log(\"timeout\"), 0);\n  setImmediate(() => console.log(\"immediate\"));\n});\n```",
    "options": [
      "timeout, immediate",
      "L'ordre d'enregistrement est préservé",
      "immediate, timeout",
      "Seul timeout est affiché"
    ],
    "correctIndex": 2,
    "explanation": "Dans un callback d'E/S, setImmediate est planifié dans la phase check de l'itération courante de la boucle tandis qu'un timer de 0 ms n'est éligible qu'à l'itération suivante. \"immediate\" s'affiche donc en premier.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "event-loop",
      "fs"
    ]
  },
  {
    "id": 519,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst id = setInterval(() => {}, 1000);\nid.unref();\nconsole.log(id.hasRef());\n```",
    "options": [
      "false",
      "true",
      "undefined",
      "Il lève une TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Timeout.prototype.unref() retire le timer de l'ensemble des handles actifs afin qu'il ne maintienne plus la boucle d'événements en vie. hasRef() renvoie donc false.",
    "docUrl": "https://nodejs.org/api/timers.html",
    "topics": [
      "timers"
    ]
  },
  {
    "id": 520,
    "type": "practical",
    "question": "Quel est l'ordre de sortie exact de ce script Node.js 20+ ?\n\n```\nprocess.on(\"exit\", () => console.log(\"exit\"));\nconsole.log(\"main\");\n```",
    "options": [
      "exit, main",
      "main, exit",
      "Seul main",
      "Seul exit"
    ],
    "correctIndex": 1,
    "explanation": "L'événement \"exit\" n'est émis qu'après la fin de tout le code synchrone du script. L'affichage synchrone de \"main\" a donc toujours lieu en premier.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "process",
      "event-loop"
    ]
  },
  {
    "id": 521,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst util = require(\"node:util\");\nconsole.log(util.types.isDate(new Date()), util.types.isDate({}));\n```",
    "options": [
      "false true",
      "true undefined",
      "true false",
      "false false"
    ],
    "correctIndex": 2,
    "explanation": "util.types fournit des vérifications de type qui survivent aux objets inter-domaines. isDate() renvoie true pour une instance Date et false pour un objet ordinaire.",
    "docUrl": "https://nodejs.org/api/util.html",
    "topics": [
      "util"
    ]
  },
  {
    "id": 522,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { randomBytes } = require(\"node:crypto\");\nconsole.log(randomBytes(4).length, randomBytes(4).toString(\"hex\").length);\n```",
    "options": [
      "4 4",
      "8 8",
      "4 8",
      "8 16"
    ],
    "correctIndex": 2,
    "explanation": "randomBytes(4) crée un Buffer de quatre octets. L'encodage hexadécimal utilise deux caractères par octet, ce qui produit une chaîne de huit caractères.",
    "docUrl": "https://nodejs.org/api/crypto.html",
    "topics": [
      "crypto",
      "buffers"
    ]
  },
  {
    "id": 523,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst os = require(\"node:os\");\nconsole.log(os.totalmem() > 0, os.freemem() <= os.totalmem());\n```",
    "options": [
      "true true",
      "true false",
      "false true",
      "false false"
    ],
    "correctIndex": 0,
    "explanation": "os.totalmem() rapporte la RAM système totale en octets et est positif. os.freemem() rapporte la RAM inutilisée, qui ne peut pas dépasser le total.",
    "docUrl": "https://nodejs.org/api/os.html",
    "topics": [
      "os"
    ]
  },
  {
    "id": 524,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { PassThrough } = require(\"node:stream\");\nconst input = new PassThrough();\nlet n = 0;\nrequire(\"node:readline\").createInterface({ input, terminal: false }).on(\"line\", () => n++);\ninput.end(\"a\\nb\\nc\\n\");\nsetImmediate(() => console.log(n));\n```",
    "options": [
      "0",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Readline émet un événement \"line\" par ligne d'entrée terminée par un saut de ligne. L'entrée contient trois lignes, et les données en file ont été traitées lorsque setImmediate s'exécute.",
    "docUrl": "https://nodejs.org/api/readline.html",
    "topics": [
      "readline",
      "streams"
    ]
  },
  {
    "id": 525,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst tty = require(\"node:tty\");\nconsole.log(tty.isatty(-1), typeof tty.ReadStream.prototype.setRawMode);\n```",
    "options": [
      "true function",
      "false function",
      "false undefined",
      "true undefined"
    ],
    "correctIndex": 1,
    "explanation": "Un descripteur de fichier invalide comme -1 n'est pas un terminal, isatty() renvoie donc false. tty.ReadStream.prototype définit setRawMode comme une fonction.",
    "docUrl": "https://nodejs.org/api/tty.html",
    "topics": [
      "tty"
    ]
  },
  {
    "id": 526,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { monitorEventLoopDelay } = require(\"node:perf_hooks\");\nconst h = monitorEventLoopDelay({ resolution: 10 });\nh.enable();\nconsole.log(typeof h.mean, typeof h.disable);\nh.disable();\n```",
    "options": [
      "number false",
      "string function",
      "number function",
      "object function"
    ],
    "correctIndex": 2,
    "explanation": "monitorEventLoopDelay() renvoie un IntervalHistogram dont la moyenne est une estimation numérique du délai. L'histogramme expose enable() et disable() comme des méthodes, typeof h.disable vaut donc \"function\".",
    "docUrl": "https://nodejs.org/api/perf_hooks.html",
    "topics": [
      "performance",
      "event-loop"
    ]
  },
  {
    "id": 527,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconsole.log(typeof process.memoryUsage.rss(), process.memoryUsage.rss() > 0);\n```",
    "options": [
      "number true",
      "number false",
      "string true",
      "object true"
    ],
    "correctIndex": 0,
    "explanation": "process.memoryUsage.rss() est un accesseur léger renvoyant la taille de l'ensemble résident sous forme de nombre d'octets. Un processus en marche occupe toujours une certaine mémoire.",
    "docUrl": "https://nodejs.org/learn/diagnostics/memory",
    "topics": [
      "memory-management",
      "process"
    ]
  },
  {
    "id": 528,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconsole.log(typeof process.report.getReport, Object.keys(process.report.getReport().header).length > 0);\n```",
    "options": [
      "object true",
      "function false",
      "undefined true",
      "function true"
    ],
    "correctIndex": 3,
    "explanation": "process.report.getReport() est une fonction qui produit de façon synchrone un rapport de diagnostic structuré. Sa section header contient des champs de métadonnées comme reportVersion et nodeVersion.",
    "docUrl": "https://nodejs.org/api/process.html",
    "topics": [
      "debugging",
      "process"
    ]
  },
  {
    "id": 529,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nprocess.on(\"uncaughtException\", e => console.log(\"caught\", e.message));\nthrow new Error(\"boom\");\nconsole.log(\"after\");\n```",
    "options": [
      "caught boom, puis after",
      "caught boom uniquement",
      "after uniquement",
      "Une erreur non interceptée termine toujours le processus"
    ],
    "correctIndex": 1,
    "explanation": "L'écouteur uncaughtException traite l'erreur levée et affiche \"caught boom\". L'exécution du script courant ne reprend pas après le throw, \"after\" n'est donc jamais affiché.",
    "docUrl": "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    "topics": [
      "error-handling",
      "debugging"
    ]
  },
  {
    "id": 530,
    "type": "practical",
    "question": "Qu'affiche ce script Node.js 20+ ?\n\n```\nconst { Transform } = require(\"node:stream\");\nconst t = new Transform({\n  transform(c, e, cb) { cb(null, c.toString().toUpperCase()); }\n});\nt.on(\"data\", d => console.log(d.toString()));\nt.end(\"hi\");\n```",
    "options": [
      "hi",
      "Hi",
      "HI",
      "Rien n'est affiché"
    ],
    "correctIndex": 2,
    "explanation": "Le flux Transform convertit chaque bloc entrant en chaîne en majuscules et le pousse vers le côté lisible. L'écouteur \"data\" reçoit donc \"HI\".",
    "docUrl": "https://nodejs.org/api/stream.html",
    "topics": [
      "streams"
    ]
  }
];
