import { cn } from '@/lib/cn'

const VARIANT_CLASSES = {
  glass: 'dd-glass-card',
  solid: 'dd-surface-solid',
  elevated: 'dd-glass-card bg-card-elevated/80 border-border-default shadow-elevated',
  subtle: 'bg-white/[0.025] border border-border-subtle',
}

const GLOW_CLASSES = {
  none: '',
  primary: 'dd-glow-primary border-primary/30',
  secondary: 'dd-glow-secondary border-secondary/30',
  success: 'dd-glow-success border-success/30',
  critical: 'dd-glow-critical border-critical/30',
}

export function Card({
  variant = 'glass',
  glow = 'none',
  interactive = false,
  padding = 'md',
  className,
  children,
  ...props
}) {
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-7',
  }

  return (
    <div
      className={cn(
        'relative rounded-[var(--dd-radius-lg)] overflow-hidden',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.glass,
        GLOW_CLASSES[glow] || GLOW_CLASSES.none,
        interactive && 'dd-card-interactive',
        paddingClasses[padding] ?? paddingClasses.md,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('flex items-start justify-between gap-4 mb-4', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ...props }) {
  return (
    <h3 className={cn('text-base font-semibold text-fg leading-snug', className)} {...props}>
      {children}
    </h3>
  )
}

export function CardDescription({ className, children, ...props }) {
  return (
    <p className={cn('text-sm text-fg-secondary leading-relaxed mt-1', className)} {...props}>
      {children}
    </p>
  )
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('min-w-0', className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 pt-4 mt-5 border-t border-border-subtle',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
