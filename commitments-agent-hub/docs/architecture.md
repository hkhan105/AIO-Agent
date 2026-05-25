# Architecture

## Concept

A **commitment** is a plain-language onchain promise. Where a smart contract says:

```solidity
function rebalance() external { ... }
```

A commitment says:

> *"I commit to keep my portfolio earning at least 12% blended APY by rebalancing weekly across audited DeFi protocols, never holding more than 35% in any single position."*

The AI agent reads the commitment, interprets intent, and executes onchain actions to fulfill it.

## Layers

### 1. Commitment definition

Each agent owns a commitment template — the plain-language pattern — plus parameters the user fills in. These live in `src/agents/<id>.js` as plain data:

```js
export const yieldAgent = {
  id: 'yield',
  commitment: 'I commit to keep my $48,240 portfolio earning at least 12% blended APY...',
  parameters: [...],
  intro: '...',
};
```

### 2. Agent runtime

When the user interacts with an agent, the runtime:

1. Builds a system prompt with the commitment + current onchain state (`src/lib/prompts.js`)
2. Sends the user's question to Claude (`src/lib/anthropic.js`)
3. Parses the response and, if the agent decides to act, calls onchain functions (`src/lib/onchain.js`)

### 3. Onchain layer

The current `src/lib/onchain.js` is stubbed — it returns mocked positions and fake transaction hashes so the UI works without real funds.

For production, swap in real implementations using:
- **viem** + **wagmi** for wallet connection and contract calls
- A subgraph (e.g. DeFiLlama) for protocol APYs
- An execution layer (Gelato, Safe transaction service, or a custom relayer) for autonomous fulfillment

## Data flow

```
User types in chat
    │
    ▼
buildSystemPrompt(agent) → enriches with positions, prices, state
    │
    ▼
callAgent() → POST to api.anthropic.com/v1/messages
    │
    ▼
Claude returns reasoning + (optionally) tool calls
    │
    ▼
If commitment needs onchain action:
    onchain.executeRebalance() / deployCommitment() / etc.
    │
    ▼
Render result in UI
```

## Why React + Vite

- **Vite**: fast HMR, no config complexity.
- **React**: component model maps cleanly to agent cards / detail panels.
- **Tailwind**: keeps styling colocated and consistent across agents.

## Why one file per agent

Each agent is small (~30 lines of config) and rarely cross-references others. One file per agent makes:
- PRs reviewable in isolation
- Easy to deprecate or fork an agent
- New contributors can model on existing examples

## Future work

- [ ] Wire real onchain calls via viem
- [ ] Add commitment composer (freeform input → picks an agent)
- [ ] Cross-agent commitments (DCA buys fund the yield agent)
- [ ] Onchain deployment flow with transaction preview
- [ ] Multi-chain support (currently mocked as Ethereum/L2)
