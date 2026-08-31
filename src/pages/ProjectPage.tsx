import { useParams } from 'react-router-dom'
import { Project } from '../features/projects/Project'
import { NotFound } from './NotFound'
import { getProjects } from '../constants/projects'
import { useTranslation } from 'react-i18next'
import { Language } from '../constants/translations'

export function ProjectPage() {
  const projectId = useParams<{ projectId: string }>().projectId
  const { i18n } = useTranslation()
  const lang: Language = i18n.language.startsWith('en') ? 'en' : 'fr'

  const projectsList = getProjects(lang)
  const project = projectsList.find((p) => p.id === projectId)
  if (!project) return <NotFound />
  return <Project project={project} />
}
