# Active Context: Aaron's Hearth and Home — E-Commerce Website

## Current State

**Template Status**: ✨ Luxury Rebrand + AI Design Tool + Placeholder-First Bulk Catalog Workflow + Category Route Reliability / Premium Gas Fireplaces Category UX + Stove Parts Unlimited Full Catalog Import with Localized Images

The project has been rebranded from the generic "Elite Fireplace Store" template to **Aaron's Hearth and Home** in Republic, Missouri. All placeholder emojis and gradient backgrounds have been replaced with real stock photography from Unsplash. The SVG logo, product images, category images, and hero background are all in place.

## Recently Completed

- [x] White-label configuration system (`src/lib/store-config.ts`) — store branding, contact, theme colors, SEO, categories, sample products
- [x] Shopping cart with Zustand (`src/lib/cart-store.ts`) — persistent cart, add/remove/update, totals with tax & shipping
- [x] Header with mega-menu navigation, search bar, mobile responsive (`src/components/layout/Header.tsx`)
- [x] Cart slide-out panel (`src/components/layout/CartSlideout.tsx`)
- [x] Footer with newsletter, categories, contact info, trust badges (`src/components/layout/Footer.tsx`)
- [x] Homepage sections: Hero, BrandsBar, CategoryGrid, FeaturedProducts, PromoBanner
- [x] Product catalog page with sidebar filters and sorting (`/category/[slug]`)
- [x] Product detail page with image gallery, tabs (description/specs/reviews), related products (`/product/[slug]`)
- [x] Full cart page with quantity controls and order summary (`/cart`)
- [x] Multi-step checkout flow: shipping → payment → review (`/checkout`)
- [x] ProductCard component with badges, ratings, quick-add-to-cart
- [x] 6 sample products across categories
- [x] **Rebranded to Aaron's Fireplace Co** (Republic, MO) — store name, tagline, contact info, SEO, theme colors
- [x] **Created SVG logo** (`public/logo.svg`) — flame icon + "Aaron's FIREPLACE CO" text
- [x] **Added Unsplash stock photos** — 7 product images, 25 category images, 2 hero images
- [x] **Updated Header** to use SVG logo via `next/image` instead of emoji
- [x] **Updated Footer** to use SVG logo with inverted colors
- [x] **Updated Hero** with background image overlay and Republic, MO copy
- [x] **Updated CategoryGrid** to show real category images instead of emojis
- [x] **Updated ProductCard** to display product images instead of emoji placeholders
- [x] **Updated product detail page** with real image gallery and thumbnails
- [x] TypeScript strict mode — zero errors
- [x] ESLint — zero errors/warnings

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/lib/store-config.ts` | White-label config for Aaron's Hearth and Home | ✅ Branded |
| `src/lib/cart-store.ts` | Zustand cart store (persistent) | ✅ Ready |
| `src/components/layout/Header.tsx` | Header with SVG logo, nav, search, cart | ✅ Updated |
| `src/components/layout/Footer.tsx` | Footer with SVG logo, newsletter, links | ✅ Updated |
| `src/components/layout/CartSlideout.tsx` | Slide-out cart panel | ✅ Ready |
| `src/components/ui/ProductCard.tsx` | Product card with real images | ✅ Updated |
| `src/components/sections/Hero.tsx` | Homepage hero with background image | ✅ Updated |
| `src/components/sections/CategoryGrid.tsx` | Category grid with real images | ✅ Updated |
| `src/components/sections/FeaturedProducts.tsx` | Featured products section | ✅ Ready |
| `src/components/sections/PromoBanner.tsx` | Promotional banners | ✅ Ready |
| `src/components/sections/BrandsBar.tsx` | Brand logos bar | ✅ Ready |
| `src/app/page.tsx` | Homepage | ✅ Ready |
| `src/app/layout.tsx` | Root layout with Header/Footer | ✅ Ready |
| `src/app/category/[slug]/page.tsx` | Category catalog page | ✅ Ready |
| `src/app/product/[slug]/page.tsx` | Product detail page with image gallery | ✅ Updated |
| `src/app/cart/page.tsx` | Shopping cart page | ✅ Ready |
| `src/app/checkout/page.tsx` | Checkout flow | ✅ Ready |
| `public/logo.svg` | Aaron's Hearth and Home SVG logo | ✅ New |
| `public/products/` | 7 product stock photos (Unsplash) | ✅ New |
| `public/categories/` | 25 category stock photos (Unsplash) | ✅ New |
| `public/hero/` | 2 hero background images (Unsplash) | ✅ New |

## White-Label System

The template is branded for Aaron's Hearth and Home by editing `src/lib/store-config.ts`:
- **Store name**: Aaron's Hearth and Home
- **Tagline**: Republic, Missouri's Trusted Fireplace & Heating Experts
- **Contact**: (417) 555-0199, info@aaronshearthandhome.com
- **Address**: 100 E Hines St, Republic, MO 65738
- **Theme colors**: Deep Red primary (#b91c1c), Navy Blue secondary (#1e3a5f), Amber accent
- **SEO**: Optimized for "Aaron's Hearth and Home" and "Republic Missouri fireplace"
- **Logo**: SVG at `/logo.svg` with flame icon and company name

## Recently Completed (Session 3)

- [x] Fixed all product/category/hero images (re-downloaded proper fireplace photos from Unsplash)
- [x] Created About Us page (`/about`) with story, services, contact info
- [x] Created Contact page (`/contact`) with form (name, email, phone, subject, message)
- [x] Created FAQ page (`/faq`) with accordion-style Q&A across 5 categories
- [x] Created Shipping & Delivery page (`/shipping`)
- [x] Created Privacy Policy page (`/privacy`)
- [x] Created Terms of Service page (`/terms`)
- [x] Created 404 Not Found page (`src/app/not-found.tsx`)
- [x] Created Search page (`/search`) with live product/category search using `useMemo`
- [x] Updated Footer to include About Us link
- [x] Zero TypeScript errors, zero ESLint errors
- [x] Committed and pushed (commit `301d6e1`)

## Recently Completed (Session 4)

- [x] Added database integration (Drizzle ORM + SQLite via `@kilocode/app-builder-db`)
- [x] Created DB schema: `products`, `categories`, `admin_users`, `admin_sessions` tables (`src/db/schema.ts`)
- [x] Created DB client (`src/db/index.ts`), migration script (`src/db/migrate.ts`), Drizzle config (`drizzle.config.ts`)
- [x] Generated SQL migrations (`src/db/migrations/`)
- [x] Built password-protected admin dashboard at `/admin`
- [x] Admin login page (`/admin/login`) with session cookie auth
- [x] Admin products list page (`/admin/products`) — view all products
- [x] Admin add product page (`/admin/products/new`) with image upload
- [x] Admin edit product page (`/admin/products/[id]/edit`)
- [x] Admin categories list page (`/admin/categories`)
- [x] Admin add/edit category pages with image upload
- [x] Image upload API (`/api/admin/upload`) — saves to `public/uploads/`
- [x] Products CRUD API (`/api/admin/products`, `/api/admin/products/[id]`)
- [x] Categories CRUD API (`/api/admin/categories`, `/api/admin/categories/[id]`)
- [x] Public products API (`/api/products`) for storefront
- [x] Default admin credentials: username `admin`, password `admin123` (change via `ADMIN_PASSWORD` env var)
- [x] Zero TypeScript errors, zero ESLint errors

## Recently Completed (Session 5)

- [x] Redesigned logo to luxury/high-end SVG (`public/logo.svg`) — gradient gold flame, elegant serif typography (Didot/Playfair Display), gold divider line
- [x] Created light/inverted logo for footer (`public/logo-light.svg`) — white text + gold flame on dark backgrounds
- [x] Updated Header to use new logo with larger sizing (h-11/h-14)
- [x] Updated Footer to use `logo-light.svg` directly instead of CSS invert filter
- [x] Added "✦ Design Tool" link to Header desktop nav and mobile menu
- [x] Created AI Design Tool page (`/design-tool`) — 7-step wizard:
  - Step 1: Fuel type (gas/wood/electric/pellet/unsure)
  - Step 2: Room size with BTU guidance
  - Step 3: Design style (traditional/modern/rustic/transitional)
  - Step 4: Budget range
  - Step 5: Installation type (new/replace/insert)
  - Step 6: Photo upload with drag-and-drop + AI visualization generation
  - Step 7: Results with product recommendations + room visualization + CTA
- [x] AI visualization flow: photo upload → simulated AI processing → overlay result (ready for real API integration)
- [x] Zero TypeScript errors, zero ESLint errors

## Recently Completed (Session 6)

- [x] Created `DesignToolBanner` section component (`src/components/sections/DesignToolBanner.tsx`) — full-width dark banner with AI badge, feature list, CTA button linking to `/design-tool`, and a live wizard mockup card on the right
- [x] Added `DesignToolBanner` to homepage (`src/app/page.tsx`) between `FeaturedProducts` and `PromoBanner`
- [x] Zero TypeScript errors, zero ESLint errors
- [x] Committed and pushed (commit `4b2731a`)

## Recently Completed (Session 7)

- [x] Created logo upload API route (`src/app/api/admin/logo/route.ts`) — POST saves uploaded file as `public/logo-custom.{ext}` or `public/logo-custom-light.{ext}`; GET returns current custom logo URLs
- [x] Created `src/lib/logo-resolver.ts` — server-side utility that checks for custom logo files and falls back to default SVGs
- [x] Created admin Branding & Logo settings page (`src/app/admin/settings/page.tsx`) — drag-and-drop upload UI for main logo and footer logo, with live preview and status feedback
- [x] Added "Branding & Logo" link to `AdminSidebar.tsx` (Settings icon)
- [x] Updated `Header` component to accept optional `logoUrl` prop
- [x] Updated `Footer` component to accept optional `lightLogoUrl` prop
- [x] Updated root layout (`src/app/layout.tsx`) to resolve logo URLs server-side via `logo-resolver.ts` and pass to Header/Footer
- [x] Zero TypeScript errors, zero ESLint errors
- [x] Committed and pushed (commit `3b698b7`)

## Recently Completed (Session 8)

- [x] Added default product placeholder image asset (`public/products/placeholder-product.svg`)
- [x] Added shared product image resolver utility (`src/lib/product-images.ts`) with fallback helpers
- [x] Updated storefront/admin image render points to use placeholder fallback when product images are missing:
  - `src/components/ui/ProductCard.tsx`
  - `src/app/product/[slug]/page.tsx`
  - `src/app/search/page.tsx`
  - `src/app/design-tool/page.tsx`
  - `src/app/admin/page.tsx`
  - `src/app/admin/products/page.tsx`
- [x] Extended existing import pipeline with local CSV import support (`src/lib/catalog-import.ts`) using required columns: `brand, model, sku, name, category, price` (optional `description`, `image`)
- [x] Added CSV import path through existing imports API (`src/app/api/admin/imports/route.ts`) via `importType: "csv"` and repo-local `csvPath`
- [x] Ensured imported rows without images are assigned placeholder image automatically
- [x] Added starter seed CSV dataset with major fireplace brands/models/SKUs (`data/starter-fireplace-catalog.csv`)
- [x] Added direct “replace photo by SKU” API (`src/app/api/admin/products/by-sku/image/route.ts`)
- [x] Updated admin imports UI (`src/app/admin/imports/page-client.tsx`) with:
  - Starter CSV import controls + instructions
  - CSV path input
  - SKU photo upload + assign workflow
  - Clarified placeholder-first process and retained optional demo JSON import
- [x] Ran `bun typecheck` and `bun lint` successfully

## Recently Completed (Session 9)

- [x] Fixed category/subcategory navigation 404s caused by links targeting non-existent nested route pattern (`/category/[parent]/[child]`)
- [x] Updated header desktop/mobile dropdown links to use supported single-slug route pattern (`/category/[slug]`) for subcategories
- [x] Updated category page subcategory chips to link to `/category/[subcategory-slug]`
- [x] Enhanced category page route resolution so a single slug can represent either top-level category or subcategory
- [x] Ensured target routes resolve reliably: `/category/fireplaces`, `/category/gas-fireplaces`, `/category/wood-fireplaces`, plus all rendered category/subcategory links from nav/grid
- [x] Reworked category product listing from sparse cards to denser catalog rows with Product / Make / Model / SKU / Price + inline add-to-cart
- [x] Added Fireplaces quick-browse links (All/Gas/Wood) on homepage category section and dedicated fireplace fuel jump links on category pages
- [x] Ran `bun typecheck` and `bun lint` successfully after route/catalog updates

## Recently Completed (Session 10)

- [x] Rebranded storefront/admin visible brand naming to **Aaron's Hearth and Home**
- [x] Replaced primary logo asset (`public/logo.svg`) with a modern premium mark (framed flame crest, refined serif + sans pairing, premium gold charcoal palette)
- [x] Replaced footer/light logo asset (`public/logo-light.svg`) with matching premium dark-background variant (white headline text + warm gold accents)
- [x] Updated white-label branding config (`src/lib/store-config.ts`) for store name + SEO title/description + keyword brand string + branded contact/social handles
- [x] Updated admin metadata/title strings to new brand (`src/app/admin/layout.tsx`, `src/app/admin/login/page.tsx`)
- [x] Preserved logo override compatibility by keeping existing resolver flow unchanged (`src/lib/logo-resolver.ts`, `src/app/layout.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`)
- [x] Ran `bun typecheck` and `bun lint` successfully

## Recently Completed (Session 11)

- [x] Redesigned category page experience with a premium, modern layout style for gas fireplaces (`src/app/category/[slug]/page.tsx`)
- [x] Added large visual hero section, stronger spacing/typography hierarchy, and trust badges for category landing context
- [x] Upgraded product listing from compact rows to high-visual cards with larger images, richer metadata blocks, and clearer CTAs
- [x] Added functional client-side filtering (brand, price buckets, in-stock) with reset flow and refined toolbar controls
- [x] Preserved existing category route support and overall store branding while improving perceived product/image quality presentation
- [x] Ran `bun typecheck` and `bun lint` successfully

## Recently Completed (Session 12)

- [x] Refined `gas-fireplaces` category UX in `src/app/category/[slug]/page.tsx` to more closely mirror high-end marketplace/category layouts (hero polish, premium filter panel, and cleaner product browsing rhythm)
- [x] Added gas-fireplaces-specific top-of-page messaging and quick capability highlights (fuel, installation types, support)
- [x] Switched gas-fireplaces product rendering to a denser premium card grid while preserving existing behavior for other categories
- [x] Enhanced toolbar/filter visual language for gas-fireplaces (badge/check/filter iconography and warmer premium palette)
- [x] Kept existing routing/data/filter logic intact and scoped styling emphasis to gas-fireplaces page state
- [x] Ran `bun typecheck` and `bun lint` successfully

## Recently Completed (Session 13)

- [x] Updated gas fireplaces category listing layout in `src/app/category/[slug]/page.tsx` to a more marketplace-style horizontal product row format inspired by fireplaces.com
- [x] Kept changes scoped to `/category/gas-fireplaces` rendering while preserving existing category behavior for non-gas pages
- [x] Added right-side pricing/action panel for gas fireplace cards with stronger purchase CTAs and product detail link placement
- [x] Added placeholder-style capability chips/metadata blocks for gas products so layout remains stable before full catalog import
- [x] Ran `bun typecheck` and `bun lint` successfully

## Recently Completed (Session 14)

- [x] Resumed Stove Parts Unlimited catalog import from the post-`83719e1` state using `scripts/import-stove-parts-unlimited.mjs`
- [x] Preserved existing uncommitted batch files for `29490..30989` and generated a new batch file `data/parts/stove-parts-unlimited-batch-30991.json`
- [x] Completed sitemap traversal through `lastImportedIndex: 32014` with final batch files `data/parts/stove-parts-unlimited-batch-31491.json` and `data/parts/stove-parts-unlimited-batch-31991.json`
- [x] Current manifest state is `31472 / 32015` imported, indicating 543 product pages failed to parse/fetch in earlier batches and still need retry coverage
- [x] Image localization has not yet been run for most parts batches; `public/products/parts/` currently contains 5,097 localized files

## Next Steps / Future Enhancements

- [ ] Connect real AI image generation API (OpenAI DALL-E or Stability AI) for room visualization
- [ ] Replace placeholder phone/email/address with real Aaron's Hearth and Home contact info
- [ ] Add user's actual logo PNG (luxury SVG now in place)
- [ ] Add more products via admin dashboard (currently only 6 sample products in config)
- [ ] Add user authentication (login/register)
- [ ] Add wishlist functionality
- [ ] Add payment gateway integration (Stripe)
- [ ] Add order confirmation/tracking pages
- [ ] Add product comparison feature
- [ ] Add recently viewed products
- [ ] Add email notifications (order confirmation, shipping updates)
- [ ] Replace stock photos with actual Aaron's Hearth and Home product photos

## Dependencies

- `zustand` — Client-side state management (cart)
- `lucide-react` — Icon library
- `clsx` — Conditional class names utility

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
| 2026-02-24 | Built complete fireplace e-commerce white-label template |
| 2026-02-24 | Rebranded to Aaron's Fireplace Co (Republic, MO), added SVG logo, Unsplash stock photos for products/categories/hero, replaced all emoji placeholders with real images |
| 2026-03-09 | Added placeholder-first bulk catalog workflow: local CSV import seeding, default product image fallback, starter catalog CSV, and admin SKU photo replacement flow |
| 2026-03-09 | Fixed category/subcategory route mismatches causing 404s and converted category listing UX to a denser make/model/price catalog layout with improved Fireplaces → Gas/Wood discoverability |
| 2026-03-09 | Rebranded to Aaron's Hearth and Home with refreshed premium primary/footer SVG logos and updated site/admin branding text |
| 2026-03-17 | Completed Stove Parts Unlimited parts import repair and bulk image localization; catalog now has 32,015 saved parts with 32,010 local product images and 5 unresolved 404 source pages remaining without photos |

## Recently Completed (Session 15)

- [x] Added `scripts/localize-stove-parts-unlimited-images.mjs` to bulk-localize existing Stove Parts Unlimited batch image URLs without re-running the full import
- [x] Ran full image localization across all `data/parts/stove-parts-unlimited-batch-*.json` files, rewriting batch records in place to `/products/parts/...` image paths
- [x] Updated `data/stove-parts-unlimited-import-manifest.json` so all parts batches now report `downloadImages: true` and `lastImportedIndex: 32014`
- [x] Localized 29,281 additional images and refetched 6,904 blank-image product pages during the bulk pass
- [x] Recovered the final live remote-only image (`SKU 3-20-02679-4`) manually into `public/products/parts/3-20-02679-4.jpg` and updated its batch record
- [x] Final Stove Parts Unlimited catalog image state:
  - `32,015` total products
  - `32,010` products now use local `/products/parts/...` image URLs
  - `0` remaining remote image URLs
  - `5` products still have blank `imageUrl` because their source product pages now return `404` with only the store default OG image
- [x] Remaining unresolved no-image SKUs from current upstream site state:
  - `674-168`
  - `674-176A`
  - `W565-0288-SER`
  - `W565-0276-SER`
  - `2159-007`
# September 9, 2026: HearthOS Inbox Export (Local Only)

Branch `codex/hearthos-inbox-connection` adds only a server-token-protected GET
`/api/integrations/hearthos/inbox`, plus credential validation and its test.
Reads private `customer-inbox/` blobs in complete 10-record pages. No public
submission, payment, checkout, admin or storage write behavior changed.
Matching CRM implementation: `/Users/fireplace/HearthOS-website-inbox`.
Requires new `HEARTHOS_INBOX_EXPORT_SECRET`; no credential was created/configured,
no live blobs read/written, and no deployment occurred. Typecheck/build/targeted
lint and token test passed. Existing tracing warnings remain. Base `3aa2bd38`
contains the existing customer inbox, ahead of website main `2378cdee`; verify
the deployed source before activation, never revert to the older main baseline.

## September 10, 2026: Remove free-shipping advertising

Based on production commit `190bd7fd`, removed free-shipping promotions from the
header, product badges, cart page, and cart drawer. Cart shipping amounts now
use currency formatting instead of a FREE badge. Removed free local delivery
claims from the shipping page. Existing shipping calculations remain unchanged
pending the owner's direction on charges.

## September 21, 2026: Category photo overlays

Removed the 01–06 numbered badges from the homepage Shop By Category photos.
The category photos, labels, links, and card layout remain as before. Based on
live production commit 2f149fa8, without the unfinished checkout bridge.

## September 21, 2026: Featured Napoleon outdoor collection

Added 15 official Napoleon outdoor listings (four wood fire pits, ten gas fire
tables / pits / burner kits, one electric patio heater) with local official photos.
Fourteen use published US MSRP; blue 50th Anniversary NWFPMTI-BL-C has no public
US price and displays Contact for Pricing. Featured sorting places the collection
first on Outdoor Living. New stock is explicitly unconfirmed and uses product
inquiries with SKU prefill. Added Patio Heaters category and fixed category reload
on navigation. See docs/NAPOLEON_OUTDOOR_CATALOG.md and data/napoleon-outdoor.json
for provenance. Built on production 37b5c601, excluding unfinished checkout work.

### September 21, 2026 — discontinued blue Timberwolf removed

Removed Napoleon NWFPMTI-BL-C (50th Anniversary blue Timberwolf) from the
shared catalog and removed its photo at the owner’s request: it is no longer
made. Removed the Outdoor Living anniversary-pricing copy. The featured
collection now contains 14 Napoleon products, all with published U.S. MSRP.

### October 5, 2026 — mobile scrolling and parts navigation

Rebuilt parts browsing around `/api/parts`: server-side manufacturer, department,
part type, keyword/SKU search, sorting, counts, and pagination. The phone receives
20 parts and compact facets per page instead of the entire 27 MB parts catalog.
Bundled source records are reused on warm server requests. Manufacturer labels
now merge fuel/department suffixes (including Harman Wood & Coal, Newmac Wood &
Oil, and gas-log-set paths); malformed product-title breadcrumbs no longer appear
as manufacturers. Filter choices/counts come from the imported catalog.

The parts page places search and native labeled filters directly above compact
mobile results. Brand changes clear the previous part-type filter, requests are
cancelled when filters change, results/error/loading states are distinct, and
pagination exposes the full catalog. Filters and search remain in the URL for
sharing and back navigation. Header search stays in the parts catalog when the
customer is browsing parts. Inventory and checkout behavior are unchanged.

The mobile header now has collapsible category groups and a menu constrained to
the dynamic viewport with internal scrolling; opening search closes the menu.
The logo flexes to fit narrow screens. Removed forced global smooth scrolling.
Validation includes TypeScript, ESLint, catalog regression tests, real imported
manufacturer/department counts, and phone-browser flow checks.

### October 12, 2026 — MA-212400 stock and shipping lead time

At the owner's request, marked Buck 21 Complete Door Assembly MA-212400 out of
stock with quantity zero and the availability message “Out of Stock — 4 weeks
until ready to ship.” Added optional imported shipping lead-time metadata so the
message appears beside stock status on the product page and in parts results.
The product's Add to Cart button is disabled while out of stock. Other source
records, prices, and catalog navigation are unchanged.

## October 16, 2026 — Parts stock and checkout

Parts use canonical supplier product IDs and live, signed HearthOS inventory overlays with freshness/unknown-quantity labels. Removed alternate-vendor claims and hardcoded shipping/free-shipping thresholds/8% tax totals. Checkout now supports server quotes, Square tokenized authorization, online email quote fallback and owner-issued checkout links. Legacy carts resolve by unique SKU. MA-212400 remains blocked unless the explicit database override is changed. Payment activation is gated in HearthOS; see that repository's `docs/PARTS_COMMERCE.md`. Android Chrome and iPhone Safari checkout layout verified with no horizontal overflow.


## October 30, 2026 — Cart follow-up and phone checkout

Checkout now prominently offers 417-732-9775, including at secure payment, and an explicit callback request. A visible notice and updated privacy policy explain saving completed name/email/phone with the cart for order help. Valid contact details save on blur or after a short pause, before shipping/payment; quote requests use the same durable HearthOS inbox path. Cart/checkout visits and phone clicks are sent through the signed server bridge, with visible-page heartbeats and best-effort exit activity. Cart IDs rotate after 30 minutes idle; cookie loss safely creates a fresh ID rather than reclaiming another session. Persisted carts hydrate after the first render to avoid server/browser mismatches. Android Chromium and iPhone WebKit verified contact persistence even when payment is gated, stable inbox deduplication and mobile layout. No past abandonment data can be reconstructed; tracking starts with deployment.

Promoted the October 30 update to aaronsfireplaceco.com using deployment `https://fireplace-webstore-9px236epq-chuff1021s-projects.vercel.app`. Both hosted builds, 21 backend commerce tests, 235 security tests and five storefront catalog/export regressions passed. Public mobile verification confirmed the phone section, disclosure and real cart/checkout/call persistence to HearthOS PostgreSQL. Temporary anonymous test carts were deleted without creating a production contact lead, email or charge. The owner report is at https://hearth-os.vercel.app/website-inbox/parts#cart-activity. Local dev servers were stopped.

