// run321 — houseplant review (182 chars): the plant leans for sun, drops a
// yellow leaf on the keyboard as its review notice, and the human brushes it
// aside while refilling their own water glass. Gate: 1-199 chars, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "I leaned thirty degrees past your monitor for afternoon sun, dropped a yellow leaf onto your keyboard to flag my dry roots, and you brushed it aside while refilling your water glass.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
