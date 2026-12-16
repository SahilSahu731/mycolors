import assert from 'node:assert/strict';
import { test } from 'node:test';
import { oklch, fromOklch, shadeScale, luminance, normalize } from '../src/lib/colors.ts';

test('OKLCH round trips through HEX', () => {
  for (const c of ['#ff0000', '#00ff00', '#0000ff', '#7963cf', '#d9f279', '#171916', '#ffffff', '#000000', '#808080']) {
    assert.equal(fromOklch(...oklch(c)), c);
  }
});

test('OKLCH matches reference values', () => {
  const [L, C, H] = oklch('#ff0000');
  assert.ok(Math.abs(L - 0.628) < 0.001);
  assert.ok(Math.abs(C - 0.2577) < 0.001);
  assert.ok(Math.abs(H - 29.23) < 0.1);
});

test('out-of-gamut colors are mapped into sRGB', () => {
  assert.ok(normalize(fromOklch(0.9, 0.4, 145)));
  assert.ok(normalize(fromOklch(0.2, 0.4, 260)));
});

test('shade scales keep the base and darken step by step', () => {
  for (const base of ['#7963cf', '#ff795b', '#f6c85f', '#0ea5e9', '#111111', '#fafafa', '#22c55e', '#808080']) {
    const scale = shadeScale(base);
    assert.equal(scale.length, 11);
    assert.equal(scale.filter((s) => s.isBase).length, 1);
    assert.equal(scale.find((s) => s.isBase).color, base);
    for (let i = 1; i < scale.length; i++) {
      assert.ok(luminance(scale[i].color) < luminance(scale[i - 1].color), `${base} step ${scale[i].step}`);
    }
  }
});