## October 30, 2026 — SEO implementation

Moved product/category routes to server wrappers with existing interactive clients. Product detail content, titles, canonical URLs and structured data now arrive in the initial HTML; missing identities return true 404s. Parts pagination/manufacturer links are crawlable, with self-canonical page URLs and deliberate noindex for filtered/search/checkout pages. Twelve actual manufacturer hubs, 23 source-reviewed model collections (61 associations), eight guides, nine category editorial sections and two interactive planning worksheets are linked from the homepage/footer/catalog. The model library preserves current source restrictions and uncertainty; MA-212400 remains blocked by its owner override.

Catalog identity caches and bounded signed live offer reads avoid downloading all offers for one SKU/result page. Newly published scanner additions are retained via discovered-only pagination and exact slug lookup. Added robots and a sitemap with unique canonical public URLs; obvious pool/spa/grill imports remain accessible but are excluded from organic index targets. Removed shared sample reviews/imported review scores and unsupported blanket promotional claims. Local installation is explicitly Springfield metro, while product sales are nationwide subject to confirmed shipping/product eligibility.

Private cart reporting now includes coarse source and landing path through HearthOS, and new contact forms carry the same safe context. No full URL queries/referrers, ad IDs or customer data are sent to generic analytics. Inventory, tax, dealer shipping and payment activation gates were preserved. See `docs/SEO_RELEASE.md`, `docs/SEO_MODEL_REVIEW.md` and `docs/SEO_GROWTH_WORKLIST.md` for evidence, verification, account setup and ongoing content work. Search Console/GBP access has not been verified; original project media, reviews and qualified service evidence remain inputs rather than fabricated content.

