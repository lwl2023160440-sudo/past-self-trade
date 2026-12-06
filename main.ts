// past-self-trade — one-line warning to your past self before a trade.
// Writes the entry line to <output-dir>/entry.txt.
// Output dir: $MAKEFUN_OUTPUT_DIR, or /output when unset.
// Deterministic, offline, Node standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Quick time-travel warning: don't dip your rent safety net into HOOD at $38 on its IPO day — it'll trade at $8 a month later, and you'll crash on your roommate's couch for half the summer.";

// Self-checks: exactly one line, 1-199 characters, non-blank.
const charCount = [...ENTRY].length;
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("Invalid entry: must be a single line.");
  process.exit(1);
}
if (charCount < 1 || charCount > 199) {
  console.error(`Invalid entry: ${charCount} characters, expected 1-199.`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("Invalid entry: blank-only line.");
  process.exit(1);
}
// The contest asks for one specific trade, so the line must keep its
// concrete marker: a dollar price. Drop it and this check fails first.
if (!/\$\d/.test(ENTRY)) {
  console.error("Invalid entry: names no priced trade (no $ amount).");
  process.exit(1);
}
console.log(`Entry OK: single line, ${charCount} characters.`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Write-back check: what landed on disk must be exactly the entry.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  console.error("Write-back check failed: entry.txt does not match the entry.");
  process.exit(1);
}
console.log(`Wrote ${outPath}`);
