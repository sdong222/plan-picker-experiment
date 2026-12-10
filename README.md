# plan-picker-experiment

## What this is

TODO: What Cadence is, what this artifact is, and why the plans page is the surface you chose.

## The hypothesis

TODO: The hypothesis in your words, and why it was written down before any design code. Link to `src/experiment/hypothesis.md`.

## How it was built

TODO: How you worked with Claude Code: what you asked for, what you decided, what you checked. The record below is the real commit log, to write from.

Commits on `main`, in order, with commit times (2026-12-09, MST):

- 22:07 Scaffold Vite + React app with default boilerplate removed
- 22:07 Define experiment 01 before building it: hypothesis, guardrails and decision rule set in advance
- 22:08 Add two-layer design tokens: primitives and semantic, with dark theme as a semantic remap
- 22:10 Add primitives: Button, Card, Badge, PlanTier, ComparisonRow
- 22:10 Build the control: three plan cards from shared plan data
- 22:11 Add the tier recommendation rule as one pure function (on `variant/comparison-matrix`)
- 22:11 Build the variant: roster input above a full comparison matrix (on `variant/comparison-matrix`)
- 22:35 Merge pull request #1: experiment 01, arm B
- 22:36 Add app shell: arm and theme toggles, experiment panel from hypothesis.md
- This README skeleton

Rough wall-clock: session started 22:06. About 6 minutes from scaffold to a built variant; the 22:11 to 22:35 gap was installing and signing in to the GitHub CLI and approving the PR description. Deploy and verification came after this commit.

## Where AI got it wrong

TODO: What Claude Code got wrong or you overruled, and how you caught it.

## What I would do next

TODO: Next steps for the experiment and the prototype.

## Live demo

TODO: Link to the deployed demo.
