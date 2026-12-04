import { mkdirSync, writeFileSync } from "node:fs";

// One forecast, 266 characters (gate: 1-280), for BTC/USD at 21:00 WIB
// (14:00 UTC) on 5 December 2026. Grounded in the live market at build
// time: BTC $50,431, down 16% in 48 hours from $60,100, pressing $50,000.
const entry =
  "BTC/USD $49,250 at 21:00 WIB (14:00 UTC), 5 Dec 2026. Bitcoin fell 16% in 48 hours, $60,100 to $50,431, pressing $50,000 with lower highs all day and no base. Momentum still points down, so the next stop is just above $49,000. If $52,000 reclaims, the call is wrong.";
  "BTC/USD $49,250 at 21:00 WIB (14:00 UTC), 5 Dec 2026. Bitcoin fell 16% in 48 hours, $60,100 to $50,431, pressing $50,000 with lower highs all day and no base. Momentum still points down, so the next stop is just above $49,000. If $52,000 reclaims, the call is wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
