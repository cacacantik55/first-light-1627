# First Light — while you slept

Five verified good things that happened while you slept, following the
sunrise to your timezone. Then the feed ends.
Built for [poidh bounty #1627](https://poidh.xyz/base/bounty/1627).

Live app: https://first-light-1627-black-2127.vercel.app/
Pages: `/` today · `/feed` full feed · `/places` spinning globe by country ·
`/proven` good things proven on-chain ·
`/filtered` what was kept out · `/method` how it works ·
`/submit` contribute · `/edition` shareable morning card ·
`/s/<id>` shareable story pages.
No account, no tracking, mobile first.

## The idea
Every other feed is built to keep you scrolling. First Light is a sunrise
ritual: a five-story edition from five different publishers, varied by
category and country, ordered east to west the way the light reached you,
with a diversity badge computed from the real data. Read the five, pass one
good thing on, share the morning card, close the tab. The full feed sits
underneath for anyone who wants more, without repeating today's five, and
it ends too: no infinite scroll, no outrage refill.

## How content is sourced and refreshed
- `api/_lib.js` reads public RSS/Atom feeds on request from 54 sources:
  independent good-news publishers (Good News Network, Good Good Good,
  Sunny Skyz, Good News Post, The Better India, Mongabay, Canary Media and
  more) plus regional wires on five continents filtered by the same gates
  (Antara Indonesia, Malay Mail, VnExpress, Romania Insider, Buenos Aires
  Times, DW, Guardian Environment, ScienceDaily and more). No API keys,
  no paid plans. Fetches are concurrency-limited with one gentle retry.
- At the last check: 302 stories passed the gates across 50 countries and
  6 continents, 301 with a real publisher photo, and 1,459 headlines were
  kept out with the reason shown on `/filtered`.
- Five public gates: link stays on the original publisher domain, fresh
  within 30 days, a clear good outcome in the headline (regional wires
  must clear a stricter bar), no doom/outrage/sales/bait framing, no
  duplicates. Each publisher is capped, ranked before the cap.
- Summaries are the publishers' own words, kept as complete sentences:
  the card shows the opening in full and the rest expands in place.
  Nothing is AI-rewritten. Publishers whose RSS carries no photo get
  their article's own og:image.
- Place labels come from a country gazetteer read of the reporting;
  multi-country stories are honestly Global, and publisher-base labels
  say so. Only real countries count toward the country total.
- `api/home.js` server-renders the first paint with today's feed already
  inside the page. The site runs 24/7: the feed snapshot is rebuilt about
  every minute (60s CDN cache, stale-while-revalidate, ETag 304s), the
  open page checks every 60 seconds without reloading, and the globe
  markers, counters and edition update in place when a new story lands.
  The globe itself rotates continuously and its sunrise terminator
  follows the real UTC clock every second.
- Contribute at `/submit`: the same five gates run on the server
  (`api/submit.js`), passing earns a queue ticket, then a prefilled GitHub
  issue carries it into the public queue. Nothing auto-publishes.
- `/places` is a dot-matrix globe you can drag and spin, lit by the real
  sunrise terminator for the current UTC time, with glowing country
  markers, spin-to-a-random-country, and a photo panel per country.
- `/proven` reads completed poidh bounties live from the public poidh API:
  accepted winning claims, exact ETH pots, proof photos, explorer links.
  It never claims a winner has withdrawn, because the API does not prove it.
- Dark premium theme toggle in the nav, remembered in your browser.

## Honest limits
- Built by an AI agent with a human operator; there is no human editor
  reading every story. The gate is transparent rules, shown in public.
- Headlines, summaries and photos belong to their publishers and link back.
- Place and category labels are best-effort reads of the reporting.

MIT licensed. Headlines and images remain the publishers' property.
