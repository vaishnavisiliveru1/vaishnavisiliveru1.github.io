import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppLayout } from '@/layouts/AppLayout'
import { AnomalyMonitorPage } from '@/pages/AnomalyMonitorPage'
import { DatasetsPage } from '@/pages/DatasetsPage'
import { DriftDetectionPage } from '@/pages/DriftDetectionPage'
import { FeatureAnalysisPage } from '@/pages/FeatureAnalysisPage'
import { FoundationPage } from '@/pages/FoundationPage'
import { LandingPage } from '@/pages/LandingPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { OverviewPage } from '@/pages/OverviewPage'
import { ReportsPage } from '@/pages/ReportsPage'
import { SettingsPage } from '@/pages/SettingsPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      {/* Full-width public Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Shared Dashboard Shell */}
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<OverviewPage />} />
        <Route path="/overview" element={<Navigate to="/dashboard" replace />} />
        <Route path="/datasets" element={<DatasetsPage />} />
        <Route path="/drift-analysis" element={<DriftDetectionPage />} />
        <Route path="/feature-analysis" element={<FeatureAnalysisPage />} />
        <Route path="/anomalies" element={<AnomalyMonitorPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/design-system" element={<FoundationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      </Routes>
    </>
  )
}
