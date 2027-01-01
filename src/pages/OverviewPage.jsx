import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { StaggerGrid, StaggerItem } from '@/components/motion'
import {
  AnimatedCounter,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartTooltip,
  SectionHeader,
  SimulatedNotice,
  Skeleton,
} from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { OVERVIEW_DRIFT_TREND, RECENT_ACTIVITY } from '@/data/datasets'

const STATUS_BADGE = {
  Healthy: 'success',
  Warning: 'warning',
  Critical: 'critical',
}

const ACTIVITY_DOT = {
  critical: 'bg-critical',
  warning: 'bg-warning',
  success: 'bg-success',
  primary: 'bg-primary',
  secondary: 'bg-secondary',
}

export function OverviewPage() {
  const navigate = useNavigate()
  const { datasets, anomalies, activeAnomalyCount, dateRange, setSelectedDatasetId, preferences } =
    useApp()
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 650)
  }

  const healthBreakdown = useMemo(() => {
    const counts = { Healthy: 0, Warning: 0, Critical: 0 }
    datasets.forEach((ds) => {
      if (counts[ds.status] !== undefined) counts[ds.status] += 1
    })
    return [
      { name: 'Healthy', value: counts.Healthy, color: '#22C55E' },
      { name: 'Warning', value: counts.Warning, color: '#F59E0B' },
      { name: 'Critical', value: counts.Critical, color: '#EF4444' },
    ]
  }, [datasets])

  const categoryBreakdown = useMemo(() => {
    const map = {}
    datasets.forEach((ds) => {
      map[ds.category] = (map[ds.category] || 0) + 1
    })
    return Object.entries(map).map(([category, count]) => ({ category, count }))
  }, [datasets])

  const driftEventsCount = useMemo(
    () => datasets.filter((ds) => ds.driftScore >= 0.15).length,
    [datasets],
  )

  const healthyCount = healthBreakdown[0].value
  const trendSeries = OVERVIEW_DRIFT_TREND[dateRange] || OVERVIEW_DRIFT_TREND['7d']
  const recentAlerts = useMemo(
    () => anomalies.filter((a) => a.status !== 'Resolved').slice(0, 4),
    [anomalies],
  )

  const kpis = [
    {
      label: 'Total Datasets Monitored',
      value: datasets.length,
      helper: 'Across 6 public domains',
      icon: Database,
      accent: 'text-secondary bg-[var(--dd-secondary-soft)] border-[var(--dd-secondary-border)]',
    },
    {
      label: 'Drift Events Detected',
      value: driftEventsCount,
      helper: 'PSI ≥ 0.15 threshold',
      icon: Activity,
      accent: 'text-primary bg-[var(--dd-primary-soft)] border-[var(--dd-primary-border)]',
    },
    {
      label: 'Active Anomalies',
      value: activeAnomalyCount,
      helper: 'Open or under review',
      icon: AlertTriangle,
      accent: 'text-critical bg-[var(--dd-critical-soft)] border-[var(--dd-critical-border)]',
    },
    {
      label: 'Healthy Datasets',
      value: healthyCount,
      helper: 'Within nominal baselines',
      icon: CheckCircle2,
      accent: 'text-success bg-[var(--dd-success-soft)] border-[var(--dd-success-border)]',
    },
  ]

  const animActive = preferences.chartAnimations

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        eyebrow="Observatory Overview"
        title="Welcome to DataDrift Observatory"
        description="Here's an overview of your data ecosystem."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              leftIcon={RefreshCw}
              loading={refreshing}
              onClick={handleRefresh}
            >
              Refresh Snapshot
            </Button>
            <Link to="/drift-analysis">
              <Button size="sm" rightIcon={ArrowRight}>
                Run Drift Scan
              </Button>
            </Link>
          </>
        }
      />

      <SimulatedNotice />

      {/* KPI Cards */}
      {refreshing ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} padding="md">
              <Skeleton className="h-4 w-32 mb-4" />
              <Skeleton className="h-8 w-20 mb-2" />
              <Skeleton className="h-3 w-40" />
            </Card>
          ))}
        </div>
      ) : (
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon
            return (
              <StaggerItem key={kpi.label}>
                <Card variant="glass" interactive className="h-full">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-fg-secondary">{kpi.label}</p>
                      <p className="mt-2 font-display text-3xl font-extrabold text-fg">
                        <AnimatedCounter value={kpi.value} />
                      </p>
                      <p className="mt-1 text-[11px] text-fg-muted">{kpi.helper}</p>
                    </div>
                    <div
                      className={`h-10 w-10 rounded-[var(--dd-radius-md)] border flex items-center justify-center shrink-0 ${kpi.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                </Card>
              </StaggerItem>
            )
          })}
        </StaggerGrid>
      )}

      {/* Charts Row: Drift Activity + Dataset Health Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-8">
          <CardHeader>
            <div>
              <CardTitle>Drift Activity Over Time</CardTitle>
              <CardDescription>
                Simulated average PSI drift score across monitored feeds ({dateRange} window).
              </CardDescription>
            </div>
            <Badge variant="primary" size="sm" dot>
              Baseline 0.15
            </Badge>
          </CardHeader>
          <CardContent>
            {refreshing ? (
              <Skeleton className="h-[260px] w-full" />
            ) : (
              <div className="h-[260px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendSeries} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="date" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 0.3]} />
                    <Tooltip content={<ChartTooltip formatter={(v) => v.toFixed(2)} />} />
                    <Line
                      type="monotone"
                      dataKey="score"
                      name="Avg Drift Score"
                      stroke="#8B5CF6"
                      strokeWidth={2.5}
                      dot={{ r: 3.5, fill: '#38BDF8', stroke: '#080B16', strokeWidth: 2 }}
                      activeDot={{ r: 6, fill: '#38BDF8' }}
                      isAnimationActive={animActive}
                    />
                    <Line
                      type="monotone"
                      dataKey="baseline"
                      name="Warning Baseline"
                      stroke="#F59E0B"
                      strokeDasharray="5 5"
                      strokeWidth={1.5}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-4 flex flex-col">
          <CardHeader>
            <div>
              <CardTitle>Dataset Health</CardTitle>
              <CardDescription>Distribution by monitoring status.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between">
            <div className="h-[195px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthBreakdown}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={56}
                    outerRadius={80}
                    paddingAngle={4}
                    stroke="none"
                    isAnimationActive={animActive}
                  >
                    {healthBreakdown.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold text-fg">{datasets.length}</span>
                <span className="text-[11px] text-fg-muted">Total</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              {healthBreakdown.map((entry) => (
                <div
                  key={entry.name}
                  className="rounded-[var(--dd-radius-sm)] border border-border-subtle bg-bg/40 px-2.5 py-2 text-center"
                >
                  <span
                    className="inline-block h-2 w-2 rounded-full mb-1"
                    style={{ backgroundColor: entry.color }}
                  />
                  <p className="text-xs font-bold text-fg">{entry.value}</p>
                  <p className="text-[10px] text-fg-muted">{entry.name}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Distribution + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Dataset Distribution by Category</CardTitle>
              <CardDescription>Number of tracked public datasets per domain.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[240px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryBreakdown} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="cat-bar-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="category" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(139,92,246,0.08)' }} />
                  <Bar
                    dataKey="count"
                    name="Datasets"
                    fill="url(#cat-bar-grad)"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={44}
                    isAnimationActive={animActive}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest dataset updates and drift events.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ol className="space-y-4">
              {RECENT_ACTIVITY.map((event) => (
                <li key={event.id} className="flex items-start gap-3">
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${ACTIVITY_DOT[event.type] || 'bg-secondary'}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-fg leading-snug">{event.title}</p>
                      <span className="text-[10px] text-fg-muted whitespace-nowrap shrink-0">
                        {event.time}
                      </span>
                    </div>
                    <p className="text-[11px] text-fg-secondary mt-0.5 leading-relaxed">
                      {event.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      {/* Dataset Table + Alert Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card className="xl:col-span-8" padding="none">
          <div className="p-5 sm:p-6 pb-3 flex items-center justify-between gap-3">
            <div>
              <CardTitle>Monitored Datasets</CardTitle>
              <CardDescription>Quick health overview across active public sources.</CardDescription>
            </div>
            <Link to="/datasets">
              <Button variant="ghost" size="sm" rightIcon={ArrowRight}>
                View All
              </Button>
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-y border-border-subtle text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                  <th className="py-3 px-4">Dataset Name</th>
                  <th className="py-3 px-2.5">Category</th>
                  <th className="py-3 px-2.5 hidden 2xl:table-cell">Updated</th>
                  <th className="py-3 px-2.5">Drift</th>
                  <th className="py-3 px-2.5">Health</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-sm">
                {datasets.slice(0, 6).map((ds) => (
                  <tr key={ds.id} className="hover:bg-[var(--dd-hover-overlay)] transition-colors">
                    <td className="py-3 px-4 font-medium text-fg text-xs max-w-[200px] truncate">{ds.name}</td>
                    <td className="py-3 px-2.5 text-xs text-fg-secondary whitespace-nowrap">
                      {ds.category}
                    </td>
                    <td className="py-3 px-2.5 text-xs text-fg-muted font-mono whitespace-nowrap hidden 2xl:table-cell">
                      {ds.lastUpdated}
                    </td>
                    <td className="py-3 px-2.5 text-xs font-mono font-semibold text-fg dd-font-tabular">
                      {ds.driftScore.toFixed(2)}
                    </td>
                    <td className="py-3 px-2.5 whitespace-nowrap">
                      <Badge size="sm" variant={STATUS_BADGE[ds.status]} dot>
                        {ds.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedDatasetId(ds.id)
                          navigate('/drift-analysis')
                        }}
                      >
                        Inspect
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="xl:col-span-4 flex flex-col">
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="h-4.5 w-4.5 text-critical" />
                Active Alerts
              </CardTitle>
              <CardDescription>Recent warning & critical events.</CardDescription>
            </div>
            <Link to="/anomalies">
              <Button variant="ghost" size="sm">
                Triage
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-3 flex-1">
            {recentAlerts.length === 0 ? (
              <p className="text-sm text-fg-secondary py-6 text-center">
                No active unresolved alerts. All monitored datasets look calm!
              </p>
            ) : (
              recentAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-[var(--dd-radius-md)] border border-border-subtle bg-bg/45 p-3.5 hover:border-border-default transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <Badge
                      size="sm"
                      variant={alert.severity === 'Critical' ? 'critical' : 'warning'}
                      dot
                      pulse={alert.severity === 'Critical'}
                    >
                      {alert.severity}
                    </Badge>
                    <span className="text-[10px] font-mono text-fg-muted">{alert.id}</span>
                  </div>
                  <p className="text-xs font-semibold text-fg leading-snug">{alert.dataset}</p>
                  <p className="text-[11px] text-fg-secondary mt-1 line-clamp-2">
                    {alert.description}
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
