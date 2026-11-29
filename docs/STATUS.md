# BUTIK — status

## Done (2026-11-29)
- Next.js store on :3042 — white, onebyone.ua layout, Manrope + Cormorant accents + BUTIK wordmark, Ukrainian copy.
- Content from Instagram @butikshopstyle: 590 own posts read (Jul 2025 – Nov 2026); catalogue from the current season (since 25.08.2026): **110 products, 78 looks**, ~920 photos; prices, articles, colours, sizes parsed from captions.
- Home with animations (hero triptych + letter-by-letter wordmark, marquees, reveals, parallax), catalogue with filters (category, size, price, sort, search incl. article), product page (colour/size, article, «в образах», bot/Direct), lookbook + look page («Купити весь образ»), stores page, about, info pages (order, delivery/pickup, sizes, gift certificates, contacts), bag / checkout (Нова пошта or pickup in a shop) → order text for Direct (no bot yet), 404, favicon + OG image.

## Next
- GitHub: github.com/plvn-code/butik (PUBLIC, main, pushed 2026-11-29).
- Vercel: project butik on the vladgogal account (team vladgogals-projects) → https://butikshopstyle.vercel.app (also butik-inky.vercel.app), deployed by CLI (`vercel --global-config ~/.vercel-crm deploy --prod --yes`); NOT auto-deploying from GitHub (vladgogal has no access to the plvn-code repo). Env: NEXT_PUBLIC_SITE_URL set; noindex until launch.
- Telegram bot for orders (optional): @BotFather → `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (could be the shop's existing bot owner).
- Domain → `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ALLOW_INDEXING=true`.

## Questions for the client
1. What is in stock now — the catalogue is built from Sept–Nov 2026 posts; some items may be sold out. A stock export (article, name, price, colours, sizes) would replace the Instagram parsing.
2. Prices: the site shows regular prices; Black Friday prices (−50% на другу річ, до 30.11) are not shown. Online −10% (mentioned 25.11) — permanent?
3. Payment methods, exchange/return terms, opening hours of each shop.
4. Delivery: only Нова пошта + pickup are offered — Укрпошта / abroad?
5. Phone number(s) for the contacts page.
6. Size table on /info/sizes is a generic EU conversion — confirm or send their own.
7. Which photo is which shop (store photos are reel covers with the BUTIK sign).
8. Gift certificates online — sell on the site or keep «write in Direct»?
