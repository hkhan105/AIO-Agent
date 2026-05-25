export function ParameterEditor({ parameters, values, onChange }) {
  function update(key, value) {
    onChange({ ...values, [key]: value });
  }

  return (
    <div>
      <div className="text-[11px] text-white/40 uppercase tracking-wider mb-2">
        Parameters
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {parameters.map((p) => (
          <div key={p.key} className="flex flex-col gap-1">
            <label
              htmlFor={p.key}
              className="text-[11px] text-white/40 uppercase tracking-wider"
            >
              {p.label}
            </label>
            {p.type === 'select' ? (
              <select
                id={p.key}
                value={values[p.key]}
                onChange={(e) => update(p.key, e.target.value)}
                className="text-sm px-3 py-2 rounded-md border border-border-default bg-bg-tertiary text-white"
              >
                {p.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={p.key}
                type="text"
                value={values[p.key]}
                onChange={(e) => update(p.key, e.target.value)}
                className="text-sm px-3 py-2 rounded-md border border-border-default bg-bg-tertiary text-white"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
