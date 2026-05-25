export const condLendAgent = {
  id: 'condlend',
  name: 'Conditional lending',
  icon: 'ti-building-bank',
  color: '#EAF3DE',
  iconColor: '#3B6D11',
  badge: 'idle',
  description: 'Lend/borrow on conditions',
  commitment:
    'I commit to lend USDC on Aave when the supply APY exceeds 8%, and withdraw when it drops below 5%.',
  parameters: [
    { label: 'Asset', key: 'asset', default: 'USDC' },
    { label: 'Lend when APY >', key: 'lendThreshold', default: '8%' },
    { label: 'Withdraw when APY <', key: 'withdrawThreshold', default: '5%' },
    { label: 'Protocol', key: 'protocol', default: 'Aave v3' },
  ],
  quickActions: [
    'Current USDC supply APY',
    'Add Compound as fallback',
    'Alert me before withdrawing',
  ],
  intro:
    'USDC supply APY on Aave: 6.3%. Above withdrawal threshold but below entry threshold. Holding.',
};
