import { useId } from 'react'
import { cn } from '@/lib/cn'

export function Input({
  label,
  helperText,
  error,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  rightSlot,
  id,
  className,
  containerClassName,
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const messageId = `${inputId}-message`

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-xs font-medium text-fg-secondary tracking-wide">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {LeftIcon && (
          <LeftIcon
            className="h-4 w-4 text-fg-muted absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
        )}

        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? messageId : undefined}
          className={cn(
            'w-full h-10 rounded-[var(--dd-radius-md)] bg-input text-sm text-fg placeholder:text-fg-muted',
            'border border-border-default transition-all duration-150 ease-out',
            'hover:border-border-strong focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            LeftIcon ? 'pl-9' : 'pl-3.5',
            RightIcon || rightSlot ? 'pr-10' : 'pr-3.5',
            error && 'border-critical/60 focus:border-critical focus:ring-critical/20',
            className,
          )}
          {...props}
        />

        {rightSlot ? (
          <div className="absolute right-2.5 flex items-center">{rightSlot}</div>
        ) : (
          RightIcon && (
            <RightIcon
              className="h-4 w-4 text-fg-muted absolute right-3 pointer-events-none"
              aria-hidden="true"
            />
          )
        )}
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

export function Textarea({
  label,
  helperText,
  error,
  id,
  rows = 3,
  className,
  containerClassName,
  ...props
}) {
  const generatedId = useId()
  const textareaId = id || generatedId
  const messageId = `${textareaId}-message`

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', containerClassName)}>
      {label && (
        <label htmlFor={textareaId} className="text-xs font-medium text-fg-secondary tracking-wide">
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? messageId : undefined}
        className={cn(
          'w-full px-3.5 py-2.5 rounded-[var(--dd-radius-md)] bg-input text-sm text-fg placeholder:text-fg-muted',
          'border border-border-default transition-all duration-150 ease-out resize-y',
          'hover:border-border-strong focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error && 'border-critical/60 focus:border-critical focus:ring-critical/20',
          className,
        )}
        {...props}
      />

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
