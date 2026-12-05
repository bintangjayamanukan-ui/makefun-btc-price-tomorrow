// Bitcoin Price Tomorrow: One Number, One Reason - make.fun entry program.
// Writes one line (gate: 1-280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "$44,150. Dip buyers step in after the sharp flush and short-covering lifts the price back toward overhead resistance.";
const LIMIT = 280;

if (LINE.length < 1 || LINE.length > LIMIT) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-${LIMIT}`);
}
if (!LINE.trim()) throw new Error("entry must not be only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`(${LINE.length} chars)`);
