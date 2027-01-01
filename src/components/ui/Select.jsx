import { ChevronDown } from 'lucide-react'
import { useId } from 'react'
import { cn } from '@/lib/cn'

export function Select({
  label,
  helperText,
  error,
  options = [],
  id,
  className,
  containerClassName,
  children,
  ...props
}) {
  const generatedId = useId()
  const selectId = id || generatedId
  const messageId = `${selectId}-message`

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', containerClassName)}>
      {label && (
        <label htmlFor={selectId} className="text-xs font-medium text-fg-secondary tracking-wide">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? messageId : undefined}
          className={cn(
            'w-full h-10 pl-3.5 pr-9 appearance-none rounded-[var(--dd-radius-md)] bg-input text-sm text-fg',
            'border border-border-default transition-all duration-150 ease-out cursor-pointer',
            'hover:border-border-strong focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-critical/60 focus:border-critical focus:ring-critical/20',
            className,
          )}
          {...props}
        >
          {options.length > 0
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-sidebar text-fg">
                  {opt.label}
                </option>
              ))
            : children}
        </select>
        <ChevronDown
          className="h-4 w-4 text-fg-muted absolute right-3 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {(error || helperText) && (
        <p
          id={messageId}
          className={cn('text-xs leading-normal', error ? 'text-critical' : 'text-fg-muted')}
        >
          {error || helperText}
        </p>
      )}
    </div>
  )
}
