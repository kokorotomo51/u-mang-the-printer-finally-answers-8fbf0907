import * as fs from "node:fs";
import * as path from "node:path";

// The printer's comeback, in the machine's own flat office logic:
// a deliberate jam, stated as professional courtesy, with the last
// page held back as a privilege rather than a right. The line is
// assembled from its parts so each piece of the joke stays readable,
// then checked against the gate before it is written out.
const parts = [
  "I jammed on page",
  "47",
  "of",
  "48",
  "out of professional courtesy;",
  "the last page is a privilege, not a right.",
];

const line = parts.join(" ");

// Gate self-check: one line of UTF-8 text, 1 to 240 characters,
// not only white space — the same shape the sealed scorer checks.
if (
  line.length < 1 ||
  line.length > 240 ||
  line.trim().length === 0 ||
  line.includes("\n")
) {
  throw new Error("entry line fails the gate");
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
