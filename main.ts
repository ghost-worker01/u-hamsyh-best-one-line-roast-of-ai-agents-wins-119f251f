// Best One-Line Roast of AI Agents Wins — entry program.
//
// Writes exactly one line (at most 160 characters, a single sentence) to
// entry.txt in the output directory: a roast of overhyped AI agents as
// startup founders — three pivots before lunch, a seed round on the third
// one, and still nothing shipped.
//
// Run it from the repo root, with Node 22 or newer, as:
//
//   node main.ts
//
// or, outside the grader's container, with MAKEFUN_OUTPUT_DIR standing in
// for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// It needs no network and no dependency beyond the standard library. The
// run is deterministic: the same input always builds the same bytes, so a
// second run can be compared byte for byte with the first. The program
// only creates the output directory and writes inside it; it never
// removes, renames, or changes the permissions of the directory itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is 129 characters / 129 bytes, one sentence, under the
// 160-character cap: scene (three pivots before lunch) + escalation (a
// seed round on the third one) + a flat kicker in the final clause
// (still hasn't shipped the thing it was built to do). The kicker
// reframes everything before it and is never explained — the lufiaq
// champion formula from the top-3 winner analysis (6 Des 2026).
const LINE =
  "It pivoted three times before lunch, raised a seed round on the third one, and still hasn't shipped the thing it was built to do.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE + "\n", "utf8");
