// Validates each agent definition against the contract consumed by the UI
// (AgentCard.jsx, AgentDetail.jsx) and scores it on a few efficiency axes.
import { agents } from '../src/agents/index.js';

const VALID_BADGES = new Set(['active', 'idle', 'new']);
const REQUIRED_FIELDS = [
  'id', 'name', 'icon', 'color', 'iconColor',
  'badge', 'description', 'commitment', 'parameters',
  'quickActions', 'intro',
];

function isHex(s) {
  return typeof s === 'string' && /^#[0-9a-fA-F]{6}$/.test(s);
}

function validate(a) {
  const errors = [];
  const warnings = [];

  for (const f of REQUIRED_FIELDS) {
    if (a[f] === undefined || a[f] === null || a[f] === '') {
      errors.push(`missing required field: ${f}`);
    }
  }

  if (!VALID_BADGES.has(a.badge)) errors.push(`bad badge: ${a.badge}`);
  if (!isHex(a.color)) errors.push(`bad color: ${a.color}`);
  if (!isHex(a.iconColor)) errors.push(`bad iconColor: ${a.iconColor}`);
  if (!a.icon?.startsWith('ti-')) errors.push(`icon should start with ti-: ${a.icon}`);

  if (!Array.isArray(a.parameters) || a.parameters.length === 0) {
    errors.push('parameters must be a non-empty array');
  } else {
    const keys = new Set();
    a.parameters.forEach((p, i) => {
      if (!p.key) errors.push(`parameter[${i}] missing key`);
      if (!p.label) errors.push(`parameter[${i}] missing label`);
      if (p.default === undefined) errors.push(`parameter[${i}] missing default`);
      if (keys.has(p.key)) errors.push(`duplicate parameter key: ${p.key}`);
      keys.add(p.key);
      if (p.type === 'select' && (!p.options || p.options.length < 2)) {
        errors.push(`parameter[${i}] (select) needs >=2 options`);
      }
    });
  }

  if (!Array.isArray(a.quickActions) || a.quickActions.length < 3) {
    warnings.push(`quickActions: only ${a.quickActions?.length ?? 0} (expected >=3)`);
  }

  if (a.commitment && a.commitment.length < 40) {
    warnings.push(`commitment is very short (${a.commitment.length} chars)`);
  }
  if (a.commitment && a.commitment.length > 280) {
    warnings.push(`commitment is long (${a.commitment.length} chars)`);
  }
  if (a.description && a.description.length > 40) {
    warnings.push(`description >40 chars; may wrap awkwardly on card`);
  }

  // Score 0-100
  let score = 100;
  score -= errors.length * 25;
  score -= warnings.length * 5;
  score = Math.max(0, score);

  return { errors, warnings, score };
}

const idSet = new Set();
const duplicateIds = [];

const results = agents.map((a) => {
  if (idSet.has(a.id)) duplicateIds.push(a.id);
  idSet.add(a.id);
  return { agent: a, ...validate(a) };
});

console.log('\n=== AGENT TEST RESULTS ===\n');
console.log(`Total agents: ${agents.length}`);
console.log(`Unique ids:   ${idSet.size}`);
if (duplicateIds.length) console.log(`DUPLICATE IDs: ${duplicateIds.join(', ')}`);

const pad = (s, n) => String(s).padEnd(n);
console.log('\n' + pad('id', 11) + pad('name', 22) + pad('params', 8) + pad('actions', 9) + pad('cmt-chars', 11) + pad('errors', 8) + pad('warns', 7) + 'score');
console.log('-'.repeat(80));
for (const r of results) {
  const a = r.agent;
  console.log(
    pad(a.id, 11) +
    pad(a.name, 22) +
    pad(a.parameters?.length ?? 0, 8) +
    pad(a.quickActions?.length ?? 0, 9) +
    pad(a.commitment?.length ?? 0, 11) +
    pad(r.errors.length, 8) +
    pad(r.warnings.length, 7) +
    r.score
  );
}

console.log('\n=== DETAILS ===\n');
for (const r of results) {
  if (r.errors.length === 0 && r.warnings.length === 0) continue;
  console.log(`[${r.agent.id}]`);
  r.errors.forEach((e) => console.log(`  ERROR:   ${e}`));
  r.warnings.forEach((w) => console.log(`  WARN:    ${w}`));
}

const avg = (results.reduce((s, r) => s + r.score, 0) / results.length).toFixed(1);
const totalErrors = results.reduce((s, r) => s + r.errors.length, 0);
const totalWarns = results.reduce((s, r) => s + r.warnings.length, 0);
console.log(`\nAvg score: ${avg}/100   |   Errors: ${totalErrors}   |   Warnings: ${totalWarns}`);
