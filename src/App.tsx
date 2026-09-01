import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Layout } from './features/layout/Layout'
import { ThemeProvider } from './contexts/ThemeProvider'

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })))
const CareerPage = lazy(() => import('./pages/CareerPage').then((m) => ({ default: m.CareerPage })))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const TechnologiesPage = lazy(() => import('./pages/TechnologiesPage').then((m) => ({ default: m.TechnologiesPage })))
const ProjectPage = lazy(() => import('./pages/ProjectPage').then((m) => ({ default: m.ProjectPage })))
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

function AppRoutes() {
  const { t } = useTranslation()

  const pages = [
    { pth: '/', name: t('nav.home'), component: HomePage },
    { pth: '/career', name: t('nav.career'), component: CareerPage },
    { pth: '/projects', name: t('nav.projects'), component: ProjectsPage },
    { pth: '/contact', name: t('nav.contact'), component: ContactPage },
  ]

  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Layout routes={pages} />}>
            {pages.map((page, i) => (
              <Route key={i} path={page.pth} element={<page.component />} />
            ))}
            <Route path="/projects/:projectId" element={<ProjectPage />} />
            <Route path="technologies" element={<TechnologiesPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppRoutes />
    </ThemeProvider>
  )
}

export default App
