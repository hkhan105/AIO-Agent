# Commitments Agent Hub

> Plain-language onchain promises, fulfilled autonomously by AI agents.

A React + Vite app for creating, deploying, and managing **commitments** — a new type of onchain infrastructure where plain-language promises live on the blockchain, and AI agents fulfill them on your behalf.

## What are commitments?

Commitments are programmable promises written in natural language. They occupy the same category as smart contracts, but instead of being code-based, they're language-based. An AI agent interprets the commitment, monitors onchain state, and executes the fulfillment.

Example:
> *"I commit to keep my $48,240 portfolio earning at least 12% blended APY by rebalancing weekly across audited DeFi protocols, never holding more than 35% in any single position."*

## Included agents

| Agent | What it does |
|---|---|
| Yield automation | Auto-rebalances DeFi positions to meet target APY |
| Limit orders | Buy/sell at target prices |
| Copy trading | Mirror another wallet's moves at configurable size |
| DCA | Recurring scheduled buys (dollar-cost averaging) |
| Account automation | Rule-based wallet operations (auto-compound, idle sweep) |
| Conditional trades | If-this-then-trade logic across assets |
| Conditional lending | Lend/borrow when APY conditions are met |
| Bounties | Pay on proof of completion |
| Fundraising | Onchain crowdfunding with auto-refund on miss |

## Quick start

```bash
git clone https://github.com/your-org/commitments-agent-hub.git
cd commitments-agent-hub
cp .env.example .env   # add your ANTHROPIC_API_KEY
npm install
npm run dev
```

Open http://localhost:5173.

## Architecture

```
┌──────────────────────────────────────────────────────────┐
│                     User interface                       │
│   Agent cards · Commitment editor · Per-agent chat       │
└──────────────────────┬───────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
┌───────▼────────┐           ┌────────▼─────────┐
│  Agent runtime │           │  Anthropic API   │
│   (per-agent   │           │  (Claude model   │
│    handlers)   │           │   for reasoning) │
└───────┬────────┘           └──────────────────┘
        │
┌───────▼────────────────────────────────────────┐
│  Onchain layer (RPC · price oracles · DEX)     │
└────────────────────────────────────────────────┘
```

Each agent has three parts:
1. A **commitment template** — the plain-language promise pattern
2. A **parameter schema** — what the user can configure
3. A **fulfillment handler** — the logic that monitors and executes onchain

See [`docs/architecture.md`](docs/architecture.md) for the full design.

## Tech stack

- **React 18** + **Vite** for the UI
- **Tailwind CSS** for styling
- **Anthropic SDK** for agent reasoning
- **viem** + **wagmi** for onchain interaction (stubbed in this repo)

## Adding a new agent

```bash
npm run new-agent -- --id my-agent --name "My agent"
```

See [`docs/adding-agents.md`](docs/adding-agents.md).

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

MIT — see [`LICENSE`](LICENSE).
