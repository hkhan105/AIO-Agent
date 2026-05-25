export const automateAgent = {
  id: 'automate',
  name: 'Account automation',
  icon: 'ti-settings-automation',
  color: '#FAECE7',
  iconColor: '#993C1D',
  badge: 'idle',
  description: 'Rules for your wallet',
  commitment:
    'I commit to auto-compound my Aave rewards every time they exceed $50, and sweep idle USDC above $1,000 into yield.',
  parameters: [
    { label: 'Compound threshold', key: 'compoundThreshold', default: '$50' },
    { label: 'Sweep above', key: 'sweepAbove', default: '$1,000' },
    { label: 'Sweep destination', key: 'sweepDestination', default: 'Aave v3' },
    { label: 'Gas limit', key: 'gasLimit', default: '$5 max' },
  ],
  quickActions: [
    'Last auto-compound time',
    'Alert me if gas > $20',
    'Disable idle sweep',
  ],
  intro:
    'No automation triggered today. Aave rewards at $31, $19 from threshold. USDC balance: $620, below sweep floor.',
};
