import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/cn'

const VARIANT_CLASSES = {
  primary: 'dd-gradient-btn text-white border border-transparent',
  secondary:
    'bg-card-elevated text-fg border border-border-default hover:border-secondary/50 hover:bg-card-hover hover:shadow-[var(--dd-glow-secondary)]',
  outline:
    'bg-transparent text-fg border border-border-default hover:border-primary/50 hover:bg-primary/10 hover:text-white',
  ghost: 'bg-transparent text-fg-secondary border border-transparent hover:bg-white/5 hover:text-fg',
  danger:
    'bg-critical/15 text-critical border border-critical/35 hover:bg-critical/25 hover:border-critical/55 hover:shadow-[var(--dd-glow-critical)]',
}

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-[var(--dd-radius-sm)]',
  md: 'h-10 px-4 text-sm gap-2 rounded-[var(--dd-radius-md)]',
  lg: 'h-11 px-5 text-sm gap-2.5 rounded-[var(--dd-radius-md)]',
  icon: 'h-9 w-9 p-0 rounded-[var(--dd-radius-md)]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  fullWidth = false,
  className,
  children,
  ...props
}) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center font-medium whitespace-nowrap cursor-pointer',
        'transition-all duration-150 ease-out active:scale-[0.98]',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        LeftIcon && <LeftIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {children}
      {!loading && RightIcon && <RightIcon className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </button>
  )
}
