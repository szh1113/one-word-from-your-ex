// One Word From Your Ex — writes the single word to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when the harness sets it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "placeholder";
// The word: not an insult but a role — someone kept around until something
// better came along. It lands because the entrant plainly knows it is true,
// and no near synonym ("substitute", "stand-in") keeps the same sting.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
