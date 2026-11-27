import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url).pathname;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUT = join(OUT_DIR, "entry.png");

const buf = readFileSync(SRC);

// Validate PNG magic bytes: 89 50 4E 47 0D 0A 1A 0A
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG file");
}

// Validate dimensions from the IHDR chunk: width and height are
// big-endian uint32 values at offsets 16 and 20.
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, must be 1024x1024`);
}

// Size guard: the competition caps the image at 1 MiB.
const MAX_BYTES = 1024 * 1024;
if (buf.length > MAX_BYTES) {
  throw new Error(`entry.png is ${buf.length} bytes, over the 1 MiB limit`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, buf);

// Verify the copy: read the output back and confirm it matches byte for byte.
const written = readFileSync(OUT);
if (!written.equals(buf)) {
  throw new Error("output does not match entry.png");
}
console.log(`wrote ${OUT} (${buf.length} bytes, 1024x1024 PNG)`);
