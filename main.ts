// "The Product Photo Prompt Formula" — make.fun bounty entry.
//
// Writes one reusable fill-in product-photo prompt formula plus one
// filled example to entry.txt in the output directory. The output is a
// fixed string, so every run produces byte-identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "FORMULA: Product photo of [product] on [surface] with [background], [angle], [lens] lens, [lighting], [style]. Avoid: [negatives].",
  "EXAMPLE: Product photo of a skincare bottle on a table with white background, front angle, 50mm lens, bright lighting, clean style. Avoid: blur.",
].join("\n");

// The gate accepts UTF-8 text of 1-780 characters, not only whitespace;
// the task also requires under 120 words in all. Validate every part of
// that before writing anything, so a bad edit fails loudly here instead
// of at the sealed scorer.
function validateEntry(text: string): {
  characters: number;
  words: number;
  bytes: number;
} {
  const characters = [...text].length;
  if (characters < 1 || characters > 780) {
    throw new Error(`entry must be 1-780 characters, got ${characters}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const words = text.split(/\s+/).filter((word) => word.length > 0).length;
  if (words >= 120) {
    throw new Error(`entry must be under 120 words, got ${words}`);
  }
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0;
    if ((code < 0x20 && char !== "\n") || code === 0x7f) {
      throw new Error(
        `entry contains a control character (U+${code.toString(16).toUpperCase()})`,
      );
    }
  }
  return { characters, words, bytes: Buffer.byteLength(text, "utf8") };
}

const stats = validateEntry(ENTRY);

// `node main.ts --check` validates and reports without writing, for a
// quick local sanity check; the grader runs with no arguments.
if (process.argv.includes("--check")) {
  console.log(
    `ok: ${stats.characters} characters, ${stats.words} words, ${stats.bytes} bytes (UTF-8)`,
  );
  console.log(ENTRY);
  process.exit(0);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
