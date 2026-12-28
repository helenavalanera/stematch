import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { STATES } from './initiatives.ts';
import { MARKET, growthText, heatOf } from './market.ts';
import { RESOURCES } from './resources.ts';

test('o mercado tem os 27 estados, com contorno', () => {
  assert.deepEqual(Object.keys(MARKET.states).sort(), Object.keys(STATES).sort());
  assert.ok(Object.values(MARKET.states).every(({ shape }) => /^M.+Z$/.test(shape)));
});

test('toda faixa salarial está em ordem', () => {
  const { brazil, areas, states } = MARKET;
  const pays = [brazil.technicalPay, ...[brazil, ...Object.values(areas), ...Object.values(states)].map(({ higherPay }) => higherPay)];
  for (const pay of pays) {
    if (!pay) continue;
    for (const { low, middle, high } of [pay.women, pay.men]) assert.ok(low < middle && middle < high);
  }
});

test('a cor muda no valor certo', () => {
  assert.equal(heatOf(24).label, 'até 24');
  assert.equal(heatOf(25).label, '25 a 34');
  assert.equal(heatOf(67).label, '60 ou mais');
});

test('só fala em crescimento quando ele passa da margem de erro', () => {
  assert.equal(growthText({ growth: 7.2, growthMargin: 4.5 }), 'Cresceu 7% em um ano');
  assert.match(growthText({ growth: -8.5, growthMargin: 17.3 }), /estável/);
});

test('todas as páginas do menu existem', () => {
  for (const { path } of RESOURCES) assert.ok(existsSync(`${path}index.html`), path);
});
