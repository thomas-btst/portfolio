import notFound from '../assets/not_found.webp'
import { IconButton } from '../components/IconButton'
import { useTranslation } from 'react-i18next'

export function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="h-full flex justify-center">
      <div className="flex flex-col md:flex-row bg-blue-00">
        <img src={notFound} loading="lazy" decoding="async" className="w-96 inline-block" alt="Not found" />
        <div className="self-stretch flex flex-col justify-evenly pb-10 md:pt-10">
          <div>
            <div className="text-7xl text-center">404</div>
            <div className="text-xl text-center">{t('notFound.title')}</div>
          </div>
          <IconButton to="/">{t('notFound.backHome')}</IconButton>
        </div>
      </div>
    </div>
  )
}
