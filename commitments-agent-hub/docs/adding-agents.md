# Adding a new agent

Agents are plain JS objects. Adding one takes about 5 minutes.

## 1. Create the agent file

Create `src/agents/myAgent.js`:

```js
export const myAgent = {
  id: 'my-agent',                              // unique, kebab-case
  name: 'My agent',                            // display name
  icon: 'ti-bolt',                             // tabler icon class
  color: '#FAEEDA',                            // icon background
  iconColor: '#854F0B',                        // icon foreground
  badge: 'new',                                // 'active' | 'idle' | 'new'
  description: 'One-line tagline',
  commitment: 'I commit to ... in plain language.',
  parameters: [
    { label: 'Threshold', key: 'threshold', default: '$100' },
    {
      label: 'Mode',
      key: 'mode',
      default: 'A',
      type: 'select',
      options: ['A', 'B', 'C'],
    },
  ],
  quickActions: [
    'What is the current state?',
    'Trigger an action',
    'Show me history',
  ],
  intro: 'Initial status message shown when the agent loads.',
};
```

## 2. Register it

In `src/agents/index.js`:

```js
import { myAgent } from './myAgent.js';

export const agents = [
  // ...existing
  myAgent,
];
```

## 3. (Optional) Custom UI

If your agent needs a custom panel (like the yield agent's portfolio snapshot), add a flag and component:

```js
export const myAgent = {
  // ...
  hasCustomPanel: true,
};
```

Then in `src/components/AgentDetail.jsx`:

```jsx
{agent.hasCustomPanel && <MyCustomPanel data={agent.customData} />}
```

## 4. (Optional) Custom onchain logic

If the agent triggers specific contract calls, add a handler in `src/lib/onchain.js`:

```js
export async function executeMyAction(params) {
  // ...
}
```

And reference it from the agent's quick actions or chat handlers.

## That's it

The agent will appear in the grid, be selectable, and have a working chat powered by the system prompt builder.
