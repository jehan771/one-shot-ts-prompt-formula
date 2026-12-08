// One-Shot TypeScript Prompt Formula — make.fun entry
// Writes the 878-character "DEFINITION OF DONE" formula to /output/entry.txt.
// Deterministic: identical output on every run. No network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINES: string[] = [
  "DEFINITION OF DONE \u2014 paste to your AI coding agent to ship <APP> zero-bug in ONE pass:",
  "Build <APP>: <FEATURE> (<STACK>).",
  "DONE means ALL of these, no exceptions:",
  "1. tsc --noEmit passes, strict:true; zero any, zero @ts-ignore, zero `as` casts, zero `!`.",
  "2. Every error handled explicitly (typed errors/Result); no empty catch, no silent fallback.",
  "3. vitest: \u22651 happy + \u22651 edge + \u22651 error test per public function; run green.",
  "4. eslint --max-warnings 0 green; no unused vars/imports; no dead code, no TODO.",
  "5. README: how to run, test, and verify.",
  "SELF-REVIEW LOOP: (a) build+lint+test; (b) read your own diff as a reviewer, note every risk; (c) fix, re-run (a). Repeat until (a) green 2x in a row AND (b) finds nothing. Then show: the 3 gate outputs + test count. Until then say 'NOT SHIPPED', never 'done'.",
  "REUSE: swap <APP>/<FEATURE>/<STACK> only; the 5 DONE rules never change.",
];

const ENTRY: string = LINES.join("\n");

// No trailing newline: the text above is exactly 878 characters / 886 bytes.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
