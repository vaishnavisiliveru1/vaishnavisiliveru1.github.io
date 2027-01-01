import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Menu,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ScrollReveal } from '@/components/motion'
import { BrandLogo } from '@/components/navigation'
import { AnimatedCounter, Badge, Button, Card, ChartTooltip } from '@/components/ui'
import { BRAND_CONFIG, LANDING_NAV_LINKS } from '@/config/navigation'
import { useApp } from '@/context/AppContext'
import { OVERVIEW_DRIFT_TREND } from '@/data/datasets'
import { HOW_IT_WORKS_STEPS, LANDING_FEATURES, LANDING_STATS } from '@/data/landingData'

const ACCENT_STYLES = {
  primary: 'bg-[var(--dd-primary-soft)] text-primary border-[var(--dd-primary-border)]',
  secondary: 'bg-[var(--dd-secondary-soft)] text-secondary border-[var(--dd-secondary-border)]',
  success: 'bg-[var(--dd-success-soft)] text-success border-[var(--dd-success-border)]',
  critical: 'bg-[var(--dd-critical-soft)] text-critical border-[var(--dd-critical-border)]',
}

const DATA_NODES = [
  { x: '12%', y: '24%', size: 6, delay: 0 },
  { x: '28%', y: '68%', size: 8, delay: 0.7 },
  { x: '52%', y: '18%', size: 5, delay: 1.4 },
  { x: '74%', y: '56%', size: 7, delay: 0.4 },
  { x: '86%', y: '28%', size: 9, delay: 1.1 },
  { x: '64%', y: '78%', size: 6, delay: 1.8 },
]

