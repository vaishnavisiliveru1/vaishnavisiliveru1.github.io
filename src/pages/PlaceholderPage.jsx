import { ArrowLeft, Construction } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FadeIn } from '@/components/motion'
import { Badge, Button, Card, CardDescription, CardTitle } from '@/components/ui'

/**
 * Reusable route placeholder for planned modules so React Router navigation
 * works end-to-end without prematurely building out every page.
 */
export function PlaceholderPage({ item }) {
  const Icon = item?.icon || Construction

  return (
    <FadeIn>
      <div className="min-h-[60vh] flex items-center justify-center py-8">
        <Card variant="glass" className="max-w-lg w-full text-center p-8 sm:p-10">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-[var(--dd-radius-lg)] border border-primary/30 bg-[var(--dd-gradient-brand-soft)] dd-glow-primary">
            <Icon className="h-6 w-6 text-secondary" aria-hidden="true" />
          </div>

          <Badge variant="primary" className="mb-3">
            Planned Module
          </Badge>

          <CardTitle className="text-2xl font-bold">{item?.label || 'Coming Soon'}</CardTitle>
          <CardDescription className="mt-2.5 text-sm leading-relaxed">
            {item?.description ||
              'This route is registered and ready inside the DataDrift Observatory navigation shell.'}{' '}
            Per the Phase 1 scope, this page is intentionally a placeholder until the design system
            foundation is approved.
          </CardDescription>

          <div className="mt-6 rounded-[var(--dd-radius-md)] border border-border-subtle bg-bg/55 px-3.5 py-2 font-mono text-xs text-fg-secondary inline-block">
            route: {item?.path || '/'}
          </div>

          <div className="mt-7 flex justify-center">
            <Link to="/">
              <Button variant="secondary" leftIcon={ArrowLeft}>
                Back to Design System
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </FadeIn>
  )
}
