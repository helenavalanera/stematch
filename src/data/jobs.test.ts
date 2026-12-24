import assert from 'node:assert/strict';
import { test } from 'node:test';
import { todayInBrasilia } from '../lib/dates.ts';
import { openJobs } from './jobs.ts';

test('a vaga aparece até o último dia e some no seguinte', () => {
  const hasMotiva = (today: string) => openJobs(['enedina'], today).some((job) => job.company === 'Motiva');
  assert.equal(hasMotiva('2027-01-12'), true);
  assert.equal(hasMotiva('2027-01-13'), false);
});

test('mostra só vagas dos círculos pedidos', () => {
  assert.deepEqual(openJobs(['bertha'], '2026-12-24'), []);
});

test('o dia vira à meia-noite de Brasília', () => {
  assert.equal(todayInBrasilia(new Date('2027-01-13T02:59:00Z')), '2027-01-12');
  assert.equal(todayInBrasilia(new Date('2027-01-13T03:00:00Z')), '2027-01-13');
});
