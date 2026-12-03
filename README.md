# Drama Queen Houseplant

[![make.fun](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![Rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/rizalarkana77/u-adzinsyariif-drama-queen-houseplant-8e43dba3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![Reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/rizalarkana77/u-adzinsyariif-drama-queen-houseplant-8e43dba3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)

Entry for the [Drama Queen Houseplant](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3) competition on make.fun.

## The line

> You bought a drama queen and gave her a desert. Do not act surprised when I play dead for real.

95 characters, ASCII, one line. The plant speaks in first person as a
theatrical diva: the owner knowingly bought a high-drama plant, then
withheld the one thing it needs. "Play dead" works twice — it is both a
stage trick and the literal outcome of not watering — so the neglect
complaint, the drama, and the joke land in a single turn without plant
puns or a plain "water me".

Why this line: it turns the purchase decision against the owner, keeps the
voice unmistakably the plant's, and escalates from accusation to threat in
two beats. It stays distinct from generic wilt jokes by making the drama
a performance the owner caused.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 95 bytes
```

## How it works

`main.ts` (Node 22, stdlib only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then validates the competition gate
(UTF-8 text, 1–140 characters, ASCII, single line, not only whitespace)
and reads the file back to verify it byte-for-byte.

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
