import assert from 'node:assert/strict';
import { test } from 'node:test';
import { activitiesFor, suggestionsFor } from './feed.ts';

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

test('o feed avisa primeiro sobre o que ela procura, e só onde há algo aberto', () => {
  const feed = activitiesFor(profile, today);
  assert.ok(feed[0].type === 'update' && feed[0].kind === 'job');
  assert.ok(feed.every((entry) => entry.type === 'news' || entry.open > 0));
  assert.equal(new Set(feed.map((entry) => entry.id)).size, feed.length);
});
