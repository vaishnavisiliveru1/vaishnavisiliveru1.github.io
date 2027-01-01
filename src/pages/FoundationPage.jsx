import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Mail,
  RefreshCw,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { FadeIn, StaggerGrid, StaggerItem } from '@/components/motion'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChartTooltip,
  Input,
  SectionHeader,
  Select,
  Textarea,
} from '@/components/ui'
import { COLOR_TOKENS, SAMPLE_DRIFT_SERIES, SAMPLE_METRICS } from '@/data/mockShowcaseData'

export function FoundationPage() {
  const [copiedHex, setCopiedHex] = useState(null)
  const [simLoading, setSimLoading] = useState(false)
  const [datasetQuery, setDatasetQuery] = useState('')
  const [thresholdMode, setThresholdMode] = useState('balanced')

  const handleCopyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      setTimeout(() => setCopiedHex(null), 1500)
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
      setCopiedHex(hex)
      setTimeout(() => setCopiedHex(null), 1500)
    }
  }

  const handleTestLoading = () => {
    setSimLoading(true)
    setTimeout(() => setSimLoading(false), 1200)
  }

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <FadeIn>
        <section className="relative overflow-hidden rounded-[var(--dd-radius-xl)] border border-primary/25 dd-glass-card dd-subtle-grid p-6 sm:p-8 lg:p-10">
          {/* Subtle ambient corner glows */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-secondary/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge variant="primary" icon={Sparkles}>
                  Phase 1 · Design System
                </Badge>
                <Badge variant="secondary" dot>
                  Frontend Foundation Only
                </Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight leading-[1.15]">
                DataDrift <span className="dd-text-gradient">Observatory</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-fg-secondary leading-relaxed">
                AI-powered public dataset monitoring and drift detection platform. This foundation
                establishes the modular project architecture, Tailwind v4 design tokens,
                glassmorphic UI primitives, React Router shell, Recharts theme, and Motion
                choreography—ready for feature pages to be built next.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button rightIcon={ArrowRight} onClick={() => {
                  document.getElementById('color-tokens')?.scrollIntoView({ behavior: 'smooth' })
                }}>
                  Explore Tokens
                </Button>
                <Link to="/datasets">
                  <Button variant="secondary" leftIcon={Database}>
                    Preview Route Stub
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:min-w-[344px] shrink-0">
              {SAMPLE_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[var(--dd-radius-md)] border border-border-subtle bg-bg/55 px-3.5 py-3 backdrop-blur-md"
                >
                  <p className="text-[11px] font-medium text-fg-muted">{metric.label}</p>
                  <p className="mt-1 font-display text-lg font-bold text-fg dd-font-tabular">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-fg-secondary truncate">{metric.helper}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Color Tokens */}
      <section id="color-tokens" className="scroll-mt-24">
        <SectionHeader
          eyebrow="Design Tokens"
          title="Color Palette & CSS Variables"
          description="All colors are centralized in src/styles/tokens.css and mapped to Tailwind CSS v4 utilities. Click any swatch to copy its hex value."
        />

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COLOR_TOKENS.map((token) => {
            const isCopied = copiedHex === token.hex
            return (
              <StaggerItem key={token.hex}>
                <button
                  type="button"
                  onClick={() => handleCopyHex(token.hex)}
                  className="w-full text-left dd-glass-card dd-card-interactive rounded-[var(--dd-radius-lg)] p-4 cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="h-12 w-12 rounded-[var(--dd-radius-md)] border border-white/15 shrink-0 shadow-inner"
                      style={{ backgroundColor: token.hex }}
                      aria-hidden="true"
                    />
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-fg-muted group-hover:text-secondary transition-colors">
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-success" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {token.hex}
                        </>
                      )}
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <p className="text-sm font-semibold text-fg">{token.name}</p>
                    <p className="text-xs text-fg-secondary mt-0.5">{token.role}</p>
                    <code className="mt-2 inline-block rounded bg-bg/70 px-1.5 py-0.5 font-mono text-[11px] text-secondary border border-border-subtle">
                      var({token.cssVar})
                    </code>
                  </div>
                </button>
              </StaggerItem>
            )
          })}
        </StaggerGrid>
      </section>

      {/* Reusable Primitives: Buttons & Badges */}
      <section>
        <SectionHeader
          eyebrow="UI Primitives"
          title="Buttons & Status Badges"
          description="Accessible, token-driven controls with consistent focus rings, Lucide React icons, subtle hover elevation, and semantic status colors."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Button Variants & Sizes</CardTitle>
                <CardDescription>
                  Includes primary gradient, secondary electric glow, outline, ghost, and critical
                  actions.
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                loading={simLoading}
                leftIcon={RefreshCw}
                onClick={handleTestLoading}
              >
                {simLoading ? 'Loading' : 'Test Loading'}
              </Button>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button leftIcon={Sparkles}>Primary Action</Button>
                <Button variant="secondary" leftIcon={Database}>
                  Secondary
                </Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger" leftIcon={ShieldAlert}>
                  Critical
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-border-subtle">
                <Button size="sm" variant="secondary">
                  Small
                </Button>
                <Button size="md">Medium Default</Button>
                <Button size="lg" rightIcon={ArrowRight}>
                  Large Action
                </Button>
                <Button size="icon" variant="outline" aria-label="Search icon button">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Semantic Badges</CardTitle>
                <CardDescription>
                  Used across navigation items, schema status indicators, and drift severity levels.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="primary" icon={Sparkles}>
                  AI Insight
                </Badge>
                <Badge variant="secondary" dot>
                  Monitoring
                </Badge>
                <Badge variant="success" dot pulse icon={CheckCircle2}>
                  Healthy
                </Badge>
                <Badge variant="warning" dot icon={AlertTriangle}>
                  Moderate Drift
                </Badge>
                <Badge variant="critical" dot pulse icon={ShieldAlert}>
                  Critical Shift
                </Badge>
                <Badge variant="neutral">Archived</Badge>
              </div>

              <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center gap-2.5">
                <Badge size="sm" variant="primary">
                  Compact SM
                </Badge>
                <Badge size="sm" variant="success" dot>
                  PSI 0.08
                </Badge>
                <Badge size="sm" variant="warning" dot>
                  PSI 0.16
                </Badge>
                <Badge size="sm" variant="critical" dot>
                  PSI 0.28
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Form Inputs & Card Surfaces */}
      <section>
        <SectionHeader
          eyebrow="Forms & Surfaces"
          title="Inputs, Select & Glassmorphism Cards"
          description="Modular form controls with labels, helper guidance, validation errors, and elevated dark glass surfaces."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7">
            <CardHeader>
              <div>
                <CardTitle>Input Controls</CardTitle>
                <CardDescription>
                  Consistent dark navy input wells with electric blue focus rings.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Dataset Search"
                placeholder="e.g. NYC Taxi 2026"
                leftIcon={Search}
                value={datasetQuery}
                onChange={(e) => setDatasetQuery(e.target.value)}
                helperText={
                  datasetQuery ? `Filtering preview for "${datasetQuery}"` : 'Optional icon slots'
                }
              />
              <Select
                label="Sensitivity Profile"
                value={thresholdMode}
                onChange={(e) => setThresholdMode(e.target.value)}
                options={[
                  { value: 'strict', label: 'Strict (PSI ≥ 0.10)' },
                  { value: 'balanced', label: 'Balanced (PSI ≥ 0.20)' },
                  { value: 'relaxed', label: 'Relaxed (PSI ≥ 0.30)' },
                ]}
                helperText="Maps to future alert thresholds"
              />
              <Input
                label="Alert Notification Email"
                type="email"
                placeholder="ops@datadrift.dev"
                leftIcon={Mail}
                defaultValue="invalid-email"
                error="Please enter a valid email address."
              />
              <Textarea
                label="Monitoring Note"
                placeholder="Document baseline assumptions or seasonal shifts..."
                rows={2}
              />
            </CardContent>
          </Card>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <Card variant="glass" interactive>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge variant="primary" size="sm" className="mb-2">
                    glass + interactive
                  </Badge>
                  <CardTitle>Glassmorphism Surface</CardTitle>
                  <CardDescription>
                    Translucent navy card with subtle top highlight, blur, and hover glow.
                  </CardDescription>
                </div>
                <Activity className="h-5 w-5 text-secondary shrink-0" />
              </div>
            </Card>

            <Card variant="solid" glow="secondary">
              <Badge variant="secondary" size="sm" className="mb-2">
                solid + glow="secondary"
              </Badge>
              <CardTitle>Focused Telemetry Card</CardTitle>
              <CardDescription>
                Solid #151D32 container with electric blue ambient rim for active highlights.
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      {/* Recharts Theme Preview */}
      <section>
        <SectionHeader
          eyebrow="Data Visualization"
          title="Recharts Theme Integration"
          description="Static sample curve confirming Recharts v3, custom SVG gradients, threshold markers, and the shared glassmorphic ChartTooltip component."
        />

        <Card>
          <CardHeader className="flex-wrap">
            <div>
              <CardTitle>Sample Population Stability Index (PSI)</CardTitle>
              <CardDescription>
                Illustrative placeholder data only — no real datasets or ML models connected.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="primary" dot>
                PSI Score
              </Badge>
              <Badge variant="warning" dot>
                Alert Threshold (0.20)
              </Badge>
            </div>
          </CardHeader>

          <CardContent>
            <div className="h-[280px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={SAMPLE_DRIFT_SERIES}
                  margin={{ top: 10, right: 16, left: -12, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="dd-psi-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.42} />
                      <stop offset="65%" stopColor="#38BDF8" stopOpacity={0.12} />
                      <stop offset="100%" stopColor="#080B16" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="dd-psi-stroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#38BDF8" />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    stroke="rgba(148, 163, 184, 0.1)"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#94A3B8', fontSize: 12 }}
                    dy={8}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 0.28]}
                    tick={{ fill: '#64748B', fontSize: 11 }}
                  />
                  <Tooltip
                    content={<ChartTooltip formatter={(v) => v.toFixed(2)} />}
                    cursor={{ stroke: 'rgba(56, 189, 248, 0.35)', strokeWidth: 1 }}
                  />
                  <ReferenceLine
                    y={0.2}
                    stroke="#F59E0B"
                    strokeDasharray="5 5"
                    strokeOpacity={0.75}
                  />
                  <Area
                    type="monotone"
                    dataKey="psi"
                    name="Sample PSI"
                    stroke="url(#dd-psi-stroke)"
                    strokeWidth={2.5}
                    fill="url(#dd-psi-fill)"
                    activeDot={{
                      r: 5,
                      fill: '#38BDF8',
                      stroke: '#080B16',
                      strokeWidth: 2,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>

          <CardFooter className="text-xs text-fg-muted">
            <span>Mock time series (Mon–Sun) verifying responsive container sizing</span>
            <span className="font-mono text-fg-secondary">src/components/ui/ChartTooltip.jsx</span>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}
