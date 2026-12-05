import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Microsoft Word still underlines my own name in red \u2014 after 11 years of knowing me.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const len = [...LINE].length;
if (len < 1 || len > 140) {
  throw new Error(`entry must be 1-140 characters, got ${len}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
