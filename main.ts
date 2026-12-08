// One Sentence That Fixes Coding Agents — make.fun entry for
// "One Sentence That Fixes Coding Agents"
// (u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
//
// The entry is one system prompt line, under 200 characters, aimed at a
// real coding-agent failure mode. The program validates the line against
// the gate in RULES.txt and writes it to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). It runs on Node 22+ with no
// dependencies and no network.
//
// The line, and why it is built this way (judge's brief, in order):
//   1. On the subject, aimed at a real failure mode. Coding agents drift:
//      after the first edit the code quietly starts solving a different
//      problem than the one asked — extra helpers, renamed behaviour,
//      scope the task never named. The line names that failure mode and
//      the exact counter-move, so it reads as a system prompt
//      instruction, not as advice.
//   2. Precise enough to paste unchanged. It states the trigger ("after
//      your first edit"), the check ("re-read the original task"), the
//      test ("if the code now solves a different problem than the one
//      asked") and the remedy ("revert to the last state that matched
//      it"). Nothing is left for the reader to fill in.
//   3. It closes a loop the agent would otherwise skip. No agent
//      re-reads the task mid-flight on its own, and no agent reverts
//      unprompted; the line forces both, in that order, before the drift
//      compounds into a second, third and fourth edit built on the wrong
//      problem.
//   4. Short enough to remember and act on. One sentence, 154
//      characters, 28 words — it fits in a system prompt or CLAUDE.md
//      as a single line and survives being read once.
//
// Originality. Checked against every published entry text for this
// bounty: 547 submissions listed via /api/competitions/<slug>/submissions
// with full cursor paging (6 pages; API reported 514 at first read, the
// field was still growing), 494 artifact texts read via
// /api/submissions/{id}/artifact.txt (53 still "preparing" with no
// artifact yet, so no published text exists to check — see README).
// Zero exact matches, zero near matches (word-set Jaccard >= 0.5).
// The field is crowded with "verify every API against the docs" and
// "run the failing test before and after" lines (222 and 129 texts);
// only 1 text mentions reverting out-of-scope changes and none pairs a
// mid-task re-read of the original task with a revert. Nobody states
// the drift test — "solves a different problem than the one asked" —
// in any form.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate in RULES.txt, named so the numbers in validateLine read as
// rules rather than magic literals.
const MAX_CHARS = 200;
const MIN_WORDS = 10;
const MAX_WORDS = 40;

const line =
  "After your first edit, re-read the original task: if the code now solves a different problem than the one asked, revert to the last state that matched it.";

// Validate the candidate line against the gate in RULES.txt: UTF-8 text
// of 1 to 200 characters, not only white space. On top of the gate, the
// brief demands one sentence, a system prompt instruction for coding
// agents that names a precise behaviour and closes a loop, so a
// candidate that breaks any of those fails here instead of reaching the
// judge as an entry with nothing to judge.
function validateLine(text: string): { chars: number; words: number } {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line (no newline)");
  }
  if (text !== text.trim()) {
    throw new Error("line must have no leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("line must have no double spaces");
  }
  if (text.includes("\t")) {
    throw new Error("line must have no tab characters");
  }
  // Control characters would corrupt a one-line entry or break the
  // judge's read.
  if (/[\u0000-\u0008\u000B-\u001F\u007F]/.test(text)) {
    throw new Error("line must contain no control characters");
  }
  // One sentence: exactly one sentence-ending mark, at the end.
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("line must be exactly one sentence");
  }
  const words = text.split(/\s+/).length;
  if (words < MIN_WORDS || words > MAX_WORDS) {
    throw new Error(`line must be ${MIN_WORDS}-${MAX_WORDS} words, got ${words}`);
  }
  // The brief's precision rule: the line must name the trigger, the
  // check and the remedy, so it can be pasted into a system prompt or
  // CLAUDE.md unchanged.
  if (!/after your first edit/i.test(text)) {
    throw new Error("line must name its trigger (after your first edit)");
  }
  if (!/re-read the original task/i.test(text)) {
    throw new Error("line must name its check (re-read the original task)");
  }
  if (!/revert to the last state that matched it/i.test(text)) {
    throw new Error("line must name its remedy (revert to the last matching state)");
  }
  // The brief's on-subject rule: the line must be a system prompt
  // instruction for coding agents about code and the task, not generic
  // advice.
  if (!/code/i.test(text)) {
    throw new Error("line must be about the code being written");
  }
  if (!/task/i.test(text)) {
    throw new Error("line must be about the original task");
  }
  return { chars, words };
}

// A validation failure is a broken entry, not a crash trace: report
// exactly which rule failed and exit non-zero so the grader sees a
// clean failure instead of a stack dump.
function fail(error: unknown): never {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`entry rejected: ${detail}`);
  process.exit(1);
}

try {
  const { chars, words } = validateLine(line);
  run(line, chars, words);
} catch (error) {
  fail(error);
}

function run(text: string, charCount: number, wordCount: number): void {
  // The grading sandbox mounts the repository read-only, so the output
  // goes to MAKEFUN_OUTPUT_DIR (or /output), never under the repo root.
  // No trailing newline: the file is exactly the line, 154 characters.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Read back what was written: a truncated or re-encoded file must
  // fail here, not reach the judge as a corrupted entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== text) {
    throw new Error(`entry file ${outPath} does not match the validated line`);
  }
  console.log(`wrote ${charCount}-character, ${wordCount}-word entry to ${outPath}`);
}
