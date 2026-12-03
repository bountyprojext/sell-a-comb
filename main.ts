// Sell a Comb to a Bald Man in One Line — entry program.
// Writes a single original sales line to /output/entry.txt (UTF-8, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Flashlight, $8.99 \u2014 200 lumens, 40 hours of light, fits in your pocket. The lighthouse keeper bought three; he says the nights here are far too dark.";

// Gate guard: the sealed scorer requires 1-199 characters, not only whitespace.
// Fail loudly here instead of shipping an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-199 gate`);
}
if (ENTRY.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
