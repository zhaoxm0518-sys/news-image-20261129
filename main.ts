import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const bytes = readFileSync(join(here, "entry.png"));
if (bytes.length === 0) {
  throw new Error("entry.png is empty");
}
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, bytes);
const written = readFileSync(outPath);
if (written.length !== bytes.length) {
  throw new Error(
    "copy length mismatch: wrote " + bytes.length + " bytes, read back " + written.length
  );
}
