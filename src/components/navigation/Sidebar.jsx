import { ArrowUpRight, PanelLeftClose, PanelLeftOpen, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { NAVIGATION_SECTIONS } from '@/config/navigation'
import { cn } from '@/lib/cn'
import { BrandLogo } from './BrandLogo'
import { NavItem } from './NavItem'

function SidebarContent({ collapsed = false, onToggleCollapse, onCloseMobile, showCloseButton }) {
  return (
    <div className="flex h-full flex-col">
      {/* Brand header links back to landing page */}
      <div
        className={cn(
          'flex h-[var(--dd-topbar-height)] shrink-0 items-center border-b border-border-subtle',
          collapsed ? 'justify-center px-2' : 'justify-between px-4',
        )}
      >
        <Link to="/" onClick={onCloseMobile} className="focus-visible:outline-none">
          <BrandLogo collapsed={collapsed} />
        </Link>

        {showCloseButton && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-[var(--dd-radius-sm)] text-fg-secondary hover:bg-[var(--dd-hover-overlay)] hover:text-fg cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation groups */}
      <nav
        aria-label="Dashboard navigation"
        className={cn('flex-1 overflow-y-auto py-5 space-y-6', collapsed ? 'px-2' : 'px-3')}
      >
        {NAVIGATION_SECTIONS.map((section) => (
          <div key={section.id} className="space-y-1.5">
            {!collapsed && (
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-fg-muted">
                {section.label}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavItem
                  key={item.id}
                  item={item}
                  collapsed={collapsed}
                  onNavigate={onCloseMobile}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer status & controls */}
      <div className={cn('shrink-0 border-t border-border-subtle', collapsed ? 'p-2' : 'p-3')}>
        {!collapsed && (
          <Link
            to="/"
            onClick={onCloseMobile}
            className="mb-3 block rounded-[var(--dd-radius-md)] border border-primary/25 dd-bg-brand-soft p-3 hover:border-primary/45 transition-colors group"
          >
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-fg">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-secondary shrink-0" />
                Landing Showcase
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-fg-muted group-hover:text-secondary transition-colors" />
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-fg-secondary">
              Simulated demo mode — no live backend connected.
            </p>
          </Link>
        )}

        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={cn(
              'flex w-full items-center gap-2.5 rounded-[var(--dd-radius-md)] px-3 py-2 text-xs font-medium',
              'text-fg-secondary hover:bg-[var(--dd-hover-overlay)] hover:text-fg transition-colors cursor-pointer',
              collapsed && 'justify-center px-0',
            )}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4 shrink-0" />
            ) : (
              <>
                <PanelLeftClose className="h-4 w-4 shrink-0" />
                <span>Collapse rail</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  )
}

export function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) {
  return (
    <>
      <aside
        style={{
          width: collapsed ? 'var(--dd-sidebar-collapsed)' : 'var(--dd-sidebar-width)',
        }}
        className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-[var(--dd-z-sidebar)] dd-glass-sidebar flex-col transition-[width] duration-200 ease-out"
      >
        <SidebarContent collapsed={collapsed} onToggleCollapse={onToggleCollapse} />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onCloseMobile}
              aria-hidden="true"
              className="fixed inset-0 z-[var(--dd-z-backdrop)] bg-black/65 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              key="sidebar-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-[var(--dd-z-drawer)] w-[17rem] max-w-[85vw] dd-glass-sidebar lg:hidden"
            >
              <SidebarContent showCloseButton onCloseMobile={onCloseMobile} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
