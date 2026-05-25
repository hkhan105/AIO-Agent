const badgeStyles = {
  active: 'bg-accent-teal/15 text-accent-teal',
  idle: 'bg-white/8 text-white/60',
  new: 'bg-accent-blue/15 text-accent-blue',
};

export function AgentCard({ agent, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`text-left bg-bg-secondary rounded-xl p-4 transition-colors border ${
        active
          ? 'border-accent-blue border-2 p-[15px]'
          : 'border-border-default hover:border-border-hover'
      }`}
    >
      <div
        className="w-9 h-9 rounded-md flex items-center justify-center mb-2.5"
        style={{ background: agent.color }}
      >
        <i
          className={`ti ${agent.icon}`}
          style={{ color: agent.iconColor, fontSize: '18px' }}
          aria-hidden="true"
        />
      </div>
      <div className="text-sm font-medium mb-1">{agent.name}</div>
      <div className="text-xs text-white/40 leading-snug">{agent.description}</div>
      <span
        className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-md mt-2 ${
          badgeStyles[agent.badge]
        }`}
      >
        {agent.badge}
      </span>
    </button>
  );
}
