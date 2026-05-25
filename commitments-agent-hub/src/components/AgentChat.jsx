import { useState, useEffect, useRef } from 'react';
import { callAgent } from '../lib/anthropic.js';
import { buildSystemPrompt } from '../lib/prompts.js';

export function AgentChat({ agent }) {
  const [messages, setMessages] = useState([{ role: 'agent', text: agent.intro }]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const logRef = useRef(null);

  useEffect(() => {
    setMessages([{ role: 'agent', text: agent.intro }]);
  }, [agent.id, agent.intro]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages]);

  async function send(text) {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setThinking(true);
    try {
      const reply = await callAgent({
        systemPrompt: buildSystemPrompt(agent),
        userMessage: text,
      });
      setMessages((prev) => [...prev, { role: 'agent', text: reply }]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: 'agent', text: `Error: ${e.message}` },
      ]);
    } finally {
      setThinking(false);
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter') send(input);
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={logRef}
        className="flex flex-col gap-2 min-h-[80px] max-h-[300px] overflow-y-auto"
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[90%] text-sm leading-relaxed px-3 py-2 rounded-md ${
              m.role === 'user'
                ? 'bg-accent-blue text-white self-end'
                : 'bg-bg-tertiary text-white self-start'
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      {thinking && (
        <div className="text-xs text-white/40 flex items-center gap-1.5">
          <span className="spinner inline-block w-2.5 h-2.5 border-[1.5px] border-border-default border-t-white/60 rounded-full" />
          Agent thinking...
        </div>
      )}

      <div className="flex gap-2">
        <input
          type="text"
          placeholder={`Ask the ${agent.name} agent...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          className="flex-1 text-sm px-3 py-2 rounded-md border border-border-default bg-bg-tertiary"
        />
        <button
          onClick={() => send(input)}
          className="px-3 py-2 rounded-md border border-border-default hover:bg-bg-tertiary transition-colors"
          aria-label="Send"
        >
          <i className="ti ti-send" />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-1">
        {agent.quickActions.map((q) => (
          <button
            key={q}
            onClick={() => send(q)}
            className="text-[11px] px-2.5 py-1 rounded-md border border-border-default text-white/60 hover:bg-bg-tertiary hover:text-white transition-colors"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
