import { useState } from 'react';
import { CommitmentBox } from './CommitmentBox.jsx';
import { YieldPanel } from './YieldPanel.jsx';
import { ParameterEditor } from './ParameterEditor.jsx';
import { AgentChat } from './AgentChat.jsx';
import { deployCommitment } from '../lib/onchain.js';

const badgeStyles = {
  active: 'bg-accent-teal/15 text-accent-teal',
  idle: 'bg-white/8 text-white/60',
  new: 'bg-accent-blue/15 text-accent-blue',
};

export function AgentDetail({ agent }) {
  const [params, setParams] = useState(
    Object.fromEntries(agent.parameters.map((p) => [p.key, p.default]))
  );
  const [deploying, setDeploying] = useState(false);
  const [deployment, setDeployment] = useState(null);

  async function handleDeploy() {
    setDeploying(true);
    try {
      const result = await deployCommitment(agent);
      setDeployment(result);
    } catch (e) {
      console.error(e);
    } finally {
      setDeploying(false);
    }
  }

  return (
    <div className="bg-bg-secondary border border-border-default rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className="w-11 h-11 rounded-md flex items-center justify-center flex-shrink-0"
            style={{ background: agent.color }}
          >
            <i
              className={`ti ${agent.icon}`}
              style={{ color: agent.iconColor, fontSize: '22px' }}
              aria-hidden="true"
            />
          </div>
          <div>
            <div className="text-base font-medium">{agent.name} agent</div>
            <div className="text-sm text-white/60 mt-0.5 leading-relaxed">
              Configure your commitment and let the agent handle fulfillment onchain.
            </div>
          </div>
        </div>
        <span
          className={`text-[10px] font-medium px-2 py-0.5 rounded-md flex-shrink-0 ${
            badgeStyles[agent.badge]
          }`}
        >
          {agent.badge}
        </span>
      </div>

      <CommitmentBox text={agent.commitment} />

      {agent.hasYieldPanel && <YieldPanel positions={agent.positions} />}

      <ParameterEditor
        parameters={agent.parameters}
        values={params}
        onChange={setParams}
      />

      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={handleDeploy}
          disabled={deploying}
          className="text-sm px-4 py-2 rounded-md bg-accent-blue text-white hover:bg-accent-blue/90 disabled:opacity-50 transition-colors"
        >
          {deploying ? 'Deploying...' : 'Deploy commitment'}
        </button>
        <button className="text-sm px-4 py-2 rounded-md border border-border-default hover:bg-bg-tertiary transition-colors">
          Edit in chat
        </button>
        <button className="text-sm px-4 py-2 rounded-md border border-border-default hover:bg-bg-tertiary transition-colors">
          How it works
        </button>
        {deployment && (
          <span className="text-xs text-accent-teal ml-auto font-mono">
            ✓ {deployment.address.slice(0, 10)}...
          </span>
        )}
      </div>

      <div className="h-px bg-border-default" />

      <AgentChat agent={agent} />
    </div>
  );
}
