import { Check, Info, Moon, RotateCcw, Sun } from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  SectionHeader,
  Select,
} from '@/components/ui'
import { BRAND_CONFIG, DATE_RANGE_OPTIONS } from '@/config/navigation'
import { useApp } from '@/context/AppContext'

const ACCENTS = [
  { id: 'purple', label: 'Purple', swatch: '#8B5CF6' },
  { id: 'blue', label: 'Blue', swatch: '#3B82F6' },
  { id: 'emerald', label: 'Emerald', swatch: '#10B981' },
]

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border-subtle last:border-b-0">
      <div>
        <p className="text-sm font-medium text-fg">{label}</p>
        <p className="text-xs text-fg-secondary mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full border transition-colors cursor-pointer ${
          checked
            ? 'bg-primary border-primary'
            : 'bg-input border-border-default'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  )
}

export function SettingsPage() {
  const { preferences, updatePreferences, resetPreferences, setDateRange, notify } = useApp()

  const initials = (preferences.displayName || 'DD')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        eyebrow="Workspace Preferences"
        title="Settings"
        description="Customize your observatory appearance, profile preview, notification rules, and monitoring defaults. Saved automatically in LocalStorage."
        actions={
          <Button variant="outline" size="sm" leftIcon={RotateCcw} onClick={resetPreferences}>
            Reset Defaults
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Profile Preview</CardTitle>
              <CardDescription>Local display preferences only — no real authentication.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-border-subtle">
              <div className="h-14 w-14 rounded-full dd-bg-brand flex items-center justify-center text-lg font-extrabold text-white shadow-glow-primary shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-base font-bold text-fg truncate">{preferences.displayName}</p>
                <p className="text-xs text-fg-secondary truncate">{preferences.role}</p>
              </div>
            </div>

            <Input
              label="Display Name"
              value={preferences.displayName}
              onChange={(e) => updatePreferences({ displayName: e.target.value })}
            />
            <Input
              label="Email Address"
              type="email"
              value={preferences.email}
              onChange={(e) => updatePreferences({ email: e.target.value })}
            />
            <Input
              label="Role Title"
              value={preferences.role}
              onChange={(e) => updatePreferences({ role: e.target.value })}
            />
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Theme polarity and primary accent tokens applied immediately.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <p className="text-xs font-medium text-fg-secondary mb-2.5">Theme Mode</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'dark', label: 'Dark Navy', desc: '#080B16 canvas', icon: Moon },
                  { id: 'light', label: 'Daylight', desc: 'Crisp light UI', icon: Sun },
                ].map((mode) => {
                  const Icon = mode.icon
                  const active = preferences.theme === mode.id
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        updatePreferences({ theme: mode.id })
                        notify(`Switched to ${mode.label} mode.`, 'info')
                      }}
                      className={`flex items-center gap-3 rounded-[var(--dd-radius-md)] border p-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-primary bg-[var(--dd-primary-soft)] shadow-[var(--dd-glow-primary)]'
                          : 'border-border-default bg-bg/35 hover:border-border-strong'
                      }`}
                    >
                      <Icon className={`h-5 w-5 shrink-0 ${active ? 'text-primary' : 'text-fg-muted'}`} />
                      <div>
                        <p className="text-sm font-semibold text-fg">{mode.label}</p>
                        <p className="text-[11px] text-fg-muted">{mode.desc}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-fg-secondary mb-2.5">Accent Colour</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {ACCENTS.map((accent) => {
                  const active = preferences.accent === accent.id
                  return (
                    <button
                      key={accent.id}
                      type="button"
                      onClick={() => {
                        updatePreferences({ accent: accent.id })
                        notify(`Accent set to ${accent.label}.`, 'success')
                      }}
                      className={`flex items-center justify-between gap-2 rounded-[var(--dd-radius-md)] border px-3 py-2.5 cursor-pointer transition-all ${
                        active
                          ? 'border-secondary bg-card-elevated'
                          : 'border-border-default bg-bg/35 hover:border-border-strong'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className="h-4 w-4 rounded-full shrink-0 border border-white/20"
                          style={{ backgroundColor: accent.swatch }}
                        />
                        <span className="text-xs font-medium text-fg truncate">{accent.label}</span>
                      </span>
                      {active && <Check className="h-3.5 w-3.5 text-secondary shrink-0" />}
                    </button>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Toggle which simulated alerts surface inside your workspace.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ToggleRow
              label="Critical Alerts"
              description="Immediate notice when simulated drift or anomalies enter Critical severity."
              checked={preferences.notifications.criticalAlerts}
              onChange={(val) =>
                updatePreferences({ notifications: { criticalAlerts: val } })
              }
            />
            <ToggleRow
              label="Drift Notifications"
              description="Flag moderate distribution shifts approaching the PSI 0.20 baseline."
              checked={preferences.notifications.driftWarnings}
              onChange={(val) =>
                updatePreferences({ notifications: { driftWarnings: val } })
              }
            />
            <ToggleRow
              label="Dataset Update Notifications"
              description="Confirm when catalog entries complete scheduled refreshes."
              checked={preferences.notifications.datasetUpdates}
              onChange={(val) =>
                updatePreferences({ notifications: { datasetUpdates: val } })
              }
            />
          </CardContent>
        </Card>

        {/* Monitoring Defaults */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <div>
              <CardTitle>Monitoring Defaults</CardTitle>
              <CardDescription>Control default views, windows, and chart behavior.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select
              label="Default Date Range"
              value={preferences.defaultDateRange}
              onChange={(e) => {
                updatePreferences({ defaultDateRange: e.target.value })
                setDateRange(e.target.value)
              }}
              options={DATE_RANGE_OPTIONS}
            />
            <Select
              label="Default Dataset Explorer View"
              value={preferences.defaultDashboardView}
              onChange={(e) => updatePreferences({ defaultDashboardView: e.target.value })}
              options={[
                { value: 'grid', label: 'Card Grid View' },
                { value: 'table', label: 'Compact Table View' },
              ]}
            />
            <ToggleRow
              label="Chart Animations"
              description="Enable smooth Recharts entrance animations on dashboard views."
              checked={preferences.chartAnimations}
              onChange={(val) => updatePreferences({ chartAnimations: val })}
            />
          </CardContent>
        </Card>
      </div>

      {/* About */}
      <Card variant="glass">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-secondary" />
              <h3 className="text-base font-bold text-fg">About DataDrift Observatory</h3>
              <Badge size="sm" variant="primary">
                {BRAND_CONFIG.version}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-fg-secondary max-w-2xl leading-relaxed">
              An AI-powered public dataset monitoring and drift detection frontend designed with a
              modular component architecture ready for future FastAPI, database, and ML pipeline
              integration.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['React 19', 'Vite 8', 'Tailwind v4', 'React Router', 'Recharts', 'Motion', 'jsPDF'].map(
              (tech) => (
                <Badge key={tech} size="sm" variant="neutral">
                  {tech}
                </Badge>
              ),
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
