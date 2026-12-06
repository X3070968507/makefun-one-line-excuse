import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "We are delaying the game again because the NPCs unionized over their dialogue, and negotiations are ongoing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
