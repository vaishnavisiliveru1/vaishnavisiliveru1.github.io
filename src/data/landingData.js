import {
  Activity,
  BarChart3,
  BellRing,
  Cpu,
  Database,
  FileText,
  Layers,
  Radar,
  Sparkles,
  UploadCloud,
} from 'lucide-react'

export const LANDING_FEATURES = [
  {
    icon: Database,
    title: 'Dataset Monitoring',
    description:
      'Continuously track freshness, record volume, schema evolution, and missing-value ratios across public open-data feeds.',
    accent: 'primary',
  },
  {
    icon: Activity,
    title: 'Data Drift Detection',
    description:
      'Visualize distribution shifts with simulated KS, PSI, and Jensen-Shannon divergence comparisons before silent regressions spread.',
    accent: 'secondary',
  },
  {
    icon: Radar,
    title: 'Anomaly Detection',
    description:
      'Surface sudden spikes, categorical flips, and outlier regimes with severity triage and guided investigation workflows.',
    accent: 'critical',
  },
  {
    icon: BarChart3,
    title: 'Feature Analysis',
    description:
      'Drill into numerical histograms, categorical ratios, correlation heatmaps, and drift impact versus predictive importance.',
    accent: 'success',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Insights',
    description:
      'Translate noisy statistical signals into clear, human-readable explanations and prioritized engineering recommendations.',
    accent: 'primary',
  },
  {
    icon: FileText,
    title: 'Automated Reporting',
    description:
      'Generate structured dataset health and drift audits complete with embedded charts and one-click vector PDF export.',
    accent: 'secondary',
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    icon: UploadCloud,
    title: 'Connect Dataset',
    description: 'Register public feeds or preview local CSV snapshots directly in the browser.',
  },
  {
    step: '02',
    icon: Layers,
    title: 'Analyse Data',
    description: 'Profile column types, missingness, baselines, and feature correlations automatically.',
  },
  {
    step: '03',
    icon: Cpu,
    title: 'Detect Drift',
    description: 'Compare reference and current windows to surface low, moderate, or high shifts.',
  },
  {
    step: '04',
    icon: BellRing,
    title: 'Generate Insights',
    description: 'Triage anomalies, review plain-language explanations, and export shareable PDF reports.',
  },
]

export const LANDING_STATS = [
  { value: 128, suffix: '+', label: 'Public Datasets Profiled', helper: 'Illustrative demo scale' },
  { value: 42, suffix: 'M+', label: 'Records Monitored', helper: 'Simulated catalog volume' },
  { value: 99.4, decimals: 1, suffix: '%', label: 'Uptime Readiness', helper: 'Frontend SLA preview' },
  { value: 3.2, decimals: 1, suffix: 's', label: 'Drift Scan Speed', helper: 'Simulated demo latency' },
]
