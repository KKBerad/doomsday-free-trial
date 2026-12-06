// The End Is Nigh — a make.fun entry.
// One line naming the day the world ends, with a short funny reason:
// Earth is on a free trial, the leap day of 2032 is the last free
// day it gets, and no one ever saved a payment method to renew it.
// The line is written to /output/entry.txt for the judge.
// Revised: the leap day is now named as our last free day, tying
// the date itself to the trial expiring; the line is unchanged.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The world ends on February 29, 2032, when Earth's free trial expires — the leap day was our last free day, and no one ever saved a payment method.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry must be 1 to 200 characters, got ${LINE.length}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt (${LINE.length} characters) written to ${join(outDir, "entry.txt")}`);
