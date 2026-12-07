import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "In 200 meters, turn left. After that, please turn around, because I have run out of map.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
