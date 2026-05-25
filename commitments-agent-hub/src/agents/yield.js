export const yieldPositions = [
  { name: 'Aave v3', chain: 'Ethereum', apy: 8.2, alloc: 35, color: '#185FA5' },
  { name: 'Curve 3pool', chain: 'Ethereum', apy: 6.1, alloc: 20, color: '#1D9E75' },
  { name: 'Pendle PT-stETH', chain: 'Ethereum', apy: 11.4, alloc: 15, color: '#534AB7' },
  { name: 'Velodrome', chain: 'Optimism', apy: 22.7, alloc: 18, color: '#D85A30' },
  { name: 'Radiant', chain: 'Arbitrum', apy: 19.3, alloc: 12, color: '#BA7517' },
];

export const yieldAgent = {
  id: 'yield',
  name: 'Yield automation',
  icon: 'ti-plant',
  color: '#E1F5EE',
  iconColor: '#0F6E56',
  badge: 'active',
  description: 'Auto-rebalance for max APY',
  commitment:
    'I commit to keep my $48,240 portfolio earning at least 12% blended APY by rebalancing weekly across audited DeFi protocols, never holding more than 35% in any single position.',
  parameters: [
    { label: 'Min blended APY', key: 'minApy', default: '12%' },
    { label: 'Max single position', key: 'maxPosition', default: '35%' },
    { label: 'Rebalance frequency', key: 'frequency', default: 'Weekly' },
    {
      label: 'Risk profile',
      key: 'risk',
      default: 'Moderate',
      type: 'select',
      options: ['Conservative', 'Moderate', 'Aggressive'],
    },
  ],
  quickActions: [
    'Run a rebalance now',
    'Which position is highest risk?',
    "Generate this week's yield report",
  ],
  intro:
    'Blended APY: 14.3%, above your 12% floor. 5 active positions across Ethereum, Optimism, Arbitrum. 2 suggested rebalances would add +1.6%.',
  hasYieldPanel: true,
  positions: yieldPositions,
};
