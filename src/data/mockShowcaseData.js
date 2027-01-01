/**
 * Lightweight static sample data used ONLY to verify Recharts integration
 * and demonstrate the design tokens inside the Foundation Showcase.
 * No backend APIs or ML models are wired yet.
 */

export const COLOR_TOKENS = [
  { name: 'Background', cssVar: '--dd-bg', hex: '#080B16', role: 'App canvas' },
  { name: 'Sidebar', cssVar: '--dd-sidebar', hex: '#101629', role: 'Navigation rail' },
  { name: 'Card', cssVar: '--dd-card', hex: '#151D32', role: 'Surface containers' },
  { name: 'Primary', cssVar: '--dd-primary', hex: '#8B5CF6', role: 'Brand & focus actions' },
  { name: 'Secondary', cssVar: '--dd-secondary', hex: '#38BDF8', role: 'Telemetry & accents' },
  { name: 'Success', cssVar: '--dd-success', hex: '#22C55E', role: 'Healthy datasets' },
  { name: 'Warning', cssVar: '--dd-warning', hex: '#F59E0B', role: 'Moderate drift' },
  { name: 'Critical', cssVar: '--dd-critical', hex: '#EF4444', role: 'Severe anomalies' },
]

export const SAMPLE_DRIFT_SERIES = [
  { day: 'Mon', psi: 0.08, threshold: 0.2, schemaHealth: 99 },
  { day: 'Tue', psi: 0.11, threshold: 0.2, schemaHealth: 98 },
  { day: 'Wed', psi: 0.15, threshold: 0.2, schemaHealth: 96 },
  { day: 'Thu', psi: 0.22, threshold: 0.2, schemaHealth: 92 },
  { day: 'Fri', psi: 0.18, threshold: 0.2, schemaHealth: 95 },
  { day: 'Sat', psi: 0.13, threshold: 0.2, schemaHealth: 97 },
  { day: 'Sun', psi: 0.09, threshold: 0.2, schemaHealth: 99 },
]

export const SAMPLE_METRICS = [
  {
    label: 'Primary Gradient',
    value: '135°',
    helper: '#8B5CF6 → #38BDF8',
    status: 'primary',
  },
  {
    label: 'Surface Blur',
    value: '16px',
    helper: 'Glassmorphism layer',
    status: 'secondary',
  },
  {
    label: 'Healthy Baseline',
    value: '99.2%',
    helper: 'Sample token preview',
    status: 'success',
  },
  {
    label: 'Alert Threshold',
    value: '0.20',
    helper: 'Mock PSI marker',
    status: 'warning',
  },
]
