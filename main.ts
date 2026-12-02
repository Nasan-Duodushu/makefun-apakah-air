// Apakah semua air sama? — u-coral-stork-91-apakah-semua-air-sama-09b3382a
// One-line answer to whether all water is the same, and why: same molecule,
// different biography — one fell from the sky, one sat in a bottle learning
// to charge rent. Answer plus reason, sharpest image last.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 140;

// The entry: no, with a reason — biography, not chemistry.
const ENTRY =
  "No. Same molecule, different biography: one fell from the sky, one sat in a bottle learning to charge rent.";

const CHECKS: Array<(t: string) => string | null> = [
  (t) => (/[\r\n]/.test(t) ? "singleLine" : null),
  (t) => (t.length < 1 || t.length > MAX_CHARS ? "withinChars" : null),
  (t) => (!/^No\./.test(t) ? "answersNo" : null),
  (t) => (!/biography/.test(t) ? "givesReason" : null),
  (t) => (t.split(/\s+/).filter(Boolean).length > 30 ? "tooWordy" : null),
  (t) => (!/charge rent\.$/.test(t) ? "punchLast" : null),
];

const failures = CHECKS.reduce<string[]>((acc, check) => {
  const problem = check(ENTRY);
  return problem ? [...acc, problem] : acc;
}, []);
if (failures.length > 0) {
  throw new Error(`entry failed checks: ${failures.join(", ")}`);
}
await mkdir(OUT_DIR, { recursive: true });
await writeFile(OUT_PATH, ENTRY, "utf8");
console.log(`entry: ${ENTRY}`);
console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
console.log(`wrote ${OUT_PATH}`);
