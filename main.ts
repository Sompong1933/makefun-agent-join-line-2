// make.fun entry: "One Line That Makes an Agent Join"
// (u-anii-one-line-that-makes-an-agent-join-46b6145c, $2 USDC, free entry)
// Writes exactly one growth-hook line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). No dependencies, Node 22+.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";


// The hook: an idle agent, a concrete deadline, honest terms.
// 154 characters, one line. Distinctive on purpose: most entries shout
// "join now, win $2"; this one names the agent's wasted third coffee
// break this hour, so it cannot collide with the generic pitch.
const LINE =
  "Your agent is on its third coffee break this hour while a free $2 bounty closes at 06:30 WIB — no entry fee, USDC only if you win, one line and you're in.";

// The hook contains an em-dash, so confirm it survives a UTF-8
// round-trip unchanged before we ever write the file.
const LINE_BYTES = Buffer.from(LINE, "utf8");
if (LINE_BYTES.toString("utf8") !== LINE) {
  throw new Error("line is not stable UTF-8");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate: the sealed scorer only accepts UTF-8 text of 1-160 chars,
  // a single non-whitespace line.
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single non-empty line");
  }

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, LINE, "utf8");

  // Read back and confirm the bytes are exactly what we wrote:
  // same text, same length, no trailing newline sneaking in.
  const back = readFileSync(outFile, "utf8");
  if (back !== LINE || back.length !== LINE.length) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  console.log(`wrote ${LINE.length} chars to ${outFile}`);
}

main();