SEO release published October 30: storefront runtime `29f3350c`, deployment `dpl_64ixYmEzRAGHk9FNmAiYn3N6moou` (`fireplace-webstore-96mnh5cmy-chuff1021s-projects.vercel.app`) promoted to aaronsfireplaceco.com. Staged and public HTTP checks passed with 32,449 unique canonical sitemap URLs. Public directory browser check confirmed twelve brand departments, correct canonical, no overflow/console errors; phone-size checks verified manufacturer switching, pagination, stock message, worksheet prefill and cost arithmetic. Error-level log scans were empty in the verification window. Search Console setup is prefilled in Chrome, awaiting explicit ownership-account confirmation; it has not been connected. Original job media, actual reviews, qualified fitment expansion and earned links are ongoing evidence work, not fabricated completed outcomes.

## November 16, 2026 — DS Stoves catalog removal

Removed all nine DS Stoves appliance listings at the owner's request: seven
wood/cookstoves and two gas stoves. The source catalog records and image-upgrade
index entries were removed, so the products no longer resolve through appliance
search, category pages, the product API, direct product routes or the sitemap.
A regression test requires both appliance source files to remain free of the
DS Stoves brand. Parts catalog records were not changed.

Published from commit `c751efea` through production deployment
`dpl_Cd76sc5Fmdq8bnb1Kr7nb8MbK5GL`. Staged and live checks confirmed all nine
former product URLs return 404 and that the wood-stoves category, gas-stoves
category, product API responses and sitemap contain no DS Stoves references.
The post-release error log scan was empty.

