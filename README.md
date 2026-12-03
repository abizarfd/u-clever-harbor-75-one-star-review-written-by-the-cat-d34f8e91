# One-Star Review No. 1: The 9 A.M. Keyboard

[![make.fun](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/competitions/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

A make.fun entry for **One-Star Review, Written by the Cat**
(`u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91`).

## What it does

`main.ts` (Node 22, stdlib only) writes one one-star review, in the voice
of the house cat Biscuit, about its owner's work-from-home setup — a single
line of at most 130 characters, nothing else — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It validates
the line before writing (1–130 characters, exactly one line, not only
whitespace, opens with its five-star rating), exits non-zero on any
failure, writes with no trailing newline, and reads the file back to
verify it matches byte for byte.

`node main.ts --audit` prints the winning review plus the two rejected
candidates and why each lost, without writing an entry.

## The review

> ★☆☆☆☆ He takes my keyboard at 9 a.m. for his calls, then calls ME the distraction. HR is the sunbeam. — Biscuit

(111 characters, 22 words.)

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
