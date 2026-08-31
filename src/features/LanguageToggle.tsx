import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

export function LanguageToggle() {
  const { i18n } = useTranslation()
  const currentLang = i18n.language.startsWith('en') ? 'en' : 'fr'

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang)
  }

  return (
    <div
      className="flex items-center bg-gray-200 dark:bg-zinc-800 rounded-full p-1 border border-gray-300 dark:border-zinc-700 select-none text-xs font-bold shadow-sm"
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => changeLanguage('fr')}
        className={`relative px-2.5 py-1 rounded-full transition-colors duration-200 cursor-pointer ${
          currentLang === 'fr'
            ? 'text-white font-extrabold'
            : 'text-gray-600 dark:text-gray-400 hover:text-purple-900 dark:hover:text-purple-300'
        }`}
      >
        {currentLang === 'fr' && (
          <motion.div
            layoutId="activeLang"
            className="absolute inset-0 bg-purple-900 dark:bg-purple-600 rounded-full shadow-sm"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <span className="relative z-10">FR</span>
      </button>

      <button
        type="button"
        onClick={() => changeLanguage('en')}
        className={`relative px-2.5 py-1 rounded-full transition-colors duration-200 cursor-pointer ${
          currentLang === 'en'
            ? 'text-white font-extrabold'
            : 'text-gray-600 dark:text-gray-400 hover:text-purple-900 dark:hover:text-purple-300'
        }`}
      >
        {currentLang === 'en' && (
          <motion.div
            layoutId="activeLang"
            className="absolute inset-0 bg-purple-900 dark:bg-purple-600 rounded-full shadow-sm"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <span className="relative z-10">EN</span>
      </button>
    </div>
  )
}
