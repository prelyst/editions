# Editions — fine-art print storefront

A minimal, clean e-commerce storefront for limited-edition fine-art prints,
implemented as a **Vite + React + TypeScript** app.

This was recreated from a Claude Design prototype (`Storefront.dc.html`). The
original handoff bundle — the design assistant chat transcript and the HTML/JS
prototype — is preserved under [`project/`](./project) and [`chats/`](./chats)
as the source of truth for the visual design.

## Getting started

```bash
npm install
npm run dev        # start the dev server
npm run build      # production build → dist/
npm run preview    # serve the production build
npm run typecheck  # tsc --noEmit
```

## What's implemented

All seven storefront screens from the prototype, fully wired, plus the
role-gated admin dashboard:

| Route             | Screen                                                            |
| ----------------- | ---------------------------------------------------------------- |
| `/`               | Home — editorial hero, collections, "new this week", feature row |
| `/shop`           | Product listing — category chips + sort (`?category=` param)     |
| `/product/:id`    | Product detail — size/frame/qty selectors with live pricing      |
| `/cart`           | Bag — quantity steppers, remove, order summary                   |
| `/checkout`       | Checkout — contact / shipping / payment + summary                |
| `/confirmation`   | Order confirmation                                               |
| `/account`        | Account / order history + "View as" customer/admin role switch   |
| `/admin`          | Admin orders dashboard (role-gated)                              |

**Browse → buy flow:** adding a print to the bag, checking out, and placing an
order records the order, surfaces it in account history, and (for admins) adds
it to the store-wide admin ledger. The cart badge, totals, free-shipping
threshold, and INR (₹) formatting all match the prototype.

**Admin dashboard** appears only when you switch to the **Admin** role on the
Account page. It shows KPIs (orders, revenue excluding cancelled, awaiting
fulfilment), an email + status filter, and 7-per-page pagination over a seeded
ledger of 16 orders, newest first.

## Design fidelity

The prototype kept most styling inline; this port preserves that for pixel
fidelity. The prototype's `style-hover` / `style-focus` directives are
reproduced as the small set of interaction classes in
[`src/index.css`](./src/index.css). Design tokens are unchanged: indigo
`#4F46E5` accent, stone/warm-gray neutrals on a `#FAFAF9` ground, Inter for UI,
Bodoni Moda for the hero display type.

> Product imagery uses Picsum placeholder photos (carried over from the
> prototype) — swap in real print photography when available.

## Project structure

```
src/
  main.tsx              entry
  App.tsx               router + providers
  store.tsx             cart / orders / role context (the prototype's state + methods)
  config.ts             showPhotographer, free-shipping threshold
  format.ts             INR formatter
  data/                 catalog (products/sizes/frames) + order ledger
  components/           Header, Footer, Layout, ProductCard, Icons
  pages/                Home, PLP, PDP, Cart, Checkout, Confirmation, Account, Admin
```
