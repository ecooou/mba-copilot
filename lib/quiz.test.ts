import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_LENGTH, quizLabel, quizPrompt, quizTopic } from './quiz.ts';

test('an empty or blank box quizzes on the whole documents', () => {
  assert.equal(quizTopic(''), null);
  assert.equal(quizTopic('   '), null);
});

test('a typed topic is trimmed', () => {
  assert.equal(quizTopic('  pricing strategy \n'), 'pricing strategy');
});

test('a quiz on a topic names the topic, so the search finds its passages', () => {
  const prompt = quizPrompt('pricing strategy');
  assert.match(prompt, /Quiz me on "pricing strategy" in my documents\./);
});

test('a quiz without a topic asks for the key ideas', () => {
  assert.match(quizPrompt(null), /key concepts, frameworks, definitions/);
});

test('the quiz asks for a fixed number of questions, holds back the answers and grades', () => {
  const prompt = quizPrompt(null);
  assert.match(prompt, new RegExp(`exactly ${QUIZ_LENGTH} questions`));
  assert.match(prompt, /Don't give the answers yet/);
  assert.match(prompt, new RegExp(`score out of ${QUIZ_LENGTH}`));
});

test('the chat shows a short label rather than the whole prompt', () => {
  assert.equal(quizLabel(null), 'Quiz me on my documents');
  assert.equal(quizLabel('pricing'), 'Quiz me on: pricing');
});
