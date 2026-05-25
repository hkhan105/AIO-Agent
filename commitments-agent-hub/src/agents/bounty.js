export const bountyAgent = {
  id: 'bounty',
  name: 'Bounties',
  icon: 'ti-trophy',
  color: '#FCEBEB',
  iconColor: '#A32D2D',
  badge: 'new',
  description: 'Pay on proof of completion',
  commitment:
    'I commit to pay 500 USDC to the first wallet that provides a working Solidity audit of my contract, verified by two independent reviewers.',
  parameters: [
    { label: 'Reward', key: 'reward', default: '500 USDC' },
    { label: 'Task', key: 'task', default: 'Solidity audit' },
    { label: 'Verifiers needed', key: 'verifiers', default: '2 reviewers' },
    { label: 'Deadline', key: 'deadline', default: '14 days' },
  ],
  quickActions: [
    'Who has claimed so far?',
    'Increase reward to 750 USDC',
    'Extend deadline by 7 days',
  ],
  intro:
    'Bounty live. 3 wallets have staked intent. 0 verified submissions yet. 11 days remaining.',
};
