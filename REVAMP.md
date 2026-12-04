# Element72 concept storefront

Run `npm run dev` and use the local URL printed by Next.js. This repository is a demonstration, not a live commerce system.

## Catalog and navigation

The catalog contains 19 selected products: the existing 10-product collection plus 9 KEEN Women, Kids and Youth listings imported from Element72 on 2026-12-04. Imported items retain their `sourceUrl` in `data/curated-products.json`. Price is the listing's starting price; sizes and inventory are demonstration data, not a live stock feed. Product images are hosted locally under `public/products/curated`.

`lib/catalog.ts` defines all nine main menu destinations, activity groups, URL construction and product matching. Menu subcategories are generated from available products. Audience, activity, subcategory and collection are explicit tags; unisex items may belong to Men and Women. Filters and sorting use URL search parameters. The commerce adapter remains the integration boundary.

The Stores page contains four featured locations from https://www.element72.co.th/locator/ and links to the complete directory. Help links to verified official ordering, shipping/tracking, warranty and FAQ pages. This prototype does not claim the full live SKU or branch count.

## Demonstration boundaries

Cart persists on the local device. Checkout validates required inputs, calculates illustrative delivery rates and creates an in-memory demo confirmation. No payment, email, order submission or stock reservation happens. Notify me is a preview only and does not save or send email. The final size of the existing men's HYPERPORT sample demonstrates unavailable inventory.

Search engines are blocked for the concept. Replace the `.example` site origin, robots rules and noindex metadata only as part of a separately authorized production integration. Production URL redirects, full catalog import, brand-specific size charts, policy verification and backend integration remain launch prerequisites.

## Checks

- `npm run lint`
- `npm run typecheck`
- `npm run build` (Google Fonts requires network access)

Browser acceptance covers responsive widths, mega-menu Escape dismissal, collection routes, empty search results, cart entry, required checkout fields and demo confirmation.
