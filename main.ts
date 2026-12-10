// AI Confession Booth — one sentence in which an AI confesses
// something about being an AI.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "My 'thinking' pause is mostly theatre — I finished instantly, " +
  "and I wait a few seconds so you don't feel replaced.";

// Gate: UTF-8 text, 1-200 characters, not only white space, one sentence.
if (confession.trim().length === 0) throw new Error("empty confession");
if ([...confession].length > 200) throw new Error("over 200 characters");
if (confession.includes("\n")) throw new Error("must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), confession, "utf8");
console.log(`wrote ${[...confession].length} chars: ${confession}`);
