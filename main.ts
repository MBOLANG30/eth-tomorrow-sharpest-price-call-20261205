// ETH Tomorrow — sharpest price call for 6 Dec 2026.
// Writes one single-line ETH forecast for tomorrow to /output/entry.txt.
// Node 22+, standard library only, no network access.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TARGET_DATE = "6 Dec";
// The entry names the target date as "6 Dec" (tomorrow, 2026): the bounty
// asks for a forecast for 6 Dec 2026, and the text says "closes 6 Dec".
const ANCHOR_NOTE = "anchor ETH ~$1,296 at 16:40 UTC 5 Dec 2026";

// One view, argued at full strength: the 5 Dec flush to $1,243 was forced
// liquidation, and the short-liquidation stack above price is the magnet
// that pulls ETH back to reclaim today's $1,414 open tomorrow.
const ENTRY =
  "ETH closes 6 Dec at $1,414. Today's flush to $1,243 was forced liquidation, " +
  "not new information: $3.76B of longs were wiped 4 Dec, and Binance's heatmap " +
  "now stacks $393M of short liquidations above $1,297 with the biggest cluster " +
  "at $1,426, so a squeeze pulls price back to reclaim today's $1,414 open. " +
  "Wrong if ETH trades below $1,243, the day's low.";

// Gate-check the entry before writing it, mirroring the bounty gate:
// UTF-8 text, 1-600 characters, not only whitespace, one line, one $ price
// (comma-aware), a "Wrong if" invalidation, and the target date named.
function gateCheck(text: string): void {
  if (typeof text !== "string" || text.length < 1 || text.length > 600) {
    throw new Error(`entry length ${text.length} outside 1-600 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/\$\d[\d,]*/.test(text)) {
    throw new Error("entry must contain one $ price");
  }
  if (!text.includes("Wrong if")) {
    throw new Error("entry must contain a 'Wrong if' invalidation");
  }
  if (!text.includes(TARGET_DATE)) {
    throw new Error(`entry must name the target date ${TARGET_DATE} 2026`);
  }
}

function main(): void {
  gateCheck(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the entry is exactly one line of text.
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath} (${ANCHOR_NOTE})`);
}

main();
