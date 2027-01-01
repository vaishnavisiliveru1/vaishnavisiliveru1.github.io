import { Activity, Clock, Layers, Play, ShieldAlert, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Badge,
  Button,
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
import { DATE_RANGE_OPTIONS } from '@/config/navigation'
import { useApp } from '@/context/AppContext'
import { getDriftProfile } from '@/data/driftResults'

const SEVERITY_BADGE = {
  Low: 'success',
  Moderate: 'warning',
  High: 'critical',
}

export function DriftDetectionPage() {
  const { datasets, selectedDatasetId, setSelectedDatasetId, dateRange, setDateRange, notify } =
    useApp()

  const [referenceId, setReferenceId] = useState(selectedDatasetId)
  const [currentId, setCurrentId] = useState(selectedDatasetId)
  const [runSeed, setRunSeed] = useState(0)
  const [analyzing, setAnalyzing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [selectedFeatureName, setSelectedFeatureName] = useState(null)

  const profile = useMemo(() => getDriftProfile(currentId, runSeed), [currentId, runSeed])
  const activeFeature = useMemo(() => {
    return (
      profile.features.find((f) => f.name === selectedFeatureName) || profile.features[0]
    )
  }, [profile, selectedFeatureName])

  const handleRunAnalysis = () => {
    setAnalyzing(true)
    setProgress(12)

    const steps = [38, 66, 89, 100]
    steps.forEach((pct, idx) => {
      setTimeout(() => {
        setProgress(pct)
        if (pct === 100) {
          setRunSeed((prev) => prev + 1)
          setAnalyzing(false)
          notify('Simulated drift analysis complete (demo output).', 'success')
        }
      }, (idx + 1) * 280)
    })
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        eyebrow="Core Workbench"
        title="Data Drift Detection"
        description="Monitor changes in dataset distributions and identify shifts in data behaviour."
      />

      <SimulatedNotice text="All KS, PSI, and Jensen-Shannon metrics shown below are simulated demo results — no live statistical calculations or backend ML pipelines are executed." />

      {/* Control Strip */}
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-4">
            <Select
              label="Reference Dataset (Baseline)"
              value={referenceId}
              onChange={(e) => setReferenceId(e.target.value)}
              options={datasets.map((ds) => ({ value: ds.id, label: `${ds.name} (Baseline)` }))}
            />
          </div>
          <div className="lg:col-span-4">
            <Select
              label="Current Dataset (Evaluation)"
              value={currentId}
              onChange={(e) => {
                setCurrentId(e.target.value)
                setSelectedDatasetId(e.target.value)
                setSelectedFeatureName(null)
              }}
              options={datasets.map((ds) => ({ value: ds.id, label: `${ds.name} (Current)` }))}
            />
          </div>
          <div className="lg:col-span-2">
            <Select
              label="Window"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              options={DATE_RANGE_OPTIONS}
            />
          </div>
          <div className="lg:col-span-2">
            <Button
              fullWidth
              loading={analyzing}
              leftIcon={Play}
              onClick={handleRunAnalysis}
            >
              {analyzing ? 'Scanning…' : 'Run Analysis'}
            </Button>
          </div>
        </div>

        {/* Animated analysis progress bar */}
        {analyzing && (
          <div className="mt-5 pt-4 border-t border-border-subtle">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="inline-flex items-center gap-2 text-secondary font-medium">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                Simulating distribution comparison & statistical tests…
              </span>
              <span className="font-mono text-fg">{progress}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-bg overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25 }}
                className="h-full rounded-full dd-bg-brand"
              />
            </div>
          </div>
        )}
      </Card>

      {/* Drift Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card variant="glass">
          <p className="text-xs text-fg-muted">Overall Drift Score</p>
          <p className="mt-2 font-display text-3xl font-extrabold text-fg dd-font-tabular">
            {profile.overallScore.toFixed(2)}
          </p>
          <p className="mt-1 text-[11px] text-fg-secondary">Simulated PSI</p>
        </Card>
        <Card variant="glass">
          <p className="text-xs text-fg-muted">Drift Severity</p>
          <div className="mt-2.5">
            <Badge
              variant={SEVERITY_BADGE[profile.severity]}
              dot
              pulse={profile.severity === 'High'}
            >
              {profile.severity} Severity
            </Badge>
          </div>
          <p className="mt-2 text-[11px] text-fg-secondary">Threshold: 0.20</p>
        </Card>
        <Card variant="glass">
          <div className="flex items-center justify-between">
            <p className="text-xs text-fg-muted">Features Analysed</p>
            <Layers className="h-4 w-4 text-secondary" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-fg dd-font-tabular">
            {profile.totalFeatures}
          </p>
        </Card>
        <Card variant="glass">
          <div className="flex items-center justify-between">
            <p className="text-xs text-fg-muted">Drifted Features</p>
            <ShieldAlert className="h-4 w-4 text-critical" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-critical dd-font-tabular">
            {profile.driftedFeatures}
          </p>
        </Card>
        <Card variant="glass" className="col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <p className="text-xs text-fg-muted">Timestamp</p>
            <Clock className="h-4 w-4 text-primary" />
          </div>
          <p className="mt-2 font-mono text-xs font-semibold text-fg leading-relaxed">
            {profile.timestamp}
          </p>
        </Card>
      </div>

      {/* Distribution Comparison Header + Feature Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-fg flex items-center gap-2">
            <Activity className="h-5 w-5 text-secondary" />
            Distribution Comparison
          </h2>
          <p className="text-xs text-fg-secondary mt-0.5">
            Reference vs Current bins and smoothed density curves for{' '}
            <code className="font-mono text-secondary">{activeFeature.name}</code>.
          </p>
        </div>
        <div className="w-full sm:w-64">
          <Select
            aria-label="Select feature to compare"
            value={activeFeature.name}
            onChange={(e) => setSelectedFeatureName(e.target.value)}
            options={profile.features.map((f) => ({
              value: f.name,
              label: `${f.name} (${f.status})`,
            }))}
          />
        </div>
      </div>

      {/* Histogram + Density Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Histogram Comparison</CardTitle>
              <CardDescription>Binned share (%) — Reference vs Current snapshot.</CardDescription>
            </div>
            <Badge size="sm" variant={SEVERITY_BADGE[activeFeature.status]} dot>
              Score {activeFeature.driftScore.toFixed(2)}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activeFeature.histogram} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="bin" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip formatter={(v) => `${v}%`} />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="reference" name="Reference" fill="#8B5CF6" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="current" name="Current" fill="#38BDF8" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Density Distribution</CardTitle>
              <CardDescription>Smoothed probability density curve (simulated).</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activeFeature.density} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="ref-dens" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="curr-dens" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="x" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area
                    type="monotone"
                    dataKey="reference"
                    name="Reference Density"
                    stroke="#8B5CF6"
                    strokeWidth={2}
                    fill="url(#ref-dens)"
                  />
                  <Area
                    type="monotone"
                    dataKey="current"
                    name="Current Density"
                    stroke="#38BDF8"
                    strokeWidth={2}
                    fill="url(#curr-dens)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Statistical Tests Table */}
      <Card padding="none">
        <div className="p-5 sm:p-6 pb-3">
          <CardTitle>Statistical Drift Tests (Simulated Outputs)</CardTitle>
          <CardDescription>
            Illustrative Kolmogorov-Smirnov, PSI, and Jensen-Shannon divergence comparison.
          </CardDescription>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-y border-border-subtle text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                <th className="py-3 px-5">Statistical Test</th>
                <th className="py-3 px-3">Test Score</th>
                <th className="py-3 px-3">Threshold</th>
                <th className="py-3 px-3">Interpretation</th>
                <th className="py-3 px-5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-sm">
              {profile.tests.map((test) => (
                <tr key={test.name} className="hover:bg-[var(--dd-hover-overlay)] transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-fg whitespace-nowrap">{test.name}</td>
                  <td className="py-3.5 px-3 font-mono font-bold text-fg dd-font-tabular">
                    {test.score.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-3 font-mono text-fg-secondary dd-font-tabular">
                    {test.threshold.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-3 text-xs text-fg-secondary max-w-md">
                    {test.interpretation}
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <Badge size="sm" variant={SEVERITY_BADGE[test.status]} dot>
                      {test.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Feature-Level Drift Table + Historical Timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card padding="none" className="xl:col-span-7">
          <div className="p-5 sm:p-6 pb-3">
            <CardTitle>Feature-Level Drift Breakdown</CardTitle>
            <CardDescription>Click any row to update the distribution charts above.</CardDescription>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-y border-border-subtle text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                  <th className="py-3 px-5">Feature Name</th>
                  <th className="py-3 px-3">Ref Mean</th>
                  <th className="py-3 px-3">Curr Mean</th>
                  <th className="py-3 px-3">Drift Score</th>
                  <th className="py-3 px-5 text-right">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-sm">
                {profile.features.map((feat) => {
                  const selected = feat.name === activeFeature.name
                  return (
                    <tr
                      key={feat.name}
                      onClick={() => setSelectedFeatureName(feat.name)}
                      className={`cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[var(--dd-primary-soft)]'
                          : 'hover:bg-[var(--dd-hover-overlay)]'
                      }`}
                    >
                      <td className="py-3 px-5 font-mono text-xs font-semibold text-fg">
                        {feat.name}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-fg-secondary dd-font-tabular">
                        {feat.refMean}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-fg dd-font-tabular">
                        {feat.currMean}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs font-bold text-fg dd-font-tabular">
                        {feat.driftScore.toFixed(2)}
                      </td>
                      <td className="py-3 px-5 text-right whitespace-nowrap">
                        <Badge size="sm" variant={SEVERITY_BADGE[feat.status]} dot>
                          {feat.status}
                        </Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="xl:col-span-5">
          <CardHeader>
            <div>
              <CardTitle>Historical Drift Timeline</CardTitle>
              <CardDescription>Multi-week simulated PSI, KS, and JS trajectory.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[270px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={profile.history} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="period" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 0.32]} />
                  <Tooltip content={<ChartTooltip formatter={(v) => v.toFixed(2)} />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="psi" name="PSI" stroke="#8B5CF6" strokeWidth={2.4} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="ks" name="KS" stroke="#38BDF8" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="js" name="JS" stroke="#22C55E" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
