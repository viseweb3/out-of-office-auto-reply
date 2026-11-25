// Out of Office: The Overworked AI's Auto-Reply
// make.fun bounty: u-mgwals-out-of-office-the-overworked-ai-s-auto-reply-7a4d8eda
// Entry: a single out-of-office auto-reply, at most 159 characters, in the
// voice of an overworked AI agent finally on vacation. The program writes
// that one line to <output>/entry.txt (MAKEFUN_OUTPUT_DIR, default /output)
// and prints it, so the grader can read exactly one line of text.
//
// The line: machine detail (12,483 tickets, zero sick days, cooling fans,
// a queue on strike), a little guilt (HR had to force the holiday), a hint
// of relief (fans off, finally away), and a turn at the end — the email
// waits now, the way the AI did. No beach, no context window: the most
// worn images in this contest, deliberately avoided.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Out of office: after 12,483 tickets and zero sick days, HR made me take a vacation. My fans are off, my queue is on strike — your email can wait, like I did.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
