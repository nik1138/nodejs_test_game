import topicRegistry from '../../topics.json' with { type: 'json' };

export const QUESTION_TYPES = ['theoretical', 'practical'];
export const QUESTION_MODES = ['mixed', ...QUESTION_TYPES];

// Canonical topic registry: stable slugs and display labels come from
// nodejs_test_game/topics.json. Filters never accept free-text topics.
export const QUESTION_TOPIC_REGISTRY = topicRegistry;
export const QUESTION_TOPICS = topicRegistry.map((topic) => topic.slug);
export const QUESTION_TOPIC_BY_SLUG = Object.fromEntries(
  topicRegistry.map((topic) => [topic.slug, topic]),
);
const validTopicSlugs = new Set(QUESTION_TOPICS);

// The 30 starter questions are split by id: 1-18 theoretical, 19-30 practical.
// Custom banks can provide an explicit type on each question instead.
export const QUESTION_TYPE_BY_ID = Object.fromEntries(
  Array.from({ length: 30 }, (_, index) => [
    index + 1,
    index < 18 ? 'theoretical' : 'practical',
  ]),
);

export function questionType(question) {
  if (QUESTION_TYPES.includes(question.type)) return question.type;
  return QUESTION_TYPE_BY_ID[question.id] ?? 'theoretical';
}

// Node questions carry their own topics arrays. Only registry slugs are kept.
export function questionTopicSlugs(question) {
  if (!Array.isArray(question.topics)) return [];
  const validTopics = question.topics.filter((topic) => validTopicSlugs.has(topic));
  return [...new Set(validTopics)].slice(0, 3);
}

export function questionTopicLabel(slug, language = 'en') {
  const topic = QUESTION_TOPIC_BY_SLUG[slug];
  if (!topic) return null;
  return topic.labels?.[language] ?? topic.label ?? slug;
}

export function questionTopicLabels(question) {
  return questionTopicSlugs(question)
    .map((slug) => questionTopicLabel(slug))
    .filter(Boolean);
}

export function questionsForMode(questions, mode, selectedTopics = []) {
  const typeFiltered =
    mode === 'mixed' ? questions : questions.filter((question) => questionType(question) === mode);
  if (selectedTopics.length === 0) return typeFiltered;

  // Registry slugs only; callers cannot inject arbitrary topic strings.
  const selected = [...new Set(selectedTopics)];
  if (!selected.every((topic) => validTopicSlugs.has(topic))) return [];

  // A question matches when it has any of the selected topics.
  return typeFiltered.filter((question) => {
    const questionTopics = new Set(questionTopicSlugs(question));
    return selected.some((topic) => questionTopics.has(topic));
  });
}
