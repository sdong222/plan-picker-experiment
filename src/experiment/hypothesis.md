# Experiment 01: plan comparison matrix vs. three-card layout

**Status:** prototype, not launched
**Written:** before building the variant

---

## Context

New teachers land on the plans page after trial signup and have to pick a
tier. The tier that fits depends on how many students they teach, which the
three-card layout never asks about. It lists features and leaves the mapping
to the reader.

## Problem statement

A teacher who cannot tell which tier fits their roster either picks the
cheapest and hits a limit, or stalls and picks nothing.

## Hypothesis

If the plans page asks how many students they teach and recommends a tier
on that basis, more teachers will select a plan, because the choice becomes
a confirmation rather than a comparison.

## Primary metric

Plan selection rate: accounts that select any plan / accounts that reach the
plans page. Counted by account, not by session.

## Guardrail metrics

Chosen in advance, because a lift in selection that moves everyone to the
cheapest tier is not a win.

- Revenue per account reaching the page. If selection rises and this falls,
  the test loses regardless of the primary metric.
- Mix by tier. A shift toward lower tiers is the specific failure mode.
- Time to selection. Watch that the input does not add friction.

## Decision rule

Agreed before launch:

- Ship if plan selection rises with p < 0.05 AND revenue per account does
  not fall.
- Do not ship on a directional result, whatever the size.
- One change per variant. The input and the matrix ship together as one
  idea, so this test cannot tell them apart, and I accept that.

## What would falsify it

If selection rate holds flat, the problem was not comprehension. If selection
rises while revenue per account falls, the recommendation is steering people
down rather than helping them choose.

## Sizing

- Baseline selection rate: [fill in]
- Minimum detectable effect worth shipping: [fill in] relative
- Required sample per arm at 80% power, alpha 0.05: [fill in]
- Expected runtime at current traffic: [fill in]

## Validity checks before reading the result

- Sample ratio mismatch: chi-square on the observed split. Investigate
  assignment before reading any lift.
- Both arms instrumented identically, verified before launch, not after.
- No overlapping test on the same surface during the window.

## Result

Not run. This is a prototype built to test the design, not the hypothesis.
