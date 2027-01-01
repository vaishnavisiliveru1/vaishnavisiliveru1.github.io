import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Database,
  FileSpreadsheet,
  GitBranch,
  LayoutGrid,
  List,
  Search,
  Upload,
} from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardTitle,
  Input,
  Modal,
  SectionHeader,
  Select,
  SimulatedNotice,
} from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { DATASET_CATEGORIES, DATASET_STATUSES } from '@/data/datasets'

const STATUS_BADGE = {
  Healthy: 'success',
  Warning: 'warning',
  Critical: 'critical',
}

const PAGE_SIZE = 6

export function DatasetsPage() {
  const navigate = useNavigate()
  const { datasets, addDataset, globalSearch, setGlobalSearch, setSelectedDatasetId, preferences } =
    useApp()

  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')
  const [sortBy, setSortBy] = useState('driftDesc')
  const [viewMode, setViewMode] = useState(preferences.defaultDashboardView || 'grid')
  const [page, setPage] = useState(1)
  const [detailDataset, setDetailDataset] = useState(null)

  // CSV Upload modal state (frontend-only preview)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [csvError, setCsvError] = useState('')
  const [csvPreview, setCsvPreview] = useState(null)
  const [uploadName, setUploadName] = useState('')
  const [uploadCategory, setUploadCategory] = useState('Other')
  const fileInputRef = useRef(null)

  const filteredDatasets = useMemo(() => {
    const query = globalSearch.trim().toLowerCase()
    const list = datasets.filter((ds) => {
      const matchesQuery =
        !query ||
        ds.name.toLowerCase().includes(query) ||
        ds.description.toLowerCase().includes(query) ||
        ds.source.toLowerCase().includes(query) ||
        ds.category.toLowerCase().includes(query)
      const matchesCategory = category === 'All' || ds.category === category
      const matchesStatus = status === 'All' || ds.status === status
      return matchesQuery && matchesCategory && matchesStatus
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'driftDesc') return b.driftScore - a.driftScore
      if (sortBy === 'driftAsc') return a.driftScore - b.driftScore
      if (sortBy === 'recordsDesc') return b.records - a.records
      if (sortBy === 'nameAsc') return a.name.localeCompare(b.name)
      return 0
    })
  }, [datasets, globalSearch, category, status, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredDatasets.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paginated = filteredDatasets.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    setCsvError('')
    setCsvPreview(null)
    if (!file) return

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setCsvError('Please select a valid .csv file.')
      return
    }
    if (file.size === 0) {
      setCsvError('The selected CSV file is empty.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const text = String(reader.result || '').trim()
      const lines = text.split(/\r?\n/).filter(Boolean)
      if (lines.length < 2) {
        setCsvError('CSV must contain a header row and at least one data row.')
        return
      }
      const headers = lines[0].split(',').map((h) => h.trim().replace(/^"|"$/g, ''))
      const rows = lines.slice(1, 6).map((line) => {
        const vals = line.split(',').map((v) => v.trim().replace(/^"|"$/g, ''))
        return headers.reduce((acc, col, idx) => {
          acc[col] = vals[idx] ?? ''
          return acc
        }, {})
      })
      setUploadName(file.name.replace(/\.csv$/i, '').replace(/[_-]+/g, ' '))
      setCsvPreview({
        fileName: file.name,
        fileSizeKb: (file.size / 1024).toFixed(1),
        totalRows: lines.length - 1,
        headers,
        rows,
      })
    }
    reader.onerror = () => setCsvError('Unable to read the selected file.')
    reader.readAsText(file)
  }

  const handleAddCsvDataset = () => {
    if (!csvPreview) return
    const newDataset = {
      id: `ds-local-${Date.now()}`,
      name: uploadName.trim() || csvPreview.fileName,
      description: `Local client-side CSV preview loaded from ${csvPreview.fileName}. Not uploaded to any server.`,
      source: 'Local CSV Preview',
      category: uploadCategory,
      records: csvPreview.totalRows,
      features: csvPreview.headers.length,
      numericalFeatures: Math.ceil(csvPreview.headers.length / 2),
      categoricalFeatures: Math.floor(csvPreview.headers.length / 2),
      missingValuesPct: 0.0,
      driftScore: 0.06,
      status: 'Healthy',
      lastUpdated: new Date().toISOString().slice(0, 10),
      refreshCycle: 'Manual',
      owner: 'Local Session',
      columns: csvPreview.headers.map((col) => ({
        name: col,
        type: 'Detected',
        missing: '0.0%',
        drift: 'Low',
      })),
      sampleRows: csvPreview.rows,
    }
    addDataset(newDataset)
    setUploadOpen(false)
    setCsvPreview(null)
    setCsvError('')
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        eyebrow="Dataset Discovery"
        title="Dataset Explorer"
        description="Search, filter, sort, and inspect monitored public datasets or preview a local CSV file."
        actions={
          <Button leftIcon={Upload} onClick={() => setUploadOpen(true)}>
            Upload CSV Preview
          </Button>
        }
      />

      <SimulatedNotice text="Catalog entries are illustrative sample datasets. CSV files are parsed strictly in your browser and never sent to a server." />

      {/* Filter Toolbar */}
      <Card padding="sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
          <div className="lg:col-span-4">
            <Input
              label="Search catalog"
              placeholder="Name, source, keyword..."
              leftIcon={Search}
              value={globalSearch}
              onChange={(e) => {
                setGlobalSearch(e.target.value)
                setPage(1)
              }}
            />
          </div>
          <div className="lg:col-span-2">
            <Select
              label="Category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value)
                setPage(1)
              }}
              options={DATASET_CATEGORIES.map((c) => ({ value: c, label: c }))}
            />
          </div>
          <div className="lg:col-span-2">
            <Select
              label="Health Status"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value)
                setPage(1)
              }}
              options={DATASET_STATUSES.map((s) => ({ value: s, label: s }))}
            />
          </div>
          <div className="lg:col-span-2">
            <Select
              label="Sort by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: 'driftDesc', label: 'Highest Drift' },
                { value: 'driftAsc', label: 'Lowest Drift' },
                { value: 'recordsDesc', label: 'Most Records' },
                { value: 'nameAsc', label: 'Name (A–Z)' },
              ]}
            />
          </div>
          <div className="lg:col-span-2 flex items-center justify-end gap-1.5">
            <Button
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
              size="icon"
              aria-label="Grid view"
              onClick={() => setViewMode('grid')}
              className="border border-border-subtle"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'table' ? 'secondary' : 'ghost'}
              size="icon"
              aria-label="Table view"
              onClick={() => setViewMode('table')}
              className="border border-border-subtle"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs text-fg-muted">
        <span>
          Showing <strong className="text-fg">{paginated.length}</strong> of{' '}
          <strong className="text-fg">{filteredDatasets.length}</strong> datasets
        </span>
        {(globalSearch || category !== 'All' || status !== 'All') && (
          <button
            type="button"
            onClick={() => {
              setGlobalSearch('')
              setCategory('All')
              setStatus('All')
              setPage(1)
            }}
            className="text-secondary hover:underline cursor-pointer"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Empty state */}
      {paginated.length === 0 ? (
        <Card className="py-12 text-center">
          <Database className="h-8 w-8 text-fg-muted mx-auto mb-3" />
          <CardTitle>No datasets match your filters</CardTitle>
          <CardDescription className="mt-1">
            Try clearing the search query or selecting a different category or status.
          </CardDescription>
        </Card>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {paginated.map((ds) => (
            <Card key={ds.id} variant="glass" interactive className="flex flex-col h-full">
              <div className="flex items-start justify-between gap-2 mb-3">
                <Badge size="sm" variant="primary">
                  {ds.category}
                </Badge>
                <Badge size="sm" variant={STATUS_BADGE[ds.status]} dot>
                  {ds.status}
                </Badge>
              </div>

              <h3 className="text-base font-bold text-fg leading-snug">{ds.name}</h3>
              <p className="text-xs text-fg-secondary mt-1.5 leading-relaxed flex-1">
                {ds.description}
              </p>

              <p className="text-[11px] font-mono text-fg-muted mt-3 truncate">Source: {ds.source}</p>

              <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-border-subtle text-center">
                <div>
                  <p className="text-xs font-bold text-fg dd-font-tabular">
                    {ds.records.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-fg-muted">Records</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-fg dd-font-tabular">{ds.features}</p>
                  <p className="text-[10px] text-fg-muted">Features</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-fg dd-font-tabular">
                    {ds.driftScore.toFixed(2)}
                  </p>
                  <p className="text-[10px] text-fg-muted">Drift</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-border-subtle">
                <span className="text-[11px] text-fg-muted">Updated {ds.lastUpdated}</span>
                <Button size="sm" variant="secondary" onClick={() => setDetailDataset(ds)}>
                  Inspect Dataset
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card padding="none">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-subtle text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                  <th className="py-3 px-5">Dataset</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Records</th>
                  <th className="py-3 px-3">Features</th>
                  <th className="py-3 px-3">Drift</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-sm">
                {paginated.map((ds) => (
                  <tr key={ds.id} className="hover:bg-[var(--dd-hover-overlay)] transition-colors">
                    <td className="py-3 px-5">
                      <p className="font-semibold text-fg whitespace-nowrap">{ds.name}</p>
                      <p className="text-[11px] text-fg-muted">{ds.source}</p>
                    </td>
                    <td className="py-3 px-3 text-xs text-fg-secondary whitespace-nowrap">
                      {ds.category}
                    </td>
                    <td className="py-3 px-3 text-xs font-mono text-fg dd-font-tabular whitespace-nowrap">
                      {ds.records.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-xs font-mono text-fg dd-font-tabular">
                      {ds.features}
                    </td>
                    <td className="py-3 px-3 text-xs font-mono font-semibold text-fg dd-font-tabular">
                      {ds.driftScore.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <Badge size="sm" variant={STATUS_BADGE[ds.status]} dot>
                        {ds.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-5 text-right whitespace-nowrap">
                      <Button size="sm" variant="ghost" onClick={() => setDetailDataset(ds)}>
                        Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            disabled={safePage <= 1}
            leftIcon={ChevronLeft}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Prev
          </Button>
          <span className="text-xs text-fg-secondary px-3 font-mono">
            Page {safePage} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={safePage >= totalPages}
            rightIcon={ChevronRight}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </div>
      )}

      {/* Dataset Detail Modal */}
      <Modal
        open={Boolean(detailDataset)}
        onClose={() => setDetailDataset(null)}
        title={detailDataset?.name}
        description={detailDataset?.description}
        size="xl"
        footer={
          detailDataset && (
            <>
              <Button
                variant="outline"
                leftIcon={GitBranch}
                onClick={() => {
                  setSelectedDatasetId(detailDataset.id)
                  setDetailDataset(null)
                  navigate('/feature-analysis')
                }}
              >
                Feature Analysis
              </Button>
              <Button
                leftIcon={Activity}
                onClick={() => {
                  setSelectedDatasetId(detailDataset.id)
                  setDetailDataset(null)
                  navigate('/drift-analysis')
                }}
              >
                Run Drift Detection
              </Button>
            </>
          )
        }
      >
        {detailDataset && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Records', value: detailDataset.records.toLocaleString() },
                { label: 'Features', value: detailDataset.features },
                { label: 'Drift Score', value: detailDataset.driftScore.toFixed(2) },
                { label: 'Status', value: detailDataset.status },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[var(--dd-radius-md)] border border-border-subtle bg-bg/45 p-3"
                >
                  <p className="text-[11px] text-fg-muted">{stat.label}</p>
                  <p className="text-base font-bold text-fg mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-sm font-semibold text-fg mb-2.5">Schema Snapshot</h3>
              <div className="overflow-x-auto rounded-[var(--dd-radius-md)] border border-border-subtle">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-bg/55 text-fg-muted uppercase tracking-wider">
                    <tr>
                      <th className="py-2.5 px-3.5">Column</th>
                      <th className="py-2.5 px-3.5">Type</th>
                      <th className="py-2.5 px-3.5">Missing</th>
                      <th className="py-2.5 px-3.5">Drift Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {detailDataset.columns.map((col) => (
                      <tr key={col.name}>
                        <td className="py-2.5 px-3.5 font-mono text-fg">{col.name}</td>
                        <td className="py-2.5 px-3.5 text-fg-secondary">{col.type}</td>
                        <td className="py-2.5 px-3.5 font-mono text-fg-secondary">{col.missing}</td>
                        <td className="py-2.5 px-3.5">
                          <Badge
                            size="sm"
                            variant={
                              col.drift === 'High'
                                ? 'critical'
                                : col.drift === 'Moderate'
                                  ? 'warning'
                                  : 'success'
                            }
                          >
                            {col.drift}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {detailDataset.sampleRows?.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-fg mb-2.5">Sample Rows (Simulated Preview)</h3>
                <div className="overflow-x-auto rounded-[var(--dd-radius-md)] border border-border-subtle">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-bg/55 text-fg-muted">
                      <tr>
                        {Object.keys(detailDataset.sampleRows[0]).map((key) => (
                          <th key={key} className="py-2.5 px-3 font-mono whitespace-nowrap">
                            {key}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {detailDataset.sampleRows.map((row, idx) => (
                        <tr key={idx}>
                          {Object.values(row).map((val, vIdx) => (
                            <td key={vIdx} className="py-2 px-3 font-mono text-fg-secondary whitespace-nowrap">
                              {String(val)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* CSV Upload Preview Modal */}
      <Modal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Client-Side CSV Upload Preview"
        description="Select a local .csv file to validate headers and preview sample rows. Nothing is uploaded to a server."
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setUploadOpen(false)}>
              Cancel
            </Button>
            <Button disabled={!csvPreview} onClick={handleAddCsvDataset}>
              Add to Local Catalog
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full rounded-[var(--dd-radius-lg)] border-2 border-dashed border-border-strong bg-bg/40 hover:border-secondary/60 hover:bg-[var(--dd-secondary-soft)] p-8 text-center transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="h-9 w-9 text-secondary mx-auto mb-2.5" />
            <p className="text-sm font-semibold text-fg">
              {csvPreview ? csvPreview.fileName : 'Click to choose a CSV file'}
            </p>
            <p className="text-xs text-fg-muted mt-1">
              {csvPreview
                ? `${csvPreview.fileSizeKb} KB · ${csvPreview.totalRows} data rows · ${csvPreview.headers.length} columns`
                : 'Basic client-side validation & 5-row preview'}
            </p>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            className="hidden"
          />

          {csvError && (
            <p className="text-xs text-critical bg-[var(--dd-critical-soft)] border border-critical/30 rounded-[var(--dd-radius-sm)] px-3 py-2">
              {csvError}
            </p>
          )}

          {csvPreview && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Display Name"
                  value={uploadName}
                  onChange={(e) => setUploadName(e.target.value)}
                />
                <Select
                  label="Category"
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value)}
                  options={DATASET_CATEGORIES.filter((c) => c !== 'All').map((c) => ({
                    value: c,
                    label: c,
                  }))}
                />
              </div>

              <div className="overflow-x-auto rounded-[var(--dd-radius-md)] border border-border-subtle">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-bg/55 text-fg-muted">
                    <tr>
                      {csvPreview.headers.map((h) => (
                        <th key={h} className="py-2 px-3 font-mono whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {csvPreview.rows.map((row, idx) => (
                      <tr key={idx}>
                        {csvPreview.headers.map((h) => (
                          <td key={h} className="py-2 px-3 font-mono text-fg-secondary whitespace-nowrap">
                            {row[h]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  )
}
