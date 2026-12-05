// SOL Tomorrow: The Sharpest Call Wins
// Writes one short SOL price call for tomorrow (6 Dec 2026) to entry.txt.
// Deterministic: the call text is fixed in this file; no network, no reads
// outside this file's own directory. Output dir is $MAKEFUN_OUTPUT_DIR
// (default /output). All sources resolve from this file's own directory
// (BOT_DIR), never from process.cwd().
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BOT_DIR = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Tournament winner (v2, revised after the stop-slop pass): the v1 text
// named only the flush; a bounce needs buyers, so v2 names both forces —
// the flush that cleared weak longs AND the dip buyers defending $55 —
// and tightens the final clause so the invalidation itself is the punch.
// Anchored on the verified tape at ~14:42 WIB 5 Dec 2026 — SOL $57.66,
// -14% in 24h, $10B volume, 7-day closes 70.46 / 71.32 / 72.48 / 72.41 /
// 70.46 / 68.79 / 57.54, broke below $60 in a sharp selloff.
const ENTRY =
  "SOL reclaims $60 tomorrow: today's 14% flush on $10B volume cleared weak longs above $60, and dip buyers defend $55. A daily close under $55 kills the bounce.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), ENTRY, "utf8");
console.log(`bot dir: ${BOT_DIR}`);
console.log(`wrote ${join(OUT_DIR, "entry.txt")} (${ENTRY.length} chars)`);
