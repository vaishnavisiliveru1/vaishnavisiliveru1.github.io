import { cn } from '@/lib/cn'

export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  as: Heading = 'h2',
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6',
        className,
      )}
    >
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary mb-1.5">
            {eyebrow}
          </p>
        )}
        <Heading
          className={cn(
            'font-bold text-fg leading-tight',
            Heading === 'h1' ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl',
          )}
        >
          {title}
        </Heading>
        {description && (
          <p className="text-sm text-fg-secondary mt-1.5 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  )
}
