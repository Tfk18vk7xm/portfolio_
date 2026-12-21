import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Layout } from './components/layout/Layout'
import { Seo } from './components/Seo'
import { HomePage } from './pages/HomePage'
import { ProjectPage } from './pages/ProjectPage'
import { CareerPage } from './pages/CareerPage'
import { ResumePage } from './pages/ResumePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { getProject } from './data/projects'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function ProjectSeo() {
  const { pathname } = useLocation()
  const match = pathname.match(/^\/projects\/([^/]+)/)
  const project = match ? getProject(match[1]) : undefined
  if (!project) return null
  return (
    <Seo
      title={`${project.title} | Lea Sony Jacob`}
      description={project.tagline}
    />
  )
}

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export default function App() {
  return (
    <BrowserRouter basename={routerBasename === '/' ? undefined : routerBasename}>
      <ScrollToTop />
      <ProjectSeo />
      <Routes>
        <Route element={<Layout />}>
          <Route
            index
            element={
              <>
                <Seo
                  title="Lea Sony Jacob | Cloud · DevOps · MLOps Engineer"
                  description="Aspiring Cloud, DevOps and MLOps engineer portfolio for Dubai and UAE roles — Azure, CI/CD, observability and MLOps labs."
                />
                <HomePage />
              </>
            }
          />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route
            path="career"
            element={
              <>
                <Seo
                  title="Career Roadmap & Interview Prep | Lea Sony Jacob"
                  description="Capability roadmap and technical interview Q&A aligned to UAE DevOps, Azure, SRE, Platform and MLOps roles."
                />
                <CareerPage />
              </>
            }
          />
          <Route
            path="resume"
            element={
              <>
                <Seo
                  title="Resume | Lea Sony Jacob"
                  description="ATS-friendly resume for Cloud, DevOps and MLOps roles in Dubai and the UAE."
                />
                <ResumePage />
              </>
            }
          />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
