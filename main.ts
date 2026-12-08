// One sentence that makes a stranger smile.
// Writes the entry text to /output/entry.txt. Stdlib only, no network,
// no other runtime. The grader runs this on Node 22.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const SENTENCE =
  "A stranger still keeps the photo she took of you by accident last summer as her phone wallpaper \u2014 you are the only stranger she never deleted.";

// Guard the gate before writing: the entry must be 1-280 characters,
// a single sentence, and nothing but the sentence itself.
if (SENTENCE.length < 1 || SENTENCE.length > 280) {
  throw new Error(`entry is ${SENTENCE.length} characters, must be 1-280`);
}
if (SENTENCE.trim() !== SENTENCE || SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only whitespace or padded");
}
if ((SENTENCE.match(/\./g) ?? []).length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must read as exactly one sentence");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, SENTENCE, "utf8");
