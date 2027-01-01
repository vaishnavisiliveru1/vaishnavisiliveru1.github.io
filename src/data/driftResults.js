/**
 * Simulated drift detection outputs for the Drift Detection workbench.
 * Clearly labeled in the UI as illustrative demo outputs (no real statistical computation).
 */

export const DRIFT_PROFILES = {
  'ds-hospital-readmit': {
    overallScore: 0.27,
    severity: 'High',
    totalFeatures: 28,
    driftedFeatures: 7,
    timestamp: '2026-12-31 13:40 UTC',
    tests: [
      {
        name: 'Kolmogorov-Smirnov Test',
        metric: 'KS Statistic',
        score: 0.24,
        threshold: 0.1,
        interpretation: 'Significant divergence between reference and current cumulative distributions.',
        status: 'High',
      },
      {
        name: 'Population Stability Index (PSI)',
        metric: 'PSI',
        score: 0.27,
        threshold: 0.2,
        interpretation: 'Major population shift detected; baseline retraining review advised.',
        status: 'High',
      },
      {
        name: 'Jensen-Shannon Divergence',
        metric: 'JS Divergence',
        score: 0.18,
        threshold: 0.12,
        interpretation: 'Elevated symmetric divergence concentrated in upper age deciles.',
        status: 'Moderate',
      },
    ],
    features: [
      {
        name: 'patient_age',
        refMean: 56.4,
        currMean: 62.9,
        driftScore: 0.31,
        status: 'High',
        histogram: [
          { bin: '20–30', reference: 11, current: 7 },
          { bin: '30–40', reference: 15, current: 11 },
          { bin: '40–50', reference: 20, current: 16 },
          { bin: '50–60', reference: 22, current: 20 },
          { bin: '60–70', reference: 18, current: 25 },
          { bin: '70–80', reference: 10, current: 14 },
          { bin: '80+', reference: 4, current: 7 },
        ],
        density: [
          { x: '20', reference: 0.012, current: 0.008 },
          { x: '35', reference: 0.025, current: 0.018 },
          { x: '50', reference: 0.038, current: 0.029 },
          { x: '60', reference: 0.035, current: 0.041 },
          { x: '70', reference: 0.022, current: 0.037 },
          { x: '85', reference: 0.009, current: 0.019 },
        ],
      },
      {
        name: 'length_of_stay',
        refMean: 4.1,
        currMean: 5.2,
        driftScore: 0.19,
        status: 'Moderate',
        histogram: [
          { bin: '1–2d', reference: 28, current: 21 },
          { bin: '3–4d', reference: 34, current: 29 },
          { bin: '5–6d', reference: 20, current: 24 },
          { bin: '7–9d', reference: 12, current: 16 },
          { bin: '10d+', reference: 6, current: 10 },
        ],
        density: [
          { x: '1d', reference: 0.08, current: 0.06 },
          { x: '3d', reference: 0.16, current: 0.12 },
          { x: '5d', reference: 0.12, current: 0.15 },
          { x: '8d', reference: 0.05, current: 0.09 },
          { x: '12d', reference: 0.02, current: 0.04 },
        ],
      },
      {
        name: 'num_medications',
        refMean: 9.8,
        currMean: 11.4,
        driftScore: 0.15,
        status: 'Moderate',
        histogram: [
          { bin: '0–5', reference: 24, current: 18 },
          { bin: '6–10', reference: 36, current: 31 },
          { bin: '11–15', reference: 25, current: 30 },
          { bin: '16–20', reference: 11, current: 15 },
          { bin: '21+', reference: 4, current: 6 },
        ],
        density: [
          { x: '2', reference: 0.05, current: 0.03 },
          { x: '8', reference: 0.11, current: 0.09 },
          { x: '12', reference: 0.09, current: 0.12 },
          { x: '18', reference: 0.04, current: 0.07 },
          { x: '24', reference: 0.01, current: 0.02 },
        ],
      },
      {
        name: 'readmission_risk_idx',
        refMean: 0.32,
        currMean: 0.41,
        driftScore: 0.24,
        status: 'High',
        histogram: [
          { bin: '0.0–0.2', reference: 31, current: 20 },
          { bin: '0.2–0.4', reference: 34, current: 29 },
          { bin: '0.4–0.6', reference: 21, current: 27 },
          { bin: '0.6–0.8', reference: 10, current: 17 },
          { bin: '0.8–1.0', reference: 4, current: 7 },
        ],
        density: [
          { x: '0.1', reference: 1.4, current: 0.9 },
          { x: '0.3', reference: 1.8, current: 1.4 },
          { x: '0.5', reference: 1.1, current: 1.6 },
          { x: '0.7', reference: 0.5, current: 1.0 },
          { x: '0.9', reference: 0.2, current: 0.4 },
        ],
      },
      {
        name: 'lab_panel_count',
        refMean: 41.2,
        currMean: 42.1,
        driftScore: 0.06,
        status: 'Low',
        histogram: [
          { bin: '10–25', reference: 16, current: 15 },
          { bin: '25–40', reference: 34, current: 32 },
          { bin: '40–55', reference: 31, current: 33 },
          { bin: '55–70', reference: 14, current: 15 },
          { bin: '70+', reference: 5, current: 5 },
        ],
        density: [
          { x: '15', reference: 0.014, current: 0.013 },
          { x: '35', reference: 0.032, current: 0.03 },
          { x: '50', reference: 0.028, current: 0.03 },
          { x: '65', reference: 0.011, current: 0.012 },
        ],
      },
    ],
    history: [
      { period: 'Week 1', psi: 0.08, ks: 0.06, js: 0.05 },
      { period: 'Week 2', psi: 0.11, ks: 0.09, js: 0.07 },
      { period: 'Week 3', psi: 0.14, ks: 0.12, js: 0.09 },
      { period: 'Week 4', psi: 0.18, ks: 0.16, js: 0.12 },
      { period: 'Week 5', psi: 0.23, ks: 0.21, js: 0.15 },
      { period: 'Week 6', psi: 0.27, ks: 0.24, js: 0.18 },
    ],
  },
  'ds-fin-credit': {
    overallScore: 0.19,
    severity: 'Moderate',
    totalFeatures: 34,
    driftedFeatures: 5,
    timestamp: '2026-12-31 12:15 UTC',
    tests: [
      {
        name: 'Kolmogorov-Smirnov Test',
        metric: 'KS Statistic',
        score: 0.16,
        threshold: 0.1,
        interpretation: 'Moderate right-tail shift observed in credit utilization ratios.',
        status: 'Moderate',
      },
      {
        name: 'Population Stability Index (PSI)',
        metric: 'PSI',
        score: 0.19,
        threshold: 0.2,
        interpretation: 'Approaching critical shift threshold; monitor next weekly release.',
        status: 'Moderate',
      },
      {
        name: 'Jensen-Shannon Divergence',
        metric: 'JS Divergence',
        score: 0.11,
        threshold: 0.12,
        interpretation: 'Within upper tolerance band but trending upward over 4 weeks.',
        status: 'Low',
      },
    ],
    features: [
      {
        name: 'credit_utilization',
        refMean: 0.34,
        currMean: 0.43,
        driftScore: 0.22,
        status: 'High',
        histogram: [
          { bin: '0–20%', reference: 28, current: 20 },
          { bin: '20–40%', reference: 33, current: 28 },
          { bin: '40–60%', reference: 22, current: 26 },
          { bin: '60–80%', reference: 12, current: 17 },
          { bin: '80–100%', reference: 5, current: 9 },
        ],
        density: [
          { x: '10%', reference: 1.5, current: 1.0 },
          { x: '30%', reference: 1.9, current: 1.5 },
          { x: '50%', reference: 1.2, current: 1.6 },
          { x: '70%', reference: 0.6, current: 1.1 },
          { x: '90%', reference: 0.2, current: 0.5 },
        ],
      },
      {
        name: 'debt_to_income',
        refMean: 0.26,
        currMean: 0.3,
        driftScore: 0.14,
        status: 'Moderate',
        histogram: [
          { bin: '0–15%', reference: 21, current: 17 },
          { bin: '15–25%', reference: 31, current: 27 },
          { bin: '25–35%', reference: 28, current: 31 },
          { bin: '35–45%', reference: 14, current: 17 },
          { bin: '45%+', reference: 6, current: 8 },
        ],
        density: [
          { x: '10%', reference: 1.1, current: 0.8 },
          { x: '25%', reference: 1.9, current: 1.7 },
          { x: '35%', reference: 1.4, current: 1.7 },
          { x: '50%', reference: 0.4, current: 0.6 },
        ],
      },
      {
        name: 'apr_spread',
        refMean: 3.9,
        currMean: 4.5,
        driftScore: 0.12,
        status: 'Moderate',
        histogram: [
          { bin: '1–3%', reference: 26, current: 21 },
          { bin: '3–5%', reference: 41, current: 39 },
          { bin: '5–7%', reference: 23, current: 27 },
          { bin: '7%+', reference: 10, current: 13 },
        ],
        density: [
          { x: '2%', reference: 0.25, current: 0.19 },
          { x: '4%', reference: 0.41, current: 0.38 },
          { x: '6%', reference: 0.22, current: 0.28 },
          { x: '8%', reference: 0.08, current: 0.12 },
        ],
      },
      {
        name: 'account_age_months',
        refMean: 74.2,
        currMean: 73.1,
        driftScore: 0.05,
        status: 'Low',
        histogram: [
          { bin: '0–24', reference: 18, current: 19 },
          { bin: '24–60', reference: 30, current: 31 },
          { bin: '60–120', reference: 34, current: 33 },
          { bin: '120+', reference: 18, current: 17 },
        ],
        density: [
          { x: '12', reference: 0.012, current: 0.013 },
          { x: '48', reference: 0.022, current: 0.023 },
          { x: '96', reference: 0.019, current: 0.018 },
          { x: '140', reference: 0.008, current: 0.008 },
        ],
      },
    ],
    history: [
      { period: 'Week 1', psi: 0.07, ks: 0.05, js: 0.04 },
      { period: 'Week 2', psi: 0.09, ks: 0.07, js: 0.05 },
      { period: 'Week 3', psi: 0.12, ks: 0.1, js: 0.07 },
      { period: 'Week 4', psi: 0.15, ks: 0.13, js: 0.09 },
      { period: 'Week 5', psi: 0.17, ks: 0.14, js: 0.1 },
      { period: 'Week 6', psi: 0.19, ks: 0.16, js: 0.11 },
    ],
  },
  'ds-social-sentiment': {
    overallScore: 0.24,
    severity: 'High',
    totalFeatures: 16,
    driftedFeatures: 4,
    timestamp: '2026-12-31 13:05 UTC',
    tests: [
      {
        name: 'Kolmogorov-Smirnov Test',
        metric: 'KS Statistic',
        score: 0.22,
        threshold: 0.1,
        interpretation: 'Sharp polarity shift driven by breaking news topic surge.',
        status: 'High',
      },
      {
        name: 'Population Stability Index (PSI)',
        metric: 'PSI',
        score: 0.24,
        threshold: 0.2,
        interpretation: 'Significant shift in engagement velocity and topic clusters.',
        status: 'High',
      },
      {
        name: 'Jensen-Shannon Divergence',
        metric: 'JS Divergence',
        score: 0.16,
        threshold: 0.12,
        interpretation: 'Divergence elevated in negative sentiment buckets.',
        status: 'Moderate',
      },
    ],
    features: [
      {
        name: 'sentiment_score',
        refMean: 0.14,
        currMean: -0.09,
        driftScore: 0.28,
        status: 'High',
        histogram: [
          { bin: '-1.0 to -0.5', reference: 11, current: 22 },
          { bin: '-0.5 to 0.0', reference: 24, current: 31 },
          { bin: '0.0 to 0.5', reference: 41, current: 30 },
          { bin: '0.5 to 1.0', reference: 24, current: 17 },
        ],
        density: [
          { x: '-0.8', reference: 0.3, current: 0.7 },
          { x: '-0.3', reference: 0.8, current: 1.2 },
          { x: '0.2', reference: 1.4, current: 0.9 },
          { x: '0.7', reference: 0.7, current: 0.4 },
        ],
      },
      {
        name: 'engagement_rate',
        refMean: 0.052,
        currMean: 0.079,
        driftScore: 0.21,
        status: 'High',
        histogram: [
          { bin: '0–3%', reference: 36, current: 22 },
          { bin: '3–6%', reference: 35, current: 31 },
          { bin: '6–10%', reference: 19, current: 27 },
          { bin: '10%+', reference: 10, current: 20 },
        ],
        density: [
          { x: '2%', reference: 1.5, current: 0.9 },
          { x: '5%', reference: 1.6, current: 1.3 },
          { x: '8%', reference: 0.8, current: 1.3 },
          { x: '12%', reference: 0.3, current: 0.7 },
        ],
      },
      {
        name: 'avg_post_length',
        refMean: 142,
        currMean: 158,
        driftScore: 0.11,
        status: 'Moderate',
        histogram: [
          { bin: '0–80', reference: 25, current: 21 },
          { bin: '80–160', reference: 44, current: 41 },
          { bin: '160–240', reference: 22, current: 26 },
          { bin: '240+', reference: 9, current: 12 },
        ],
        density: [
          { x: '50', reference: 0.008, current: 0.006 },
          { x: '130', reference: 0.015, current: 0.013 },
          { x: '210', reference: 0.009, current: 0.012 },
          { x: '280', reference: 0.004, current: 0.006 },
        ],
      },
    ],
    history: [
      { period: 'Week 1', psi: 0.09, ks: 0.08, js: 0.06 },
      { period: 'Week 2', psi: 0.12, ks: 0.11, js: 0.08 },
      { period: 'Week 3', psi: 0.11, ks: 0.1, js: 0.07 },
      { period: 'Week 4', psi: 0.16, ks: 0.15, js: 0.11 },
      { period: 'Week 5', psi: 0.2, ks: 0.19, js: 0.14 },
      { period: 'Week 6', psi: 0.24, ks: 0.22, js: 0.16 },
    ],
  },
}

/**
 * Fallback profile generator for datasets without an explicit entry so every
 * dataset selection produces cohesive, clearly simulated results.
 */
export function getDriftProfile(datasetId, seedOffset = 0) {
  const base = DRIFT_PROFILES[datasetId] || DRIFT_PROFILES['ds-fin-credit']
  if (!seedOffset) return base

  const jitter = (val, factor = 0.02) =>
    Number(Math.max(0.02, Math.min(0.45, val + Math.sin(seedOffset + val * 10) * factor)).toFixed(2))

  const overallScore = jitter(base.overallScore, 0.03)
  const severity = overallScore >= 0.2 ? 'High' : overallScore >= 0.12 ? 'Moderate' : 'Low'

  return {
    ...base,
    overallScore,
    severity,
    timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC',
    tests: base.tests.map((test) => {
      const score = jitter(test.score, 0.025)
      return {
        ...test,
        score,
        status: score >= test.threshold * 1.25 ? 'High' : score >= test.threshold ? 'Moderate' : 'Low',
      }
    }),
  }
}
