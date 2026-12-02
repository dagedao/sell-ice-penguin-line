// Sell Ice to a Penguin in One Line — make.fun entry (program/v1).
// Writes the pitch line to entry.txt under MAKEFUN_OUTPUT_DIR and exits.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your iceberg is melting and the landlord won't return your calls. This cube is hand-cut glacier ice, deed included — the last frozen real estate in Antarctica that answers to you alone.";

// The gate only accepts 1-199 characters, so refuse to write a bad line.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`Line must be 1-199 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}:`);
console.log(LINE);
