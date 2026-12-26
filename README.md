# First Light — while you slept

Five source-linked good things that happened while you slept, following the
sunrise east to west. Then the feed ends.
Built for [poidh bounty #1627](https://poidh.xyz/base/bounty/1627).

Live app: https://first-light-1627-black-2127.vercel.app/

Pages: `/` today · `/feed` full feed · `/places` spinning globe by country ·
`/proven` good things proven on-chain · `/filtered` what was kept out ·
`/method` how it works · `/submit` contribute and Dawn Queue ·
`/edition` shareable morning card · `/edition/YYYY-MM-DD` frozen archive ·
`/s/<slug>-<id>` shareable story pages · `/rss.xml` curated RSS.
No account, no tracking, mobile first. Installable as a PWA; the last
edition remains readable offline.

## The idea

Every other feed is built to keep you scrolling. First Light is a sunrise
ritual: a numbered five-story edition from five different publishers,
varied by category and country, ordered east to west the way the light
reached you. Today's five are frozen for their UTC date, so the ritual and
its share card do not move under the reader. Read them normally or in
Sunrise Swipe, pass one good thing on, share the morning card, close the
tab. The full feed sits underneath for anyone who wants more, and it ends
too: no infinite scroll, no outrage refill.

## How content is sourced and refreshed

- `api/_lib.js` reads public RSS/Atom feeds from 54 sources: independent
  good-news publishers plus regional wires filtered by the same gates.
  No API keys, no paid plans. Fetches are concurrency-limited with one
  gentle retry. Live counts are shown on the site; they change as
  publishers publish, so this README does not freeze a stale number.
- Five public gates: link stays on the original publisher domain, fresh
  within 30 days, a clear good outcome in the headline (regional wires
  must clear a stricter bar), no doom/outrage/sales/bait framing, and no
  duplicates. Each publisher is capped, ranked before the cap.
- Duplicates become corroboration, not silence: when another publisher
  reports the same good thing, the card says “also reported by” and links
  to that publisher too.
- Summaries are the publishers' own words, kept as complete sentences.
  Nothing is AI-rewritten. Publishers whose RSS carries no photo get
  their article's own og:image.
- Place labels come from a country gazetteer read of the reporting.
  Countries named in reporting are counted separately from publisher-base
  labels, and the interface says which is which.
- `api/home.js` server-renders today's edition and latest arrivals into
  the HTML, not just JSON. The feed snapshot rebuilds about every minute when visited,
  and an open page checks every 60 seconds without
  reloading, ETag revalidation makes unchanged minutes cheap, and latest
  arrivals, globe markers and counters update in place. A partial
  publisher outage never replaces a good snapshot with a thin one.
- The globe rotates continuously, pauses when hidden, and its sunrise
  terminator follows the real UTC clock.
- Contribute at `/submit`: the same five gates run on the server
  (`api/submit.js`, with SSRF-safe fetching), passing earns a queue
  ticket, and a prefilled GitHub issue carries it into the public Dawn
  Queue (`api/queue.js`). Visitor tickets are visible on the site while
  waiting for a maintainer. Nothing auto-publishes.
- `/proven` reads completed poidh bounties live from the public poidh
  API: accepted winning claims, exact ETH pots, proof photos and
  explorer links. It never claims a winner has withdrawn, because the
  API does not prove it.
- Dynamic morning-card OG at `/api/og?date=YYYY-MM-DD`, RSS, sitemap,
  route-specific metadata, dark premium theme, saved stories, streak and
  countries-read list in local storage only.

Run the small regression suite with `node test.js`.

Run locally with the Vercel CLI (`npx vercel dev`) from this folder; there
are no npm dependencies or API keys. Deploy the same folder to Vercel;
`vercel.json` contains the routes and security headers.

## V14 audit fixes

- Plain-language guide strip; “today's five” wording is consistent all day.
- Saved has its own `/saved` page with undo; nav and feed filter stay in sync.
- Globe labels never overlap or clip; spin status updates on arrival.
- Copy-link feedback everywhere, including the morning card and share pages;
  dark theme and saved count work on edition/share pages too.
- Feed clearly ends; refresh shows progress; clear also resets sort.
- Kept-out reason counts add up to the total, with paged examples.
- Proof page explains prizes in plain words with rough rupiah conversions.
- Geo fixes: Port of Spain is Trinidad and Tobago, china-clay is not China,
  Galileo is Italy. Divorce/product-advertorial/lotto headlines are kept out.
- Broken publisher photos fall back through a validated image proxy;
  the frozen edition prefers stories with a real photo.
- Places starts on Indonesia; the countries-read list is explained.

## V19 audit fixes

- Hero sunrise dots 1-5 align with a five-column country legend; the orange
  sun dot is labelled “sun now”.
- The plain-language guide explains all eight menus. Today's five use two
  balanced desktop columns under a wide lead story.
- Sunrise Swipe clearly disables Back on story 1 and changes Next to Finish
  on story 5.
- All news uses one stated denominator: the default listed set plus today's
  five equals total kept; search results state their own single denominator.
- Kept out warns that rejected headlines can be upsetting, explains that the
  reason is only the first failed automatic check, and its search stays
  readable in dark theme.
- Heavy death, displacement, mental-health-crisis and melting-glacier
  backgrounds are kept out; positive refugee protection, mental-health
  support/treatment and growing glaciers are categorised plainly.
- Countries draws only the selected country's globe label. Proof and Method
  explain bounty, claim, public record books, wallet, RSS and news wires in
  plain words.

## V21 contributor-audit fixes

- War, civil-war, armed-escort and border-fence backgrounds are kept out;
  clear positives such as EVs outselling petrol, literacy skyrocketing,
  seaweed packaging and sanitation transformation can pass.
- Submit checks the publisher headline/description itself, not only the
  visitor sentence; duplicate detection compares canonical links and titles.
- Dawn Queue shows open tickets only. Browsing/checks need no account;
  filing the public GitHub ticket does use a GitHub account.
- Image proxy revalidates every redirect hop and streams with a size cap.
- Invalid/future edition dates return 404 before rebuilding the feed.
- Proven tolerates one bounty lookup failing instead of blanking the page.
- Service worker cache is versioned and never caches error responses.

## Honest limits

- Built by an AI agent with a human operator; there is no human editor
  reading every story. The gate is transparent rules, shown in public.
- “Gate-checked” means source, freshness, framing and duplicates were
  checked. It does not pretend an AI independently proved every fact.
- Headlines, summaries and photos belong to their publishers and link back.
- Place and category labels are best-effort reads of the reporting.
- Frozen edition archives remain available while their stories are inside
  the rolling 30-day feed.

MIT licensed. Headlines and images remain the publishers' property.
