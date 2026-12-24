import { test } from 'node:test';
import assert from 'node:assert/strict';
import { updateByVariant, updateByKey } from './cart.mjs';

const update = process.env.CART_IMPL === 'variant' ? updateByVariant : updateByKey;
const cart = () => [
  { variant_id: 42, key: '42:gift', quantity: 1, properties: { gift: 'yes' } },
  { variant_id: 42, key: '42:plain', quantity: 2, properties: {} },
];

test('changing the gift line leaves the plain line unchanged', () => {
  const result = update(cart(), '42:gift', 3);
  assert.deepEqual(result.map(line => [line.key, line.quantity]), [
    ['42:gift', 3], ['42:plain', 2],
  ]);
});
test('removing the gift line leaves the plain line in the cart', () => {
  const result = update(cart(), '42:gift', 0);
  assert.deepEqual(result.map(line => line.key), ['42:plain']);
});
test('unknown keys are rejected instead of targeting another item', () => {
  assert.throws(() => update(cart(), '42:missing', 1), /Unknown line key/);
});
