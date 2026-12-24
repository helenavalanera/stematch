import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compareProfiles, type AffinityProfile } from './affinity.ts';

const me: AffinityProfile = { city: 'São Paulo', moment: 'switch', feeling: 'restart', goals: ['job'], interests: ['Documentários'] };

test('encontra o que as duas têm em comum, sem ligar para acentos na cidade', () => {
  const result = compareProfiles(me, { ...me, city: 'sao paulo ', goals: ['job', 'abroad'] });
  assert.deepEqual(result, { sameMoment: true, sameFeeling: true, sameCity: true, goals: ['job'], interests: ['Documentários'], score: 10 });
});

test('campos vazios não contam como iguais', () => {
  const blank = { ...me, city: '', feeling: null };
  const result = compareProfiles(blank, blank);
  assert.equal(result.sameCity, false);
  assert.equal(result.sameFeeling, false);
});

test('viver o mesmo momento vale mais do que ter um gosto em comum', () => {
  const sameMoment = compareProfiles(me, { ...me, city: '', feeling: null, goals: [], interests: [] });
  const sameTaste = compareProfiles(me, { ...me, city: '', moment: 'first', feeling: null, goals: ['job'] });
  assert.ok(sameMoment.score > sameTaste.score);
});
