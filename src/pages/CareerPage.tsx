import { getExperiences, getFormations } from '../constants/timeline'
import { Timeline } from '../features/Timeline'
import { useTranslation } from 'react-i18next'
import { Language } from '../constants/translations'

export function CareerPage() {
  const { t, i18n } = useTranslation()
  const lang: Language = i18n.language.startsWith('en') ? 'en' : 'fr'

  const formationsList = getFormations(lang)
  const experiencesList = getExperiences(lang)

  return (
    <div className="py-8 flex flex-col lg:flex-row space-y-24 lg:space-y-0 lg:space-x-10">
      <Timeline title={t('career.education')} data={formationsList} direction="left" />
      <Timeline title={t('career.experience')} data={experiencesList} direction="right" />
    </div>
  )
}
