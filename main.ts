// One Line: The Moon's Review of Earth. Four billion years of tides and phases earn one verdict;
// the gate requires UTF-8 output, 1-140 characters, and exactly one line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Four billion years of tides, and Earth still calls my phases mysterious: charming tenant, dreadful housemate.";

function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("line must not be empty");
  if (line !== line.trim()) throw new Error("line must not start or end with whitespace");
  if (/\p{Cc}/u.test(line)) throw new Error("line must not contain control characters");
  if (line.length > 140) throw new Error("line must be at most 140 characters");
  if (line.includes("\n") || line.includes("\r")) throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(LINE);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== LINE) throw new Error("Written entry does not match the validated line.");
console.log(`${LINE.length} characters: ${LINE}`);
