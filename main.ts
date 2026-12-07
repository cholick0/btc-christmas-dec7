// Christmas Day Bitcoin Call: writes one tight BTC outlook to entry.txt.
// Deterministic: the Dec 7 2026 market snapshot is frozen as text below;
// the program reads no network, clock, or environment beyond the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "BTC is $48,119, Dec 7: +9.6% in 24h, -20% on the week, -62% from the $126,080 record, after a Dec 2 NSA post-quantum advisory sparked a flush: $3.6B liquidated Dec 4, record $4B realized losses Dec 3 (Glassnode), and BTC below its $52,900 realized price, first since early 2023. (1) ETFs: US spot funds lost $715.6M Dec 3, $535.7M Dec 4, after November's record $6.2B outflow; bounces fail until flows stop. (2) Fed Dec 9: futures price a ~95% hike to 4.00-4.25%; 2027 dots decide liquidity. (3) Positioning: Fear & Greed 6, negative funding: forced selling looks spent; a broken $59-60k base caps rallies. Base case: relief to $53k, capped at $60k. Wrong on a close under $43k (opens $39k) or $60k reclaimed with inflows back. Christmas Day call: $54,000 (range $46,000-$60,000), 55% confidence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
