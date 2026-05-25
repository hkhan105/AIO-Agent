export const dcaAgent = {
  id: 'dca',
  name: 'DCA',
  icon: 'ti-repeat',
  color: '#FAEEDA',
  iconColor: '#854F0B',
  badge: 'active',
  description: 'Recurring scheduled buys',
  commitment:
    'I commit to buy $200 of BTC every Monday at 9am UTC, regardless of price.',
  parameters: [
    { label: 'Token', key: 'token', default: 'BTC' },
    { label: 'Amount', key: 'amount', default: '$200' },
    { label: 'Frequency', key: 'frequency', default: 'Weekly' },
    { label: 'Next run', key: 'nextRun', default: 'Mon 9:00 UTC' },
  ],
  quickActions: [
    'Show DCA vs lump sum',
    'Skip next week',
    'Increase to $300/week',
  ],
  intro:
    'Next BTC buy: Monday 9:00 UTC. Avg entry across 14 buys: $61,420. Current BTC: $67,880 (+10.5%).',
};