export function LandingPage() {
  const { preferences, toggleTheme } = useApp()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div id="home" className="min-h-screen w-full relative overflow-x-clip">
      {/* Top Navbar */}
      <header className="sticky top-0 z-[var(--dd-z-topbar)] dd-glass-topbar">
        <div className="max-w-7xl mx-auto h-[var(--dd-topbar-height)] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0">
            <BrandLogo />
          </Link>

          <nav aria-label="Landing navigation" className="hidden md:flex items-center gap-7">
            {LANDING_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-fg-secondary hover:text-fg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={`Switch to ${preferences.theme === 'dark' ? 'light' : 'dark'} mode`}
              className="border border-border-subtle"
            >
              {preferences.theme === 'dark' ? (
                <Sun className="h-4 w-4 text-warning" />
              ) : (
                <Moon className="h-4 w-4 text-primary" />
              )}
            </Button>

            <Link to="/dashboard" className="hidden sm:inline-flex">
              <Button rightIcon={ArrowRight} size="sm">
                Explore Dashboard
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="md:hidden border border-border-default"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border-subtle bg-sidebar/95 backdrop-blur-lg overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-3">
                {LANDING_NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileNavOpen(false)}
                    className="text-sm font-medium text-fg-secondary hover:text-fg py-1"
                  >
                    {link.label}
                  </a>
                ))}
                <Link to="/dashboard" onClick={() => setMobileNavOpen(false)}>
                  <Button fullWidth rightIcon={ArrowRight} size="sm">
                    Explore Dashboard
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 dd-subtle-grid">
        {/* Ambient glowing orbs */}
        <div
          className="pointer-events-none absolute top-0 left-1/4 h-[380px] w-[380px] rounded-full bg-primary/20 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-24 right-1/4 h-[340px] w-[340px] rounded-full bg-secondary/18 blur-[110px]"
          aria-hidden="true"
        />

        {/* Subtle animated data nodes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {DATA_NODES.map((node, idx) => (
            <motion.span
              key={idx}
              style={{ left: node.x, top: node.y, width: node.size, height: node.size }}
              animate={{ opacity: [0.25, 0.85, 0.25], scale: [1, 1.35, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: node.delay, ease: 'easeInOut' }}
              className="absolute rounded-full bg-secondary shadow-[0_0_16px_rgba(56,189,248,0.8)]"
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <Badge variant="primary" icon={Sparkles} className="mb-5">
              AI-Powered Data Observability
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-fg leading-[1.08]">
              See the Drift <span className="dd-text-gradient">Before It Disrupts.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-fg-secondary leading-relaxed max-w-xl">
              Intelligent monitoring for public datasets. Detect distribution shifts, identify
              anomalies, and understand how your data evolves over time.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/dashboard">
                <Button size="lg" rightIcon={ArrowRight}>
                  Explore Dashboard
                </Button>
              </Link>
              <a href="#features">
                <Button variant="secondary" size="lg">
                  Discover Features
                </Button>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Interactive Demo Visualizations
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-secondary" />
                Simulated Public Datasets
              </span>
            </div>
          </motion.div>

          {/* Hero visual — Floating Dashboard Preview Cards + Flowing Wave */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative dd-glass-card rounded-[var(--dd-radius-xl)] p-5 sm:p-6 border-primary/25 shadow-elevated">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Live Telemetry Preview (Demo)
                  </p>
                  <p className="text-sm font-bold text-fg mt-0.5">
                    Global Hospital Readmissions · PSI
                  </p>
                </div>
                <Badge variant="critical" dot pulse size="sm">
                  Shift Detected
                </Badge>
              </div>

              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={OVERVIEW_DRIFT_TREND['7d']} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                    <defs>
                      <linearGradient id="hero-wave-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.45} />
                        <stop offset="70%" stopColor="#38BDF8" stopOpacity={0.12} />
                        <stop offset="100%" stopColor="#080B16" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="hero-wave-stroke" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="100%" stopColor="#38BDF8" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="date" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 0.3]} />
                    <Tooltip content={<ChartTooltip formatter={(v) => v.toFixed(2)} />} />
                    <Area
                      type="monotone"
                      dataKey="score"
                      name="Drift Score"
                      stroke="url(#hero-wave-stroke)"
                      strokeWidth={2.5}
                      fill="url(#hero-wave-fill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Floating preview cards neatly below chart so no labels are obscured */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="dd-float dd-glass-card rounded-[var(--dd-radius-lg)] px-4 py-3 border-success/30 flex items-center gap-3 shadow-elevated">
                <div className="h-9 w-9 rounded-lg bg-[var(--dd-success-soft)] flex items-center justify-center text-success shrink-0">
                  <CheckCircle2 className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-fg-muted truncate">Air Quality Telemetry</p>
                  <p className="text-xs font-bold text-fg">Healthy · PSI 0.08</p>
                </div>
              </div>

              <div className="dd-float-delayed dd-glass-card rounded-[var(--dd-radius-lg)] px-4 py-3 border-primary/35 flex items-center gap-3 shadow-elevated">
                <div className="h-9 w-9 rounded-lg bg-[var(--dd-primary-soft)] flex items-center justify-center text-primary shrink-0">
                  <Activity className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-fg-muted truncate">Features Scanned</p>
                  <p className="text-xs font-bold text-fg">208 tracked signals</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Platform Introduction (#about) */}
      <section id="about" className="py-16 sm:py-20 border-t border-border-subtle">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary mb-3">
              Why DataDrift Observatory
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-fg leading-tight">
              Public datasets change quietly. Your analytics shouldn&apos;t break silently.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-fg-secondary leading-relaxed max-w-3xl mx-auto">
              Open government, environmental, financial, and healthcare datasets undergo schema
              revisions, seasonal swings, and unexpected distribution shifts. DataDrift Observatory
              brings monitoring, simulated statistical comparison, feature profiling, anomaly
              triage, and PDF reporting together in a single futuristic workspace—ready to connect
              to a FastAPI backend in phase two.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {LANDING_STATS.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.06}>
                <Card variant="glass" interactive className="text-center h-full">
                  <p className="font-display text-3xl sm:text-4xl font-extrabold dd-text-gradient">
                    <AnimatedCounter
                      value={stat.value}
                      decimals={stat.decimals || 0}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-2 text-sm font-semibold text-fg">{stat.label}</p>
                  <p className="mt-1 text-[11px] text-fg-muted">{stat.helper}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Six Features Grid (#features) */}
      <section id="features" className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary mb-3">
              Platform Capabilities
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-fg">
              Six Pillars of Data Observability
            </h2>
            <p className="mt-3 text-sm sm:text-base text-fg-secondary">
              Every module is built with modular React components and interactive visualizations.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LANDING_FEATURES.map((feature, index) => {
              const Icon = feature.icon
              return (
                <ScrollReveal key={feature.title} delay={index * 0.05}>
                  <Card variant="glass" interactive className="h-full flex flex-col">
                    <div
                      className={`h-11 w-11 rounded-[var(--dd-radius-md)] border flex items-center justify-center mb-4 ${ACCENT_STYLES[feature.accent]}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-fg">{feature.title}</h3>
                    <p className="mt-2 text-sm text-fg-secondary leading-relaxed flex-1">
                      {feature.description}
                    </p>
                  </Card>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works (#how-it-works) */}
      <section id="how-it-works" className="py-20 border-t border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary mb-3">
              Observability Workflow
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-fg">How It Works</h2>
            <p className="mt-3 text-sm sm:text-base text-fg-secondary">
              From raw dataset discovery to actionable drift audits in four streamlined stages.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = item.icon
              return (
                <ScrollReveal key={item.step} delay={idx * 0.06}>
                  <Card variant="glass" interactive className="h-full relative">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold text-secondary">
                        STEP {item.step}
                      </span>
                      <div className="h-9 w-9 rounded-[var(--dd-radius-md)] dd-bg-brand-soft border border-primary/25 flex items-center justify-center text-primary">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-fg">{item.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-fg-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </Card>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Dashboard Preview Banner */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[var(--dd-radius-xl)] border border-primary/30 dd-glass-card p-6 sm:p-10">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <Badge variant="secondary" className="mb-4">
                    Interactive Command Center
                  </Badge>
                  <h2 className="text-2xl sm:text-3xl font-bold text-fg leading-tight">
                    Seven interconnected modules inside one cohesive shell
                  </h2>
                  <p className="mt-3 text-sm text-fg-secondary leading-relaxed">
                    Jump seamlessly between Overview analytics, Dataset Explorer with CSV preview,
                    Drift Detection workbench, Feature Analysis heatmaps, Anomaly Monitor triage,
                    PDF Reports, and persistent Settings.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to="/dashboard">
                      <Button rightIcon={ArrowRight}>Launch Overview</Button>
                    </Link>
                    <Link to="/drift-analysis">
                      <Button variant="outline">Open Drift Workbench</Button>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: 'Overview', path: '/dashboard', desc: 'KPIs & Health' },
                    { label: 'Dataset Explorer', path: '/datasets', desc: '9 Public Feeds + CSV' },
                    { label: 'Drift Detection', path: '/drift-analysis', desc: 'KS, PSI & JS Demo' },
                    { label: 'Feature Analysis', path: '/feature-analysis', desc: 'Heatmaps & Stats' },
                    { label: 'Anomaly Monitor', path: '/anomalies', desc: 'Live Status Triage' },
                    { label: 'PDF Reports', path: '/reports', desc: 'Preview & Export' },
                  ].map((mod) => (
                    <Link
                      key={mod.path}
                      to={mod.path}
                      className="rounded-[var(--dd-radius-lg)] border border-border-default bg-bg/55 p-4 hover:border-secondary/50 hover:bg-card-hover transition-all group"
                    >
                      <p className="text-sm font-semibold text-fg group-hover:text-secondary transition-colors">
                        {mod.label}
                      </p>
                      <p className="text-[11px] text-fg-muted mt-1">{mod.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-24 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-fg">
              Ready to explore <span className="dd-text-gradient">{BRAND_CONFIG.name}</span>?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-fg-secondary">
              Inspect simulated drift events, upload a local CSV for preview, and export branded
              PDF reports—zero signup required.
            </p>
            <div className="mt-8 flex justify-center">
              <Link to="/dashboard">
                <Button size="lg" rightIcon={ArrowRight}>
                  Explore Dashboard
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-subtle py-10 bg-sidebar/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <BrandLogo />
            <p className="mt-2 text-xs text-fg-muted max-w-sm">
              AI-powered public dataset monitoring and drift detection platform (frontend demo with
              simulated data).
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-fg-secondary">
            <Link to="/dashboard" className="hover:text-fg">Overview</Link>
            <Link to="/datasets" className="hover:text-fg">Datasets</Link>
            <Link to="/drift-analysis" className="hover:text-fg">Drift Detection</Link>
            <Link to="/reports" className="hover:text-fg">Reports</Link>
            <Link to="/settings" className="hover:text-fg">Settings</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
