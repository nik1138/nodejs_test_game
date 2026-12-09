# ⚡ Node.js Test Game

A fast IT quiz game about Node.js, built with React + Vite. This build is
English only and ships 30 starter questions; a standalone 500-question bank
with topics is available separately.

- ❓ 30 starter questions, shuffled order and answers every run, each with a
  short explanation and a documentation link shown after answering. A
  standalone 500-question bank with topic metadata is available separately.
- 🎯 **Question types:** *Mixed interview*, *Theoretical* (18 conceptual /
  interview questions, ids 1-18) and *Practical* (12 code-reading,
  output-prediction and application questions, ids 19-30).
- 🏷️ **Topic filters:** pick any topics from `topics.json` and combine them with
  a question type. A question is kept when it has any of the selected topics;
  selecting no topic means all topics. The filter panel starts collapsed and
  expands on demand.
- 🎮 **Two game modes:** the radio group above the question-type filter picks
  the session shape.
  - **Standard:** 20 questions, 3 lives — a wrong answer or timeout costs one
    life.
  - **Endless:** unlimited questions and no lives. A missed question returns
    after 3 other questions, and is mastered only after **3 correct answers in
    a row**; another mistake resets its streak. End the session from the pause
    menu to see the summary.
- 🦉 **Happy owl mascot** cheers you on with celebration effects for correct
  answers and at the results screen of a successful round.
- ⏸️ **Pause menu:** Resume, Restart round, Return to menu and — in Endless —
  End session. A round can be resumed only while this page stays open; no
  round, score or result is written to disk or browser storage.
- ⏱️ 15-second timer per question (a question may override it with its own
  `timeLimit`).
- ❤️ 3 lives in Standard mode — a wrong answer or a timeout costs one life.
- 📝 Mistakes review with explanations and docs links at the end of a round.
- 🖥️ **Presentation:** soft rounded panels, keyboard-style answer keys
  `[A]`/`[B]`/`[C]`/`[D]`, a blue accent and dark/light themes; the shared
  spacing, type and layout tokens defined in `src/styles.css` are used, while
  the palette and corner radius are this game's own identity.
- 🇬🇧 English only — the i18n registry is kept small and reusable so another
  language can be added later without touching components.
- 📱 **Responsive + accessible:** semantic landmarks, headings, forms, lists,
  live regions, skip navigation, focus management, keyboard shortcuts, touch
  targets, reduced-motion and small-screen layouts; light/dark contrast checks.
- 🌙☀️ Dark / light mode toggle (remembers your choice, respects your OS on
  first visit). Theme, language and filter preferences are the only values
  kept in `localStorage`, using the `nodejs-test-game-` prefix.
- ⌨️ Keyboard support: `1-4` or `A-D` to answer, `Enter` to continue, `Escape`
  to open the pause menu.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). `node_modules` is
already included in this folder copy, so a network install is optional.

## Build for production

```bash
npm test          # engine + endless queue tests (Node's built-in runner)
npm run build
npm run preview   # optional: check the production build locally
```

The static site is generated into `dist/`. The Vite config uses a relative
base path (`base: './'`), so the build can be served from any sub-path.

## Customize

- **Questions & explanations:** `src/i18n/questions/en.js`
  (format: `id`, `question`, `options` ×4, `correctIndex`, `explanation`,
  `topics` and `docUrl`). To use the standalone 500-question bank, replace
  this file with the bank module and keep unique ids.
- **Theoretical vs practical:** `src/data/questionTypes.js`
  (`QUESTION_TYPE_BY_ID` maps ids 1-18 to `theoretical` and 19-30 to
  `practical`; `mixed`, `theoretical`, `practical` rounds); `questionsForMode()`
  performs type and topic filtering, where a question matches when it has any
  of the selected topics (no topic selected means all topics).
- **Topic registry & labels:** `topics.json` at the repository root; slugs are
  language-neutral and `questionTypes.js` builds the filters from them.
- **Documentation links:** each question's own `docUrl` powers the "Learn more"
  links in feedback and in the review list.
- **Game rules** (seconds per question, lives, round size, endless retry gap
  and mastery target): `GAME_CONFIG` and `GAME_MODES` in
  `src/data/questions.js`; the round and endless queue logic lives in
  `src/game/engine.js` (covered by `npm test`).
- **Preference storage:** `src/storage.js` handles theme, language, question
  mode, topic selection and game mode.
- **Styling / themes:** `src/styles.css` (CSS variables for dark & light, the
  shared design tokens, mascot, celebration effects, keyboard controls,
  responsive breakpoints, reduced motion).

## Languages (i18n)

Supported: `en` English only. The language is auto-detected from the browser
on first visit and the choice is kept in `localStorage`; the header language
picker shows the single registered option. The registry is intentionally
reusable:

```
src/i18n/
├── index.js            # registry: SUPPORTED_LANGUAGES, detectLanguage(),
│                       # getUI(), getQuestions(), format("{key}", params)
├── locales/            # UI strings: en.js
└── questions/          # questions: en.js (30 starter questions)
```

**Add a language later:** copy `locales/en.js` → `locales/<code>.js` and
`questions/en.js` → `questions/<code>.js`, translate both, then register the
code in `src/i18n/index.js` (`SUPPORTED_LANGUAGES`, `uiByLanguage`,
`questionsByLanguage`). Keep the same keys, ids, option order and
`correctIndex` as `en.js`. No component changes needed.

## Planned siblings

More IT test games (HTML, CSS, Python, Git…) can reuse this structure —
copy the folder, swap `src/i18n/questions/en.js` and `topics.json`, done.
