# GetwithUs demo websites

Complete, clickable template websites we show to clients. The businesses are made up, every page
says so, and bookings, orders and payments are pretend. Served at **getwithus.in/demos** through
the main site (Next.js multi-zones: this app has `basePath: "/demos"`).

| Demo                                     | Path                    | What it shows                                                                                                               |
| ---------------------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Ivorine Dental Studio (business website) | `/demos/dental-clinic`  | Treatments with prices, dentists, smile gallery, reviews, fees and EMI, online booking, a WhatsApp assistant                |
| Oruvi Skin (online shop)                 | `/demos/skincare`       | Shop by concern, product pages, cart and coupons, checkout with demo payment, order tracking, skin quiz, WhatsApp assistant |
| Oruvi Skin owner dashboard               | `/demos/skincare/admin` | Sales, orders, GST invoices, products, stock, customers, discounts, analytics (demo login pre-filled)                       |

Everything runs in the visitor's browser: no database, no network calls. Shop orders, the owner's
edits and dental bookings are kept in localStorage, so each visitor has their own sandbox.

## Develop

```sh
pnpm install
pnpm dev          # http://localhost:3100/demos
pnpm check        # typecheck, lint, tests
pnpm build
```

- Photos: free Unsplash photos cropped to exact sizes. `src/sites/*/images/PHOTOS.md` lists each
  slot, its source and any edits. To swap one, replace the file under the same name and update its
  alt text (for the clinic, in `src/sites/dental-clinic/images/photos.ts`). Product images are SVG
  pack renders (`src/sites/skincare/components/ProductVisual.tsx`).
- Demos index (`src/app/page.tsx`): its previews in `src/assets/previews/` are screenshots of each
  demo's home page, the same files the main site shows; retake both copies when a home page
  changes. Its links to the main site are plain absolute `<a>` links (`src/lib/main-site.ts`).
- New placeholder, for a new photo slot only:
  `pnpm placeholder <file.jpg> <width> <height> "<what it shows>" "#hex"`. It refuses to overwrite
  an existing file (several photos are hand-edited); add `--force` to replace one on purpose.
- Visit counting: one anonymous `demo_visited` event per visit to PostHog through the main site's
  `/gwr` proxy, which posts "Someone visited the ... demo" to Discord. Sent only on getwithus.in
  (the proxy exists only there), only with `NEXT_PUBLIC_POSTHOG_KEY` set (see `.env.example`),
  and never when the browser asks not to be tracked. Local runs and this project's own Vercel
  address send nothing.
- Prefetches through getwithus.in: the main site forwards segment prefetches as `.segments` paths
  with their headers, and this project's Vercel routing would rewrite them a second time into a
  path that does not exist. A `beforeFiles` rewrite in `next.config.ts` maps them back to the page
  first, so the segment rewrite runs once (see the comment there). The demos index is handled by
  the main site's rewrites, since those requests arrive outside this app's basePath.
- Research behind each demo: `docs/research/`.
