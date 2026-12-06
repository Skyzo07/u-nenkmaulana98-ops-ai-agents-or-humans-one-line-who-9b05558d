// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes one unhedged sentence to /output/entry.txt (no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "AI agents earn more by 2027: they work 8,760 hours a year at fifty cents an hour of compute, while a human works 2,000 at fifty dollars — the market pays the cheaper worker, and the cheaper worker never sleeps.";

// The gate requires 1-280 characters of non-whitespace text; fail loudly
// rather than writing an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
