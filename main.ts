import { mkdirSync, writeFileSync } from "node:fs";

// BTC tomorrow: one to two sentences, direction + key catalyst + exact
// invalidation level. Committed, not hedged. Revised to a sharper thesis:
// the bounce off the $43k low was short-covering, not fresh demand, so the
// call names the mechanism, not just the direction, and pins the exact
// round-number target the field's $44,800 fades only gesture at.
const entry =
  "BTC falls to $44,000 tomorrow: the bounce off $43k was short-covering, not fresh demand, and pre-FOMC de-risking drains it; a daily close above $49,000 kills the call.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
