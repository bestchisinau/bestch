import { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import i18next from 'i18next'

import Header from './components/header'
import Footer from './components/footer'
import Dialog from './components/dialog'
import LandingPage from './pages/landing-page'

const AboutUsPage = lazy(() => import('./pages/about-us-page'))
const RubeGoldbergPage = lazy(() => import('./pages/rube-goldberg-page'))
const WebDevelopmentPage = lazy(() => import('./pages/web-development-page'))
const WebDesignPage = lazy(() => import('./pages/web-design-page'))
const SeoPage = lazy(() => import('./pages/seo-page'))
const MaintenanceAndSupportPage = lazy(() => import('./pages/maintenance-page'))
const PrivacyPolicyPage = lazy(() => import('./pages/privacy-policy-page'))
const RcPage = lazy(() => import('./pages/rc-page'))
const CmsRouter = lazy(() => import('./pages/cms-page'))

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-best-ink">
    <div
      className="w-7 h-7 rounded-full border-2 border-white/20 border-t-best-red animate-spin"
      role="status"
      aria-label="Loading"
    />
  </div>
)

const App = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const storedLanguage = localStorage.getItem('language')
    const language = storedLanguage ? storedLanguage : 'ro'
    i18next.changeLanguage(language)
  }, [])

  useEffect(() => {
    if (!hash) return
    const targetId = hash.replace(/^#/, '')
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  return (
    <div className="min-h-screen flex flex-col bg-best-ink text-white overflow-x-clip">
      <Header />
      <main className="flex-1">
        <Dialog />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="about-us" element={<AboutUsPage />} />
            <Route path="rube-goldberg" element={<RubeGoldbergPage />} />
            <Route path="web-development" element={<WebDevelopmentPage />} />
            <Route path="web-design" element={<WebDesignPage />} />
            <Route
              path="maintenance-&-support"
              element={<MaintenanceAndSupportPage />}
            />
            <Route path="seo" element={<SeoPage />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="go/rc" element={<RcPage />} />
            <Route path="*" element={<CmsRouter />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default App
