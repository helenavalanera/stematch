import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { STATES } from './initiatives.ts';
import { HOTTEST, MARKET, PAY_SCALE, SMALLEST_GAP, gapText, growthText, heatOf } from './market.ts';
import { RESOURCES } from './resources.ts';

test('o mercado tem os 27 estados, com contorno', () => {
  assert.deepEqual(Object.keys(MARKET.states).sort(), Object.keys(STATES).sort());
  assert.ok(Object.values(MARKET.states).every(({ shape }) => /^M.+Z$/.test(shape)));
});

test('toda faixa salarial está em ordem e cabe na régua', () => {
  const { brazil, areas, states } = MARKET;
  const pays = [brazil.womenTechnicalPay, brazil.menPay, ...[brazil, ...Object.values(areas), ...Object.values(states)].map(({ womenPay }) => womenPay)];
  for (const pay of pays) {
    if (pay) assert.ok(pay.low < pay.middle && pay.middle < pay.high && pay.high <= PAY_SCALE);
  }
});

test('a cor muda no valor certo', () => {
  assert.equal(heatOf(24).label, 'até 24');
  assert.equal(heatOf(25).label, '25 a 34');
  assert.equal(heatOf(67).label, '60 ou mais');
});

test('só fala em crescimento quando ele passa da margem de erro', () => {
  assert.equal(growthText({ growth: 7.2, growthMargin: 4.5 }), 'O número delas cresceu 7% em um ano');
  assert.match(growthText({ growth: 5, growthMargin: 6 }), /estável/);
  assert.match(growthText({ growth: -31.6, growthMargin: 18.9 }), /pequena demais/);
});

test('o ranking e a diferença salarial respeitam a margem de erro', () => {
  assert.equal(HOTTEST.length, 27);
  assert.ok(MARKET.states[HOTTEST[0]].density >= MARKET.states[HOTTEST[1]].density);
  for (const uf of SMALLEST_GAP) {
    const { womenPay, menPay, gap } = MARKET.states[uf];
    // Os salários da tela são arredondados para dezenas; a diferença, não.
    assert.ok(Math.abs(gap!.percent - 100 * (1 - womenPay!.middle / menPay!.middle)) <= 1, uf);
  }
  assert.match(gapText('DF'), /não mostra diferença/);
  assert.match(gapText('SP'), /% menos/);
});

test('todas as páginas do menu existem', () => {
  for (const { path } of RESOURCES) assert.ok(existsSync(`${path}index.html`), path);
});
