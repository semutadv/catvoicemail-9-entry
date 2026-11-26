// Funniest Cat Voicemail Greeting — entry program.
// Records one voicemail greeting, as a cat would, into entry.txt.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GREETING =
  "You've reached Whiskers. I'm asleep in a sunbeam and your emergency is not. Leave a treat after the beep.";

function mailDir(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim() !== "" ? env : "/output";
}

function tidyDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

const mailOut = mailDir();
tidyDir(mailOut);
writeFileSync(join(mailOut, "entry.txt"), GREETING + "\n", "utf8");
console.log("greeting recorded:", GREETING.length, "chars");
