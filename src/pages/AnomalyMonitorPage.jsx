import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Eye,
  Search,
  ShieldAlert,
} from 'lucide-react'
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
  AnimatedCounter,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartTooltip,
  Drawer,
  Input,
  SectionHeader,
  Select,
  SimulatedNotice,
} from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { ANOMALY_TIMELINE } from '@/data/anomalies'

const STATUS_BADGE = {
  Open: 'critical',
  Reviewed: 'warning',
  Resolved: 'success',
}

export function AnomalyMonitorPage() {
  const { anomalies, updateAnomalyStatus } = useApp()
  const [search, setSearch] = useState('')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortBy, setSortBy] = useState('dateDesc')
  const [selectedId, setSelectedId] = useState(null)

  const selectedAnomaly = useMemo(
    () => anomalies.find((a) => a.id === selectedId) || null,
    [anomalies, selectedId],
  )

  const summary = useMemo(() => {
    return {
      total: anomalies.length,
      critical: anomalies.filter((a) => a.severity === 'Critical' && a.status !== 'Resolved').length,
      warning: anomalies.filter((a) => a.severity === 'Warning' && a.status !== 'Resolved').length,
      resolved: anomalies.filter((a) => a.status === 'Resolved').length,
    }
  }, [anomalies])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = anomalies.filter((a) => {
      const matchQ =
        !q ||
        a.id.toLowerCase().includes(q) ||
        a.dataset.toLowerCase().includes(q) ||
        a.feature.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
      const matchSeverity = severityFilter === 'All' || a.severity === severityFilter
      const matchStatus = statusFilter === 'All' || a.status === statusFilter
      return matchQ && matchSeverity && matchStatus
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'dateDesc') return b.date.localeCompare(a.date)
      if (sortBy === 'dateAsc') return a.date.localeCompare(b.date)
      if (sortBy === 'severity') {
        const rank = { Critical: 2, Warning: 1 }
        return (rank[b.severity] || 0) - (rank[a.severity] || 0)
      }
      return a.id.localeCompare(b.id)
    })
  }, [anomalies, search, severityFilter, statusFilter, sortBy])

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        eyebrow="Incident Triage"
        title="Anomaly Monitor"
        description="Investigate unexpected spikes, category shifts, and missingness events across tracked datasets."
      />

      <SimulatedNotice text="All anomaly records are simulated. Status updates (Reviewed / Resolved) persist live across your current session and sidebar badge." />

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Anomalies', value: summary.total, icon: ShieldAlert, cls: 'text-secondary bg-[var(--dd-secondary-soft)] border-[var(--dd-secondary-border)]' },
          { label: 'Critical Active', value: summary.critical, icon: AlertOctagon, cls: 'text-critical bg-[var(--dd-critical-soft)] border-[var(--dd-critical-border)]' },
          { label: 'Warning Active', value: summary.warning, icon: AlertTriangle, cls: 'text-warning bg-[var(--dd-warning-soft)] border-[var(--dd-warning-border)]' },
          { label: 'Resolved', value: summary.resolved, icon: CheckCircle2, cls: 'text-success bg-[var(--dd-success-soft)] border-[var(--dd-success-border)]' },
        ].map((item) => {
          const Icon = item.icon
          return (
            <Card key={item.label} variant="glass" interactive>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-fg-secondary">{item.label}</p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-fg">
                    <AnimatedCounter value={item.value} />
                  </p>
                </div>
                <div className={`h-10 w-10 rounded-[var(--dd-radius-md)] border flex items-center justify-center shrink-0 ${item.cls}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Anomaly Timeline + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-8">
          <CardHeader>
            <div>
              <CardTitle>Anomaly Timeline</CardTitle>
              <CardDescription>Daily count of simulated critical, warning, and resolved events.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[240px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ANOMALY_TIMELINE} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="critical" name="Critical" stackId="a" fill="#EF4444" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="warning" name="Warning" stackId="a" fill="#F59E0B" />
                  <Bar dataKey="resolved" name="Resolved" stackId="a" fill="#22C55E" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader>
            <div>
              <CardTitle>Latest Events</CardTitle>
              <CardDescription>Quick jump to recent incidents.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {anomalies.slice(0, 3).map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setSelectedId(a.id)}
                className="w-full text-left rounded-[var(--dd-radius-md)] border border-border-subtle bg-bg/45 p-3 hover:border-secondary/45 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-[11px] font-semibold text-secondary">{a.id}</span>
                  <Badge size="sm" variant={a.severity === 'Critical' ? 'critical' : 'warning'} dot>
                    {a.severity}
                  </Badge>
                </div>
                <p className="text-xs font-semibold text-fg truncate">{a.dataset}</p>
                <p className="text-[11px] text-fg-muted mt-0.5 truncate">{a.feature}</p>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card padding="sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
          <div className="lg:col-span-5">
            <Input
              label="Search anomalies"
              placeholder="ID, dataset, feature, description..."
              leftIcon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="lg:col-span-2">
            <Select
              label="Severity"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              options={[
                { value: 'All', label: 'All Severities' },
                { value: 'Critical', label: 'Critical' },
                { value: 'Warning', label: 'Warning' },
              ]}
            />
          </div>
          <div className="lg:col-span-3">
            <Select
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'All', label: 'All Statuses' },
                { value: 'Open', label: 'Open' },
                { value: 'Reviewed', label: 'Reviewed' },
                { value: 'Resolved', label: 'Resolved' },
              ]}
            />
          </div>
          <div className="lg:col-span-2">
            <Select
              label="Sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: 'dateDesc', label: 'Newest' },
                { value: 'dateAsc', label: 'Oldest' },
                { value: 'severity', label: 'Severity' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Anomaly Events Table */}
      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-2.5">Dataset</th>
                <th className="py-3 px-2.5 hidden xl:table-cell">Feature</th>
                <th className="py-3 px-2.5 hidden lg:table-cell">Date</th>
                <th className="py-3 px-2.5">Severity</th>
                <th className="py-3 px-2.5">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-fg-secondary">
                    No anomaly events match your active filters.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[var(--dd-hover-overlay)] transition-colors">
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-secondary whitespace-nowrap">
                      {item.id}
                    </td>
                    <td className="py-3 px-2.5 max-w-[230px]">
                      <p className="text-xs font-semibold text-fg truncate">{item.dataset}</p>
                      <p className="text-[11px] text-fg-muted truncate">{item.description}</p>
                    </td>
                    <td className="py-3 px-2.5 font-mono text-xs text-fg-secondary whitespace-nowrap hidden xl:table-cell">
                      {item.feature}
                    </td>
                    <td className="py-3 px-2.5 font-mono text-xs text-fg-muted whitespace-nowrap hidden lg:table-cell">
                      {item.date}
                    </td>
                    <td className="py-3 px-2.5 whitespace-nowrap">
                      <Badge
                        size="sm"
                        variant={item.severity === 'Critical' ? 'critical' : 'warning'}
                        dot
                        pulse={item.severity === 'Critical' && item.status === 'Open'}
                      >
                        {item.severity}
                      </Badge>
                    </td>
                    <td className="py-3 px-2.5 whitespace-nowrap">
                      <Badge size="sm" variant={STATUS_BADGE[item.status]}>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          leftIcon={Eye}
                          onClick={() => setSelectedId(item.id)}
                        >
                          Details
                        </Button>
                        {item.status !== 'Resolved' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateAnomalyStatus(item.id, 'Resolved')}
                          >
                            Resolve
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Slide-over Detail Drawer */}
      <Drawer
        open={Boolean(selectedAnomaly)}
        onClose={() => setSelectedId(null)}
        title={selectedAnomaly ? `${selectedAnomaly.id} · ${selectedAnomaly.feature}` : ''}
        subtitle={selectedAnomaly?.dataset}
        footer={
          selectedAnomaly && (
            <>
              <Button
                variant="secondary"
                disabled={selectedAnomaly.status === 'Reviewed' || selectedAnomaly.status === 'Resolved'}
                onClick={() => updateAnomalyStatus(selectedAnomaly.id, 'Reviewed')}
              >
                Mark as Reviewed
              </Button>
              <Button
                disabled={selectedAnomaly.status === 'Resolved'}
                leftIcon={CheckCircle2}
                onClick={() => updateAnomalyStatus(selectedAnomaly.id, 'Resolved')}
              >
                {selectedAnomaly.status === 'Resolved' ? 'Resolved' : 'Mark as Resolved'}
              </Button>
            </>
          )
        }
      >
        {selectedAnomaly && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant={selectedAnomaly.severity === 'Critical' ? 'critical' : 'warning'}
                dot
              >
                {selectedAnomaly.severity} Severity
              </Badge>
              <Badge variant={STATUS_BADGE[selectedAnomaly.status]}>{selectedAnomaly.status}</Badge>
              <span className="text-xs font-mono text-fg-muted ml-auto">{selectedAnomaly.date}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[var(--dd-radius-md)] border border-critical/30 bg-[var(--dd-critical-soft)] p-3.5">
                <p className="text-[11px] text-fg-secondary">Observed Value</p>
                <p className="text-sm font-mono font-bold text-fg mt-1">
                  {selectedAnomaly.observedValue}
                </p>
              </div>
              <div className="rounded-[var(--dd-radius-md)] border border-success/30 bg-[var(--dd-success-soft)] p-3.5">
                <p className="text-[11px] text-fg-secondary">Expected Range</p>
                <p className="text-sm font-mono font-bold text-fg mt-1">
                  {selectedAnomaly.expectedRange}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-fg-muted mb-1.5">
                Summary Description
              </h3>
              <p className="text-sm text-fg leading-relaxed">{selectedAnomaly.description}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-fg-muted mb-1.5">
                Detection Explanation (Simulated)
              </h3>
              <p className="text-sm text-fg-secondary leading-relaxed">
                {selectedAnomaly.explanation}
              </p>
            </div>

            <div className="rounded-[var(--dd-radius-md)] border border-primary/25 bg-[var(--dd-primary-soft)] p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">
                Suggested Investigation
              </h3>
              <p className="text-sm text-fg leading-relaxed">{selectedAnomaly.suggestion}</p>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  )
}
