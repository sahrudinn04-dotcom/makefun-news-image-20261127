# World news front page — Friday, 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/sahrudinn04-dotcom/makefun-news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/sahrudinn04-dotcom/makefun-news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A newspaper front page summing up Friday 27 November 2026's world news in
one image — entry for the [make.fun bounty](https://make.fun/bounty/news-image-20261127).

![World news front page — Friday, 27 November 2026](entry.png)

## Stories

Every story on the page was first reported on Friday 27 November 2026.

| Panel | Story | Source | First reported |
| --- | --- | --- | --- |
| Lead | New Zealand vote ends in deadlock — final count leaves both blocs at 65 seats; the Opportunity Party holds the balance of power | AP / Elections NZ / WSJ | 27 Nov 2026 |
| Defence | Japan's $350bn defence plan — five-year spending misses the 2% GDP goal | Reuters | 27 Nov 2026 |
| Economy | Black Friday's inflation squeeze — shoppers still set to outspend last year | Reuters | 27 Nov 2026 |
| Markets | Tobacco takeover talk lifts shares — Altria weighs an all-cash bid for Imperial Brands | Reuters | 27 Nov 2026 |
| Sport | Sandpapergate forum rules out blame — Cricket Australia inquiry will not name anyone | Reuters | 27 Nov 2026 |

## How it works

`main.ts` (Node 22) validates `entry.png` — PNG magic bytes, 1024×1024
dimensions, under the 1 MiB limit — then copies it to
`MAKEFUN_OUTPUT_DIR` (or `/output`). The output is verified byte-for-byte
after writing. The program is fully deterministic: the same input always
produces the same output.

```sh
node main.ts
```

## Build a make.fun entry of your own

https://make.fun/r/2c51b8pr
