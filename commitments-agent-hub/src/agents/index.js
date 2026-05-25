import { yieldAgent } from './yield.js';
import { limitAgent } from './limit.js';
import { copyAgent } from './copy.js';
import { dcaAgent } from './dca.js';
import { automateAgent } from './automate.js';
import { condTradeAgent } from './condTrade.js';
import { condLendAgent } from './condLend.js';
import { bountyAgent } from './bounty.js';
import { fundraiseAgent } from './fundraise.js';

export const agents = [
  yieldAgent,
  limitAgent,
  copyAgent,
  dcaAgent,
  automateAgent,
  condTradeAgent,
  condLendAgent,
  bountyAgent,
  fundraiseAgent,
];

export function getAgent(id) {
  return agents.find((a) => a.id === id);
}
