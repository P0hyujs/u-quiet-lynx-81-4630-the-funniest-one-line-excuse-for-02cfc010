import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I left on time, then my cat sat in my shoe and looked at me like that was legally binding.";

const chars = [...line].length;
if (chars < 1 || chars > 120 || line.includes("\n")) {
  throw new Error(`entry outside gate: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${[...line].length} characters) to ${outDir}`);
