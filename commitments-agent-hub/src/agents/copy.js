export const copyAgent = {
  id: 'copy',
  name: 'Copy trading',
  icon: 'ti-copy',
  color: '#EEEDFE',
  iconColor: '#534AB7',
  badge: 'active',
  description: "Mirror a wallet's moves",
  commitment:
    "I commit to mirror 0xAB12...'s trades at 25% size, excluding any memecoins.",
  parameters: [
    { label: 'Wallet to copy', key: 'wallet', default: '0xAB12...feed' },
    { label: 'Copy size', key: 'size', default: '25%' },
    { label: 'Exclude', key: 'exclude', default: 'Memecoins' },
    { label: 'Max per trade', key: 'maxPerTrade', default: '$500' },
  ],
  quickActions: [
    'What did the wallet trade last 24h?',
    'Pause copying',
    'Increase copy size to 40%',
  ],
  intro:
    'Tracking 0xAB12...feed. Last trade: bought $4,200 AAVE 6h ago, mirrored at 25% ($1,050).',
};
