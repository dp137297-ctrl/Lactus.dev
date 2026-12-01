/**
 * Store configuration.
 *
 * Everything here belongs to the store owner. Fill in the payment fields and
 * the checkout buttons appear automatically — no other code changes needed.
 */
export const store = {
  name: 'Lactus',
  tagline: 'Second life. First choice.',
  founder: {
    name: 'Durgesh',
    role: 'Founder',
    initials: 'D',
    /** All customer enquiries and order requests are sent here. */
    email: 'travelways000@gmail.com',
    /** Country code + number, digits only, e.g. '919876543210'.
     *  When set, a "Send order on WhatsApp" button appears at checkout. */
    whatsapp: '919999999999',
    /** Optional Instagram handle (without @) for social links. */
    instagram: 'lactus.in',
  },
  payment: {
    /** Your UPI ID. When set, checkout offers "Pay by UPI" with the exact amount. */
    upiId: 'durgesh@upi',
    /** Name shown to the payer in their UPI app. */
    upiName: 'Durgesh',
    /** Optional hosted checkout page (Razorpay, Stripe, PayPal, Instamojo...).
     *  When set, checkout offers "Pay securely online". */
    paymentLink: '',
  },
  region: {
    label: 'India',
    currency: 'INR',
    /** Store policy — edit to match how you actually ship. */
    shippingNote: 'Free standard shipping across India',
  },
  /** Trust signals shown in the sticky header bar when scrolled. */
  trustBadges: [
    { icon: '🛡️', text: '12-month warranty' },
    { icon: '📦', text: 'Free shipping' },
    { icon: '↩️', text: '7-day returns' },
    { icon: '✅', text: '40-point check' },
  ],
};

/** Formats an amount in the store currency. */
export function money(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: store.region.currency,
    maximumFractionDigits: 0,
  }).format(value);
}

/** Builds a UPI deep link so the payer sees your ID and the exact amount. */
export function upiIntent(amount: number, reference: string): string {
  const params = new URLSearchParams({
    pa: store.payment.upiId,
    pn: store.payment.upiName || store.founder.name,
    am: String(amount),
    cu: store.region.currency,
    tn: `${store.name} ${reference}`,
  });
  return `upi://pay?${params.toString()}`;
}

/** Plain-text order summary shared by email and WhatsApp handoff. */
export function orderSummary(reference: string, lines: string[], total: number): string {
  return [
    `New ${store.name} order — ${reference}`,
    '',
    ...lines,
    '',
    `Total: ${money(total)}`,
    store.region.shippingNote,
    '',
    'Please confirm availability and payment.',
  ].join('\n');
}

export function mailtoOrder(reference: string, lines: string[], total: number): string {
  return `mailto:${store.founder.email}?subject=${encodeURIComponent(`${store.name} order ${reference}`)}&body=${encodeURIComponent(orderSummary(reference, lines, total))}`;
}

export function whatsappOrder(reference: string, lines: string[], total: number): string {
  return `https://wa.me/${store.founder.whatsapp}?text=${encodeURIComponent(orderSummary(reference, lines, total))}`;
}
