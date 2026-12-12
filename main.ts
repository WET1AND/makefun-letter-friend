// Iteration v2: a concrete 2:14 a.m. scene and a $180 loss replace
// generic comfort; one writable rule, one memorable line (tuition
// while tuition is still cheap), and a warm, plain-spoken close.
// Parent review: the cold noodles beside the phone make the 2:14
// a.m. loss a scene, not a lecture; the writable rule gives the
// friend something to do tomorrow instead of a revenge trade.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 699;

const lines = [
  "Dear friend, I saw the 2:14 a.m. screenshot — $180 gone, chart still open, instant noodles going cold beside your phone.",
  "Please don't call yourself stupid for that. You bought excitement before you had a plan; almost everyone does, only the invoice changes.",
  "Keep one rule from tonight: before buying, write the price where you'll sell and the amount whose loss won't change your week.",
  "If you can't write both in one calm sentence, don't tap buy. And no 3 a.m. revenge trade to win it back.",
  "$180 hurts, but it's tuition while tuition is still cheap. Close the app, eat the noodles, sleep.",
  "Tomorrow you are not starting from zero; you are starting with the lesson. I'm here. — your friend",
];
const text = lines.join(" ");
if (text.length > 699) throw new Error("entry too long: " + text.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text.length, text);
