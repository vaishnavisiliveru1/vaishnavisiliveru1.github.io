import { GitBranch, Info } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartTooltip,
  SectionHeader,
  Select,
  SimulatedNotice,
} from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { getFeatureAnalysis } from '@/data/features'

function correlationColor(value) {
  if (value >= 0.99) return 'rgba(139, 92, 246, 0.78)'
  if (value >= 0.5) return 'rgba(56, 189, 248, 0.55)'
  if (value >= 0.25) return 'rgba(56, 189, 248, 0.30)'
  if (value >= 0) return 'rgba(148, 163, 184, 0.14)'
  if (value >= -0.3) return 'rgba(245, 158, 11, 0.28)'
  return 'rgba(239, 68, 68, 0.45)'
}

export function FeatureAnalysisPage() {
  const { datasets, selectedDatasetId, setSelectedDatasetId } = useApp()
  const [featureName, setFeatureName] = useState(null)

  const analysis = useMemo(() => getFeatureAnalysis(selectedDatasetId), [selectedDatasetId])
  const selectedFeature = useMemo(() => {
    return (
      analysis.numericFeatures.find((f) => f.name === featureName) || analysis.numericFeatures[0]
    )
  }, [analysis, featureName])

  const rankingData = useMemo(
    () =>
      [...analysis.numericFeatures]
        .sort((a, b) => b.driftImpact - a.driftImpact)
        .map((f) => ({
          name: f.name,
          driftImpact: Number((f.driftImpact * 100).toFixed(0)),
          predictiveImportance: Number((f.predictiveImportance * 100).toFixed(0)),
        })),
    [analysis],
  )

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        eyebrow="Column Profiling"
        title="Feature Analysis"
        description="Inspect feature distributions, correlation matrices, summary statistics, and drift impact vs predictive importance."
      />

      <SimulatedNotice text="Simulated feature statistics and correlation matrices for UI demonstration. Predictive model importance and drift impact are distinct metrics." />

      {/* Selectors */}
      <Card padding="sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Dataset"
            value={selectedDatasetId}
            onChange={(e) => {
              setSelectedDatasetId(e.target.value)
              setFeatureName(null)
            }}
            options={datasets.map((ds) => ({ value: ds.id, label: ds.name }))}
          />
          <Select
            label="Focus Numerical Feature"
            value={selectedFeature.name}
            onChange={(e) => setFeatureName(e.target.value)}
            options={analysis.numericFeatures.map((f) => ({ value: f.name, label: f.name }))}
          />
        </div>
      </Card>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Features', value: analysis.totalFeatures, accent: 'text-fg' },
          { label: 'Numerical Features', value: analysis.numericalFeatures, accent: 'text-secondary' },
          { label: 'Categorical Features', value: analysis.categoricalFeatures, accent: 'text-primary' },
          { label: 'Missing Values', value: analysis.missingValues.toLocaleString(), accent: 'text-warning' },
        ].map((item) => (
          <Card key={item.label} variant="glass">
            <p className="text-xs text-fg-muted">{item.label}</p>
            <p className={`mt-2 font-display text-3xl font-extrabold dd-font-tabular ${item.accent}`}>
              {item.value}
            </p>
          </Card>
        ))}
      </div>

      {/* Selected Feature Stats + Histogram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-5">
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2 font-mono text-base">
                <GitBranch className="h-4 w-4 text-secondary" />
                {selectedFeature.name}
              </CardTitle>
              <CardDescription>Statistical summary of current evaluation snapshot.</CardDescription>
            </div>
            <Badge variant="primary" size="sm">
              Numerical
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Mean', value: selectedFeature.mean },
                { label: 'Median', value: selectedFeature.median },
                { label: 'Std Deviation', value: selectedFeature.std },
                { label: 'Missing Count', value: selectedFeature.missing.toLocaleString() },
                { label: 'Minimum', value: selectedFeature.min },
                { label: 'Maximum', value: selectedFeature.max },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[var(--dd-radius-md)] border border-border-subtle bg-bg/45 px-3.5 py-3"
                >
                  <p className="text-[11px] text-fg-muted">{stat.label}</p>
                  <p className="text-lg font-mono font-bold text-fg mt-0.5 dd-font-tabular">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Numerical Histogram: Reference vs Current</CardTitle>
              <CardDescription>
                Binned distribution shift for <code className="font-mono text-secondary">{selectedFeature.name}</code>.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={selectedFeature.histogram} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="range" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip formatter={(v) => `${v}%`} />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="reference" name="Reference (%)" fill="#8B5CF6" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="current" name="Current (%)" fill="#38BDF8" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Categorical Distribution + Correlation Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Categorical Distribution Comparison</CardTitle>
              <CardDescription>Category share shifts between reference and current windows.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[270px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={analysis.categoricalDistribution}
                  layout="vertical"
                  margin={{ top: 4, right: 18, left: 10, bottom: 0 }}
                >
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" horizontal={false} />
                  <XAxis type="number" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="category" width={88} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip formatter={(v) => `${v}%`} />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="reference" name="Reference (%)" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="current" name="Current (%)" fill="#38BDF8" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Feature Correlation Heatmap</CardTitle>
              <CardDescription>Simulated Pearson correlation matrix (-1.0 to +1.0).</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="inline-grid gap-1.5 min-w-full" style={{ gridTemplateColumns: `auto repeat(${analysis.correlationLabels.length}, minmax(52px, 1fr))` }}>
                <div />
                {analysis.correlationLabels.map((label) => (
                  <div key={label} className="text-center font-mono text-[11px] text-fg-muted pb-1">
                    {label}
                  </div>
                ))}

                {analysis.correlationMatrix.map((row, rIdx) => (
                  <div key={analysis.correlationLabels[rIdx]} className="contents">
                    <div className="flex items-center justify-end pr-2 font-mono text-[11px] text-fg-muted">
                      {analysis.correlationLabels[rIdx]}
                    </div>
                    {row.map((val, cIdx) => (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        title={`${analysis.correlationLabels[rIdx]} × ${analysis.correlationLabels[cIdx]}: ${val.toFixed(2)}`}
                        style={{ backgroundColor: correlationColor(val) }}
                        className="h-12 rounded-[var(--dd-radius-sm)] border border-white/10 flex items-center justify-center font-mono text-xs font-semibold text-fg transition-transform hover:scale-105"
                      >
                        {val.toFixed(2)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Drift Ranking vs Predictive Feature Importance */}
      <Card>
        <CardHeader className="flex-wrap">
          <div>
            <CardTitle>Feature Drift Ranking vs Predictive Importance</CardTitle>
            <CardDescription>
              Comparing how strongly each feature shifted versus its illustrative downstream model
              importance score (0–100 scale).
            </CardDescription>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-warning/30 bg-[var(--dd-warning-soft)] px-3 py-1 text-[11px] text-fg-secondary">
            <Info className="h-3.5 w-3.5 text-warning shrink-0" />
            Drift impact measures distribution shift — not predictive power.
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rankingData} layout="vertical" margin={{ top: 4, right: 20, left: 28, bottom: 0 }}>
                <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={135} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip formatter={(v) => `${v} / 100`} />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="driftImpact" name="Drift Impact (Shift Magnitude)" fill="#EF4444" radius={[0, 4, 4, 0]} />
                <Bar dataKey="predictiveImportance" name="Predictive Model Importance (Demo)" fill="#22C55E" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
