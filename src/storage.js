// Preference-only storage. Quiz progress, scores and rounds are never stored.
export const STORAGE_KEYS = {
  theme: 'nodejs-test-game-theme',
  language: 'nodejs-test-game-language',
  questionMode: 'nodejs-test-game-question-mode',
  questionTopics: 'nodejs-test-game-question-topics',
  gameMode: 'nodejs-test-game-game-mode',
  timer: 'nodejs-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
