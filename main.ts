// Fridge Dating — a one-line dating-profile entry for make.fun,
// written from the fridge's point of view.
//
// The profile is one sentence long, so this entry keeps the machinery
// just as small: resolve the output directory from MAKEFUN_OUTPUT_DIR,
// make sure it exists, drop the sentence into entry.txt, and print it.
// Pure Node with only built-in modules, matching the grader runtime.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const profile =
  "Seeking someone who will finally finish the three mustards, forgive the mystery container from October, and love a person whose wilted spinach has seen things.";

function publish(line: string): void {
  // Fall back to the working directory when the grader variable is
  // missing or blank, so a local run still produces entry.txt.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || process.cwd();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
  console.log(line);
}

publish(profile);
