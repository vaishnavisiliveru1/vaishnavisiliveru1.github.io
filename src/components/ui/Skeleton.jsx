import { Info } from 'lucide-react'
import { cn } from '@/lib/cn'

export function Skeleton({ className }) {
  return <div className={cn('dd-skeleton rounded-[var(--dd-radius-md)]', className)} aria-hidden="true" />
}

export function SimulatedNotice({
  text = 'Simulated Demo Data — Illustrative outputs only. No backend APIs or statistical ML models are connected.',
  className,
}) {
  return (
    <div
      className={cn(
        'flex items-start sm:items-center gap-2.5 rounded-[var(--dd-radius-md)] border border-secondary/25 bg-[var(--dd-secondary-soft)] px-3.5 py-2.5 text-xs text-fg-secondary',
        className,
      )}
    >
      <Info className="h-4 w-4 text-secondary shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
      <span>{text}</span>
    </div>
  )
}
