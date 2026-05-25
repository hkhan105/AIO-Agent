import { useState } from 'react';
import { agents, getAgent } from './agents/index.js';
import { TopBar } from './components/TopBar.jsx';
import { AgentGrid } from './components/AgentGrid.jsx';
import { AgentDetail } from './components/AgentDetail.jsx';

export default function App() {
  const [activeId, setActiveId] = useState('yield');
  const activeAgent = getAgent(activeId);

  const activeCount = agents.filter((a) => a.badge === 'active').length;

  return (
    <div className="min-h-screen bg-bg-primary text-white">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-6">
        <TopBar agentCount={agents.length} activeCount={activeCount} />
        <AgentGrid
          agents={agents}
          activeId={activeId}
          onSelect={setActiveId}
        />
        <AgentDetail agent={activeAgent} />
      </div>
    </div>
  );
}
