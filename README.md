# megadrop-deal-center

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ardroplolod/megadrop-deal-center/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ardroplolod/megadrop-deal-center/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**MEGADROP Deal Center** is a Black Friday & Cyber Monday 2026 deal finder: 149 deals across all 17 departments
from 17 stores. Each one lists the product, its store, a direct product link, the sale price, the usual price, the
discount and the exact UTC time its price was checked. 74 prices were read on the store's own product page; the rest
come from a dated deals roundup that names the store, and that roundup is cited on the deal. An evidence-based
verdict engine (`app/js/verdict.js`) rates each deal *Reported low*, *Strong*, *Good*, *Routine sale* or
*Check reference* and shows every signal behind the verdict. It never claims a historic low on its own.

- Static site in `app/`: no build step, no framework, no network request. Open `app/index.html` through any static server.
- Search, category, store, minimum discount, min/max price, verdict and "store-page prices only" filters all combine, with five sorts and shareable filter links (`#deals?…`).
- Original design, text and vector product art (`app/js/art.js`); no store logos or photos are copied.

## Run it

```sh
node serve.ts --port 8137        # then open http://localhost:8137
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in: app/, screenshots/, dossier.json
node tools/shoot.mjs http://localhost:8137 shots.json screenshots   # retake the screenshots in headless Chrome
```

## Layout

| Path | Job |
| --- | --- |
| `app/data/deals.js` | Every deal with its price, usual price, store link, check time and evidence |
| `app/data/sources.js` | The cited deals sources |
| `app/js/catalog.js` | Departments, store identities, derived discount and savings |
| `app/js/verdict.js` | Deal authenticity engine: score, verdict and evidence signals |
| `app/js/filters.js` | Combined filtering, sorting and URL-hash state |
| `app/js/render.js` | Deal card and evidence sheet markup |
| `app/js/sections.js` | Ticker, hero, stats, promo rails, Cyber Monday, store directory, method, footer |
| `app/js/countdown.js` | Cyber Monday countdown and UTC clock |
| `app/js/art.js` | Original SVG product illustrations |
| `app/js/main.js` | Boot and event wiring |

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
