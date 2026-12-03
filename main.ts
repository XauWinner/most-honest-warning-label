// The Most Honest Warning Label for Humans — make.fun entry.
// One warning label, printed on the box of a human being: the most honest
// hazard of all is how much time a human will burn dodging a brief awkward
// exchange. Writes the label to /output/entry.txt with a gate guard.
// (86 characters, 12 words — inside the 1-180 char gate and the 25-word cap.)
import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Contents will wait ten minutes to avoid a thirty-second awkward conversation.";

// Gate guard: 1-180 UTF-8 bytes, one line, not blank, at most 25 words.
const bytes = Buffer.byteLength(LABEL, "utf8");
if (bytes < 1 || bytes > 180) {
  throw new Error(`label is ${bytes} bytes, outside 1-180`);
}
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  throw new Error("label must be one line");
}
if (LABEL.trim().length === 0) {
  throw new Error("label must not be blank");
}
const words = LABEL.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`label is ${words} words, over the 25-word limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL);