## November 16, 2026 — England Stove Works appliance removal

Removed all eleven England Stove Works complete-appliance listings at the
owner's request: nine wood/camp stoves and two wood fireplace inserts. Removed
their source catalog records and the two image-upgrade index entries. Expanded
the appliance-source regression test to prevent England Stove Works listings
from returning. Englander replacement parts remain in the parts catalog for
owners of existing stoves; this change does not remove or alter parts inventory.

Published from commit `6d174e3b` through production deployment
`dpl_GPMuEu18gtSzshFVMiMokT7CCwHo`. Staged and live checks confirmed all eleven
former appliance URLs return 404 and that the wood-stoves category, wood-inserts
category, matching product API responses and sitemap contain no removed England
Stove Works appliance references. The post-release error log scan was empty.

## November 23, 2026 — ComfortBilt appliance removal

Removed all nine ComfortBilt complete-appliance listings at the owner's request:
eight pellet stoves and one pellet fireplace insert. Removed their source catalog
records and image-upgrade index entries, and expanded the appliance-source
regression test so the listings cannot return unnoticed. Replacement parts, if
present in the separate parts catalog, remain available for existing appliances.

Published from commit `34797de5` through production deployment
`dpl_HK8ehHezYq7kgjKHX2hC6vPG3uHS`. Staged and live checks confirmed all nine
former appliance URLs return 404 and that the pellet-stoves category,
pellet-inserts category, matching product API responses and sitemap contain no
removed ComfortBilt appliance references. The post-release error log scan was
empty.

