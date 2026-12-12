# ⚡ Node.js Test Game

A fast IT quiz game about Node.js, built with React + Vite. Ships 500
questions in English, Français, 中文 and Русский.

- ❓ 500 questions, shuffled order and answers every run, each with a
  short explanation and a documentation link shown after answering.
- 🎯 **Question types:** *Mixed interview*, *Theoretical* (conceptual /
  interview questions) and *Practical* (code-reading, output-prediction
  and application questions).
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
- ⏱️ Configurable base timer: 15s (default), 20s, 30s or 60s, chosen on
  the start screen and remembered. Practical and code-fence questions get
  1.5× the base (`timeMultiplierFor` in `src/game/engine.js`); a question
  may override with its own `timeMultiplier`, or an absolute `timeLimit`
  that beats the multiplier. Changing the base with a round pending
  discards that round, like changing the game mode.
- ❤️ 3 lives in Standard mode — a wrong answer or a timeout costs one life.
- 📝 Mistakes review with explanations and docs links at the end of a round.
- 🖥️ **Presentation:** retro-PC blocky panels, monospace type,
  keyboard-style answer keys `[A]`–`[D]`, CRT texture; restrained so content
  stays readable. The look follows `javascript_test_game/` (the reference
  implementation); this game's identity is its Node.js accent colour
  (`#2563eb` light / `#4f83ff` dark), title and questions.
- 🌍 4 languages — English, Français, 中文, Русский — switchable in the
  header with SVG flags; the choice is remembered and the UI + all questions
  are fully translated.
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

- **Questions & explanations:** `src/i18n/questions/<code>.js`, wired from
  the standalone 500-question bank (format: `id`, `question`, `options` ×4,
  `correctIndex`, `explanation`, `topics` and `docUrl`). Question texts use
  a small markdown subset: fenced code blocks render as code blocks and
  backtick spans as inline code.
- **Theoretical vs practical:** `src/data/questionTypes.js` (each question's
  own `type`, with a topic-derived fallback by id; `mixed`, `theoretical`,
  `practical` rounds); `questionsForMode()` performs type and topic
  filtering, where a question matches when it has any of the selected topics
  (no topic selected means all topics).
- **Topic registry & labels:** `topics.json` at the repository root; slugs are
  language-neutral and `questionTypes.js` builds the filters from them.
- **Documentation links:** each question's own `docUrl` powers the "Learn more"
  links in feedback and in the review list.
- **Game rules** (default and selectable base seconds per question
  (`TIMER_OPTIONS`), lives, round size, endless retry gap and mastery
  target): `GAME_CONFIG` and `GAME_MODES` in `src/data/questions.js`; the
  round and endless queue logic, saved-timer validation
  (`normalizeTimerOption`) and per-question time scaling
  (`timeMultiplierFor`) live in `src/game/engine.js` (covered by `npm test`).
- **Preference storage:** `src/storage.js` handles theme, language, question
  mode, topic selection, game mode and the base timer.
- **Styling / themes:** `src/styles.css` (CSS variables for dark & light, the
  shared design tokens, mascot, celebration effects, keyboard controls,
  responsive breakpoints, reduced motion).

## Languages (i18n)

Supported: `en` English, `fr` Français, `zh` 中文 (Simplified), `ru` Русский.
The language is auto-detected from the browser on first visit, remembered in
`localStorage`, and switchable from the header. Switching language mid-game
returns to the start screen so a round never mixes languages. If a language's
question chunk fails to load (e.g. a stale tab after a redeploy), the start
screen shows a load error with a Retry button (which reloads the page —
browsers cache a failed module load until then) instead of the empty-filter
message.

```
src/i18n/
├── index.js            # registry: SUPPORTED_LANGUAGES, detectLanguage(),
│                       # getUI(), loadQuestions(), format("{key}", params)
├── locales/            # UI strings: en.js fr.js zh.js ru.js
└── questions/          # questions: en.js fr.js zh.js ru.js (500 each)
```

**Add a language:** copy `locales/en.js` → `locales/<code>.js` and
`questions/en.js` → `questions/<code>.js`, translate both, then register the
code in `src/i18n/index.js` (`SUPPORTED_LANGUAGES`, `uiByLanguage`,
`questionLoaders`). Keep the same keys, ids, option order and
`correctIndex` as `en.js`. No component changes needed.

## Planned siblings

More IT test games (HTML, CSS, Python, Git…) can reuse this structure —
copy the folder, swap `src/i18n/questions/en.js` and `topics.json`, done.
