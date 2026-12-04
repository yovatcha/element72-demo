This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Element72 product import

The storefront combines the original samples in `data/products.ts`,
`data/curated-products.json`, and the additional source products in
`data/imported-products.json`. Imported images are checked into
`public/products/imported/`, so browsing the catalog does not contact the source
website. Brand pages, search, filters, and product pages use this combined list.

Run the bounded importer with Python 3.9+ and curl (no Python packages needed):

```bash
npm run catalog:import
# Explicitly add one product from another brand:
npm run catalog:import -- --brands 'Snow Peak'
npm run catalog:check
```

The checked-in addition is limited to 10 products with one image each. By default,
the importer targets one product per brand across those same 10 brands and saves
one image per product. Twenty source brands can be selected with `--brands`. It
prefers different model names, skips duplicates and invalid/missing prices or
apparel sizes, pauses between requests, and retries failed downloads. Existing
imported products count toward `--per-brand`; rerunning the same command does not
append duplicates or refresh existing records. Increase the target only when more
products are wanted; `--max-images` explicitly controls gallery size.
HTML and staged image downloads are cached under `/tmp/element72-import-cache`;
use `--cache` with a fresh directory when fresh source responses are needed.

`data/element72-import-report.json` records each original listing URL, product ID,
import time, image source URL, local image path, and any skipped requests. Product
names, THB prices, descriptions, and configurable size labels come from the source.
Categories and activities are assigned locally. Colors come from source options
or the product title; `As pictured` means no explicit color label was found.
Simple products use their title's size suffix, when present, or `One Size`.
This is a catalog snapshot. Checkout and inventory remain the existing demo flow;
prices and availability are not synchronized with the live store.
