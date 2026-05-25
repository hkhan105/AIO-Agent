import { AgentCard } from './AgentCard.jsx';

export function AgentGrid({ agents, activeId, onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {agents.map((agent) => (
        <AgentCard
          key={agent.id}
          agent={agent}
          active={agent.id === activeId}
          onClick={() => onSelect(agent.id)}
        />
      ))}
    </div>
  );
}
