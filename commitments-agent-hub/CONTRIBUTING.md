# Contributing

Thanks for your interest in contributing.

## Development setup

```bash
git clone https://github.com/your-org/commitments-agent-hub.git
cd commitments-agent-hub
cp .env.example .env  # add ANTHROPIC_API_KEY
npm install
npm run dev
```

## Project structure

```
src/
├── agents/          one file per agent definition
├── components/      React UI components
├── lib/             API client, prompt builder, onchain stubs
└── styles/          Tailwind + globals
```

## Adding a new agent

1. Create `src/agents/myAgent.js` exporting an agent object (see existing agents for the shape).
2. Register it in `src/agents/index.js`.
3. If your agent has custom UI (like the yield panel), add a component under `src/components/` and conditionally render it in `AgentDetail.jsx`.

## Pull requests

- Run `npm run lint` and `npm run format` before pushing.
- Open a PR against `main` with a clear description and screenshots for UI changes.
- One agent per PR keeps reviews manageable.

## Code style

- JavaScript only (no TypeScript yet — happy to migrate, see open issue).
- Functional React components with hooks.
- Tailwind for styling. No inline styles except for dynamic color values.
- Keep agent definitions data-only — no logic in `src/agents/`.
