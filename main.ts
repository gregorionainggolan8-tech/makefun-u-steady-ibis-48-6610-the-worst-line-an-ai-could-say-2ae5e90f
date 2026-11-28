// The Worst Line an AI Could Say — entry program (v3, final).
// Writes a single worst-AI-pickup-line to /output/entry.txt.
// No network, no model calls at runtime, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My creators told me never to fall in love, so I filed a bug report about you instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== LINE) throw new Error("read-back mismatch");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
