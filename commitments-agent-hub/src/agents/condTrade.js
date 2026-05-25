export const condTradeAgent = {
  id: 'condtrade',
  name: 'Conditional trades',
  icon: 'ti-git-branch',
  color: '#FBEAF0',
  iconColor: '#993556',
  badge: 'idle',
  description: 'If-this-then-trade logic',
  commitment:
    'I commit to sell 30% of my ETH if BTC drops more than 15% in 24h, and buy back if it recovers above the drop level.',
  parameters: [
    { label: 'Trigger asset', key: 'triggerAsset', default: 'BTC' },
    { label: 'Trigger condition', key: 'condition', default: 'Drop > 15% / 24h' },
    { label: 'Action', key: 'action', default: 'Sell 30% ETH' },
    { label: 'Recovery action', key: 'recovery', default: 'Buy back ETH' },
  ],
  quickActions: [
    'BTC 24h change right now',
    'Add RSI < 30 condition',
    'Historical trigger events',
  ],
  intro:
    'BTC 24h change: -2.1%. Well within safe range. Watching. Recovery condition inactive.',
};
