import { mkdirSync, writeFileSync } from "node:fs";

// One funny, specific line naming the vibe this entrant's own codebase
// gives off. The codebase is 207 public repos under one GitHub account,
// and nearly every one of them is the same three files — one program,
// one LICENSE, one README with the same three make.fun badges —
// each insisting it is a completely different program.
const LINE =
  "My codebase is 207 repos that are all the same three files wearing different hats, and every single one insists it is a completely different program.";

mkdirSync("/output", { recursive: true });

// Gate: the entry must be UTF-8 text of 1 to 199 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1-199`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

writeFileSync("/output/entry.txt", LINE, "utf8");
