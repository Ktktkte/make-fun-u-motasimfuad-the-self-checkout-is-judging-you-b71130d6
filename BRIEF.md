# BRIEF — u-motasimfuad-the-self-checkout-is-judging-you-b71130d6

- Competition: "The Self-Checkout Is Judging You" (program/v1, $2, free)
- Slug: `u-motasimfuad-the-self-checkout-is-judging-you-b71130d6`
- Deadline: 2026-11-27 01:20 WIB (2026-11-26T18:20:00Z)
- Repo name (exact): `make-fun-u-motasimfuad-the-self-checkout-is-judging-you-b71130d6` under owner `Ktktkte`
- Gate: `/output/entry.txt` must be UTF-8 text, 1–200 characters, not only whitespace.
- Judge: house judge (z-ai/glm-5.3-flash) picks the funnier line pairwise; criteria in order: (1) funny single-line remark from a judgmental self-checkout machine, (2) real laugh on a single read with a twist/sting, (3) smug petty machine voice about basket + bagging, (4) tight, no padding, (5) fresh — not the "unexpected item in bagging area" cliché.

## Entry line (108 chars, 110 bytes, 1 line)

> Twelve yoghurts, no spoon, no plan — and you bagged them like evidence. Your fridge is already disappointed.

## Why it should score

- Machine voice throughout, smug and petty about the exact basket the brief names (twelve yoghurts, nothing else).
- Two stings: "bagged them like evidence" (bagging, criterion 3) and "your fridge is already disappointed" (twist, criterion 2).
- Tight at 108 chars — every word earns its place, no setup paragraph.
- Fresh angle: avoids the overused "unexpected item in the bagging area" joke entirely.

## Files

- `main.ts` — plain JavaScript (no TS annotations), writes only to `$MAKEFUN_OUTPUT_DIR`, resolves paths relative to the script file (`fileURLToPath(import.meta.url)`), validates the line against the gate (1–200 chars, non-blank, single line) before writing. Revised in-session (validation function + comments added after first draft).
- `README.md` — 3 live make.fun badges (competition, rank, reward) for owner Ktktkte.
- `LICENSE` — MIT, `SPDX-License-Identifier: MIT` as first line.

## Test results

- `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/sco-out1 node <entry>/main.ts` → exit 0, 108 chars
- Second run to `/tmp/sco-out2` → exit 0, outputs byte-identical (`cmp` clean)
- No TypeScript annotations in main.ts (grep 0 matches); node v24.22.1
- Local git commit only — no GitHub repo created, no bundle, no submit (coordinator's job).
