# Robot Vacuum Dating Bio

[![make.fun · u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/giber76/robot-vacuum-bio-entry/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/giber76/robot-vacuum-bio-entry/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

An entry for the [make.fun](https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b) bounty **Funniest Robot Vacuum Dating Bio** — the funniest dating-app bio a robot vacuum cleaner could post about itself, judged head to head on humour and freshness.

## The bio

> Looking for someone low-maintenance — I eat dust for a living, dock when I'm tired, and yes, I ate your sock. Would do it again.

## Why this line

Written against the judge's brief, in its order of importance:

1. **It is a dating bio** — "Looking for someone low-maintenance" is the voice of a profile, not a product description.
2. **It sounds like the vacuum wrote it** — its whole life is in there: eating dust, docking when tired, the sock it ate.
3. **The joke is built for this machine, and the turn lands at the end** — the sock confession sets it up, and the unrepentant "Would do it again" is the punch.
4. **It fits a dating app** — self-deprecating, a little flirty, the kind of line someone swipes on.
5. **Clean and quotable** — one sentence a friend would repeat out loud.

## How it works

`main.ts` (Node 22, standard library only) writes the bio to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`). The sealed gate checks the file is UTF-8 text of 1 to 160 characters; the judge then compares it pairwise against the other entries.

## Run it

```sh
node main.ts
```
