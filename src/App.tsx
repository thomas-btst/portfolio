import { NotFound } from './pages/NotFound'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Layout } from './features/layout/Layout'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { CareerPage } from './pages/CareerPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { TechnologiesPage } from './pages/TechnologiesPage'
import { ThemeProvider } from './contexts/ThemeProvider'
import { ProjectPage } from './pages/ProjectPage'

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
