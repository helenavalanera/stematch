import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARDS, type Answer, type CircleId } from '../data/cards.ts';
import { WOMEN } from '../data/women.ts';
import { circleOf, matchesPreferences, pickWomen, type WomenPreferences } from './pickWomen.ts';

const CIRCLES: CircleId[] = ['ada', 'bertha', 'enedina', 'katherine'];
const answers: Answer[] = ['yes', 'no', 'yes', 'no', 'yes', 'no', 'no', 'yes', 'no', 'yes', 'no', 'no'];
const names = (women: { name: string }[]) => women.map((woman) => woman.name);

test('em qualquer combinação, o grupo é variado e do círculo dela', () => {
  for (let code = 0; code < 2 ** CARDS.length; code += 5) {
    const combination = CARDS.map((_, index): Answer => ((code >> index) % 2 ? 'yes' : 'no'));
    for (const id of CIRCLES) {
      const picked = pickWomen(WOMEN, id, combination);
      assert.equal(new Set(names(picked)).size, 6);
      assert.ok(picked.every((woman) => circleOf(woman) === id));
      assert.ok(picked.filter((woman) => woman.stage === 'pioneer').length <= 1);
      assert.ok(new Set(picked.map((woman) => woman.region)).size >= 3, `pouca variedade: ${names(picked)}`);
    }
  }
});

test('"ver outras" não repete ninguém', () => {
  const first = names(pickWomen(WOMEN, 'ada', answers));
  const second = names(pickWomen(WOMEN, 'ada', answers, { seen: first }));
  assert.equal(second.length, 6);
  assert.ok(second.every((name) => !first.includes(name)));
});

test('quando ela escolhe lugares e momentos, todas atendem', () => {
  const choices: WomenPreferences[] = [
    { moments: [], places: ['Nordeste'] },
    { moments: ['starting', 'switched'], places: [] },
    { moments: ['building', 'established'], places: ['Nordeste', 'Sudeste'] },
  ];
  for (const preferences of choices) {
    const picked = pickWomen(WOMEN, 'bertha', answers, { preferences });
    assert.ok(picked.length > 0);
    assert.ok(picked.every((woman) => matchesPreferences(woman, preferences)));
  }
});

test('são 200 mulheres, sem repetição, com fonte e com um card correspondente', () => {
  assert.equal(new Set(names(WOMEN)).size, 200);
  assert.ok(WOMEN.every((woman) => woman.source.startsWith('https://') && woman.note.length > 20));
  assert.ok(WOMEN.every((woman) => circleOf(woman) !== undefined));
  assert.ok(WOMEN.every((woman) => woman.links.every((link) => /^https?:\/\//.test(link.url))));
});
