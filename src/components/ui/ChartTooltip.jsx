/**
 * Shared dark glassmorphic tooltip for Recharts visualizations.
 */
export function ChartTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null

  return (
    <div className="dd-glass-card rounded-[var(--dd-radius-md)] px-3.5 py-2.5 border-border-default shadow-elevated min-w-[148px]">
      {label && (
        <p className="text-[11px] font-semibold uppercase tracking-wider text-fg-muted mb-1.5">
          {label}
        </p>
      )}
      <div className="flex flex-col gap-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4 text-xs">
            <span className="flex items-center gap-2 text-fg-secondary">
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: entry.color }}
                aria-hidden="true"
              />
              {entry.name}
            </span>
            <span className="font-mono font-semibold text-fg dd-font-tabular">
              {formatter ? formatter(entry.value, entry.name) : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
