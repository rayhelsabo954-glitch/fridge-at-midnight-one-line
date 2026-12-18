// The Fridge at Midnight — one sentence, written to /output/entry.txt.
// Final angle after review: the midnight fridge holds no food, only
// ingredients — groceries that assign homework before they let you eat.
// Keeps the exact opening-the-fridge scene, avoids the stock sad-light,
// snack-raid and diet-vow moves, and lands the twist in the final words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I opened the fridge at midnight and found no food, only ingredients: groceries that assign homework before they let you eat.";

if (line.trim().length === 0 || [...line].length > 280) {
  throw new Error(`entry line out of bounds: ${[...line].length} chars`);
}
const breaks = line.match(/[.!?]/g) ?? [];
if (breaks.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { encoding: "utf8", mode: 0o644 });
console.log(line);
console.log(`${[...line].length} chars`);