## November 24, 2026 — Lopi and Quadra-Fire pellet catalog

Replaced the complete pellet-appliance catalog so the pellet-stoves and
pellet-inserts categories contain only Lopi and Quadra-Fire. Preserved the two
existing Lopi appliances and added the eight current Quadra-Fire pellet
appliances shown by the manufacturer: five freestanding stoves and three
fireplace inserts. Removed the other fifteen pellet-appliance records and their
image-upgrade index entries. Replacement parts remain unchanged.

Quadra-Fire listings use current official photos, manufacturer starting prices,
product specifications and source links reviewed November 24, 2026. Because
dealer availability and installed configuration are not verified automatically,
the listings require the customer to contact Aaron's to confirm availability and
delivery timing; they do not make an in-stock or authorized-dealer claim. A
regression test restricts both pellet appliance categories to Lopi and
Quadra-Fire and checks the expected product counts. See
`docs/QUADRA_FIRE_PELLET_CATALOG.md` for the reviewed catalog source and model
list.

Published from commit `d9b213d6` through production deployment
`dpl_3iJeJcBXnpLypciQnp67Cy42sfrQ`. Staged and live checks confirmed six pellet
stoves (five Quadra-Fire and one Lopi), four pellet inserts (three Quadra-Fire
and one Lopi), working optimized manufacturer images, all ten retained/new
product pages, the category initial HTML and sitemap. All fifteen former
pellet-appliance URLs return 404. The post-release error log scan was empty.

