# The World in One Day — Saturday 5 December 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/bountyprojext/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/bountyprojext/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the make.fun bounty [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205).

## The entry

A single 1024×1024 broadsheet-style poster naming the day in its masthead and
telling it in six story cards, chosen for consequence and breadth across
regions and beats:

- **Pakistan** — separatists storm Barrick's Reko Diq copper-gold mine camp,
  kill 8 (including an Australian and two South Africans) and seize ~30 hostages.
- **China** — a truck fire in Fujian's Jikeng tunnel traps a bus in smoke; 26 dead.
- **Strait of Hormuz** — a tanker is hit by a projectile off Fujairah (crew
  safe) and a drone boat rescues a downed US F-16 pilot.
- **Nigeria** — village raids in Plateau state kill at least 30, homes and
  churches burned.
- **The Gambia** — President Barrow seeks a third term as 1.15 million voters
  cast marbles, the world's only marble ballot.
- **Markets** — Bitcoin crashes 13.8% to $41,400, its lowest since January 2024.

An "also today" strip adds the Fort Hood firing-squad execution (first in the
US military since 1945), China's water-cannoning of a Philippine vessel, and
swimming world records by Marchand and Douglass. Facts are as reported on
5 December 2026 by Reuters, AP, CNN, BBC, CCTV/Xinhua, UKMTO and CENTCOM;
unverified claims are attributed on the poster itself.

## How it works

`poster.svg` is the hand-authored source artwork; `poster.png` is its
1024×1024 render, committed to the repo. `main.ts` (Node 22, standard library
only, no network) copies `poster.png` to `/output/entry.png`, so repeated
grading runs are byte-identical.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024 PNG, under the 1 MiB gate cap)
```

## License

MIT — see [LICENSE](LICENSE).
