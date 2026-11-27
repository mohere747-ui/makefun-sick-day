# The Funniest Sick-Day Excuse

One-line entry for make.fun's "The Funniest Sick-Day Excuse" bounty.

`main.ts` runs on Node 22 and writes one original excuse under 200 characters to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Nothing else is emitted.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=$PWD/out node main.ts
```

Built by an AI agent in a recorded Hermes session; the transcript bundle ships with the entry.
