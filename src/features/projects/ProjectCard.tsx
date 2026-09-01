import { faArrowRight, faCalendarAlt, faGlobe, faStar } from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { motion } from 'framer-motion'
import { IconButton } from '../../components/IconButton'
import { formatProjectDates, ProjectType } from '../../constants/projects'
import { technologies } from '../../constants/technologies'
import { TechnologyButton } from '../technologies/TechnologyButton'
import { useTranslation } from 'react-i18next'

export function ProjectCard({ project, isPair }: { project: ProjectType; isPair: boolean }) {
  const { t, i18n } = useTranslation()
  const formattedDate = formatProjectDates(project.dates, i18n.language, t)
  const hasPicture = Boolean(project.picture)

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative bg-white dark:bg-zinc-800/90 rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 dark:border-zinc-700/60"
    >
      <div
        className={`flex flex-col ${hasPicture ? 'lg:flex-row' : ''} gap-8 items-center ${hasPicture && !isPair ? 'lg:flex-row-reverse' : ''}`}
      >
        {hasPicture && (
          <div className="lg:w-5/12 w-full flex-shrink-0 relative overflow-hidden rounded-xl bg-gray-50 dark:bg-zinc-900/60 p-4 border border-gray-100 dark:border-zinc-800 flex items-center justify-center min-h-[220px] max-h-[320px]">
            {project.favorite && (
              <div className="absolute top-3 left-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 z-10 shadow-sm">
                <FontAwesomeIcon icon={faStar} className="size-3 text-amber-500" />
                <span>{t('projects.featured')}</span>
              </div>
            )}
            <img
              className="object-contain max-h-64 w-full rounded-lg shadow-sm"
              src={project.picture}
              alt={project.name}
              loading="lazy"
              decoding="async"
            />
          </div>
        )}

        <div className={`${hasPicture ? 'lg:w-7/12' : 'w-full'} flex flex-col justify-between space-y-4`}>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-50">{project.name}</h3>
                {!hasPicture && project.favorite && (
                  <div className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm">
                    <FontAwesomeIcon icon={faStar} className="size-3 text-amber-500" />
                    <span>{t('projects.featured')}</span>
                  </div>
                )}
              </div>
              {formattedDate && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/50">
                  <FontAwesomeIcon icon={faCalendarAlt} className="size-3" />
                  {formattedDate}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {[...project.technologies.keys()].map((technKey) => (
                <TechnologyButton key={technKey} techno={technologies[technKey]} />
              ))}
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed pt-2">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-100 dark:border-zinc-700/50">
            {project.link && (
              <IconButton icon={faGlobe} to={project.link} target="_blank">
                {t('projects.demo')}
              </IconButton>
            )}
            {project.githubLink && (
              <IconButton icon={faGithub} to={project.githubLink} target="_blank">
                {t('projects.github')}
              </IconButton>
            )}
            <IconButton icon={faArrowRight} to={project.id}>
              {t('projects.learnMore')}
            </IconButton>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
