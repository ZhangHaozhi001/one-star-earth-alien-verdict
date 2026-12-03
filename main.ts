// One-Star Earth: An Alien's Verdict — entry for the make.fun bounty.
// Writes one two-sentence, one-star review of Earth (filed by a very
// disappointed alien tourist) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No input, no network, no clock: the text is the whole entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: customs confiscated my third arm as an unlisted liquid and assured me this was standard procedure. I have reviewed four hundred worlds, and Earth is the only one I left with less of myself than I brought.";

// The gate only accepts UTF-8 text of 1-250 characters that is not all
// whitespace, and the brief allows at most two sentences. Check the text
// before writing anything, so a bad edit fails loudly here instead of
// scoring a silent 0 in the sandbox.
function checkReview(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 250) {
    throw new Error(`review must be 1-250 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be blank");
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentences > 2) {
    throw new Error(`review must be at most two sentences, got ${sentences}`);
  }
}

checkReview(REVIEW);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`entry.txt written: ${[...REVIEW].length} characters, 2 sentences`);
