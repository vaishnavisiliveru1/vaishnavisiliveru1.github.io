# DataDrift Observatory

AI-powered public dataset monitoring and drift detection platform — **Complete Frontend Application**.

> All metrics, drift tests, anomalies, and reports use clearly labeled **simulated demo data** with zero backend APIs, databases, authentication services, or ML pipelines required. The state architecture (`src/context/AppContext.jsx`) and data modules (`src/data/`) are structured cleanly for future FastAPI integration.

## Pages & Routes

| Route | Page | Key Capabilities |
| --- | --- | --- |
| `/` | Landing Page | Glass navbar, animated hero, 6 features, 4-step workflow, animated stats, dashboard preview, CTA |
| `/dashboard` | Overview Dashboard | Animated KPIs, Drift Activity line chart, Health donut, Category bar chart, Activity timeline, Alerts panel |
| `/datasets` | Dataset Explorer | Search, category/status filters, sorting, grid/table toggle, pagination, detail modal, local CSV preview upload |
| `/drift-analysis` | Drift Detection | Dataset selectors, animated demo scan, Histogram & Density charts, KS/PSI/JS table, feature-level drilldown, history |
| `/feature-analysis` | Feature Analysis | Numerical histograms, categorical comparisons, correlation heatmap, drift impact vs predictive importance |
| `/anomalies` | Anomaly Monitor | KPI summary, stacked timeline, search/severity/status filters, slide-over drawer, live Reviewed/Resolved updates |
| `/reports` | Reports | Report search/filter, preview modal with Recharts chart, simulated report generator, vector **PDF export (`jsPDF`)** |
| `/settings` | Settings | Profile preview, Dark/Light mode, Accent presets, Notification toggles, Monitoring defaults, LocalStorage persistence |
| `/design-system` | Design System | Phase 1 token & primitive showcase |

## Getting Started

```bash
cd datadrift-observatory
npm install
npm run dev
```

Available scripts:

- `npm run dev` — Start the local Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across `src/`
