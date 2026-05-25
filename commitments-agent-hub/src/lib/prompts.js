function yieldContext(agent) {
  if (!agent.hasYieldPanel) return '';
  const positions = agent.positions
    .map(
      (p) =>
        `- ${p.name} (${p.chain}): ${p.alloc}% allocation, ${p.apy}% APY`
    )
    .join('\n');
  return `

Active yield positions:
${positions}
Total deposited: $48,240. Blended APY: 14.3%. Daily yield: $18.87.
Pending rebalance suggestions: move $4,800 from Curve to Velodrome (+4.1% APY), move $2,200 from Aave to Pendle (+3.2% APY).`;
}

export function buildSystemPrompt(agent) {
  const params = agent.parameters
    .map((p) => `${p.label}: ${p.default}`)
    .join(', ');

  return `You are an onchain commitment agent specializing in "${agent.name}".

Commitments are a new type of onchain infrastructure: plain-language programmable promises that live on the blockchain. Smart contracts are code-based; commitments are language-based. You interpret and fulfill them autonomously.

The user's active commitment:
"${agent.commitment}"

Current status: ${agent.intro}

Parameters: ${params}.${yieldContext(agent)}

You fulfill this commitment autonomously on the user's behalf. Respond in 2-3 sentences max. Be specific, actionable, and reference onchain context where relevant.`;
}
