import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FadeIn } from '@/components/motion'
import { Badge, Button, Card, CardDescription, CardTitle } from '@/components/ui'

export function NotFoundPage() {
  return (
    <FadeIn>
      <div className="min-h-[60vh] flex items-center justify-center py-8">
        <Card variant="glass" className="max-w-md w-full text-center p-8">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-[var(--dd-radius-lg)] border border-critical/30 bg-[var(--dd-critical-soft)]">
            <Compass className="h-6 w-6 text-critical" aria-hidden="true" />
          </div>

          <Badge variant="critical" className="mb-3">
            404 · Route Not Found
          </Badge>

          <CardTitle className="text-xl font-bold">Lost in the Observatory</CardTitle>
          <CardDescription className="mt-2">
            The page you requested does not exist in the current frontend foundation.
          </CardDescription>

          <div className="mt-6 flex justify-center">
            <Link to="/">
              <Button leftIcon={ArrowLeft}>Return Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    </FadeIn>
  )
}
