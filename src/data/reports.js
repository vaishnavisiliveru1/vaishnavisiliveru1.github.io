/**
 * Simulated observatory reports ready for preview and client-side PDF export.
 */

export const REPORT_TYPES = [
  'All',
  'Dataset Health Report',
  'Data Drift Report',
  'Feature Analysis Report',
  'Anomaly Detection Report',
]

export const INITIAL_REPORTS = [
  {
    id: 'RPT-2041',
    title: 'Q4 Hospital Readmissions Drift Audit',
    type: 'Data Drift Report',
    dataset: 'Global Hospital Readmissions',
    generatedAt: '2026-12-31',
    author: 'Observatory Automated Engine (Demo)',
    status: 'Ready',
    overallScore: '0.27 (High)',
    summary:
      'Simulated drift evaluation identified significant distribution shifts across patient_age, length_of_stay, and discharge_disposition compared with the Q3 reference window.',
    metrics: [
      { label: 'Records Evaluated', value: '482,900' },
      { label: 'PSI Score', value: '0.27' },
      { label: 'Drifted Features', value: '7 / 28' },
      { label: 'Critical Alerts', value: '2' },
    ],
    driftFindings: [
      'patient_age mean increased from 56.4 to 62.9 years (PSI 0.31, High severity).',
      'discharge_disposition SNF category share climbed from 16% to 22.4%.',
      'length_of_stay median rose slightly from 3.8 to 4.0 days (Moderate severity).',
    ],
    anomalyFindings: [
      'ANM-1048: Sustained cohort age shift across metropolitan health feeds.',
      'ANM-1045: Categorical shift in Skilled Nursing Facility mapping codes.',
    ],
    recommendations: [
      'Verify upstream CMS code mapping changes before retraining downstream classifiers.',
      'Evaluate age-stratified error metrics on the latest evaluation split.',
      'Pin a revised reference baseline only after stakeholder sign-off.',
    ],
    chartData: [
      { label: 'W1', score: 0.08 },
      { label: 'W2', score: 0.11 },
      { label: 'W3', score: 0.15 },
      { label: 'W4', score: 0.19 },
      { label: 'W5', score: 0.23 },
      { label: 'W6', score: 0.27 },
    ],
  },
  {
    id: 'RPT-2040',
    title: 'Weekly Public Discourse Anomaly Digest',
    type: 'Anomaly Detection Report',
    dataset: 'Public Discourse Sentiment Feed',
    generatedAt: '2026-12-31',
    author: 'Observatory Automated Engine (Demo)',
    status: 'Ready',
    overallScore: '0.24 (High)',
    summary:
      'Summary of sentiment polarity dips and engagement spikes captured across breaking-news topic clusters during the final week of December.',
    metrics: [
      { label: 'Records Evaluated', value: '5,120,300' },
      { label: 'Total Anomalies', value: '4' },
      { label: 'Critical Events', value: '1' },
      { label: 'Open Triage', value: '2' },
    ],
    driftFindings: [
      'sentiment_score shifted from +0.14 reference mean to -0.09 current mean.',
      'engagement_rate right-tail probability doubled above 10% bucket.',
    ],
    anomalyFindings: [
      'ANM-1047: -0.42 median polarity deviation over a 6-hour burst window.',
      'ANM-1042: Elevated reply-to-view concentration in tech discourse threads.',
    ],
    recommendations: [
      'Apply median or winsorized aggregation to stabilize headline trend monitors.',
      'Cross-check bot-filtering rules on high-velocity topic bursts.',
    ],
    chartData: [
      { label: 'D1', score: 0.11 },
      { label: 'D2', score: 0.14 },
      { label: 'D3', score: 0.18 },
      { label: 'D4', score: 0.22 },
      { label: 'D5', score: 0.24 },
    ],
  },
  {
    id: 'RPT-2039',
    title: 'Consumer Credit Feature Stability Profile',
    type: 'Feature Analysis Report',
    dataset: 'Consumer Credit Default Index',
    generatedAt: '2026-12-29',
    author: 'Macro Risk Lab',
    status: 'Ready',
    overallScore: '0.19 (Moderate)',
    summary:
      'Feature-level statistical comparison highlighting credit utilization pressure and APR spread trends across anonymized consumer cohorts.',
    metrics: [
      { label: 'Total Features', value: '34' },
      { label: 'Numerical / Cat.', value: '26 / 8' },
      { label: 'Missingness', value: '0.9%' },
      { label: 'PSI Score', value: '0.19' },
    ],
    driftFindings: [
      'credit_utilization mean climbed to 0.43 vs 0.34 reference baseline.',
      'debt_to_income correlation with APR spread remained stable at r=0.41.',
    ],
    anomalyFindings: ['ANM-1046: Upper-decile utilization exceeded seasonal envelope.'],
    recommendations: [
      'Compare Q4 drift against historical multi-year seasonal bands.',
      'Keep credit_utilization under daily watch if PSI exceeds 0.20.',
    ],
    chartData: [
      { label: 'W1', score: 0.09 },
      { label: 'W2', score: 0.12 },
      { label: 'W3', score: 0.15 },
      { label: 'W4', score: 0.17 },
      { label: 'W5', score: 0.19 },
    ],
  },
  {
    id: 'RPT-2038',
    title: 'Environmental Telemetry Health Snapshot',
    type: 'Dataset Health Report',
    dataset: 'Global Air Quality Telemetry',
    generatedAt: '2026-12-28',
    author: 'Climate Signals',
    status: 'Ready',
    overallScore: '0.08 (Healthy)',
    summary:
      'All 19 environmental sensor features passed freshness, completeness, and distribution stability checks with minor resolved missingness.',
    metrics: [
      { label: 'Records Evaluated', value: '2,845,000' },
      { label: 'Health Score', value: '96.4%' },
      { label: 'Drift Score', value: '0.08' },
      { label: 'Open Alerts', value: '0' },
    ],
    driftFindings: ['No features exceeded warning thresholds during the evaluation window.'],
    anomalyFindings: ['ANM-1041 (Resolved): Brief NO2 sensor packet drop backfilled cleanly.'],
    recommendations: [
      'Maintain hourly freshness SLA checks on regional gateway streams.',
      'Continue baseline tracking without recalibration.',
    ],
    chartData: [
      { label: 'W1', score: 0.06 },
      { label: 'W2', score: 0.07 },
      { label: 'W3', score: 0.06 },
      { label: 'W4', score: 0.08 },
      { label: 'W5', score: 0.08 },
    ],
  },
]
