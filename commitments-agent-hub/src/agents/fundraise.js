export const fundraiseAgent = {
  id: 'fundraise',
  name: 'Fundraising',
  icon: 'ti-coin',
  color: '#E6F1FB',
  iconColor: '#0C447C',
  badge: 'new',
  description: 'Onchain crowdfunding',
  commitment:
    'I commit to raise 10 ETH for my project by June 30. If the goal is not met, all contributions are automatically refunded.',
  parameters: [
    { label: 'Goal', key: 'goal', default: '10 ETH' },
    { label: 'Deadline', key: 'deadline', default: 'June 30' },
    {
      label: 'Refund if missed',
      key: 'refund',
      default: 'Yes',
      type: 'select',
      options: ['Yes', 'No'],
    },
    { label: 'Min contribution', key: 'minContribution', default: '0.01 ETH' },
  ],
  quickActions: [
    'How much raised so far?',
    'Add stretch goal at 15 ETH',
    'Send update to contributors',
  ],
  intro:
    'Fundraise active. Raised: 3.4 ETH of 10 ETH goal (34%). 18 contributors. 36 days remaining. On track.',
};
