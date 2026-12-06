// One Line, 2027 — make.fun entry
// Writes a single sharp, bold sentence (<= 200 chars) predicting
// Bitcoin / gold / AI in 2027 to /output/entry.txt.
//
// v1: "In 2027, your AI assistant will earn more than you, invest it
// all in Bitcoin, and retire before you do."
// A bold, specific, witty call: AI out-earning its owner, betting on
// Bitcoin, and retiring first — a line worth repeating out loud.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2027, your AI assistant will earn more than you, invest it all in Bitcoin, and retire before you do.";

const OUT_DIR = "/output";

// The grader bind-mounts /output: never delete the directory itself,
// only clear its previous contents.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(`${OUT_DIR}/${name}`, { recursive: true, force: true });
}

writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
