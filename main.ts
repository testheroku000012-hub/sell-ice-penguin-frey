import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your iceberg is melting, sir — buy a piece of it back: hand-chipped, single-origin glacier, and the last cube your grandkids will ever slide on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
