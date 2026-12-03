/** "Quiz me" helpers, free of React imports so `node --test` runs them directly. */

/** How many questions one quiz asks. */
export const QUIZ_LENGTH = 5;

/** A topic the student typed, trimmed; an empty box means the documents' key ideas. */
export function quizTopic(input: string): string | null {
  const topic = input.trim();
  return topic.length > 0 ? topic : null;
}

/** Tick or untick one document in the quiz window. */
export function toggleQuizDocument(selected: string[], id: string): string[] {
  return selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id];
}

/** A document's name without its folders, as the chat shows it. */
function baseName(path: string): string {
  return path.split('/').pop() || path;
}

/**
 * The chat message that starts a quiz. It goes through the normal chat route, so it is
 * also the text the search embeds: it names the kinds of passages worth quizzing on (or
 * the student's topic) so the closest passages are the substantive ones. With more than
 * one document, it asks for questions from each of them.
 */
export function quizPrompt(topic: string | null, documentNames: string[] = []): string {
  const subject = topic
    ? `"${topic}" in my documents`
    : 'the key concepts, frameworks, definitions, figures and conclusions in my documents';
  const names = documentNames.map(baseName);
  const spread =
    names.length > 1
      ? [`Spread the questions across these documents: ${names.join(', ')}.`]
      : names.length === 1
        ? [`The quiz is on ${names[0]}.`]
        : [];
  return [
    `Quiz me on ${subject}.`,
    ...spread,
    `Write exactly ${QUIZ_LENGTH} questions, numbered 1 to ${QUIZ_LENGTH}, using only the excerpts`,
    'from my documents. Mix recall questions (a fact, a number, a definition) with',
    'application questions (why something matters, or how a framework applies).',
    "Don't give the answers yet: end with \"Reply with your answers and I'll grade them.\"",
    'When I reply, grade each answer as correct, partly correct or incorrect, give the right',
    `answer with its source document, and finish with my score out of ${QUIZ_LENGTH}.`,
  ].join(' ');
}

/** The short label the chat shows for the student's quiz request, instead of the prompt. */
export function quizLabel(topic: string | null, documentNames: string[] = []): string {
  const names = documentNames.map(baseName);
  const on =
    names.length === 0
      ? 'my documents'
      : names.length <= 3
        ? names.join(', ')
        : `${names.slice(0, 2).join(', ')} and ${names.length - 2} more`;
  return topic ? `Quiz me on "${topic}" in ${on}` : `Quiz me on ${on}`;
}
