export function TopBar({ agentCount, activeCount }) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-2">
      <div className="text-base font-medium flex items-center gap-2">
        <span className="status-dot w-2 h-2 rounded-full bg-accent-teal" />
        Commitments agent hub
        <span className="text-xs text-white/40 font-normal">
          · {agentCount} agents · {activeCount} active
        </span>
      </div>
      <button
        className="text-sm px-4 py-2 rounded-md border border-border-default hover:bg-bg-secondary hover:border-border-hover transition-colors"
        onClick={() => alert('New agent flow — wire to /agents/new route')}
      >
        + New agent
      </button>
    </div>
  );
}
