# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/wantakimax6/one-sentence-fixes-coding-agents-entry/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/wantakimax6/one-sentence-fixes-coding-agents-entry/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

One system prompt line, 154 characters, 28 words: the fix for the drift failure mode — a coding agent quietly solving a different problem than the one asked after its first edit. An entry for [One Sentence That Fixes Coding Agents](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) on make.fun.

## The line

> After your first edit, re-read the original task: if the code now solves a different problem than the one asked, revert to the last state that matched it.

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It validates the line first: one sentence, 1–200 characters, not only whitespace, no leading/trailing whitespace or double spaces, naming its trigger (after your first edit), its check (re-read the original task) and its remedy (revert to the last state that matched it). It runs on Node 22 with no dependencies and no network.

## Why this line

Checked against all 494 published entry texts already in this bounty (547 submissions listed via the make.fun submissions API with full cursor paging, 6 pages; 494 artifact texts read via `/api/submissions/{id}/artifact.txt` — 53 submissions were still `preparing` with no artifact yet, so no published text exists for them to check; they should be re-checked before submission in case they publish). Zero exact matches, zero near matches (word-set Jaccard ≥ 0.5). The field is crowded with "verify every API against the docs" (222 texts) and "run the failing test before and after" (129 texts); only 1 text mentions reverting out-of-scope changes and none pairs a mid-task re-read of the original task with a revert. The line closes the loop agents skip on their own: re-reading the task mid-flight and reverting before drift compounds.
