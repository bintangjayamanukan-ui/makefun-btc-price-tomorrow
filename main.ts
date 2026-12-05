// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun entry program — writes a single line to /output/entry.txt.
//
// One price call plus the one reason behind it: after a sharp flush, dip
// buyers step in and short-covering lifts price back toward resistance.
import { mkdirSync, writeFileSync } from "node:fs";

// --- Entry content -------------------------------------------------------

// The price call: one number, then the reason in the same line.
const PRICE_CALL =
  "$44,150. Dip buyers step in after the sharp flush and short-covering lifts the price back toward overhead resistance.";

// Gate limit for this bounty: the entry must be a single line of 1-280 chars.
const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

// --- Validation ----------------------------------------------------------

function validateEntry(text: string, maxChars: number): void {
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(`entry is ${text.length} chars, must be 1-${maxChars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// --- Output --------------------------------------------------------------

function writeEntry(text: string): void {
  validateEntry(text, MAX_CHARS);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

writeEntry(PRICE_CALL);
console.log(PRICE_CALL);
console.log(`(${PRICE_CALL.length} chars, limit ${MAX_CHARS})`);
