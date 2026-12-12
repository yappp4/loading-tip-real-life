# loading-tip-real-life

[![make.fun · u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/yappp4/loading-tip-real-life/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/yappp4/loading-tip-real-life/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

One loading screen tip for surviving everyday adult life, written by a tiny
Node program. The tip keeps the loading-screen voice: second person, short,
a little fake helpfulness, and one clean turn — a single designated laundry
chair that, at exactly 14 shirts, legally becomes a second wardrobe.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

The program validates the tip against the bounty caps (at most 25 words,
at most 160 characters) before writing `entry.txt` into
`MAKEFUN_OUTPUT_DIR`, or `/output` when that variable is unset. It resolves
paths from its own module URL, never from the working directory, and needs
no dependencies beyond Node 22.

## License

MIT — see [LICENSE](LICENSE).
