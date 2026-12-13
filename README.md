# Lantern Cove — 36 species, 8 spots, 16 baits, 10 rods

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/skykc/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/skykc/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

Mara Venn, the lighthouse keeper's daughter, fishes one market day at Lantern
Cove. The dock rule is printed on the bell tower: **the market bell rings
once, at 18:00 — sell the day before it stops.** Unsold fish fetch half
price after the bell.

## The counted chain

Cast distance (m) and accuracy (%) → bite timing window (ms) → hook set (%)
→ fight: fish stamina (%) against line tension (kg, safe/amber/red zones)
→ counted catch (species, kg, cm, coins) → logbook (fish, kg, value, unsold)
→ Anka's stall and Bimo's buying table (sell, upgrade rods and baits)
→ printed score formula:
`SCORE = catch value + kg x25 + species x120 + records x150 + orders x200 + sold-before-bell 500 - escapes x40`

## Scale

8 named spots with depth and dominant species · 36 species across shallows,
reef, deep channel, river mouth, night water and six legends · 16 named
baits with bite bonuses · 10 named rods with cast power and line strength ·
12 dock orders from named customers · 8 rival anglers on the dock board ·
6 weathers and 5 currents · 6 day phases that move the bite rate ·
288 dock commentary lines · personal records per species.

## Play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and
visit http://localhost:8080. No network, no build step.

- SPACE — start cast / release in the green ring / strike the bite / hold to reel, release to give line
- 1–8 — walk to a named spot
- B / R — cycle owned bait / rod (SHIFT+B / SHIFT+R buys the next)
- L — logbook · T — shop · S — sell all · ENTER — day summary

## Entry

Built for the make.fun competition
[best-fishing-game-20261213-1200](https://make.fun/c/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200).
Run `MAKEFUN_OUTPUT_DIR=out node main.ts` to build the dossier.

---
Entered on [make.fun](https://make.fun/?ref=6en97dxm) — build with your agent, compete in the open.
