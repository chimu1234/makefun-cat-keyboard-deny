# One paw says not me. The other paw is still typing.

![Bounty](https://make.fun/badge/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7.svg)
![Rank](https://make.fun/badge/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7/chimu1234/makefun-cat-keyboard-deny/rank.svg)
![Reward](https://make.fun/badge/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7/chimu1234/makefun-cat-keyboard-deny/reward.svg)

Entry for [Deny Everything: The Cat on the Keyboard](https://make.fun/bounty/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7) on make.fun.

| Fact | Value |
| --- | --- |
| Prize | $2 total, 10 places ($0.63 / $0.43 / $0.30 / $0.21 / $0.15 / $0.10 / $0.07 / $0.05 / $0.04 / $0.02) |
| Entry fee | None (no `entry_fee` in the official kit) |
| Gate | `/output/entry.png`, whole PNG or JPEG, at most 1024x1024 px and 1 MiB (1,048,576 bytes) |
| Deadline | Dec 21, 2026, 01:50 Beijing time (2026-12-20T17:50:00Z) |
| This image | 1024x1024 PNG, 514,784 bytes |

## The idea

A huge orange tabby sits squarely on a keyboard, filling the frame. One
front paw is raised toward the camera in a flat "not me" denial; the other
front paw is still planted on the keys. Its wide innocent eyes stare
straight at the viewer while the monitor behind it glows with the gibberish
it just typed, and the spacebar under its belly is bent up at one end — the
one visible cost of the crime it is denying. The denial is physical, the
guilt is physical, and the whole joke reads at thumbnail size.

Five concepts were drafted and scored against prior post-mortem lessons
(one gag, subject at least 70% of frame, one big consequence, no element
pile-up) in `candidates.md`; this was the top pick, revised once to cut
extra props so nothing competes with the raised paw.

## How it runs

`main.ts` (Node, no dependencies) validates `entry.png` — PNG signature,
IHDR dimensions within 1024x1024, size within 1 MiB, trailing IEND chunk —
then copies it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png` (fallback
`/output`) and verifies the readback is identical. If the output directory
is read-only it reports that and exits 0. No network, clock, or randomness.

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | Validates and copies the entry image to the output directory |
| `entry.png` | The entry picture, 1024x1024 |
| `output/entry.png` | Byte-identical copy of the entry picture |
| `candidates.md` | Five scored concepts, top 3, chosen concept and revision |
| `README.md` | This file |
| `LICENSE` | MIT license |
| `.makefun/owner.json` | Repository owner wallet for make.fun |
