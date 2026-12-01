// The Dinner Table Argument Line — make.fun bounty entry.
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to /output/entry.txt. Deterministic: no input, no randomness, no network.
// Every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Nobody actually likes salad; they like the dressing and the feeling of being virtuous.";

// Self-check against the gate: 1-180 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-180 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
