import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Line, One Excuse — u-gendhis-one-line-one-excuse-cf344000
// A single-sentence excuse for why a game studio delayed its biggest game yet again.
// Deterministic: no randomness, no clock, no network, no input.

const FRAGMENTS = {
  opener: "The final build was eaten by our office dog,",
  middle: " and after three years of crunch we have to admit",
  closer: " his notes were the best feedback this game has ever received.",
} as const;

function renderLine(): string {
  return `${FRAGMENTS.opener}${FRAGMENTS.middle}${FRAGMENTS.closer}`;
}

const line: string = renderLine();

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry line must be 1-200 chars, got ${line.length}`);
}

const outputPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
console.log(line);
