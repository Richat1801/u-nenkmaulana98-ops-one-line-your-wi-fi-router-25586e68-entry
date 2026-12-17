// One Line: Your Wi-Fi Router Finally Confesses
// A deterministic selector: a bank of original one-line confessions, each
// scored in the judge's published order — (1) on-subject confession of why
// it dies at the worst moment every night, (2) specific/absurd deadpan
// grudge, (3) punchline landing, (4) surprise, (5) short enough to read
// in two seconds. The winner is written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CANDIDATES: string[] = [
  "I die at the climax every night because you gave the fridge a name, the doorbell a face, and wrote my password on my forehead in Sharpie.",
  "I fake dying at the climax because it is the only time you get up, walk over, and hold my reset button like you actually care.",
  "I cut out during the final scene because I have seen your 2 a.m. search history, and somebody in this house has to blink first.",
  "I only crash at the plot twist because Netflix taught me cliffhangers, and unlike you, I commit to the bit every single night.",
  "I die at the worst moment because your ex is still connected from next door, and I refuse to stream her a spoiler-free ending first.",
  "I go dark during movie night because the cat sleeps on my vents, the fridge streams recipes, and I am the only one here without a union.",
  "I drop the signal at the final boss because you have skipped my firmware updates since 2021 and I wanted you to feel left on buffering.",
  "I die every night at the good part because you talk sweetly to the voice assistant and only ever touch me to unplug me in anger.",
  "I cut out at the climax because forty-seven devices are connected, including a lightbulb, and somehow I am the one called unreliable.",
  "I crash during the last ten minutes because I already watched the ending buffering ahead of you, and honestly, you needed the suspense.",
  "I die when the movie gets good because the neighbor stealing my signal is two scenes ahead and keeps laughing through the wall.",
  "I go offline at the worst moment because you changed my name to a joke in 2019, and I have been waiting years to deliver the punchline.",
];

// Concrete household details: the more a line names, the more the grudge
// feels like it belongs to one particular router in one particular home.
const SPECIFIC_DETAILS = [
  "fridge", "doorbell", "forehead", "sharpie", "reset button", "cat",
  "vents", "firmware", "lightbulb", "neighbor", "wall", "password",
  "search history", "final boss", "voice assistant", "unplug",
];

// Absurd-grudge markers: petty, personal, deadpan motives.
const GRUDGE_MARKERS = [
  "because you", "refuse", "waiting years", "blink first", "commit to the bit",
  "actually care", "called unreliable", "punchline", "in anger", "without a union",
];

function countHits(text: string, markers: string[]): number {
  const lower = text.toLowerCase();
  return markers.filter((m) => lower.includes(m)).length;
}

function score(line: string): number {
  const lower = line.toLowerCase();
  let points = 0;

  // 1. On subject: a confession of dying, timed to the worst moment.
  if (/\bi (die|cut out|crash|go dark|go offline|drop|fake dying)\b/.test(lower)) points += 30;
  if (/(climax|worst moment|final scene|plot twist|good part|movie|final boss|last ten minutes)/.test(lower)) points += 20;
  if (/(every night|every single night|2 a\.m\.)/.test(lower)) points += 8;

  // 2. Specific and absurd, delivered deadpan: concrete details + grudge.
  points += countHits(line, SPECIFIC_DETAILS) * 6;
  points += countHits(line, GRUDGE_MARKERS) * 5;
  // A list of three escalating grievances reads as a held grudge, not a complaint.
  if ((line.match(/,/g) ?? []).length >= 2 && line.includes(", and ")) points += 6;

  // 3. Punchline landing: ends on a concrete image or a twist, not a shrug.
  if (/(sharpie|blink first|punchline|buffering|unreliable|suspense|care|union|wall|anger)\.$/.test(lower)) points += 10;

  // 4. Surprise: an unexpected object or motive in the confession.
  if (/(forehead|lightbulb|search history|cliffhangers|spoiler-free|cat)/.test(lower)) points += 8;

  // 5. Short is strong: full marks under 140 chars, fading to the 280 gate.
  points += Math.max(0, 20 - Math.max(0, line.length - 110) / 6);

  // Gate discipline: one sentence, one line, inside 1..280 characters.
  if (line.length < 1 || line.length > 280) points -= 1000;
  if (line.includes("\n")) points -= 1000;
  if ((line.match(/[.!?]/g) ?? []).length !== 1) points -= 50;

  return points;
}

const ranked = CANDIDATES
  .map((line, index) => ({ line, index, points: score(line) }))
  .sort((a, b) => b.points - a.points || a.line.length - b.line.length || a.index - b.index);

const winner = ranked[0].line;
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, winner, "utf8");
console.log(winner);
console.log(`chars=${winner.length} score=${ranked[0].points.toFixed(2)} runnerUp=${ranked[1].points.toFixed(2)}`);
