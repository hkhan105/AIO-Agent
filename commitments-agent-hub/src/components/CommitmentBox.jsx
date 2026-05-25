export function CommitmentBox({ text }) {
  return (
    <div>
      <div className="text-[11px] font-medium text-accent-blue uppercase tracking-wider mb-2">
        Commitment
      </div>
      <div className="bg-bg-tertiary px-4 py-3 text-sm leading-relaxed border-l-2 border-accent-blue">
        {text}
      </div>
    </div>
  );
}
