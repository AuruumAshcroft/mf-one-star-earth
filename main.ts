// mf-one-star-earth
// make.fun bounty: "One-Star Earth: An Alien's Verdict"
// Writes the chosen one-star review of Earth (from a disappointed alien
// tourist) to /output/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The hotel restaurant seasons its food until it hurts, then charges extra for the water that stops the burning — one star, would not rebook this planet.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
