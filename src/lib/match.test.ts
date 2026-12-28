import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARDS, type Answer } from '../data/cards.ts';
import { CARDS_PER_CIRCLE, countByCircle, findCircle, findCircles } from './match.ts';

const answerAll = (answer: Answer) => CARDS.map(() => answer);
const onlyBertha = CARDS.map((card): Answer => (card.circleId === 'bertha' ? 'yes' : 'no'));

test('a área com mais "Já fiz" vence sozinha', () => {
  assert.deepEqual(findCircles(onlyBertha), ['bertha']);
  assert.equal(findCircle(onlyBertha, null), 'bertha');
});

test('empate espera a escolha dela', () => {
  assert.equal(findCircles(answerAll('yes')).length, 4);
  assert.equal(findCircle(answerAll('yes'), null), null);
  assert.equal(findCircle(answerAll('yes'), 'ada'), 'ada');
});

test('a escolha do desempate não muda um resultado sem empate', () => {
  assert.equal(findCircle(onlyBertha, 'ada'), 'bertha');
});

test('sem nenhum "Já fiz" ou antes do último card, não há círculo', () => {
  assert.deepEqual(findCircles(answerAll('no')), []);
  assert.equal(findCircle(answerAll('yes').slice(1), 'ada'), null);
});

test('conta os "Já fiz" de cada área', () => {
  assert.deepEqual(countByCircle(onlyBertha), { ada: 0, bertha: CARDS_PER_CIRCLE, enedina: 0, katherine: 0 });
});

test('todas as áreas têm três cards', () => {
  for (const id of ['ada', 'bertha', 'enedina', 'katherine']) {
    assert.equal(CARDS.filter((card) => card.circleId === id).length, 3);
  }
});
