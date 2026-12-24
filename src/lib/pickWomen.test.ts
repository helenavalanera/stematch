import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Answer } from '../data/cards.ts';
import { WOMEN } from '../data/women.ts';
import { pickWomen } from './pickWomen.ts';

const answers: Answer[] = ['already', 'notyet', 'explore', 'notyet', 'already', 'notyet', 'notyet', 'notyet'];

test('mostra três mulheres diferentes, só do círculo encontrado', () => {
  const picked = pickWomen(WOMEN, ['ada'], answers);
  assert.equal(new Set(picked.map((woman) => woman.name)).size, 3);
  assert.ok(picked.every((woman) => woman.circleId === 'ada'));
});

test('respostas iguais mostram as mesmas mulheres, e "ver outras" muda o grupo', () => {
  assert.deepEqual(pickWomen(WOMEN, ['ada'], answers), pickWomen(WOMEN, ['ada'], answers));
  assert.notDeepEqual(pickWomen(WOMEN, ['ada'], answers), pickWomen(WOMEN, ['ada'], answers, 1));
});

test('sem círculo, não inventa resultado', () => {
  assert.deepEqual(pickWomen(WOMEN, [], answers), []);
});

test('são 200 mulheres, 50 por círculo, sem repetição e com fonte', () => {
  assert.equal(new Set(WOMEN.map((woman) => woman.name)).size, 200);
  for (const id of ['ada', 'bertha', 'enedina', 'katherine']) {
    assert.equal(WOMEN.filter((woman) => woman.circleId === id).length, 50);
  }
  assert.ok(WOMEN.every((woman) => woman.source.startsWith('https://') && woman.note.length > 20));
});
