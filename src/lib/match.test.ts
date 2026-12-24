import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARDS, type Answer } from '../data/cards.ts';
import { findCircles } from './match.ts';

const answerAll = (answer: Answer) => CARDS.map(() => answer);

test('uma área com mais respostas positivas vence sozinha', () => {
  const answers = CARDS.map((card): Answer => (card.circleId === 'bertha' ? 'already' : 'explore'));
  assert.deepEqual(findCircles(answers), ['bertha']);
});

test('empate devolve todos os círculos empatados', () => {
  assert.equal(findCircles(answerAll('already')).length, 4);
});

test('sem nenhuma conexão, devolve lista vazia', () => {
  assert.deepEqual(findCircles(answerAll('notyet')), []);
});

test('cada círculo tem dois cards', () => {
  for (const id of ['ada', 'bertha', 'enedina', 'katherine']) {
    assert.equal(CARDS.filter((card) => card.circleId === id).length, 2);
  }
});
