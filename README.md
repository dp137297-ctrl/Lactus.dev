# Lactus

A responsive storefront for expertly renewed laptops, founded and run by **Durgesh**. Built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and Lucide icons.

## Who runs it

- **Founder:** Durgesh
- **Contact for all orders and questions:** travelways000@gmail.com
- Credited in the hero, the "Our story" section, the footer, and the checkout flow.

## Project structure

- `src/config.ts` — owner details, contact email, payment settings, currency, and helpers for UPI, email, and WhatsApp order handoff.
- `src/data.ts` — laptop catalog with hardware specifications from the original manufacturer data, condition pricing, storage helpers, FAQs, and quality checks.
- `src/App.tsx` — landing page, navigation, catalog filters, and application state.
- `src/components/Shop.tsx` — product details with full specifications, search, laptop finder, bag, delivery details, and payment step.
- `src/components/Information.tsx` — support, story, shipping, warranty, privacy, and terms.
- `src/components/UI.tsx` — accessible dialog shell, scroll reveals, brand wordmark.
- `src/index.css` and `src/components/shop.css` — visual system and responsive styles.

## How payment reaches Durgesh

The site never collects card numbers, UPI PINs, or passwords. Checkout collects delivery details, then shows a payment step that pays Durgesh directly.

To switch on real payments, edit `src/config.ts`:

```ts
payment: {
  upiId: 'yourname@okhdfcbank', // UPI ID — enables "Pay ₹X by UPI" with the exact amount
  upiName: 'Durgesh',
  paymentLink: '',              // or paste a Razorpay / Stripe / PayPal / Instamojo page URL
},
founder: {
  whatsapp: '919876543210',     // digits only — enables "Send order on WhatsApp"
  ...
}
```

## Deploying for free

The build is static (`npm run build` → `dist`). Use **Cloudflare Pages** or **Netlify** (both allow commercial stores on the free tier; `netlify.toml` and `public/_headers` are included). Vercel Hobby and GitHub Pages prohibit commercial/e-commerce sites on their free tier.

## Development

`npm run dev` for the development server, `npm run build` for production, `npm run preview` to serve the build.
