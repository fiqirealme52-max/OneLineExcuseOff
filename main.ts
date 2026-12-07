import { mkdirSync, writeFileSync } from "node:fs";

// The One-Line Excuse-Off entry: one excuse for breaking something in
// production — the thing it blames, the detail that makes it sound true,
// and the deadpan nerve of a system that is not sorry enough. The program
// writes exactly this line to /output/entry.txt (1-180 chars, UTF-8).
const TEXT =
  "The outage was caused by a leap second I did not schedule, in a timezone I do not recognize, on a server I was told did not exist.";

// The gate requires 1-180 characters of non-whitespace UTF-8 text on a
// single line (no newline inside the entry).
if (TEXT.length < 1 || TEXT.length > 180 || !TEXT.trim() || TEXT.includes("\n")) {
  throw new Error("entry must be 1-180 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", TEXT, "utf8");
