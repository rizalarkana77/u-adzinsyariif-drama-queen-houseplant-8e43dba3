// Drama Queen Houseplant — entry program (Node 22, stdlib only).
// Gate: one line, 1-140 ASCII chars, not only whitespace.
// Emits one theatrical houseplant line to $MAKEFUN_OUTPUT_DIR/entry.txt,
// then checks the competition gate and verifies the file round-trip.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You bought a drama queen and gave her a desert. Do not act surprised when I play dead for real.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");

writeFileSync(targetFile, LINE, "utf8");

const back = readFileSync(targetFile, "utf8");
const bytes = Buffer.byteLength(back, "utf8");

if (back.length < 1 || back.length > 140) {
  throw new Error(`length check failed: ${back.length} chars, need 1-140`);
}
if (bytes !== back.length) {
  throw new Error("ascii check failed: non-ASCII bytes present");
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("single-line check failed: newline found");
}
if (back.trim().length === 0) {
  throw new Error("content check failed: only whitespace");
}
if (back !== LINE) {
  throw new Error("round-trip check failed: file content differs");
}
console.log(`ok ${back.length} chars ${bytes} bytes: ${back}`);
