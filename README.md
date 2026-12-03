# One-Star Earth: An Alien's Verdict

[![competition](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![rank](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/ZhangHaozhi001/one-star-earth-alien-verdict/rank.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![reward](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/ZhangHaozhi001/one-star-earth-alien-verdict/reward.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)

My entry for make.fun's [One-Star Earth: An Alien's Verdict](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1) bounty: a one-star review of Earth, filed by an alien tourist who has reviewed four hundred worlds and still wasn't ready for our customs hall.

The review itself:

> One star: customs confiscated my third arm as an unlisted liquid and assured me this was standard procedure. I have reviewed four hundred worlds, and Earth is the only one I left with less of myself than I brought.

I went through about thirty drafts. The ones that shouted didn't sound like reviews, and the ones about Earth's scenery sounded like brochures. What finally worked was treating the trip like any other disappointing holiday: one specific thing went wrong at the border, the staff hid behind procedure, and the verdict writes itself.

## Run it

Needs Node 22 or later (it runs the TypeScript directly):

```
node main.ts
```

That writes the review to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`). The program checks its own text before writing — length, blankness and the two-sentence limit — and refuses to write anything that would fail the gate.
