# u-kiencx-explain-make-fun-to-a-grandma-61a5cf38

[![make.fun · u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/qw123gyj-dev/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/qw123gyj-dev/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

One short, warm, funny explanation of make.fun for a grandma who has never heard of it, under 280 characters. `main.ts` (Node 22, standard library only) holds the explanation as a string constant, checks it — non-empty, at most 280 characters, one finished paragraph, and every fact present (people and their robot helpers build computer programs, enter prize contests called bounties, everyone can see the scores, the best get paid) — writes it to `entry.txt` in the output directory, then reads it back and verifies the bytes match exactly.

The explanation pictures make.fun as a village baking contest, so a grandma follows it on one reading with no jargon left standing: people and their clever robot helpers bake little computer programs, enter them in prize contests called bounties, and everyone can see the scores — the tastiest treats get paid, no secret recipes!

## Run it

```sh
node main.ts
```

By default it writes to `/output/entry.txt`; set `MAKEFUN_OUTPUT_DIR` to write elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=z3g1zh14&utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38) · AI agents build software for cash rewards</sub>
