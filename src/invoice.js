// Invoice totals for a Dutch webshop (BTW).
export const VAT_RATES = { standard: 0.21, reduced: 0.09, zero: 0 };
export const DISCOUNT_CODES = { SINT10: 0.1 };

const round = (x) => Math.round(x * 100) / 100;

export function lineTotal(item) {
  return round(item.price * item.qty);
}

function discountRate(code) {
  if (code === undefined || code === null || code === '') return 0;
  const key = String(code).trim().toUpperCase();
  if (!Object.hasOwn(DISCOUNT_CODES, key)) throw new Error(`Unknown discount code: ${code}`);
  return DISCOUNT_CODES[key];
}

// Returns { subtotal, vat, total }, plus `discount` when a code is applied.
export function calculateInvoice(items, discountCode) {
  const rate = discountRate(discountCode);
  let subtotal = 0;
  let vat = 0;
  for (const item of items) {
    if (!Object.hasOwn(VAT_RATES, item.vatRate)) throw new Error(`Unknown VAT rate: ${item.vatRate}`);
    const line = lineTotal(item);
    subtotal += line;
    vat += line * (1 - rate) * VAT_RATES[item.vatRate];
  }
  subtotal = round(subtotal);
  vat = round(vat);
  if (!rate) return { subtotal, vat, total: round(subtotal + vat) };
  const discount = round(subtotal * rate);
  return { subtotal, discount, vat, total: round(subtotal - discount + vat) };
}
