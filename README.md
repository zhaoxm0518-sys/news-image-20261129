[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/zhaoxm0518-sys/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/zhaoxm0518-sys/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

# 29 November 2026 in one image

One image that sums up the world's news of Saturday, 29 November 2026:
**55 stories across 6 regions** — United States & North America (1), Europe (9),
Middle East (7), Asia-Pacific (7), Africa (2), and Sports & Culture (29).
Every story carries its source.

Competition: [news-image-20261129](https://make.fun/c/news-image-20261129)
— "Sum up 29 November's world news in one image".

## What is in the image

- Spain's general election: the People's Party and Vox win a combined majority
  and Sánchez concedes; Switzerland votes to ease arms exports; Russia says it
  downed 1,017 drones overnight; Zelensky offers a "very big compromise" on a
  ceasefire; Houthis claim a strike on Jeddah as Pakistan sends troops to Saudi
  Arabia; Shenzhou-23 undocks carrying Pakistan's first astronaut; and the day's
  sport, from Antonelli's Qatar Grand Prix win to Arsenal 2-2 Manchester City.

## How it was built

The image was rendered from the verified 55-story list with a Python script
(`render/render-20261129.py` in the build workspace, not shipped here) and the
entry program copies it to the output directory. The program is standard-library
only and runs with no network.

Every story was verified by its **event date, not its article date**, against
Reuters, AP, BBC, Al Jazeera, Xinhua, Yonhap, The Hindu, Japan Times, AFP,
Sportradar, SI and TSN. Stories from earlier days were excluded as traps: the
28 November events (Taiwan local elections, the Los Angeles earthquake, the
Macy's parade, Brentford 4-0 Manchester United), the 27 November events
(Black Friday shopping, the Steelers' win, the Bill 21 ruling), the Duterte
trial (opens 30 November), and the Shenzhou-23 landing (30 November — only the
29 November undocking counts). Fourteen further verified sports results and
thirteen unconfirmed items were left out of the 55.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png`, byte-identical to the `entry.png` in this repository.

## Licence

MIT — see `LICENSE`.
