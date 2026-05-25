const portfolioMetrics = [
  { label: 'Deposited', value: '$48,240', delta: '+ $312 today', positive: true },
  { label: 'Blended APY', value: '14.3%', delta: '+ 0.8% this week', positive: true },
  { label: 'Daily yield', value: '$18.87', delta: '~$566/mo', positive: false },
  { label: 'Rebalances', value: '7', delta: 'last 30d', positive: false },
];

export function YieldPanel({ positions }) {
  return (
    <div className="bg-bg-tertiary rounded-md p-4">
      <div className="text-[11px] font-medium text-white/40 uppercase tracking-wider mb-3">
        Portfolio snapshot
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        {portfolioMetrics.map((m) => (
          <div key={m.label} className="bg-bg-secondary p-3 rounded-md">
            <div className="text-[11px] text-white/60 mb-1">{m.label}</div>
            <div className="text-lg font-medium">{m.value}</div>
            <div
              className={`text-[11px] mt-0.5 ${
                m.positive ? 'text-accent-teal' : 'text-white/40'
              }`}
            >
              {m.delta}
            </div>
          </div>
        ))}
      </div>
      <div className="text-[11px] font-medium text-white/40 uppercase tracking-wider mb-2">
        Active positions
      </div>
      <div>
        {positions.map((p, idx) => (
          <div
            key={p.name}
            className={`flex items-center gap-2.5 py-1.5 text-xs ${
              idx < positions.length - 1 ? 'border-b border-border-default' : ''
            }`}
          >
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: p.color }}
            />
            <div className="flex-1">
              {p.name}
              <span className="text-[10px] text-white/40 ml-1.5">{p.chain}</span>
            </div>
            <div className="flex-1 max-w-[90px] h-1.5 bg-bg-secondary rounded-sm overflow-hidden">
              <div
                className="h-full rounded-sm"
                style={{ width: `${p.alloc * 2.5}%`, background: p.color }}
              />
            </div>
            <div className="text-white/60 min-w-[36px] text-right text-[11px]">
              {p.alloc}%
            </div>
            <div className="font-medium text-accent-teal min-w-[46px] text-right">
              {p.apy}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
