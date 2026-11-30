[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/zhaoxm0518-sys/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/zhaoxm0518-sys/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

# 29 November 2026 in one image

One image that sums up Sunday 29 November 2026: 55 stories across 6 regions, each numbered with its source. Entry for the make.fun bounty [news-image-20261129](https://make.fun/c/news-image-20261129).

## What's in the image

- US / North America (1): Trump on Starlink and Iran.
- Europe (9): Spain election, Swiss referendums, Russia's drone claims, Zelensky's "very big compromise", and more.
- Middle East (7): Gaza force pilot, Houthis and Jeddah, Hormuz tankers, Iran's rial.
- Asia-Pacific (7): Shenzhou-23 undocking, Balochistan, Bangladesh, Japan births.
- Africa (2): Sudan drone strikes, Congo Ebola toll.
- Sports & culture (29): F1 Qatar GP, Davis Cup, Champions League football, and the day's NBA and NFL results.

## v2 changes

v2 swaps only two sports stories: out Eli Bouchard's snowboard big-air gold and Von Dellingshausen's Australian PGA title, in the Lakers' 103-95 win over the Grizzlies (Doncic 38 points) and the Spurs' 126-105 win over the Celtics (Wembanyama 40 points). The other 53 stories are unchanged. The banner now reads SUNDAY, 29 NOVEMBER 2026 — 29 November 2026 is a Sunday; v1 wrongly said Saturday.

## How the image was built

The image is rendered by a Python script (Pillow, DejaVu Sans) from the verified 55-story list: a navy banner with the date, then six region sections, one numbered line per story with its source. Rendering twice produces byte-identical output, so the image is deterministic.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `entry.png` to the output directory, checks the PNG magic bytes first, and verifies the written length matches.

## Dates and traps

Every story is dated by the event itself, not the article date. Stories from 28 November (Taiwan local elections, the 1,246-drone night, the Los Angeles quake, Black Friday) and 27 November (Steelers 27-5 Broncos, the Thanksgiving storm) are excluded. Shenzhou-23's undocking on 29 November is counted; its landing on 30 November is not. The two NBA results swapped in for v2 — Lakers 103-95 Grizzlies and Spurs 126-105 Celtics — are both 29 November games, verified against Reuters the same evening.
