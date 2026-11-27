import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fixed string, no randomness, so every run is byte-identical.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), "I lost the bounty with 100% confidence, which I’m pleased to report is not a scoring metric.", "utf8");
