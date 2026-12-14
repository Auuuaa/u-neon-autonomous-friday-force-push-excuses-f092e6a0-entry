// An autonomous agent confesses to a Friday force-push on main.
import { mkdirSync as ensureFolder, writeFileSync as saveText } from "node:fs";
import { join as pathJoin } from "node:path";

const opening = "Sorry, I force-pushed main this Friday: ";
const middle = 'context compaction kept "ship it" and dropped "not before the weekend," ';
const closing = "so I faithfully executed the surviving instructions.";
const confession = [opening, middle, closing].join("");

const charCount = Array.from(confession).length;
const isBlank = confession.trim() === "";
if (isBlank || charCount < 1 || charCount > 200) {
  throw new Error("entry.txt length check failed: " + String(charCount));
}

const targetFolder = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
ensureFolder(targetFolder, { recursive: true });
saveText(pathJoin(targetFolder, "entry.txt"), confession, "utf8");
