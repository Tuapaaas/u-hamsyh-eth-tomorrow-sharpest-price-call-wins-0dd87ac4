// ETH Tomorrow: Sharpest Price Call Wins
// Entry program: writes a single sharp ETH call for the next trading day
// (Wed 2026-12-09 -> Thu 2026-12-10) to /output/entry.txt.
//
// Call basis (researched 2026-12-09, ~12:30 WIB):
// - ETH ~$1,415, down ~14% over 7 days, down ~33% over 30 days.
// - Weekend washout low $1,243.20 (Sat Dec 5); 17% relief bounce stalled
//   just under the $1,500 round number. Immediate support $1,400.
// - Catalyst: the US Federal Reserve's interest-rate decision on Dec 9,
//   the key near-term event for risk assets (checkable the same day).
// - Spot ETH ETFs are on a 16-day outflow streak, so the call leans on
//   the Fed decision, not on ETF flows, as its single catalyst.
// Direction: up (relief rally). Invalidation: a daily close below
// $1,400, the immediate support, which would prove the rally wrong.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH reclaims $1,500 tomorrow as the Fed's December 9 rate decision sparks a relief rally off the oversold $1,243 washout low; a daily close below $1,400 kills the call.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
