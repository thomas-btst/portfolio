import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()

  return (
    <div className="relative text-center py-8 flex flex-col items-center gap-2">
      <a
        className="text-sm text-gray-800 dark:text-gray-300 hover:underline"
        href="https://fr.freepik.com/vecteurs-libre/ordinateur-bureau-vconcept-illustration_32318401.htm#fromView=search&page=1&position=3&uuid=8ae3da0b-13ba-4035-b46d-2b3c6dbc77d3&query=ordinateur"
      >
        {t('footer.credits')}
      </a>
      <div className="text-sm text-gray-600 dark:text-gray-300">
        © {new Date().getFullYear()} Thomas BATISTA. {t('footer.rights')}
      </div>
    </div>
  )
}
