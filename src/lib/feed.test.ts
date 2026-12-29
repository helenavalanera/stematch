import assert from 'node:assert/strict';
import { test } from 'node:test';
import { feedFor, suggestionsFor } from './feed.ts';

const profile = { circles: ['ada' as const], moment: 'first' as const, goals: ['job' as const] };
const today = '2026-12-29';

test('sugere só o que está aberto, na área dela, começando pelo que ela procura', () => {
  const suggestions = suggestionsFor(profile, today);
  assert.equal(suggestions.length, 3);
  assert.equal(suggestions[0].item.kind, 'job');
  for (const { item } of suggestions) {
    assert.ok(item.circleIds.includes('ada'));
    assert.ok(!item.deadline || item.deadline >= today);
  }
});

test('o feed tem notícias e não repete as sugestões', () => {
  const suggested = suggestionsFor(profile, today).map(({ item }) => item);
  const feed = feedFor(profile, today);
  assert.equal(feed[0].type, 'news');
  assert.ok(feed.every((entry) => entry.type === 'news' || !suggested.includes(entry.item)));
});
