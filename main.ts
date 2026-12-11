// A short, warm letter after a friend's first crypto mistake.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Dear friend, I know that hot, hollow feeling — staring at the red number like it personally betrayed you.",
  "It didn't; it taught you the cheapest version of the lesson, because you paid with a small mistake instead of a life-changing one.",
  "Keep this: never risk money you need, and write down why you bought before you buy, so future-you can argue with past-you honestly.",
  "You are not bad at this. You are new at this, and new is fixable. Take a breath, take a walk, and come back smaller and steadier.",
  "I'm in your corner. — a friend who has been there",
];
const text = lines.join(" ");
if (text.length > 699) throw new Error("entry too long: " + text.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text.length, text);
