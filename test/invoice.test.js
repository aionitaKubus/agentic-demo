import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateInvoice } from '../src/invoice.js';

test('zero-rated items', () => {
  const r = calculateInvoice([{ name: 'Book', price: 12.5, qty: 2, vatRate: 'zero' }]);
  assert.deepEqual(r, { subtotal: 25, vat: 0, total: 25 });
});

test('amounts are rounded to cents', () => {
  const r = calculateInvoice([
    { name: 'Sticker', price: 0.1, qty: 1, vatRate: 'standard' },
    { name: 'Envelope', price: 0.2, qty: 1, vatRate: 'standard' },
  ]);
  assert.deepEqual(r, { subtotal: 0.3, vat: 0.06, total: 0.36 });
});

test('unknown VAT rate throws', () => {
  assert.throws(() => calculateInvoice([{ name: 'X', price: 1, qty: 1, vatRate: 'luxury' }]));
});

test('SINT10 gives 10% off the subtotal before VAT', () => {
  const r = calculateInvoice([{ name: 'Chocoladeletter', price: 50, qty: 1, vatRate: 'reduced' }], 'SINT10');
  assert.deepEqual(r, { subtotal: 50, discount: 5, vat: 4.05, total: 49.05 });
});

test('discount codes are case-insensitive and trimmed', () => {
  const r = calculateInvoice([{ name: 'Book', price: 10, qty: 1, vatRate: 'zero' }], ' sint10 ');
  assert.equal(r.total, 9);
});

test('unknown discount code throws', () => {
  assert.throws(() => calculateInvoice([], 'FREE100'));
});
