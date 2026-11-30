import { readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const src = join(repoRoot, "entry.png");
const data = readFileSync(src);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (data.length < 8 || !data.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png is not a valid PNG (bad magic bytes)");
}
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
writeFileSync(dest, data);
const written = statSync(dest).size;
if (written !== data.length) {
  throw new Error(
    `entry.png length mismatch: wrote ${written}, expected ${data.length}`,
  );
}
console.log(`copied entry.png (${data.length} bytes) to ${dest}`);
