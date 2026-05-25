# Agent Efficiency Report

_Generated: 2026-05-25_

Validates all 9 agents in [`src/agents/`](../src/agents) against the contract consumed by [`AgentCard.jsx`](../src/components/AgentCard.jsx) and [`AgentDetail.jsx`](../src/components/AgentDetail.jsx).

Test script: [`scripts/test-agents.mjs`](../scripts/test-agents.mjs) — run with `node scripts/test-agents.mjs`.

## Results

| id | name | params | actions | commitment chars | errors | warns | score |
|---|---|---|---|---|---|---|---|
| yield | Yield automation | 4 | 3 | 175 | 0 | 0 | 100 |
| limit | Limit orders | 4 | 3 | 88 | 0 | 0 | 100 |
| copy | Copy trading | 4 | 3 | 75 | 0 | 0 | 100 |
| dca | DCA | 4 | 3 | 73 | 0 | 0 | 100 |
| automate | Account automation | 4 | 3 | 114 | 0 | 0 | 100 |
| condtrade | Conditional trades | 4 | 3 | 115 | 0 | 0 | 100 |
| condlend | Conditional lending | 4 | 3 | 98 | 0 | 0 | 100 |
| bounty | Bounties | 4 | 3 | 138 | 0 | 0 | 100 |
| fundraise | Fundraising | 4 | 3 | 121 | 0 | 0 | 100 |

**Avg score: 100/100 — 0 errors, 0 warnings across all 9 agents.**

## What is checked

- Required fields: `id, name, icon, color, iconColor, badge, description, commitment, parameters, quickActions, intro`
- `id` uniqueness across the registry
- `badge` ∈ `{active, idle, new}`
- `color` / `iconColor` are 6-digit hex
- `icon` starts with `ti-` (Tabler icon prefix)
- Parameter shape: every entry has `key`, `label`, `default`; `select` params have ≥2 `options`; no duplicate keys
- At least 3 quick actions per agent
- Commitment length between 40 and 280 characters
- Description ≤40 characters (to avoid wrapping on the agent card)

## Scoring

- Start at 100.
- −25 per validation error.
- −5 per warning.
- Floor at 0.

## Observations

- **Uniform shape.** Every agent has exactly 4 parameters and 3 quick actions — easy to template, easy to swap.
- **Only `yield` extends the schema** with `hasYieldPanel` and `positions`. The extension is gated correctly at [`AgentDetail.jsx:65`](../src/components/AgentDetail.jsx#L65) so the other 8 agents are unaffected.
- **`select`-typed parameters are underused.** Only `yield.risk` and `fundraise.refund` use them. Several free-text defaults (e.g. `dca.frequency`, `automate.sweepDestination`, `condtrade.condition`) are de facto enums that would render better as dropdowns.
- **Badge distribution:** 4 `active`, 3 `idle`, 2 `new` — a realistic demo mix.

## Suggested follow-ups (non-blocking)

1. Convert the de facto enums above to `select` parameters so the editor renders a dropdown instead of a free-text field.
2. Wrap `scripts/test-agents.mjs` in a `vitest` spec so the check runs under `npm test` in CI.
3. Add a shared `Agent` type (TypeScript or JSDoc `@typedef`) — the contract is currently implicit in the consuming components.
