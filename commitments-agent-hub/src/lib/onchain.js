export async function getPositions() {
  return [
    { protocol: 'Aave v3', chain: 'Ethereum', asset: 'USDC', amount: 16884, apy: 8.2 },
    { protocol: 'Curve 3pool', chain: 'Ethereum', asset: 'USDC/USDT/DAI', amount: 9648, apy: 6.1 },
    { protocol: 'Pendle PT-stETH', chain: 'Ethereum', asset: 'stETH', amount: 7236, apy: 11.4 },
    { protocol: 'Velodrome', chain: 'Optimism', asset: 'OP/USDC', amount: 8683, apy: 22.7 },
    { protocol: 'Radiant', chain: 'Arbitrum', asset: 'ETH', amount: 5789, apy: 19.3 },
  ];
}

export async function getTokenPrice(symbol) {
  const prices = {
    ETH: 3112,
    BTC: 67880,
    USDC: 1,
    USDT: 1,
    DAI: 1,
  };
  return prices[symbol.toUpperCase()] ?? null;
}

export async function executeRebalance({ from, to, amount }) {
  console.log(`[stub] Rebalancing $${amount} from ${from} to ${to}`);
  return {
    txHash: '0x' + Math.random().toString(16).slice(2).padEnd(64, '0'),
    timestamp: Date.now(),
    status: 'pending',
  };
}

export async function deployCommitment(agent) {
  console.log(`[stub] Deploying ${agent.name} commitment:`, agent.commitment);
  return {
    address: '0x' + Math.random().toString(16).slice(2).padEnd(40, '0'),
    network: 'optimism',
    blockNumber: 0,
  };
}
