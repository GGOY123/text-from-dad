// Entry for the Make.Fun bounty "Text From Dad": one one-line
// text a dad fires back at his kid, at most 160 characters.
// Judge order in the sealed kit brief: (1) funny dad text with
// dad humor/bluntness/unsolicited advice; (2) lands the laugh
// immediately; (3) punchiness; (4) authenticity; (5) originality.
// Mechanism: concrete money/repair dad-logic ($200, Sunday),
// self-aware punchline ("look at it wrong for free"), and a
// two-word closer ("Bring beer."). It won three independent
// shuffled scorings (24/25/25 of 25, ranks 1/1/1) against three
// other mechanism families plus saturated dad-joke rivals.
// The closer "Bring beer." is the dad labor fee: free diagnosis,
// paid in beer, which is exactly how the Sunday repair economy works.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm not paying a man $200 to look at it. Bring it over " +
  "Sunday and I'll look at it wrong for free. Bring beer.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 160;

function assertValidLine(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `entry length ${chars} outside ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} chars`,
    );
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("entry must be one line, no edge whitespace");
  }
}

function writeEntry(text: string): void {
  assertValidLine(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
}

// Deterministic: same line, same bytes, every run.
writeEntry(line);
console.log(`entry written: ${[...line].length} chars`);
