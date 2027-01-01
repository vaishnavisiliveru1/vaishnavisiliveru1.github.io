import { Download, Eye, FileBarChart2, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Badge,
  Button,
  Card,
  ChartTooltip,
  Input,
  Modal,
  SectionHeader,
  Select,
  SimulatedNotice,
} from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { REPORT_TYPES } from '@/data/reports'
import { exportReportToPdf } from '@/lib/pdfExport'

export function ReportsPage() {
  const { reports, createReport, datasets, notify } = useApp()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [previewReport, setPreviewReport] = useState(null)

  const [genOpen, setGenOpen] = useState(false)
  const [genTitle, setGenTitle] = useState('')
  const [genType, setGenType] = useState('Data Drift Report')
  const [genDatasetId, setGenDatasetId] = useState(datasets[0]?.id || '')

  const filteredReports = useMemo(() => {
    const q = search.trim().toLowerCase()
    return reports.filter((r) => {
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.dataset.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q)
      const matchType = typeFilter === 'All' || r.type === typeFilter
      return matchQ && matchType
    })
  }, [reports, search, typeFilter])

  const handleExport = (report) => {
    try {
      exportReportToPdf(report)
      notify(`Exported ${report.id}.pdf successfully.`, 'success')
    } catch {
      notify('Unable to generate PDF in this browser.', 'error')
    }
  }

  const handleGenerate = (e) => {
    e.preventDefault()
    const dataset = datasets.find((d) => d.id === genDatasetId) || datasets[0]
    const newReport = {
      id: `RPT-${2042 + reports.length}`,
      title: genTitle.trim() || `${dataset.name} — ${genType}`,
      type: genType,
      dataset: dataset.name,
      generatedAt: new Date().toISOString().slice(0, 10),
      author: 'Observatory Demo Generator',
      status: 'Ready',
      overallScore: `${dataset.driftScore.toFixed(2)} (${dataset.status})`,
      summary: `Simulated ${genType.toLowerCase()} generated client-side for ${dataset.name} (${dataset.records.toLocaleString()} records across ${dataset.features} features).`,
      metrics: [
        { label: 'Records Evaluated', value: dataset.records.toLocaleString() },
        { label: 'Total Features', value: String(dataset.features) },
        { label: 'Drift Score', value: dataset.driftScore.toFixed(2) },
        { label: 'Health Status', value: dataset.status },
      ],
      driftFindings: [
        `Headline drift score recorded at ${dataset.driftScore.toFixed(2)} (${dataset.status} band, simulated).`,
        `Missing values average ${dataset.missingValuesPct}% across monitored schema columns.`,
      ],
      anomalyFindings: [
        dataset.status === 'Healthy'
          ? 'No active critical anomalies detected during this simulated scan.'
          : `Elevated distribution shift flagged for review under ${dataset.category} policy thresholds.`,
      ],
      recommendations: [
        'Schedule baseline verification after the next dataset refresh cycle.',
        'Cross-check upstream source schema notes before retraining downstream consumers.',
      ],
      chartData: [
        { label: 'W1', score: Number(Math.max(0.03, dataset.driftScore - 0.08).toFixed(2)) },
        { label: 'W2', score: Number(Math.max(0.04, dataset.driftScore - 0.05).toFixed(2)) },
        { label: 'W3', score: Number(Math.max(0.05, dataset.driftScore - 0.03).toFixed(2)) },
        { label: 'W4', score: Number(Math.max(0.05, dataset.driftScore - 0.01).toFixed(2)) },
        { label: 'W5', score: dataset.driftScore },
      ],
    }

    createReport(newReport)
    setGenOpen(false)
    setGenTitle('')
    setPreviewReport(newReport)
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        eyebrow="Audit & Exports"
        title="Reports"
        description="Preview dataset health, drift, feature, and anomaly reports and export formatted PDFs directly in your browser."
        actions={
          <Button leftIcon={Plus} onClick={() => setGenOpen(true)}>
            Generate Report
          </Button>
        }
      />

      <SimulatedNotice text="Reports contain simulated frontend data. PDF exports are generated client-side using jsPDF as crisp vector documents." />

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Reports', value: reports.length },
          {
            label: 'Drift Audits',
            value: reports.filter((r) => r.type === 'Data Drift Report').length,
          },
          {
            label: 'Health Reports',
            value: reports.filter((r) => r.type === 'Dataset Health Report').length,
          },
          {
            label: 'Anomaly Digests',
            value: reports.filter((r) => r.type === 'Anomaly Detection Report').length,
          },
        ].map((kpi) => (
          <Card key={kpi.label} variant="glass">
            <p className="text-xs text-fg-muted">{kpi.label}</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-fg dd-font-tabular">
              {kpi.value}
            </p>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card padding="sm">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-7">
            <Input
              label="Search reports"
              placeholder="Report ID, title, or dataset..."
              leftIcon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="sm:col-span-5">
            <Select
              label="Report Type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              options={REPORT_TYPES.map((t) => ({ value: t, label: t }))}
            />
          </div>
        </div>
      </Card>

      {/* Reports Table */}
      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                <th className="py-3 px-4">Report</th>
                <th className="py-3 px-2.5">Type</th>
                <th className="py-3 px-2.5 hidden xl:table-cell">Dataset</th>
                <th className="py-3 px-2.5 hidden lg:table-cell">Generated</th>
                <th className="py-3 px-2.5">Score</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-sm">
              {filteredReports.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-fg-secondary">
                    No reports match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-[var(--dd-hover-overlay)] transition-colors">
                    <td className="py-3 px-4 max-w-[260px]">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileBarChart2 className="h-4 w-4 text-secondary shrink-0" />
                        <div className="min-w-0">
                          <p className="font-semibold text-fg text-xs sm:text-sm truncate">
                            {report.title}
                          </p>
                          <p className="font-mono text-[11px] text-fg-muted">{report.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2.5 whitespace-nowrap">
                      <Badge size="sm" variant="primary">
                        {report.type.replace(' Report', '')}
                      </Badge>
                    </td>
                    <td className="py-3 px-2.5 text-xs text-fg-secondary max-w-[180px] truncate hidden xl:table-cell">
                      {report.dataset}
                    </td>
                    <td className="py-3 px-2.5 font-mono text-xs text-fg-muted whitespace-nowrap hidden lg:table-cell">
                      {report.generatedAt}
                    </td>
                    <td className="py-3 px-2.5 font-mono text-xs font-semibold text-fg whitespace-nowrap">
                      {report.overallScore}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          leftIcon={Eye}
                          onClick={() => setPreviewReport(report)}
                        >
                          Preview
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          leftIcon={Download}
                          onClick={() => handleExport(report)}
                        >
                          PDF
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Report Preview Modal */}
      <Modal
        open={Boolean(previewReport)}
        onClose={() => setPreviewReport(null)}
        title={previewReport?.title}
        description={
          previewReport
            ? `${previewReport.id} · ${previewReport.type} · ${previewReport.dataset} · ${previewReport.generatedAt}`
            : ''
        }
        size="xl"
        footer={
          previewReport && (
            <>
              <Button variant="ghost" onClick={() => setPreviewReport(null)}>
                Close
              </Button>
              <Button leftIcon={Download} onClick={() => handleExport(previewReport)}>
                Export PDF
              </Button>
            </>
          )
        }
      >
        {previewReport && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-fg-muted mb-1.5">
                Executive Summary
              </h3>
              <p className="text-sm text-fg leading-relaxed">{previewReport.summary}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {previewReport.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-[var(--dd-radius-md)] border border-border-subtle bg-bg/45 p-3"
                >
                  <p className="text-[11px] text-fg-muted">{m.label}</p>
                  <p className="text-base font-bold text-fg mt-1 dd-font-tabular">{m.value}</p>
                </div>
              ))}
            </div>

            {previewReport.chartData?.length > 0 && (
              <div className="rounded-[var(--dd-radius-lg)] border border-border-subtle bg-bg/35 p-4">
                <p className="text-xs font-semibold text-fg-secondary mb-3">
                  Simulated Drift Trajectory
                </p>
                <div className="h-[190px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={previewReport.chartData} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
                      <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
                      <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<ChartTooltip formatter={(v) => v.toFixed(2)} />} />
                      <Bar dataKey="score" name="Drift Score" fill="#8B5CF6" radius={[5, 5, 0, 0]} maxBarSize={44} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-[var(--dd-radius-md)] border border-border-subtle bg-bg/35 p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2">
                  Drift Findings
                </h4>
                <ul className="space-y-1.5 text-xs text-fg-secondary list-disc pl-4">
                  {previewReport.driftFindings.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[var(--dd-radius-md)] border border-border-subtle bg-bg/35 p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-warning mb-2">
                  Anomaly Findings
                </h4>
                <ul className="space-y-1.5 text-xs text-fg-secondary list-disc pl-4">
                  {previewReport.anomalyFindings.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-[var(--dd-radius-md)] border border-success/25 bg-[var(--dd-success-soft)] p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-success mb-2">
                Recommendations
              </h4>
              <ul className="space-y-1.5 text-xs text-fg list-disc pl-4">
                {previewReport.recommendations.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      {/* Generate Report Modal */}
      <Modal
        open={genOpen}
        onClose={() => setGenOpen(false)}
        title="Generate New Report (Simulated)"
        description="Creates a client-side report preview from illustrative dataset metrics."
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setGenOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="generate-report-form">
              Generate & Preview
            </Button>
          </>
        }
      >
        <form id="generate-report-form" onSubmit={handleGenerate} className="space-y-4">
          <Input
            label="Report Title (Optional)"
            placeholder="e.g. Monthly Drift Executive Summary"
            value={genTitle}
            onChange={(e) => setGenTitle(e.target.value)}
          />
          <Select
            label="Report Type"
            value={genType}
            onChange={(e) => setGenType(e.target.value)}
            options={REPORT_TYPES.filter((t) => t !== 'All').map((t) => ({ value: t, label: t }))}
          />
          <Select
            label="Target Dataset"
            value={genDatasetId}
            onChange={(e) => setGenDatasetId(e.target.value)}
            options={datasets.map((d) => ({ value: d.id, label: d.name }))}
          />
        </form>
      </Modal>
    </div>
  )
}
