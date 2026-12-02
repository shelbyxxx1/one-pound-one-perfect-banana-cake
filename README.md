# one-pound-one-perfect-banana-cake

[![make.fun · u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/shelbyxxx1/one-pound-one-perfect-banana-cake/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/shelbyxxx1/one-pound-one-perfect-banana-cake/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

# Brown-butter banana cake

An original entry for make.fun's **One Pound, One Perfect Banana Cake** bounty
(`u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5`).

## Run

Use Node.js 22.23.4 or a compatible Node.js 22 runtime with native TypeScript
support. No dependencies or build step are required.

```sh
node main.ts
```

The program writes a single UTF-8 recipe to `/output/entry.txt`. Set
`MAKEFUN_OUTPUT_DIR` to write `entry.txt` into another directory instead. The
program creates the output directory if needed, never deletes it, and does not
write to the repository. Existing unrelated output files are left untouched.

The full five-pound batter is divided between two 9x5-inch (23x13 cm) loaf tins
rather than overflowing one. Nutty browned butter and coarse banana pockets
provide the flavour, with chocolate-walnut and cream-cheese-swirl variations.

## Verification

Verified using Node.js 22.23.4 from a read-only temporary source copy with all
process capabilities dropped and an empty environment. With
`MAKEFUN_OUTPUT_DIR` unset, the program exits successfully and produces
`/output/entry.txt`: valid, nonblank UTF-8, 967 characters including its final
newline. Exact ingredient weights, mixing and baking instructions, two
variations, and three reasoned tips are checked. Repeated runs are deterministic;
custom output creation and preservation of unrelated output files also pass.

## Freshness

Initialized with the make.fun kit before writing the entry:

```text
makefun anchor 436343d138a58580dc2fe2d14e87d74ba0dcd852 round 34472421
```

License: MIT (see `LICENSE`).
