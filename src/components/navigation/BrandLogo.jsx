import { BRAND_CONFIG } from '@/config/navigation'
import { cn } from '@/lib/cn'

export function BrandLogo({ collapsed = false, className }) {
  return (
    <div className={cn('flex items-center gap-3 select-none', className)}>
      <div
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-primary/40 bg-card-elevated dd-glow-primary"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <defs>
            <linearGradient id="dd-logo-stroke" x1="2" y1="2" x2="22" y2="22">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="url(#dd-logo-stroke)"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <path
            d="M4.5 13.5C7 13.5 8 7.5 10.5 7.5C13 7.5 13.5 16.5 16 16.5C17.5 16.5 18.2 12.8 19.5 11"
            stroke="url(#dd-logo-stroke)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy="11" r="1.6" fill="#38BDF8" />
        </svg>
      </div>

      {!collapsed && (
        <div className="min-w-0 leading-tight">
          <div className="flex items-baseline gap-1 font-display text-[15px] font-bold tracking-tight text-fg">
            <span>{BRAND_CONFIG.name}</span>
            <span className="dd-text-gradient font-semibold">{BRAND_CONFIG.suffix}</span>
          </div>
          <p className="text-[11px] text-fg-muted truncate">{BRAND_CONFIG.version}</p>
        </div>
      )}
    </div>
  )
}
