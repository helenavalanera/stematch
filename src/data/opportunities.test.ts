import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { todayInBrasilia } from '../lib/dates.ts';
import type { CircleId } from './cards.ts';
import { CAREERS, careersOf } from './careers.ts';
import { EVERYDAY, UNEXPECTED } from './everyday.ts';
import { EVENTS, INITIATIVES, ONLINE, STATES } from './initiatives.ts';
import { KINDS, OPPORTUNITIES, openOpportunities, type Kind } from './opportunities.ts';
import { TERMS } from './terms.ts';

const CIRCLES: CircleId[] = ['ada', 'bertha', 'enedina', 'katherine'];

test('a vaga aparece até o último dia e some no seguinte', () => {
  const hasMotiva = (today: string) => openOpportunities('job', { circleIds: ['enedina'], today }).some((item) => item.organization === 'Motiva');
  assert.equal(hasMotiva('2027-01-12'), true);
  assert.equal(hasMotiva('2027-01-13'), false);
});

test('mostra só o círculo pedido e começa pelo momento dela', () => {
  const jobs = openOpportunities('job', { circleIds: ['enedina'], moment: 'first', today: '2026-12-24' });
  assert.ok(jobs.every((item) => item.circleIds.includes('enedina')));
  assert.equal(jobs[0].organization, 'ENGIE e TAG');
});

test('nenhum círculo fica com uma lista vazia, mesmo depois dos prazos', () => {
  for (const id of CIRCLES) {
    for (const kind of Object.keys(KINDS) as Kind[]) {
      assert.ok(openOpportunities(kind, { circleIds: [id], today: '2027-12-31' }).length > 0, `${id} sem ${kind}`);
    }
  }
});

test('todos os links são https', () => {
  assert.ok(OPPORTUNITIES.every((item) => item.url.startsWith('https://')));
});

test('cada círculo tem pelo menos três cargos, com salário em ordem e fonte', () => {
  for (const id of CIRCLES) assert.ok(careersOf(id).length >= 3);
  for (const { salary } of CAREERS) {
    assert.ok(salary.low < salary.middle && salary.middle < salary.high);
    assert.ok(salary.url.startsWith('https://'));
  }
});

test('toda cena do dia a dia leva a um cargo que existe', () => {
  for (const { careerId } of [...EVERYDAY, ...UNEXPECTED]) assert.ok(CAREERS.some(({ id }) => id === careerId), careerId);
});

test('cada cargo tem a própria página, com o título certo', () => {
  for (const { id, title } of CAREERS) {
    const file = `carreiras/${id}/index.html`;
    assert.ok(existsSync(file), `falta ${file}`);
    assert.match(readFileSync(file, 'utf8'), new RegExp(`<title>${title}: `));
  }
});

test('todo estado tem iniciativa, e nenhuma se repete', () => {
  const covered = new Set(INITIATIVES.map((item) => item.uf));
  assert.deepEqual(Object.keys(STATES).filter((uf) => !covered.has(uf as never)), []);
  const names = INITIATIVES.map((item) => `${item.uf} ${item.name}`);
  assert.equal(new Set(names).size, names.length);
});

test('o dia vira à meia-noite de Brasília', () => {
  assert.equal(todayInBrasilia(new Date('2027-01-13T02:59:00Z')), '2027-01-12');
  assert.equal(todayInBrasilia(new Date('2027-01-13T03:00:00Z')), '2027-01-13');
});

test('os links do mapa são seguros, e o dicionário tem 100 palavras, sem repetir', () => {
  assert.ok([...INITIATIVES, ...ONLINE, ...EVENTS].every((item) => item.url.startsWith('https://')));
  assert.equal(new Set(TERMS.map((term) => term.name)).size, 100);
  assert.equal(TERMS[0].name, 'ChatGPT');
});
