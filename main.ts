import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "hi. the squirrel is back. i have barked 400 times, it is not working. also i ate your sock but it was already dead. come home, i saved you the warm spot";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
