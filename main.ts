import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BTC $48,750 next Friday, Dec 18: relief bounce after nine straight down weeks stalls under $49,347 resistance as extreme fear keeps spot bids thin.";

// One exact price, one concrete reason: signal over hype.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
