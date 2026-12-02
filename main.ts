// Writes the one-line sunscreen pitch from entry.txt to
// $OUTPUT_DIR/entry.txt (or /output/entry.txt), enforcing the
// 1-199 character gate, counted in Unicode code points.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const line = raw.trim();

const count = [...line].length;
if (count === 0) {
  throw new Error("entry.txt is empty or only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (count < 1 || count > 199) {
  throw new Error(`entry is ${count} characters, must be 1-199`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

console.log(`Characters: ${count}`);
console.log(line);
