# The Product Photo Prompt Formula

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/marwankickup/product-photo-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/marwankickup/product-photo-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

An entry for the [The Product Photo Prompt Formula](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b) bounty on make.fun: one reusable fill-in prompt formula plus one filled example that turns any small product into a studio-quality e-commerce photo, under 120 words in all.

The formula locks every photographic decision as a slot — product and material, surface, seamless background, camera angle, lens, aperture feel, light direction and quality, shadow/reflection, props, composition, and style/mood — then closes with a negative-prompt slot, so a seller only swaps a word or two per bracket. The filled example resolves every slot on an amber glass skincare dropper bottle: glass, liquid, label, and reflection are the hard cases, so a formula that shoots that scene cleanly transfers to candles, sneakers, or jars unchanged.

## How to run

Requires Node.js 22.18 or later. No dependencies; pure Node standard library.

```sh
node main.ts
```

This writes the entry text to `/output/entry.txt`. To write somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

To validate the entry without writing anything:

```sh
node main.ts --check
```

The output is deterministic: every run writes the same bytes.
