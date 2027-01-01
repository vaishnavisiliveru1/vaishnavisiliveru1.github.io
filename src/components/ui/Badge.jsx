import { cn } from '@/lib/cn'

const VARIANT_CLASSES = {
  primary: 'bg-[var(--dd-primary-soft)] text-[#c4b5fd] border-[var(--dd-primary-border)]',
  secondary: 'bg-[var(--dd-secondary-soft)] text-[#7dd3fc] border-[var(--dd-secondary-border)]',
  success: 'bg-[var(--dd-success-soft)] text-[#86efac] border-[var(--dd-success-border)]',
  warning: 'bg-[var(--dd-warning-soft)] text-[#fcd34d] border-[var(--dd-warning-border)]',
  critical: 'bg-[var(--dd-critical-soft)] text-[#fca5a5] border-[var(--dd-critical-border)]',
  neutral: 'bg-white/[0.06] text-fg-secondary border-border-default',
}

const DOT_CLASSES = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  success: 'bg-success',
  warning: 'bg-warning',
  critical: 'bg-critical',
  neutral: 'bg-fg-muted',
}

const SIZE_CLASSES = {
  sm: 'px-2 py-0.5 text-[11px] gap-1.5',
  md: 'px-2.5 py-1 text-xs gap-1.5',
}

export function Badge({
  variant = 'neutral',
  size = 'md',
  dot = false,
  pulse = false,
  icon: Icon,
  className,
  children,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full border whitespace-nowrap tracking-wide',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.neutral,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className,
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
          {pulse && (
            <span
              className={cn(
                'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
                DOT_CLASSES[variant] || DOT_CLASSES.neutral,
              )}
            />
          )}
          <span
            className={cn(
              'relative inline-flex rounded-full h-1.5 w-1.5',
              DOT_CLASSES[variant] || DOT_CLASSES.neutral,
            )}
          />
        </span>
      )}
      {Icon && <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />}
      {children}
    </span>
  )
}
