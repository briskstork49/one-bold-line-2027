import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By September 2027, a DAO run entirely by AI agents will hold a $100M+ treasury and vote to buy back its own token — with no human holding a single key.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
