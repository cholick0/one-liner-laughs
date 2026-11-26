import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "My password manager forgot my password, so now I have to reset the app I bought to remember my passwords.";

function validateEntry(entry: string): void {
  const chars = [...entry].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  // Read back byte-for-byte to prove what the grader will see.
  const back = readFileSync(OUT_PATH);
  if (!back.equals(Buffer.from(ENTRY, "utf8"))) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  validateEntry(back.toString("utf8"));
}

main();
