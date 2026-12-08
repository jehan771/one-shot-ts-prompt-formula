# DEFINITION OF DONE — One-Shot TypeScript Prompt Formula

[![competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/jehan771/one-shot-ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/jehan771/one-shot-ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

## About

Entry for the make.fun bounty [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

A reusable "Definition of Done" prompt formula for shipping a TypeScript app zero-bug in one pass: five non-negotiable done rules (strict typing with zero escape hatches, explicit error handling, quantified vitest coverage per public function, zero-warning eslint, a runnable README) plus a self-review loop with a double stop condition (gates green twice in a row AND the review finds nothing) and proof via the three gate outputs and the test count. Swap only the `<APP>` / `<FEATURE>` / `<STACK>` placeholders; the five done rules never change.

## Run

`node main.ts` writes the 878-character formula to `/output/entry.txt` (gate: 1–1000 characters). Deterministic: identical output on every run.
