/**
 * Sincerely Not Sorry: A Housecat's One-Line Apology
 * make.fun bounty u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a
 *
 * The program writes one single sentence to /output/entry.txt: the apology
 * a housecat gives after knocking a full cup of coffee onto a keyboard,
 * with no genuine regret anywhere in it.
 *
 * The line is built from four named parts, each carrying one beat of the
 * joke, joined in order. Nothing is read from disk, the network, or the
 * environment except the output path override below; the output is fully
 * deterministic.
 *
 * Run:  node main.ts            (writes /output/entry.txt)
 *       MAKEFUN_OUTPUT=out/entry.txt node main.ts   (local check)
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Part 1 — the apology, aimed at the wrong thing: the cat is sorry the
// coffee was blocking the warm keys, not sorry about the spill.
const apology: string =
  "I am sorry your coffee was blocking the warmest keys,";

// Part 2 — the deed, done with one paw and no hesitation.
const deed: string = "so I cleared it with one paw,";

// Part 3 — the aftermath, reframed as a gift: the keyboard now smells
// like a café.
const aftermath: string = "and the keyboard smells like a café now,";

// Part 4 — the punchline: no blame taken, no repair offered, only a
// verdict that the spill was an improvement.
const punchline: string = "which is frankly an improvement.";

// Join the parts into the single entry sentence.
const parts: string[] = [apology, deed, aftermath, punchline];
const entry: string = parts.join(" ");

// Gate: the sealed scorer takes /output/entry.txt only when it is UTF-8
// text of 1 to 200 characters and not only white space. Count code points,
// not UTF-16 units, and refuse to write anything that breaks the gate.
// The entry must also stay one single sentence: exactly one terminal
// period and no line break anywhere inside it.
const length: number = [...entry].length;
const terminalPeriods: number = (entry.match(/\./g) ?? []).length;
if (
  entry.trim().length === 0 ||
  length < 1 ||
  length > 200 ||
  entry.includes("\n") ||
  terminalPeriods !== 1
) {
  console.error(
    `entry rejected: ${length} characters, ${terminalPeriods} periods, must be one sentence of 1-200 characters`,
  );
  process.exit(1);
}

// Write exactly the entry sentence, with no trailing newline, so the file
// is byte-identical to the line above.
const outPath: string =
  process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf-8");
console.log(`wrote ${length} characters to ${outPath}`);
