import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the Moon reviews Earth after four billion years of watching.
const line =
  "★★★☆☆ — I pull every tide and light every night, yet the tenant keeps setting the thermostat on fire and blaming the weather.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
