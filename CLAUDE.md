# Element72 — Storefront Revamp

> Project memory for Claude Code. Read this first, then read `element72-demo.html` — that file is the **approved visual reference** for look, feel, and user flow. Rebuild it properly as a production Next.js app.

## What we're building

Element72 is a Thai e-commerce retailer for **urban outdoor & lifestyle** gear (KEEN, YETI, Gramicci, Topo Designs, Snow Peak, Nanga, NEMO + ~20 brands). The current live site runs on **Magento 2** — heavy, slow, dated. We are rebuilding the **storefront only** as a modern, fast, headless frontend. This phase is a **frontend-first demo build**: real UI and full user flow on **mock data**, architected so a headless backend (Shopify or Medusa) drops in later without rewriting the UI.

### Goals (in priority order)
1. **Modern look & UX** — match the approved demo: rugged-earthy, editorial, premium.
2. **Performance & SEO** — SSR/SSG, optimized images, great Core Web Vitals, structured data.
3. **Lower cost/complexity** — clean React codebase the in-house team can own.

### Out of scope (for now)
Real payments, real backend/orders, auth, admin. Mock it; keep the seams clean.

---

## Tech stack

- **Next.js (latest, App Router)** + **React Server Components** — SSR/SSG/ISR for SEO & speed.
- **TypeScript** (strict).
- **Tailwind CSS** (latest) — design tokens defined in theme; no inline hex.
- **Zustand** for cart state, persisted to `localStorage`.
- **Framer Motion** for scroll-reveal and transitions (use `whileInView`, never scroll listeners).
- **next/font** — self-host fonts (below). **next/image** for all imagery.
- Icons: thin-stroke only — custom SVG or `@phosphor-icons/react` (Light weight). **Never** default thick Lucide/FontAwesome/Material.

### Commands
```bash
npm run dev        # local dev (localhost:3000)
npm run build      # production build — MUST pass before any commit
npm run lint       # eslint
npm run typecheck  # tsc --noEmit — MUST pass
```
Always run `npm run typecheck && npm run build` before declaring a task done.

---

## Architecture

```
app/
  layout.tsx              # fonts, <Grain/>, <Nav/>, <Footer/>, CartProvider
  page.tsx                # Home (RSC)
  shop/page.tsx           # Listing — filters via searchParams (?cat=&brand=&sort=)
  products/[slug]/page.tsx# PDP — generateStaticParams + generateMetadata
  checkout/page.tsx       # Checkout (client)
  order/success/page.tsx  # Confirmation
  globals.css             # tokens + base
components/
  nav.tsx  footer.tsx  grain.tsx
  product-card.tsx  cart-drawer.tsx  filters.tsx
  ui/      # button.tsx, eyebrow.tsx, bezel.tsx, price.tsx ...
lib/
  commerce/
    types.ts              # Product, CartLine, ...
    index.ts              # getProducts(), getProduct(slug)  <-- swap point
    mock.ts               # mock implementation (reads data/products.ts)
  cart-store.ts           # Zustand store
  format.ts               # baht(n) => "฿1,950"
data/products.ts          # mock catalog (port from demo)
public/fonts/             # ClashDisplay-*.woff2
```

### The one rule that makes the backend swappable
All product data flows through **`lib/commerce/index.ts`** (`getProducts`, `getProduct`). Today it re-exports `mock.ts`. To go live, reimplement that one module against Shopify Storefront API or Medusa — **UI never imports mock data directly.**

### Server vs client components
Default to **Server Components**. Add `"use client"` only for interactivity: cart drawer, filters, quantity/variant selectors, checkout form, mobile menu, Framer Motion wrappers. Product/category/PDP pages render on the server for SEO.

---

## Design system (locked — from the approved demo)

**Direction:** rugged outdoor / earthy · editorial luxury · premium. Heavy whitespace, big type, machined-hardware cards.

### Tokens (define in Tailwind theme + CSS vars)
```
paper      #F3EEE4   paper-2   #EAE2D3   paper-3 #E2D8C6
ink        #1E1A14   ink-soft  #3A352B   muted   #6E6656
olive      #3E4A2C   olive-deep#2C3520
rust       #B4532B   rust-deep #97431F   (primary CTA)
sand       #C9B59A   cream     #F6F2EA
hairline   rgba(30,26,20,.12)
ease       cubic-bezier(.32,.72,0,1)   // all transitions
```

### Type
- **Display/headings:** Clash Display (self-host via `next/font/local`, `public/fonts/`).
- **Body/UI:** Plus Jakarta Sans (`next/font/google`).
- Headings: tight tracking (-0.01em), clamp() sizing. Section markers use `<HangTag code="NA—26">Just Landed</HangTag>` (`components/ui/hang-tag.tsx`) — clipped gear tag with punched eyelet + thread, swings in once. No pill eyebrows. Plain caps labels use `tracking-label` (0.16em); tag descriptors use `tracking-tag` (0.2em).

