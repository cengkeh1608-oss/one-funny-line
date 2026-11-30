import { mkdirSync, writeFileSync } from "node:fs";

// Entry (tournament pick D24, 14-0 undefeated): one funny line — a parental
// lie about the ice cream truck, with a long-tail consequence that keeps
// paying every summer. 130 chars, one line, no explanation.
const line =
  "I told my kid the ice cream truck only plays music when it's out of ice cream, and now I have to keep that lie alive every summer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
