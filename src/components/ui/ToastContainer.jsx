import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useApp } from '@/context/AppContext'

const ICONS = {
  success: { icon: CheckCircle2, color: 'text-success', border: 'border-success/35' },
  error: { icon: AlertCircle, color: 'text-critical', border: 'border-critical/35' },
  info: { icon: Info, color: 'text-secondary', border: 'border-secondary/35' },
}

export function ToastContainer() {
  const { toasts, dismissToast } = useApp()

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[var(--dd-z-toast)] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const meta = ICONS[toast.variant] || ICONS.info
          const Icon = meta.icon
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto dd-glass-card bg-card ${meta.border} shadow-elevated rounded-[var(--dd-radius-md)] px-4 py-3 flex items-center gap-3`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${meta.color}`} aria-hidden="true" />
              <p className="text-xs sm:text-sm text-fg flex-1 leading-snug">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-fg-muted hover:text-fg cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
