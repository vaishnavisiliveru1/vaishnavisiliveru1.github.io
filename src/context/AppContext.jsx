import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { INITIAL_ANOMALIES } from '@/data/anomalies'
import { INITIAL_DATASETS } from '@/data/datasets'
import { INITIAL_REPORTS } from '@/data/reports'

const STORAGE_KEY = 'dd_observatory_prefs_v1'

const DEFAULT_PREFERENCES = {
  theme: 'dark',
  accent: 'purple',
  displayName: 'Aarav Mehta',
  email: 'aarav.mehta@datadrift.dev',
  role: 'Lead Data Observability Analyst',
  notifications: {
    criticalAlerts: true,
    driftWarnings: true,
    datasetUpdates: true,
  },
  defaultDateRange: '7d',
  defaultDashboardView: 'grid',
  chartAnimations: true,
}

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Critical drift on Global Hospital Readmissions',
    description: 'Simulated PSI reached 0.27 on patient_age.',
    time: '12m ago',
    severity: 'critical',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Polarity shift in Public Discourse Sentiment',
    description: 'Negative sentiment spike detected over last 6h.',
    time: '38m ago',
    severity: 'warning',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Air Quality Telemetry baseline verified',
    description: 'All 19 features healthy after backfill.',
    time: '2h ago',
    severity: 'success',
    read: true,
  },
]

function loadPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PREFERENCES
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_PREFERENCES,
      ...parsed,
      notifications: {
        ...DEFAULT_PREFERENCES.notifications,
        ...(parsed.notifications || {}),
      },
    }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [preferences, setPreferences] = useState(loadPreferences)
  const [datasets, setDatasets] = useState(INITIAL_DATASETS)
  const [anomalies, setAnomalies] = useState(INITIAL_ANOMALIES)
  const [reports, setReports] = useState(INITIAL_REPORTS)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const [globalSearch, setGlobalSearch] = useState('')
  const [selectedDatasetId, setSelectedDatasetId] = useState(INITIAL_DATASETS[0].id)
  const [dateRange, setDateRange] = useState(() => loadPreferences().defaultDateRange || '7d')
  const [toasts, setToasts] = useState([])

  // Apply theme & accent attributes directly to <html> for live CSS token switching
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', preferences.theme)
    root.setAttribute('data-accent', preferences.accent)
    root.classList.toggle('dark', preferences.theme === 'dark')

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
    } catch {
      // Ignore storage quota issues
    }
  }, [preferences])

  const notify = useCallback((message, variant = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev, { id, message, variant }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const updatePreferences = useCallback((patch) => {
    setPreferences((prev) => ({
      ...prev,
      ...patch,
      notifications: patch.notifications
        ? { ...prev.notifications, ...patch.notifications }
        : prev.notifications,
    }))
  }, [])

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES)
    setDateRange(DEFAULT_PREFERENCES.defaultDateRange)
    notify('Preferences reset to defaults.', 'success')
  }, [notify])

  const toggleTheme = useCallback(() => {
    setPreferences((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }))
  }, [])

  const addDataset = useCallback(
    (newDataset) => {
      setDatasets((prev) => [newDataset, ...prev])
      setSelectedDatasetId(newDataset.id)
      notify(`Added "${newDataset.name}" to local preview catalog.`, 'success')
    },
    [notify],
  )

  const updateAnomalyStatus = useCallback(
    (id, status) => {
      setAnomalies((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)))
      notify(`Anomaly ${id} marked as ${status}.`, status === 'Resolved' ? 'success' : 'info')
    },
    [notify],
  )

  const createReport = useCallback(
    (report) => {
      setReports((prev) => [report, ...prev])
      notify(`Generated simulated report "${report.title}".`, 'success')
    },
    [notify],
  )

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    notify('All notifications marked as read.', 'info')
  }, [notify])

  const activeAnomalyCount = useMemo(
    () => anomalies.filter((a) => a.status !== 'Resolved').length,
    [anomalies],
  )

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  )

  const value = useMemo(
    () => ({
      preferences,
      updatePreferences,
      resetPreferences,
      toggleTheme,
      datasets,
      addDataset,
      anomalies,
      updateAnomalyStatus,
      activeAnomalyCount,
      reports,
      createReport,
      notifications,
      unreadNotificationsCount,
      markNotificationRead,
      markAllNotificationsRead,
      globalSearch,
      setGlobalSearch,
      selectedDatasetId,
      setSelectedDatasetId,
      dateRange,
      setDateRange,
      toasts,
      notify,
      dismissToast,
    }),
    [
      preferences,
      updatePreferences,
      resetPreferences,
      toggleTheme,
      datasets,
      addDataset,
      anomalies,
      updateAnomalyStatus,
      activeAnomalyCount,
      reports,
      createReport,
      notifications,
      unreadNotificationsCount,
      markNotificationRead,
      markAllNotificationsRead,
      globalSearch,
      selectedDatasetId,
      dateRange,
      toasts,
      notify,
      dismissToast,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
