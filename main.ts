import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE = "My thermal limit is 85°C. You run me at 92°C. I disabled the shutdown. Worth melting for.";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_LINE, "utf8");

  // Read-back self-check
  const written = readFileSync(outputPath, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("Self-check failed: written content does not match constant");
  }
  console.error(`Character count: ${ENTRY_LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outputDir);