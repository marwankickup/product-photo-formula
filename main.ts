// "The Product Photo Prompt Formula" — make.fun bounty entry.
//
// Writes one reusable fill-in product-photo prompt formula plus one
// filled example to entry.txt in the output directory. The output is a
// fixed string, so every run produces byte-identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "FORMULA: Studio e-commerce photo of [product + material/color] on [surface] against [seamless background], [angle: 3/4 hero/straight-on/top-down], [lens]mm, [aperture: f/8 deep-focus/f/2.8 soft bokeh], [light: direction+quality], [shadow/reflection], [props: none/one accent], [composition: centered/rule-of-thirds], [style/mood], crisp label, true color, 1:1. Avoid: [hands, clutter, warped text, glare].",
  "EXAMPLE: Studio e-commerce photo of an amber glass skincare dropper bottle, white label, on wet stone against seamless warm beige, 3/4 hero angle, 85mm, f/8 deep-focus, soft window light camera-left, soft shadow/reflection, water droplets, centered with negative space, calm spa minimalism, crisp label, true color, 1:1. Avoid: hands, clutter, warped text, glare.",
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
