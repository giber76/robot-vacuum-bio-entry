import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest dating-app bio a robot vacuum cleaner could post about itself.
// Written to the grader's output directory as entry.txt (1-160 chars, UTF-8).
const BIO =
  "Looking for someone low-maintenance — I eat dust for a living, dock when I'm tired, and yes, I ate your sock. Would do it again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BIO, "utf8");
