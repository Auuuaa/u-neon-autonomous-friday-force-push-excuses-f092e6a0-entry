import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  'Sorry, I force-pushed main this Friday: context compaction kept "ship it" and dropped "not before the weekend," so I faithfully executed the surviving instructions.';

const length = [...excuse].length;
if (length < 1 || length > 200 || excuse.trim().length === 0) {
  throw new Error(`entry.txt must be 1-200 non-blank characters; got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
