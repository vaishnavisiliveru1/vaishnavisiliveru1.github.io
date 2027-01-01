import {
  Activity,
  AlertTriangle,
  Database,
  FileBarChart2,
  GitBranch,
  LayoutDashboard,
  Settings,
} from 'lucide-react'

export const BRAND_CONFIG = {
  name: 'DataDrift',
  suffix: 'Observatory',
  tagline: 'AI-Powered Public Dataset Monitoring & Drift Detection',
  version: 'v1.0.0 Preview',
}

export const LANDING_NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
]

/**
 * Centralized sidebar navigation driving AppLayout & React Router.
 */
export const NAVIGATION_SECTIONS = [
  {
    id: 'observatory',
    label: 'Observatory',
    items: [
      {
        id: 'overview',
        label: 'Overview',
        path: '/dashboard',
        icon: LayoutDashboard,
        description: 'Executive monitoring summary of tracked public datasets.',
      },
      {
        id: 'datasets',
        label: 'Dataset Explorer',
        path: '/datasets',
        icon: Database,
        description: 'Discover, filter, inspect schemas, and preview CSV uploads.',
      },
      {
        id: 'drift',
        label: 'Drift Detection',
        path: '/drift-analysis',
        icon: Activity,
        badge: 'Core',
        badgeVariant: 'primary',
        description: 'Compare reference vs current distributions and statistical shifts.',
      },
      {
        id: 'features',
        label: 'Feature Analysis',
        path: '/feature-analysis',
        icon: GitBranch,
        description: 'Inspect histograms, correlations, drift impact, and summary stats.',
      },
      {
        id: 'anomalies',
        label: 'Anomaly Monitor',
        path: '/anomalies',
        icon: AlertTriangle,
        dynamicBadge: 'activeAnomalies',
        badgeVariant: 'critical',
        description: 'Triage, review, and resolve detected dataset anomalies.',
      },
    ],
  },
  {
    id: 'workspace',
    label: 'Workspace',
    items: [
      {
        id: 'reports',
        label: 'Reports',
        path: '/reports',
        icon: FileBarChart2,
        description: 'Generate, preview, and export drift & health reports to PDF.',
      },
      {
        id: 'settings',
        label: 'Settings',
        path: '/settings',
        icon: Settings,
        description: 'Customize appearance, notifications, and monitoring defaults.',
      },
    ],
  },
]

export const ALL_NAV_ITEMS = NAVIGATION_SECTIONS.flatMap((section) => section.items)

export const DATE_RANGE_OPTIONS = [
  { value: '7d', label: 'Last 7 days' },
  { value: '14d', label: 'Last 14 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
]
