import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARDS, type Answer } from '../data/cards.ts';
import { WOMEN } from '../data/women.ts';
import { matchesPreference, pickWomen } from './pickWomen.ts';

const OPTIONS: Answer[] = ['already', 'explore', 'notyet'];
const answers: Answer[] = ['already', 'notyet', 'explore', 'notyet', 'already', 'notyet', 'notyet', 'explore'];
const names = (women: { name: string }[]) => women.map((woman) => woman.name);

test('em qualquer combinação de respostas, o grupo é variado e só fala do que ela marcou', () => {
  for (let code = 1; code < 3 ** 8; code += 7) {
    const combination = CARDS.map((_, index) => OPTIONS[Math.floor(code / 3 ** index) % 3]);
    const liked = CARDS.filter((_, index) => combination[index] !== 'notyet').map((card) => card.interest);
    const picked = pickWomen(WOMEN, combination);
    if (liked.length === 0) {
      assert.deepEqual(picked, []);
      continue;
    }
    assert.equal(new Set(names(picked)).size, 6);
    assert.ok(picked.every((woman) => liked.includes(woman.interest)));
    assert.ok(picked.filter((woman) => woman.stage === 'pioneer').length <= 1);
    assert.ok(new Set(picked.map((woman) => woman.region)).size >= 3, `pouca variedade: ${names(picked)}`);
  }
});

test('"ver outras" não repete ninguém', () => {
  const first = names(pickWomen(WOMEN, answers));
  const second = names(pickWomen(WOMEN, answers, { seen: first }));
  assert.equal(second.length, 6);
  assert.ok(second.every((name) => !first.includes(name)));
});

test('quando ela escolhe um lugar ou momento, todas atendem', () => {
  for (const preference of ['Nordeste', 'starting', 'switched'] as const) {
    const picked = pickWomen(WOMEN, answers, { preference });
    assert.ok(picked.length > 0);
    assert.ok(picked.every((woman) => matchesPreference(woman, preference)));
  }
});

test('são 200 mulheres, sem repetição, com fonte e com um card correspondente', () => {
  const interests = CARDS.map((card) => card.interest);
  assert.equal(new Set(names(WOMEN)).size, 200);
  assert.ok(WOMEN.every((woman) => woman.source.startsWith('https://') && woman.note.length > 20));
  assert.ok(WOMEN.every((woman) => interests.includes(woman.interest)));
  assert.ok(WOMEN.every((woman) => woman.links.every((link) => /^https?:\/\//.test(link.url))));
});
