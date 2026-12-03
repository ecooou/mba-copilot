import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_LENGTH, quizLabel, quizPrompt, quizTopic, toggleQuizDocument } from './quiz.ts';

test('an empty or blank box quizzes on the whole documents', () => {
  assert.equal(quizTopic(''), null);
  assert.equal(quizTopic('   '), null);
});

test('a typed topic is trimmed', () => {
  assert.equal(quizTopic('  pricing strategy \n'), 'pricing strategy');
});

test('ticking adds a document and unticking removes it', () => {
  assert.deepEqual(toggleQuizDocument(['a'], 'b'), ['a', 'b']);
  assert.deepEqual(toggleQuizDocument(['a', 'b'], 'a'), ['b']);
  assert.deepEqual(toggleQuizDocument([], 'a'), ['a']);
});

test('a quiz on a topic names the topic, so the search finds its passages', () => {
  const prompt = quizPrompt('pricing strategy');
  assert.match(prompt, /Quiz me on "pricing strategy" in my documents\./);
});

test('a quiz without a topic asks for the key ideas', () => {
  assert.match(quizPrompt(null), /key concepts, frameworks, definitions/);
});

test('a quiz on several documents spreads the questions across them, by file name', () => {
  const prompt = quizPrompt(null, ['Finance/Case A.pdf', 'Syllabus.pdf']);
  assert.match(prompt, /Spread the questions across these documents: Case A\.pdf, Syllabus\.pdf\./);
});

test('a quiz on one document names it', () => {
  assert.match(quizPrompt(null, ['Syllabus.pdf']), /The quiz is on Syllabus\.pdf\./);
});

test('the quiz asks for a fixed number of questions, holds back the answers and grades', () => {
  const prompt = quizPrompt(null);
  assert.match(prompt, new RegExp(`exactly ${QUIZ_LENGTH} questions`));
  assert.match(prompt, /Don't give the answers yet/);
  assert.match(prompt, new RegExp(`score out of ${QUIZ_LENGTH}`));
});

test('the chat shows a short label naming the documents rather than the whole prompt', () => {
  assert.equal(quizLabel(null), 'Quiz me on my documents');
  assert.equal(quizLabel(null, ['Finance/Case A.pdf']), 'Quiz me on Case A.pdf');
  assert.equal(quizLabel('pricing', ['a.pdf', 'b.pdf']), 'Quiz me on "pricing" in a.pdf, b.pdf');
  assert.equal(
    quizLabel(null, ['a.pdf', 'b.pdf', 'c.pdf', 'd.pdf', 'e.pdf']),
    'Quiz me on a.pdf, b.pdf and 3 more',
  );
});
