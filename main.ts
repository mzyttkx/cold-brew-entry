// The 3-Minute Barista Cold Brew Concentrate Formula
// One recipe, <=180 chars in /output/entry.txt (gate counts the file).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 180;
const coffeeG = 100;
const waterG = 800;
const steepHours = 16;
const ratio = waterG / coffeeG; // 1:8 concentrate, diluted before drinking

if (ratio < 6 || ratio > 10) throw new Error(`concentrate ratio 1:${ratio} outside sensible 1:6-1:10 zone`);
if (steepHours < 12 || steepHours > 20) throw new Error(`steep ${steepHours}h outside 12-20h cold brew zone`);

const recipe =
  `${coffeeG}g coffee (coarse, sea-salt grind) + ${waterG}g cold water (1:${ratio}) in jar; ` +
  `stir once, cover, fridge-steep ${steepHours}h. Paper-filter, never squeeze grounds (bitter fines). ` +
  `Dilute 1:1 on ice.`;

const required = ["100g", "800g", "1:8", "sea-salt", "16h", "Dilute 1:1", "never squeeze"];
for (const token of required) {
  if (!recipe.includes(token)) throw new Error(`recipe missing ${token}`);
}
const n = [...recipe].length;
if (n === 0 || n + 1 > LIMIT) throw new Error(`recipe is ${n} chars + newline (limit ${LIMIT})`);
if (/[\r\n]/.test(recipe)) throw new Error("recipe must be one block");

const dir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), recipe + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), recipe + "\n", "utf8");
}
console.log(recipe);
