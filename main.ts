// Three-word production outage alert — entry program.
// Writes the alert line to entry.txt in MAKEFUN_OUTPUT_DIR,
// reads it back to verify, and enforces the 140-character limit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Friday Deploy Happened (we knew better)";
const LIMIT = 140;

if (entry.length > LIMIT) {
  throw new Error(`entry is ${entry.length} characters, over the ${LIMIT} limit`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const file = join(out, "entry.txt");
writeFileSync(file, entry + "\n");
const readBack = readFileSync(file, "utf8").trimEnd();
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt does not match the entry text");
}
console.log(entry);
console.log(`(${entry.length} characters, limit ${LIMIT})`);
