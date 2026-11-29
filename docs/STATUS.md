# Маркет Всіх Сезонів — status

## Done (2026-11-29)
- Next.js store on :3040 — white, onebyone.ua layout, font Commissioner (free twin of onebyone's TT Norms Pro), Ukrainian copy.
- Content from Instagram: 353 posts + 14 highlights read; 129 models, 714 photos (Nov studio shoot on white marble + Sept–Oct white studio); old 2025 season used items (mannequin on a city backdrop) left out.
- Categories: жіночі костюми, чоловічі, люкс б/у та сток, батали (до 8XL), куртки та штани, аксесуари, спортивні костюми на флісі; filters: для кого, стан, розмір, сортування.
- Product page: gallery + zoom, size picker («Допоможіть підібрати»), one-off used items show measurements, new SNOW suits show the per-size table, sticky buy bar.
- Bag / checkout (Нова пошта відділення / курʼєр, Укрпошта, Європа; Instagram / Telegram / Viber / WhatsApp / дзвінок) → order text for Direct (no bot yet).
- Home with animations: hero triptych slides with clip-path reveal + Ken Burns + letter-by-letter masthead, drawn mountain logo, marquees, reveals, parallax, review belt.
- About (their own «Давайте знайомитися» / «від щирого серця» posts), info pages, 404, favicon + OG image.

## Next
- GitHub: github.com/plvn-code/market-vsih-sezoniv (PUBLIC, main, pushed 2026-11-29).
- Vercel: project market-vsih-sezoniv on the vladgogal account (team vladgogals-projects) → https://market-vsih-sezoniv.vercel.app, deployed by CLI (`vercel --global-config ~/.vercel-crm deploy --prod`). NOT auto-deploying from GitHub: vladgogal has no access to the plvn-code repo (invite GitHub user vladgogal with write access, accept, then `vercel git connect`). Env: NEXT_PUBLIC_SITE_URL set; noindex until launch.
- Telegram bot for orders (optional): @BotFather → `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`.
- Domain → `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ALLOW_INDEXING=true`.

## Questions for the client
1. Prices: only 4 posts have one. Send a price list (or at least per category) — otherwise the site shows «Ціна за запитом».
2. What is in stock now — the used / stock items are one-offs; which are sold?
3. Payment methods (накладений платіж, карта, реквізити?) and exchange / return terms — not published anywhere.
4. Phone / Telegram / Viber for contacts; is there a physical shop (city, address, hours)? The reels show a showroom with a branded banner.
5. Sneakers (Nike / Adidas / NB) from the bio and kids' suits — add categories? Need photos and confirmation they are originals.
6. Size table on /info/sizes is a generic conversion — confirm or send their own.
7. Reviews are quoted from the «Відгуки» highlight without names — OK to publish?
8. Font: Commissioner now; buy a TT Norms Pro web licence if they want exactly onebyone's font.
