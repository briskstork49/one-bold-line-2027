import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By September 2027, a DAO run entirely by AI agents will hold a $100M+ treasury and vote to buy back its own token — with no human holding a single key.";

// The gate refuses whitespace-only entries, so reject any padding too.
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${line.length}`);
}

if (line.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
