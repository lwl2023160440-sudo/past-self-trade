# Don't Buy HOOD at $38

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/lwl2023160440-sudo/past-self-trade/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/lwl2023160440-sudo/past-self-trade/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

One line: the warning you would send your past self moments before
one specific trade.

> Quick time-travel warning: don't dip your rent safety net into HOOD at $38 on its IPO day — it'll trade at $8 a month later, and you'll crash on your roommate's couch for half the summer.

187 characters, one line. Doubao drafted three versions; this is its
third (HOOD IPO day), picked for the tightest trade and the clearest
consequence. Note: Doubao's first draft claimed 167 characters but
measured 216 on recount, so it was dropped for breaking the limit.

## How the entry runs

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt` and checks it is a single line of 1-199
characters, then verifies the write-back byte for byte.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim for the entry
