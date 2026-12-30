import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NEWS } from '../data/news.ts';
import { deadlinesFor, feedFor, suggestionsFor } from './feed.ts';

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

test('o feed mistura oportunidades e todas as notícias, sem repetir', () => {
  const feed = feedFor(profile, today);
  assert.deepEqual(feed.slice(0, 3).map(({ type }) => type), ['opportunity', 'opportunity', 'news']);
  assert.equal(feed.filter(({ type }) => type === 'news').length, NEWS.length);
  assert.equal(new Set(feed.map(({ id }) => id)).size, feed.length);
});

test('os prazos vêm do mais próximo ao mais distante', () => {
  const dates = deadlinesFor(profile, today).map(({ deadline }) => deadline!);
  assert.ok(dates.length > 0 && dates.every((date) => date >= today));
  assert.deepEqual(dates, [...dates].sort());
});
