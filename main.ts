// Funniest One-Line Programmer Horoscope — make.fun bounty entry.
// Writes one horoscope line (1-159 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Gemini: your words carry extra weight this week; one 'quick question' in Slack becomes Thursday's incident review.";

const chars = [...LINE].length;
if (chars < 1 || chars > 159 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-159 non-whitespace characters, got ${chars}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
