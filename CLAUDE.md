# BUTIK — online store (client project)

Store for **BUTIK** (BUTIK SHOP STYLE, Instagram @butikshopstyle, 14,7K, ~6 900 posts; Telegram bot @butikshopstyle_bot, channel @butikshoplutsk2020). Bio: «ЖІНОЧИЙ ОДЯГ і весь образ в одному магазині · твій ідеальний гардероб 🤍 · online / offline». Women's clothing boutique: fur coats, coats, sheepskins, jackets, knitwear, jackets, dresses, bags, hats, scarves. Four shops: Луцьк — ТЦ «ЦУМ», просп. Волі 1 and Північний ринок (вул. Захисників України 49, бутік №16); Рівне — ТРЦ «HAPPY.MALL», вул. С. Бачинського 5; Ковель — ТЦ «Classic», вул. Грушевського 2. Online orders in **Instagram Direct**. Telegram bot: promotions, bonuses, «find an item by article — shows which shop has it». Gift certificates 1 000 / 1 500 / 2 000 ₴ (+ packaging 100 ₴). The owner of this repo is a developer (studio Superio) building the site for the client.

Brief (2026-11-29): expensive, premium, animations «в меру», **white**, layout after the reference **onebyone.ua**.

**Talk to the user in Russian.** Site copy: **Ukrainian only**. Read `docs/STATUS.md` first.

## Commands
```bash
./scripts/restart.sh                        # npm run build + restart production preview on :3042
npm run dev -- -p 3043                      # dev
npm run lint && npx tsc --noEmit            # must stay clean
open -a "Google Chrome" http://localhost:3042
~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py [--dry]   # captions + photos → src/data/catalog.json + public/images
~/Desktop/nudes/research/.venv/bin/python -I scripts/brand.py           # icon.png, apple-icon.png, opengraph-image.jpg
```
Deploy: `vercel --global-config ~/.vercel-crm deploy --prod --yes` (account vladgogal) → https://butikshopstyle.vercel.app. GitHub: plvn-code/butik (public) — commit and push after each finished task, then deploy (no auto-deploy).
`node_modules` is a symlink to `~/Desktop/nudes/node_modules` (same package.json) — the user's disk is tight. Base code copied from ~/Desktop/sezony (onebyone layout), reworked.

## Design
- onebyone.ua layout: black running note bar, header (nav left, wordmark centre, nav + icons right; white over the hero, solid white after scroll), full-screen hero triptych (3 slides, clip-path reveal + Ken Burns) with a huge white **BUTIK** wordmark and serif tagline, uppercase light display type with **Cormorant italic** accents (`<em>` in `.display`).
- Fonts (next/font in `src/app/layout.tsx`): **Manrope** (UI/display, `--font-sans`), **Cormorant** (serif accents, `--font-serif`), **Montserrat 700** only for the BUTIK wordmark (`--font-logo`, `components/Brand.tsx`).
- Palette tokens on `:root` in `globals.css`: white / #111 ink / warm milk #f6f3ef blocks. `--pink` is a legacy token name = the accent (black). The BUTIK layer is appended at the end of `globals.css` (later rules override the base).
- Home: hero → marquee → новинки (edit + rail) → categories → manifesto → looks rail → **Garden Muse** flat lays (their October shoot) → fur coat edit → sweater rail → bags & details → stores → gift + bot → Instagram grid.

## Data
- `scripts/catalog.py` (settings) + `scripts/parse.py` (caption parser) + `scripts/build.py` → `src/data/catalog.json` `{products, looks}`.
  - Carousel/photo posts since 2026-08-25: one article in a post → product photos; several articles → a **look** (its highest-priority piece, usually outerwear, gets the look photos as product photos; other pieces are sold from the look page). «Светр №N | Фото K» edits map each article to one frame. Reels: `REEL_PRODUCT` covers as product photos, `REEL_LOOKS` flat-lay boards as one-frame looks.
  - Facts per article from all captions (newest wins): name, **regular price** (old price when a promo shows «було → зараз»), colours (vocabulary filter), sizes. `NAMES` overrides generic names («Куртка» → «Куртка з високим коміром»); brand words (Chanel, Hermès, Dior, Bersalino) are never used; CC-logo hat posts and the «Світшот Dior» are skipped.
  - Never invent facts. No price in the captions → the article is not listed.
- Images: `public/images/p/<code>_<i>.webp` (960×1280), `ed/` (1440×1920 hero/editorial/store shots). Raw captures in `research/raw` were **deleted** after building; build.py reuses existing WebPs. New photos: capture with Playwright (graphql interception, see memory) into `research/raw/<code>_<i>.jpg`, rerun build, delete raw.
- `research/ig.json` (590 own posts Jul 2025 – Nov 2026: captions + image URLs, expire), `posts_full.txt` (captions dump).
- `src/lib/catalog.ts` (types, categories, filters, `findArt`, `toCard`), `site.ts` (links + STORES), `info.ts` (info pages), `order.ts` (delivery: НП відділення / курʼєр / самовивіз з магазину; contact options).

## Routes
`/` · `/catalog` (?c= category|new, ?size=34…44, ?price=1500|3000|5000|5000+, ?sort=price-asc|price-desc, ?q= name/colour/article) · `/product/[slug]` (article, colour + size pickers, «в образах», bot/Direct links) · `/looks` (?t=shoot|flat) · `/looks/[id]` (add a piece or «Купити весь образ») · `/stores` · `/cart` · `/checkout` → `api/orders` · `/wishlist` · `/about` · `/info/[slug]` (how-to-order, delivery, sizes, gift, contacts).

## Orders
Bag lines are keyed by article (+ colour + size; size "" = manager helps). `/api/orders` validates articles via `findArt` (products and look pieces) and recomputes prices. With `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` → message to the shop's Telegram. **Without the bot** (current state) it returns `direct: true` + the order text → thank-you screen «Скопіювати» / «Надіслати в Direct». No online payment.

## Rules
- Payment methods, exchange terms, opening hours are NOT published by the shop — pages say «уточнюйте в Direct» (docs/STATUS.md).
- Store photos are reel covers with the BUTIK sign — we don't know which shop each one shows, so alt text is generic «Магазин BUTIK».
- Never put state-driven classes on a `[data-reveal]` element — Reveal sets `data-in`.
- Playwright: inject `*{transition:none!important;animation:none!important}` + `[data-reveal]{opacity:1}` and scroll before full-page screenshots; move the mouse away.
- next/image `qualities` are [75, 85, 90]. Check 390 px and 1440 px after visible changes. Flex/grid children with nowrap text need `min-width: 0` / `minmax(0, 1fr)`.
