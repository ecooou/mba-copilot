/** "Quiz me" helpers, free of React imports so `node --test` runs them directly. */

/** How many questions one quiz asks. */
export const QUIZ_LENGTH = 5;

/** A topic the student typed, trimmed; an empty box means the documents' key ideas. */
export function quizTopic(input: string): string | null {
  const topic = input.trim();
  return topic.length > 0 ? topic : null;
}

/**
 * The chat message that starts a quiz. It goes through the normal chat route, so it is
 * also the text the search embeds: it names the kinds of passages worth quizzing on (or
 * the student's topic) so the closest passages are the substantive ones.
 */
export function quizPrompt(topic: string | null): string {
  const subject = topic
    ? `"${topic}" in my documents`
    : 'the key concepts, frameworks, definitions, figures and conclusions in my documents';
  return [
    `Quiz me on ${subject}.`,
    `Write exactly ${QUIZ_LENGTH} questions, numbered 1 to ${QUIZ_LENGTH}, using only the excerpts`,
    'from my documents. Mix recall questions (a fact, a number, a definition) with',
    'application questions (why something matters, or how a framework applies).',
    "Don't give the answers yet: end with \"Reply with your answers and I'll grade them.\"",
    'When I reply, grade each answer as correct, partly correct or incorrect, give the right',
    `answer with its source document, and finish with my score out of ${QUIZ_LENGTH}.`,
  ].join(' ');
}

/** The short label the chat shows for the student's quiz request, instead of the prompt. */
export function quizLabel(topic: string | null): string {
  return topic ? `Quiz me on: ${topic}` : 'Quiz me on my documents';
}
