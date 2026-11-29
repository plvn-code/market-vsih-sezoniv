# Маркет Всіх Сезонів — online store (client project)

Store for **Маркет Всіх Сезонів** (Instagram @market.vsih.sezoniv, ~6K, 353 posts; Threads @market.vsih.sezoniv). Bio: «🏔️ Маркет Всіх Сезонів · Лижний одяг — новий / б-у · Аксесуари-термо · Нові кросівки (Nike / Adidas / NB) · Спортивні костюми · Доставка · Direct». Avatar slogan: «Одяг для активного життя · Для всієї сімʼї · Зима · Гори · Стиль». They sell ski suits/jackets (new brands SNOW AKASAKA, AUDSA, SAGESSE, BATEBEILE, Super Snow, AOLUGANG…), LUX used & stock branded items (Helly Hansen, Icepeak, Columbia, Brunotti, Tenson…), plus sizes to 8XL, kids, thermal accessories. Orders in **Instagram Direct**, shipping Нова пошта / Укрпошта across Ukraine and to Europe, a small gift in every order. The owner of this repo is a developer (studio Superio) building the site for the client.

Brief (2026-11-29): expensive, premium, quality, animations «в меру», **white** like the reference **onebyone.ua**, same font as onebyone.

**Talk to the user in Russian.** Site copy: **Ukrainian only**. Read `docs/STATUS.md` first.

## Commands
```bash
./scripts/restart.sh                        # npm run build + restart production preview on :3040
npm run dev -- -p 3041                      # dev
npm run lint && npx tsc --noEmit            # must stay clean
open -a "Google Chrome" http://localhost:3040
~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py   # catalog.py → src/data/products.json + public/images
~/Desktop/nudes/research/.venv/bin/python -I scripts/brand.py   # icon.png, apple-icon.png, opengraph-image.jpg
```
Deploy: `vercel --global-config ~/.vercel-crm deploy --prod --yes` (account vladgogal) → https://market-vsih-sezoniv.vercel.app. GitHub: plvn-code/market-vsih-sezoniv (public) — commit and push after each finished task, then deploy (no auto-deploy yet).
`node_modules` is a symlink to `~/Desktop/nudes/node_modules` (same package.json) — the user's disk is tight.

## Design
- Layout after onebyone.ua: black running note bar, white header (nav left, logo centre, nav + icons right), full-screen hero triptych, uppercase light display type, category tiles, edit block, rails.
- **Font: Commissioner** (Google, via next/font) = closest free twin of onebyone's **TT Norms Pro** (paid TypeType font, can't be copied from their site). If the client buys a TT Norms Pro web licence → self-host the woff2 with next/font/local in `src/app/layout.tsx` (variable `--font-sans`).
- Palette tokens on `:root` in `globals.css` (white / #0d0d0d ink / #f5f5f3 grey blocks). `--pink` is a legacy token name = the accent (black). `.is-dark` remaps tokens for a black section (not used now).
- Logo = line mountain mark (`components/Brand.tsx` `Peaks`, drawn with a stroke animation) + wordmark «Market / Всіх сезонів». Their real avatar is a busy poster — not used on the site.

## Data
- `scripts/catalog.py` — **the catalogue source**: 129 models, one Instagram post each (3 fleece suits share one post). Only short name, category, gender, cover photo are set by hand; facts (condition, sizes, size table, measurements, brand, price, description) are parsed from the caption by `scripts/parse.py` / `build.py`. Never invent facts.
- Prices: only 4 posts have a price (5 500, 6 000, 799, 750 ₴) → everything else «Ціна за запитом»; those items **can** go to the bag — the manager confirms the price. Ranges «нові від 4 999 ₴ / люкс б/у від 1 999 ₴ / дитячі від 2 500 ₴» come from their reels and are used in copy only.
- `public/images/p/<code>_<i>.webp` (960×1280; square promo cards are padded on white), `ed/` (1440×1920 hero/editorial), `kit/` (flat lays 1080×1350). Raw IG captures were **deleted** after building; build.py reuses existing WebPs. New photos: capture with Playwright (graphql interception, see memory) into `research/raw/p/<code>_<i>.jpg`, add to catalog.py, rebuild, delete raw.
- `research/ig.json` (353 posts, captions + image URLs), `hl.json` (highlights), `posts.txt` (captions dump), `avatar.jpg`.
- `src/lib/catalog.ts` (categories, filters, `toCard`, sizes logic), `info.ts` (info pages), `reviews.ts` (quotes from highlight «Відгуки 26-27р», no names — hidden in screenshots), `order.ts` (delivery / contact options), `site.ts`.

## Routes
`/` (hero triptych + «Всіх сезонів» masthead, marquee, categories, new-in edit, manifesto, hits rail, couples story, full-kit flat lays, lux b/u + brand marquee, plus sizes, reviews belt, service, Instagram grid) · `/catalog` (?c= category|new|hits|unisex, ?g=w|m, ?cond=new|used|stock, ?size=, ?sort=, ?q=) · `/product/[slug]` · `/cart` · `/checkout` → `api/orders` · `/wishlist` · `/about` · `/info/[slug]` (how-to-order, delivery, sizes, lux, contacts).

## Orders
`/api/orders` validates against the catalogue. With `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` → message to the shop's Telegram. **Without the bot** (current state) it returns `direct: true` + the order text → the thank-you screen shows «Скопіювати» / «Надіслати в Direct». No online payment.

## Rules
- Never invent product facts — only from captions. No brand-logo replicas (the «Nike» ski suit post and sneakers were skipped on purpose).
- Exchange terms and payment methods are NOT published by the shop — pages say «уточнюйте в Direct» until the client answers (docs/STATUS.md).
- Never put state-driven classes on a `[data-reveal]` element — Reveal sets `data-in`.
- Playwright: inject `*{transition:none!important;animation:none!important}` + `[data-reveal]{opacity:1}` and scroll before full-page screenshots; move the mouse away (hover changes buttons).
- next/image `qualities` are [75, 85, 90]. Check 390 px and 1440 px after visible changes.
