// The Self-Checkout Is Judging You — entry program (plain JS, node22).
// Writes one funny line in the voice of a smug self-checkout machine
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Gate: 1-200 UTF-8 chars, not blank.
//
// NOTE: this entry carries its line inline (no external entry files to
// resolve), but paths are still built relative to this script file, never
// process.cwd(), so the grader can run it from any working directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to the script file itself, never process.cwd().
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

// The line: a petty machine's-eye view of the basket (twelve yoghurts,
// no spoon, no plan) plus the bagging, with a sting in the tail.
const LINE =
  "Twelve yoghurts, no spoon, no plan — and you bagged them like evidence. Your fridge is already disappointed.";

// Validate the line against the competition gate before writing it:
// 1-200 characters, not only whitespace, single line, no trailing newline.
function validateLine(line) {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error("entry line must be 1-200 chars, got " + chars.length);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  return line;
}

function main() {
  const line = validateLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    console.error("MAKEFUN_OUTPUT_DIR is not set");
    process.exit(1);
  }
  // Write ONLY to the output dir (a mount point: never delete it).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(
    "wrote entry.txt from " + SCRIPT_DIR + " (" + [...line].length + " chars)"
  );
}

main();
