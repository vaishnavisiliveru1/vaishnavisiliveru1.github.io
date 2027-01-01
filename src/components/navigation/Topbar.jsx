import {
  Bell,
  Calendar,
  CheckCheck,
  Database,
  Home,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  User,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge, Button, Dropdown, Input } from '@/components/ui'
import { DATE_RANGE_OPTIONS } from '@/config/navigation'
import { useApp } from '@/context/AppContext'

export function Topbar({ onOpenMobileMenu }) {
  const navigate = useNavigate()
  const {
    preferences,
    toggleTheme,
    datasets,
    selectedDatasetId,
    setSelectedDatasetId,
    dateRange,
    setDateRange,
    globalSearch,
    setGlobalSearch,
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp()

  const initials = (preferences.displayName || 'DD')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && globalSearch.trim()) {
      navigate('/datasets')
    }
  }

  return (
    <header className="sticky top-0 z-[var(--dd-z-topbar)] h-[var(--dd-topbar-height)] dd-glass-topbar px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2.5 sm:gap-4">
      {/* Left: Mobile trigger + Global Search */}
      <div className="flex items-center gap-2.5 sm:gap-3 flex-1 min-w-0 max-w-md">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden border border-border-default shrink-0"
        >
          <Menu className="h-4 w-4" />
        </Button>

        <div className="flex-1 min-w-0">
          <Input
            id="topbar-global-search"
            type="search"
            placeholder="Search datasets (press Enter)..."
            leftIcon={Search}
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            className="h-9 text-xs bg-card/80"
          />
        </div>
      </div>

      {/* Right: Selectors + Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        {/* Dataset selector */}
        <div className="hidden xl:flex items-center gap-2 rounded-[var(--dd-radius-md)] border border-border-default bg-card/80 px-2.5 h-9">
          <Database className="h-3.5 w-3.5 text-secondary shrink-0" aria-hidden="true" />
          <select
            aria-label="Active dataset selector"
            value={selectedDatasetId}
            onChange={(e) => setSelectedDatasetId(e.target.value)}
            className="bg-transparent text-xs font-medium text-fg focus:outline-none cursor-pointer max-w-[180px] truncate"
          >
            {datasets.map((ds) => (
              <option key={ds.id} value={ds.id} className="bg-sidebar text-fg">
                {ds.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date range selector */}
        <div className="hidden md:flex items-center gap-1.5 rounded-[var(--dd-radius-md)] border border-border-default bg-card/80 px-2.5 h-9">
          <Calendar className="h-3.5 w-3.5 text-fg-muted shrink-0" aria-hidden="true" />
          <select
            aria-label="Date range selector"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-transparent text-xs font-medium text-fg focus:outline-none cursor-pointer"
          >
            {DATE_RANGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-sidebar text-fg">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label={`Switch to ${preferences.theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${preferences.theme === 'dark' ? 'light' : 'dark'} mode`}
          className="border border-border-subtle hover:border-border-default"
        >
          {preferences.theme === 'dark' ? (
            <Sun className="h-4 w-4 text-warning" />
          ) : (
            <Moon className="h-4 w-4 text-primary" />
          )}
        </Button>

        {/* Notifications dropdown */}
        <Dropdown
          className="w-[320px] max-w-[90vw]"
          trigger={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open notifications"
              className="relative border border-border-subtle hover:border-border-default"
            >
              <Bell className="h-4 w-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-critical px-1 text-[10px] font-bold text-white shadow">
                  {unreadNotificationsCount}
                </span>
              )}
            </Button>
          }
        >
          {(close) => (
            <div>
              <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-fg">Notifications</span>
                  <Badge size="sm" variant="neutral">
                    {unreadNotificationsCount} new
                  </Badge>
                </div>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-secondary hover:underline cursor-pointer"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark all
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-border-subtle">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      markNotificationRead(n.id)
                      close()
                      navigate('/anomalies')
                    }}
                    className={`w-full text-left px-4 py-3 hover:bg-[var(--dd-hover-overlay)] transition-colors cursor-pointer ${
                      n.read ? 'opacity-65' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-fg leading-snug">{n.title}</p>
                      {!n.read && (
                        <span className="h-2 w-2 rounded-full bg-secondary shrink-0 mt-1" />
                      )}
                    </div>
                    <p className="text-[11px] text-fg-secondary mt-1">{n.description}</p>
                    <p className="text-[10px] text-fg-muted mt-1">{n.time}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Dropdown>

        {/* User profile dropdown */}
        <Dropdown
          className="w-60"
          trigger={
            <button
              type="button"
              aria-label="Open user profile menu"
              className="flex items-center gap-2 rounded-full border border-border-default bg-card/80 p-1 pr-2.5 hover:border-primary/45 transition-colors cursor-pointer"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full dd-bg-brand text-[11px] font-bold text-white shadow-sm">
                {initials}
              </span>
              <span className="hidden sm:inline text-xs font-medium text-fg max-w-[110px] truncate">
                {preferences.displayName}
              </span>
            </button>
          }
        >
          {(close) => (
            <div className="p-1.5">
              <div className="px-3 py-2.5 border-b border-border-subtle mb-1">
                <p className="text-sm font-semibold text-fg truncate">{preferences.displayName}</p>
                <p className="text-[11px] text-fg-muted truncate">{preferences.email}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  close()
                  navigate('/settings')
                }}
                className="flex w-full items-center gap-2.5 rounded-[var(--dd-radius-sm)] px-3 py-2 text-xs text-fg-secondary hover:bg-[var(--dd-hover-overlay)] hover:text-fg cursor-pointer"
              >
                <User className="h-3.5 w-3.5" />
                Profile & Preferences
              </button>
              <button
                type="button"
                onClick={() => {
                  close()
                  navigate('/settings')
                }}
                className="flex w-full items-center gap-2.5 rounded-[var(--dd-radius-sm)] px-3 py-2 text-xs text-fg-secondary hover:bg-[var(--dd-hover-overlay)] hover:text-fg cursor-pointer"
              >
                <Settings className="h-3.5 w-3.5" />
                Monitoring Settings
              </button>
              <button
                type="button"
                onClick={() => {
                  close()
                  navigate('/')
                }}
                className="flex w-full items-center gap-2.5 rounded-[var(--dd-radius-sm)] px-3 py-2 text-xs text-fg-secondary hover:bg-[var(--dd-hover-overlay)] hover:text-fg cursor-pointer"
              >
                <Home className="h-3.5 w-3.5" />
                Back to Landing Page
              </button>
            </div>
          )}
        </Dropdown>
      </div>
    </header>
  )
}