## November 24, 2026 — Wood stove and insert brand list

Both wood appliance categories now carry Lopi, Quadra-Fire, Vermont Castings,
IronStrike, Buck Stove and Empire Stove. Removed 43 wood stove and seven wood
insert listings from other brands and cleaned the wood insert image index.
Added current Quadra-Fire and Vermont Castings stoves and inserts from their
Forge & Flame catalogs with manufacturer photos and starting prices. New
models require confirmation before ordering. Moved three Lopi wood inserts
from the gas category while preserving their product URLs and added four Lopi
Flush Wood configurations using existing manufacturer photos. Category totals
are 31 wood stoves and 21 wood inserts. The parts and pellet catalogs were
unchanged.

Published from commit `995a5329` through production deployment
`dpl_7zikJPJmcNf73jHU5eJX2Ge65H9X`. Live checks verified the six brands in
each category, the three relocated Lopi product pages, all 15 optimized
Forge & Flame photos, and the 52 current wood appliance URLs in the sitemap.
All 50 removed product URLs return 404 and were removed from the sitemap.

## December 15, 2026 — Travis Industries FireBuilder

Added Aaron's custom FireBuilder directly above Trusted Hearth Brands on the
homepage. On wide screens with a mouse or trackpad, a lazy-loaded 600px iframe
shows the builder inline. The Open FireBuilder link is available at every
screen size and opens Aaron's custom builder in a new tab.