### Signature components (replicate from demo)
- **Floating glass pill nav** — detached from top, `backdrop-blur`, hairline border, cart count badge. Morphing hamburger → full-screen menu on mobile.
- **Double-bezel cards** — outer shell (subtle bg + hairline + padding + large radius) wrapping an inner core with its own radius/inset-highlight. Use for hero image, PDP gallery, promo.
- **Button-in-button CTA** — pill button with the arrow icon nested in its own circular wrapper; on hover the inner circle nudges diagonally; `active:scale-[.97]`.
- **Scroll reveal** — elements fade-up + de-blur on enter (Framer `whileInView`, once).
- **Film grain** — fixed, `pointer-events-none`, ~5% opacity SVG noise overlay.

### Anti-patterns — instant fail (per our design bar)
- ❌ Banned fonts: Inter, Roboto, Arial, Helvetica, Open Sans.
- ❌ Generic 1px gray borders; harsh dark drop shadows.
- ❌ Thick stock icons (Lucide default, FontAwesome, Material).
- ❌ `linear`/`ease-in-out` or instant state changes — always custom cubic-bezier.
- ❌ Cramped sections — section padding ≥ `py-24`; let it breathe.
- ❌ Animating layout props (top/left/width/height) — only `transform`/`opacity`.

---

## Data model

```ts
type Product = {
  id: number; slug: string; name: string; brand: string;
  cat: "Footwear"|"Clothing"|"Bags"|"Accessories"|"Drinkware"|"Outdoor Gear";
  price: number; oldPrice?: number;        // THB integers
  img: string; images?: string[];
  badge?: "New"|"Sale";
  colors: string[]; sizes: string[];
  desc: string;
};
type CartLine = { key: string; product: Product; size: string; color: string; qty: number };
```
- `key = `${id}-${size}-${color}``. Currency: `baht(n) => "฿" + n.toLocaleString("en-US")` (no decimals).
- Free shipping ≥ ฿1,500, else ฿120 standard.
- Mock catalog: port the 8 real products from the demo (`data/products.ts`), real Element72 CDN image URLs. Allow the CDN host in `next.config` `images.remotePatterns`; render a styled fallback on image error.

---

## Pages & user flow (the demo, rebuilt)

1. **Home** — hero (eyebrow, big headline, two CTAs, stats), brand marquee, New Arrivals bento grid, shop-by-category tiles, SS26 sale promo, footer.
2. **Shop** `/shop` — sticky filter rail (category radios, brand checkboxes), sort, product count, responsive grid. Filters live in `searchParams` so pages are shareable/SSR-able.
3. **PDP** `/products/[slug]` — gallery (double-bezel + thumbs), brand/name/price (strikethrough + "Save ฿X" on sale), color swatches, size pills, qty stepper, Add to Cart → opens drawer, shipping/warranty/rewards features, "You might also like".
4. **Cart drawer** — line items, qty steppers, remove, subtotal + shipping + total, Checkout CTA, empty state.
5. **Checkout** `/checkout` — Contact, Thai shipping address (district/province/postal), Delivery (Kerry/Flash standard, Express), Payment (**PromptPay QR**, Card via Opn, **COD**), sticky order summary, Place Order → success.
6. **Confirmation** `/order/success` — check animation, order number (`E72-XXXXXX`), total, back-to-home / keep-shopping; clears cart.

---

## Thailand specifics
- Currency **THB (฿)**, VAT-inclusive pricing display.
- Payments to model: **PromptPay QR**, **credit/debit via Opn (Omise)** or **2C2P**, **Cash on Delivery**.
- Shipping carriers: **Kerry, Flash Express, Thailand Post**; order tracking.
- **LINE** is a primary channel — plan for LINE Login + LINE notifications later.
- Optional Thai + English i18n later; keep copy in a strings layer, don't hardcode deep in components.

---

## SEO & performance checklist (enforce on every page)
- Server-render product/category/PDP; use `generateStaticParams` + ISR for products.
- `generateMetadata` per page (title, description, OG); canonical URLs.
- **JSON-LD**: `Product` + `Offer` on PDP, `BreadcrumbList`, `Organization` on home.
- `next/image` everywhere (responsive, lazy, AVIF/WebP). No raw `<img>`.
- Lighthouse target ≥ 95 perf/SEO; good LCP/CLS/INP. No layout-shifting animations.
- Generate `sitemap.xml` + `robots.txt`.
- **Migration note:** when this replaces Magento, build a full **301 redirect map** from old Magento URLs to new paths — critical to preserve rankings.

---

## Definition of done (per feature)
`typecheck` + `build` pass · matches the demo visually · responsive (single-column < 768px) · all images have fallbacks · no anti-pattern violations · keyboard-focusable interactive elements.

## Start here
1. Read `element72-demo.html` (visual + flow source of truth).
2. Scaffold Next.js + TS + Tailwind; wire fonts, tokens, `<Grain/>`.
3. Build `lib/commerce` (mock) + `data/products.ts`.
4. Build shared UI (button, bezel, eyebrow, product-card), then Nav/Footer.
5. Build pages in flow order: Home → Shop → PDP → Cart → Checkout → Success.
