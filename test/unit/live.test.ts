import { test } from 'node:test';
import assert from 'node:assert/strict';
import { browserName, liveTitle, mayAnswer, SELECTION_TITLE } from '../../src/live.ts';

test('only short selections with a number or a day word are asked about', () => {
  for (const yes of ['5 mi', '12 USD', ' $1,250 ', '6*7', '2026-12-25', 'Tomorrow']) assert.equal(mayAnswer(yes), true, yes);
  for (const no of ['', 'hello there', 'a much longer sentence that mentions 5 apples and keeps on going past the limit', '5 mi\nmore']) {
    assert.equal(mayAnswer(no), false, no);
  }
});

test('the selection menu shows the answer, or its plain title', () => {
  assert.equal(liveTitle('5 mi = 8.05 km'), 'Arcade: 5 mi = 8.05 km');
  assert.equal(liveTitle('R&D = 3'), 'Arcade: R&&D = 3');
  assert.equal(liveTitle(null), SELECTION_TITLE);
  assert.equal(liveTitle('  '), SELECTION_TITLE);
  assert.ok(liveTitle('x'.repeat(200)).endsWith('…'));
  assert.ok(liveTitle('x'.repeat(200)).length <= 80);
});

test('the browser says its own name to the helper', () => {
  assert.equal(browserName({ firefoxName: 'Zen' }), 'Zen');
  assert.equal(browserName({ brands: [{ brand: 'Not)A;Brand' }, { brand: 'Chromium' }, { brand: 'Google Chrome' }] }), 'Google Chrome');
  assert.equal(browserName({ brands: [{ brand: 'Chromium' }, { brand: 'Microsoft Edge' }] }), 'Microsoft Edge');
  assert.equal(browserName({ brands: [{ brand: 'Chromium' }], brave: true }), 'Brave');
  assert.equal(browserName({ brands: [{ brand: 'Not_A Brand' }, { brand: 'Chromium' }] }), 'Chromium');
  assert.equal(browserName({}), 'Chromium');
});
