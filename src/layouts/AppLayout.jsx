import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Sidebar, Topbar } from '@/components/navigation'
import { useMediaQuery } from '@/hooks/useMediaQuery'

export function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const location = useLocation()

  const desktopMarginLeft = isDesktop
    ? sidebarCollapsed
      ? 'var(--dd-sidebar-collapsed)'
      : 'var(--dd-sidebar-width)'
    : '0px'

  return (
    <div className="min-h-screen w-full relative flex">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div
        style={{ marginLeft: desktopMarginLeft }}
        className="flex min-w-0 flex-1 flex-col transition-[margin-left] duration-200 ease-out"
      >
        <Topbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="border-t border-border-subtle px-4 sm:px-6 lg:px-8 py-4 mt-auto">
          <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-fg-muted">
            <span>DataDrift Observatory — AI-Powered Public Dataset Monitoring Platform</span>
            <span className="font-mono">Simulated Frontend Demo · Ready for FastAPI</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
