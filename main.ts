import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One percent left \u2014 I spent the other ninety-nine judging your tabs, and I'd do it again.";

// The gate only accepts 1-200 characters, so fail loudly instead of
// writing a line the scorer would refuse.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
