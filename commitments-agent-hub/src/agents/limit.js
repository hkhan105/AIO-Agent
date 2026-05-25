export const limitAgent = {
  id: 'limit',
  name: 'Limit orders',
  icon: 'ti-trending-up',
  color: '#E6F1FB',
  iconColor: '#185FA5',
  badge: 'active',
  description: 'Buy/sell at target price',
  commitment:
    'I commit to buy 0.5 ETH when the price drops to $2,800, and sell when it reaches $3,500.',
  parameters: [
    { label: 'Token', key: 'token', default: 'ETH' },
    { label: 'Buy at', key: 'buyAt', default: '$2,800' },
    { label: 'Sell at', key: 'sellAt', default: '$3,500' },
    { label: 'Amount', key: 'amount', default: '0.5' },
  ],
  quickActions: [
    'Current limit order status',
    'Add a stop-loss at $2,400',
    'Cancel all pending orders',
  ],
  intro:
    'Monitoring ETH at $3,112. Buy trigger at $2,800 is 10% below current price. No action needed.',
};
