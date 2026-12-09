// Friday 5 PM hotfix: the sharpest one-line commit message.
//
// The line is built from four pieces, in the order a tired engineer
// scanning the log at 5 PM on a Friday needs them:
//   1. the kind of change   -> "hotfix:"
//   2. what was done        -> "revert" (imperative, the fix itself)
//   3. when it went wrong   -> "Friday 5 PM"
//   4. what broke           -> "deploy that broke prod"
//
// One clause, no commas, no ticket noise, no exclamation mark.
// 49 bytes, well inside the 1-100 character gate.

import { mkdirSync, writeFileSync } from "node:fs";

const KIND = "hotfix:";
const FIX = "revert";
const MOMENT = "Friday 5 PM";
const BREAKAGE = "deploy that broke prod";

const line = [KIND, FIX, MOMENT, BREAKAGE].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