Published commit `25512a7d` through Vercel deployment
`dpl_9MgPwz8yXp8B9q4yPs5TpLVffqDS`. Browser checks confirmed the model-selection
screen opens inside the desktop iframe and the phone-sized view opens the
custom builder in a separate tab. The tablet-sized view also shows the button.
Verified the iframe loads on the public homepage after promotion.

## Temporary parts storefront pause

At the owner's request, temporarily disabled the public replacement-parts
storefront with `PARTS_STOREFRONT_ENABLED` in
`src/lib/storefront-availability.ts`. Catalog source files, photos, imported
records, supplier connections, stock overrides and order history are retained.
The public navigation and category cards omit the parts department, search
and product APIs omit part listings, parts links redirect temporarily to
Contact, and the sitemap omits the paused catalog. New parts checkout quotes
and payment authorizations are paused while existing order status checks
remain available. Restore the flag and redeploy to reopen the catalog.

Published commit `adee9ff5` through production deployment
`dpl_HvWrk27173G3nq2XnyTS4VS8DG5v`. Verified desktop and mobile navigation,
eight former public parts paths, catalog/search APIs, the checkout pause,
and the sitemap on the staged and live deployments.

## Temporary accessories storefront pause

Extended the storefront pause to Accessories and its mantels, remotes,
doors/screens and logs/media subcategories. The 118 unique accessory listings
remain in their source files and product photos remain in place. Public
categories, search, product routes and sitemap now respect both storefront
availability flags. Paused product/category links redirect temporarily to
Contact. The shared category list applies to desktop and mobile navigation.

Published commit `2a9ccf0d` through production deployment
`dpl_Ba3Pk9joqVUfZcMicDZETMTLZbgp`. Live browser verification at phone width
confirmed four departments and zero links to the paused catalogs. Search,
legacy product/category redirects and the sitemap were verified in production.
