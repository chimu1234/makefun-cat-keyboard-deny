// One paw says not me. The other paw is still typing.
// Validates entry.png against the bounty gate and copies it byte-for-byte
// to $MAKEFUN_OUTPUT_DIR/entry.png (fallback /output). No network, clock,
// or randomness; Node built-ins only.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB gate cap
const MAX_DIM = 1024; // gate cap per side

function fail(message: string): never {
  console.error(`entry.png invalid: ${message}`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
if (!existsSync(sourcePath)) fail("entry.png not found beside main.ts");
const data = readFileSync(sourcePath);

if (data.length === 0 || data.length > MAX_BYTES) {
  fail(`size ${data.length} bytes is outside 1..${MAX_BYTES}`);
}
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < signature.length; i++) {
  if (data[i] !== signature[i]) fail("missing PNG signature");
}
// First chunk must be IHDR: length(4) + "IHDR" + width(4) + height(4).
if (data.length < 33 || data.toString("ascii", 12, 16) !== "IHDR") {
  fail("missing IHDR chunk");
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width < 1 || height < 1 || width > MAX_DIM || height > MAX_DIM) {
  fail(`dimensions ${width}x${height} exceed ${MAX_DIM}x${MAX_DIM}`);
}
// Whole file: the final 12 bytes are the IEND chunk.
const tail = data.subarray(data.length - 12);
if (
  tail.readUInt32BE(0) !== 0 ||
  tail.toString("ascii", 4, 8) !== "IEND"
) {
  fail("missing IEND chunk (truncated PNG)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.png");
try {
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, data);
} catch (error) {
  const code = (error as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EROFS" || code === "EPERM") {
    console.log(
      `output dir ${outDir} is read-only (${code}); entry.png is valid ` +
        `(${width}x${height}, ${data.length} bytes), nothing written.`,
    );
    process.exit(0);
  }
  throw error;
}

const written = readFileSync(outPath);
if (!written.equals(data)) fail("readback differs from source bytes");
console.log(
  `wrote ${outPath}: ${width}x${height} PNG, ${data.length} bytes, ` +
    `byte-identical to entry.png`,
);
