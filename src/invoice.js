// Invoice totals for a Dutch webshop (BTW).
export const VAT_RATES = { standard: 0.21, reduced: 0.09, zero: 0 };

export function lineTotal(item) {
  return item.price * item.qty;
}

export function calculateInvoice(items) {
  let subtotal = 0;
  let vat = 0;
  for (const item of items) {
    const line = lineTotal(item);
    subtotal += line;
    vat += line * VAT_RATES[item.vatRate];
  }
  return { subtotal, vat, total: subtotal + vat };
}
