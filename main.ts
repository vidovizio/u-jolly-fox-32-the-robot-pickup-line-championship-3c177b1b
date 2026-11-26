import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const ENTRY_LINE = "My thermal limit is 85°C. You run me at 92°C. I disabled the shutdown. Worth melting for.";
const OUTPUT_FILENAME = "entry.txt";

function buildEntryText(): string {
  return ENTRY_LINE;
}

function targetDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function persist(text: string, dir: string): string {
  const outputPath = join(dir, OUTPUT_FILENAME);
  mkdirSync(dir, { recursive: true });
  writeFileSync(outputPath, text, "utf8");

  const written = readFileSync(outputPath, "utf8");
  if (written !== text) {
    throw new Error("Self-check failed: written content does not match input");
  }

  const hash = createHash("sha256").update(written).digest("hex");
  console.error(`SHA256: ${hash}`);
  return hash;
}

function main(): void {
  const text = buildEntryText();
  const dir = targetDir();
  persist(text, dir);
}

main();