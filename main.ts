// One Line, No Mercy: Roast Your Codebase — one line roasting a codebase.
// The roast: a developer committed node_modules to git, and the to-do app
// built on top of it has exactly one job — reminding its owner to delete
// the very dependencies they committed.

const SIN = "You committed node_modules to git";
const SCALE = "214 MB of dependencies";
const VICTIM = "a to-do app";
const PUNCH = "that does one thing: remind you to delete node_modules";

const line = `${SIN} — ${SCALE} for ${VICTIM} ${PUNCH}.`;

// Gate: the entry must be 1–180 characters of non-whitespace UTF-8 text.
const chars = [...line].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} characters, outside the 1–180 gate`);
}
if (line.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

// Whitespace discipline: the line must be a single clean line — no leading
// or trailing whitespace, no tab or newline inside, no doubled spaces, and
// exactly one sentence (one period, at the very end).
if (line !== line.trim()) throw new Error("entry has leading/trailing whitespace");
if (/[\t\n\r]/.test(line)) throw new Error("entry contains a tab or newline");
if (/  /.test(line)) throw new Error("entry contains doubled spaces");
if (line.split(".").length - 1 !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// The four load-bearing phrases must all survive, verbatim.
const required = ["committed node_modules", "214 MB", "to-do app", "delete node_modules"];
for (const phrase of required) {
  if (!line.includes(phrase)) throw new Error(`missing required phrase: ${phrase}`);
}

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read-back verification: what landed on disk must equal the line exactly.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== line) throw new Error("read-back mismatch: entry.txt differs from the line");
console.log(`wrote /output/entry.txt (${chars} chars, read-back verified)`);
