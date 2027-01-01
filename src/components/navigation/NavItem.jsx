import { motion } from 'motion/react'
import { NavLink } from 'react-router-dom'
import { Badge } from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/cn'

export function NavItem({ item, collapsed = false, onNavigate }) {
  const Icon = item.icon
  const { activeAnomalyCount } = useApp()

  const badgeValue =
    item.dynamicBadge === 'activeAnomalies'
      ? activeAnomalyCount > 0
        ? String(activeAnomalyCount)
        : null
      : item.badge

  return (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center rounded-[var(--dd-radius-md)] text-sm font-medium',
          'transition-colors duration-150 ease-out',
          collapsed ? 'justify-center h-10 w-10 mx-auto' : 'gap-3 px-3 py-2.5',
          isActive
            ? 'text-fg font-semibold'
            : 'text-fg-secondary hover:text-fg hover:bg-[var(--dd-hover-overlay)]',
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span
              layoutId="dd-active-nav-pill"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              className="absolute inset-0 rounded-[var(--dd-radius-md)] dd-bg-brand-soft border border-primary/35 shadow-[0_0_20px_-8px_rgba(139,92,246,0.45)]"
              aria-hidden="true"
            />
          )}

          {Icon && (
            <Icon
              className={cn(
                'relative z-10 h-[18px] w-[18px] shrink-0 transition-colors duration-150',
                isActive ? 'text-secondary' : 'text-fg-muted group-hover:text-fg-secondary',
              )}
              aria-hidden="true"
            />
          )}

          {!collapsed && (
            <>
              <span className="relative z-10 truncate flex-1">{item.label}</span>
              {badgeValue && (
                <Badge
                  size="sm"
                  variant={item.badgeVariant || 'neutral'}
                  className="relative z-10"
                >
                  {badgeValue}
                </Badge>
              )}
            </>
          )}
        </>
      )}
    </NavLink>
  )
}
