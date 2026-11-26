// Texts From Your Future Self — writes one funny text from your future
// self to entry.txt in the grader's output directory.
// The output directory comes from MAKEFUN_OUTPUT_DIR, never a cwd-relative
// path, and only its contents are cleared, never the directory itself.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a warning from future you about a 2am text whose screenshot
// follows you to a wedding, a job interview, and a dentist appointment.
const ENTRY =
  "hey it's future you — do NOT send that 2am 'u up?' text. it gets screenshotted and shown at your wedding, your job interview, and somehow your dentist appointment.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
