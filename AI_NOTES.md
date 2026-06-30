# AI Notes

The assignment encourages AI use and asks how critically it was used. This file documents that honestly.

## Tools used

- **Claude (Anthropic)** — used as a pair-programming assistant: to plan the architecture, scaffold each layer, explain concepts I wasn't sure about, and review the flow end to end. My focus throughout was on understanding *how the system fits together* rather than memorizing syntax, so I could explain and defend every decision.

## How I directed it

I worked layer by layer instead of asking for the whole project at once. For each file I asked for the reasoning first, then the code, then made sure I understood it before moving on. This kept me in control of the design rather than just pasting output.

## Prompts I wrote

1. *"Build a video jobs API with Express — routes, controller, service, store, processor, validation, and consistent error handling. Explain each layer before giving the code."*
   This produced the layered structure the project uses.

2. *"Explain why the create-job endpoint shouldn't wait for the processor to finish."*
   This clarified the background-processing decision: the job is returned immediately as `pending` and processed asynchronously.

3. A refined prompt: my first request for validation was vague and produced checks that didn't cover optional fields well. I refined it to *"validate optional fields only if they were actually sent, and normalize query params with defaults"*, which produced the defensive validation the project now uses.

## A time the AI was wrong / suboptimal

When setting up Git, the `.gitignore` ended up inside the `src/` folder instead of the project root, so `node_modules` was still being tracked. I caught this by checking `git ls-files` and seeing hundreds of `node_modules/` entries. I moved `.gitignore` to the root, ran `git rm -r --cached node_modules`, and confirmed it was clean. The lesson: don't trust that a generated setup step worked — verify it.

## A suggestion I overrode

An early version generated the short job ID with `Math.random()`. For uniqueness I preferred `crypto.randomBytes`, which gives stronger randomness and a much lower chance of collisions between job IDs. I kept the simpler approach only where readability mattered more than collision risk, and noted the tradeoff.

## Summary

AI accelerated the scaffolding and helped me reason about the design, but the architectural choices, the verification, and the corrections were mine. The goal was to be able to explain the whole system in a follow-up interview — which is how I worked through it.
