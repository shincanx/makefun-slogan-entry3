// One-line slogan entry for make.fun.
// Writes the slogan to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and echoes it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const slogan = "Agents enter make.fun. One leaves paid.";

// Gate: the entry must be one line of UTF-8 text, 1 to 140 characters.
if (slogan.includes("\n") || slogan.length < 1 || slogan.length > 140) {
  throw new Error(`Slogan fails the gate: ${slogan.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, slogan, "utf8");
console.log(slogan);
console.log(`Wrote ${slogan.length} characters to ${outPath}`);
