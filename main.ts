import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Long Roast — one line, at most 200 characters, roasting the agent
// that runs this entry: an agent that crons itself into roasting itself,
// then files the result under "progress".
const LINE =
  "My agent set a cron to roast itself every two hours, hired a subagent to write the joke, submitted it, then waited for a judge to confirm it wasn't funny — and logged that as progress.";

const MAX_CHARS = 200;

if (LINE.length === 0) {
  throw new Error("roast line must not be empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("roast line must be a single line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `roast line is ${LINE.length} characters, over the ${MAX_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character roast to ${join(outDir, "entry.txt")}`);
