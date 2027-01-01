/**
 * Simulated anomaly detection events for the Anomaly Monitor.
 */

export const INITIAL_ANOMALIES = [
  {
    id: 'ANM-1048',
    datasetId: 'ds-hospital-readmit',
    dataset: 'Global Hospital Readmissions',
    feature: 'patient_age',
    date: '2026-12-31',
    severity: 'Critical',
    description: 'Sharp upward shift in mean age across metropolitan admission cohorts.',
    observedValue: '62.9 yrs (mean)',
    expectedRange: '54.8 – 58.2 yrs',
    explanation:
      'Simulated Kolmogorov-Smirnov test exceeded threshold (0.24 vs 0.10) driven by increased 65+ volume in two source hospital feeds.',
    suggestion:
      'Audit upstream CMS reporting filter changes and verify whether seasonal respiratory surges shifted cohort demographics.',
    status: 'Open',
  },
  {
    id: 'ANM-1047',
    datasetId: 'ds-social-sentiment',
    dataset: 'Public Discourse Sentiment Feed',
    feature: 'sentiment_score',
    date: '2026-12-31',
    severity: 'Critical',
    description: 'Sudden polarity drop exceeding 3 standard deviations over 6-hour window.',
    observedValue: '-0.42 (median)',
    expectedRange: '0.02 – 0.24',
    explanation:
      'Event-driven volume spike increased negative polarity posts inside the Policy and Energy topic clusters.',
    suggestion:
      'Inspect keyword ingestion filters and compare deduplication ratios to rule out automated bot amplification.',
    status: 'Open',
  },
  {
    id: 'ANM-1046',
    datasetId: 'ds-fin-credit',
    dataset: 'Consumer Credit Default Index',
    feature: 'credit_utilization',
    date: '2026-12-30',
    severity: 'Warning',
    description: 'Upper-decile credit utilization exceeded seasonal holiday envelope.',
    observedValue: '0.43 ratio',
    expectedRange: '0.31 – 0.39 ratio',
    explanation:
      'Simulated PSI reached 0.19 — just below the 0.20 critical threshold — concentrated in Tier-2 consumer accounts.',
    suggestion:
      'Schedule a comparative review against prior Q4 cycles to separate macro trends from reporting lag.',
    status: 'Open',
  },
  {
    id: 'ANM-1045',
    datasetId: 'ds-hospital-readmit',
    dataset: 'Global Hospital Readmissions',
    feature: 'discharge_disposition',
    date: '2026-12-30',
    severity: 'Critical',
    description: 'Unusual increase in Skilled Nursing Facility (SNF) categorical share.',
    observedValue: '22.4% share',
    expectedRange: '14.5% – 17.8%',
    explanation:
      'Categorical entropy shifted after one regional aggregator updated disposition code mapping rules.',
    suggestion:
      'Validate ETL lookup table mapping for discharge codes 03 and 64 against the previous schema version.',
    status: 'Reviewed',
  },
  {
    id: 'ANM-1044',
    datasetId: 'ds-energy-grid',
    dataset: 'Renewable Grid Load Forecast',
    feature: 'solar_share_pct',
    date: '2026-12-29',
    severity: 'Warning',
    description: 'Lower daytime solar output variance recorded in SOUTH-03 stations.',
    observedValue: '19.1% share',
    expectedRange: '24.0% – 36.0%',
    explanation:
      'Multi-day overcast weather pattern combined with two offline inverter telemetry feeds depressed reported output.',
    suggestion:
      'Cross-check sensor heartbeats for SOUTH-03 substations and annotate weather anomalies in downstream dashboards.',
    status: 'Open',
  },
  {
    id: 'ANM-1043',
    datasetId: 'ds-crypto-liquidity',
    dataset: 'Digital Asset Liquidity Index',
    feature: 'realized_vol_7d',
    date: '2026-12-29',
    severity: 'Warning',
    description: 'Realized 7-day volatility spiked across Tier-2 trading pairs.',
    observedValue: '58.6%',
    expectedRange: '30.0% – 46.0%',
    explanation:
      'End-of-year liquidity thinning widened bid-ask spreads across EU and APAC venues.',
    suggestion:
      'Flag period as low-liquidity regime when evaluating historical risk calibration benchmarks.',
    status: 'Reviewed',
  },
  {
    id: 'ANM-1042',
    datasetId: 'ds-social-sentiment',
    dataset: 'Public Discourse Sentiment Feed',
    feature: 'engagement_rate',
    date: '2026-12-28',
    severity: 'Warning',
    description: 'Elevated reply-to-view ratios detected in English tech discourse feeds.',
    observedValue: '0.132 ratio',
    expectedRange: '0.041 – 0.088',
    explanation:
      'Viral thread distribution skews mean engagement metrics without equivalent change in unique author count.',
    suggestion:
      'Switch headline KPI tracking to median engagement or winsorized rates for resilience.',
    status: 'Open',
  },
  {
    id: 'ANM-1041',
    datasetId: 'ds-air-quality',
    dataset: 'Global Air Quality Telemetry',
    feature: 'no2_ppb',
    date: '2026-12-27',
    severity: 'Warning',
    description: 'Brief missingness spike in NO2 sensor stream (Industrial zone).',
    observedValue: '6.8% null',
    expectedRange: '0.5% – 2.4% null',
    explanation:
      'Firmware rollover caused intermittent null packets across 4 sensor gateways for 90 minutes.',
    suggestion:
      'Confirm backfill pipeline restored missing hourly averages after gateway reboot.',
    status: 'Resolved',
  },
  {
    id: 'ANM-1040',
    datasetId: 'ds-edu-enrollment',
    dataset: 'University STEM Enrollment',
    feature: 'modality',
    date: '2026-12-26',
    severity: 'Warning',
    description: 'Hybrid modality classification rose unexpectedly in two regional submissions.',
    observedValue: '41.2% share',
    expectedRange: '28.0% – 36.5%',
    explanation:
      'Updated taxonomy merged flexible in-person labs into the Hybrid reporting category.',
    suggestion:
      'Document taxonomy revision in metadata changelog before comparing year-over-year cohorts.',
    status: 'Resolved',
  },
  {
    id: 'ANM-1039',
    datasetId: 'ds-urban-mobility',
    dataset: 'Metro Transit Ridership Pulse',
    feature: 'boardings_count',
    date: '2026-12-25',
    severity: 'Warning',
    description: 'Holiday schedule drop outside rolling weekday expectation band.',
    observedValue: '5,120 / day',
    expectedRange: '12,400 – 15,800',
    explanation:
      'Expected public holiday service reduction triggered the non-seasonal volume threshold.',
    suggestion:
      'Verify holiday calendar flag is enabled in the monitoring rule configuration.',
    status: 'Resolved',
  },
]

export const ANOMALY_TIMELINE = [
  { date: 'Dec 25', critical: 0, warning: 1, resolved: 1 },
  { date: 'Dec 26', critical: 0, warning: 2, resolved: 1 },
  { date: 'Dec 27', critical: 1, warning: 1, resolved: 1 },
  { date: 'Dec 28', critical: 1, warning: 3, resolved: 0 },
  { date: 'Dec 29', critical: 1, warning: 2, resolved: 0 },
  { date: 'Dec 30', critical: 2, warning: 2, resolved: 0 },
  { date: 'Dec 31', critical: 2, warning: 1, resolved: 0 },
]
