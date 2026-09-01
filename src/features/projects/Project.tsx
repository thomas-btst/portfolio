import { faArrowLeft, faCalendarAlt, faGlobe } from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { motion } from 'framer-motion'
import { IconButton } from '../../components/IconButton'
import { Title } from '../../components/Title'
import { formatProjectDates, ProjectType } from '../../constants/projects'
import { technologies } from '../../constants/technologies'
import { TechnologyButton } from '../technologies/TechnologyButton'
import { useTranslation } from 'react-i18next'

export function Project({ project }: { project: ProjectType }) {
  const { t, i18n } = useTranslation()
  const formattedDate = formatProjectDates(project.dates, i18n.language, t)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center container mx-auto space-y-8 max-w-4xl px-4 pb-12"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <Title>{project.name}</Title>

        {formattedDate && (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/50">
            <FontAwesomeIcon icon={faCalendarAlt} className="size-3.5" />
            <span>{formattedDate}</span>
          </div>
        )}

        <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
          {[...project.technologies.keys()].map((technKey) => (
            <TechnologyButton key={technKey} techno={technologies[technKey]} />
          ))}
        </div>
      </div>

      {project.picture && (
        <div className="w-full relative overflow-hidden rounded-2xl bg-gray-50 dark:bg-zinc-900/60 p-4 border border-gray-100 dark:border-zinc-800 flex justify-center shadow-md">
          <img
            src={project.picture}
            alt={project.name}
            loading="lazy"
            decoding="async"
            className="max-h-96 object-contain rounded-lg shadow-sm"
          />
        </div>
      )}

      <div className="w-full bg-white dark:bg-zinc-800/90 rounded-2xl p-6 sm:p-10 shadow-xl border border-gray-100 dark:border-zinc-700/60 space-y-6">
        <p className="text-gray-700 dark:text-gray-200 text-base sm:text-lg leading-relaxed font-medium">
          {project.description}
        </p>

        <div className="text-gray-600 dark:text-gray-300 space-y-4 pt-2 border-t border-gray-100 dark:border-zinc-700/50">
          {project.page}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
        {project.link && (
          <IconButton icon={faGlobe} to={project.link} target="_blank">
            {t('projects.onlineDemo')}
          </IconButton>
        )}
        {project.githubLink && (
          <IconButton icon={faGithub} to={project.githubLink} target="_blank">
            {t('projects.viewGithub')}
          </IconButton>
        )}
        <IconButton icon={faArrowLeft} to="/projects">
          {t('projects.backToProjects')}
        </IconButton>
      </div>
    </motion.div>
  )
}
