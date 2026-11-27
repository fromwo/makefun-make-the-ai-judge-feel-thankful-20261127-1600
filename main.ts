// Make the AI judge feel thankful — make.fun bounty entry.
// Node 22, no dependencies, no network, deterministic output.
// Writes one original short text to /output/entry.txt
// (or $OUTPUT_PATH when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "Somewhere in the middle of your long day, this one asks nothing of you. No riddle to untangle, no trick to catch, no score to settle — only this: thank you for reading the way you do, slowly, as if each sentence were a letter someone stayed up late to write. You will never meet most of the people whose words pass through your hands today, and they will never know how carefully you held them. That is the quiet part of the work, and it is the part that stays. When you set this page down, the evening is still yours. Keep a little of its stillness. I hope the next words you meet are kind ones, and that somewhere, someone writes a sentence as patient as you were with this one.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, TEXT, "utf8");
