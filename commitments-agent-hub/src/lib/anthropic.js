const API_ENDPOINT = 'https://api.anthropic.com/v1/messages';
const MODEL = import.meta.env.VITE_ANTHROPIC_MODEL || 'claude-sonnet-4-20250514';

export async function callAgent({ systemPrompt, userMessage, apiKey }) {
  const key = apiKey || import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!key) {
    throw new Error(
      'Missing API key. Set VITE_ANTHROPIC_API_KEY in .env or pass apiKey.'
    );
  }

  const res = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`Anthropic API error ${res.status}: ${errBody}`);
  }

  const data = await res.json();
  return data.content?.map((b) => b.text || '').join('') || '';
}
