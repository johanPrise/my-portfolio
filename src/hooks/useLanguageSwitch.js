import { useTranslation } from 'react-i18next'

/** Passe le site du français à l'anglais, et inversement. */
const useLanguageSwitch = () => {
    const { i18n } = useTranslation()
    const language = i18n.language.startsWith('fr') ? 'fr' : 'en'

    const switchLanguage = () => i18n.changeLanguage(language === 'fr' ? 'en' : 'fr')

    return { language, switchLanguage }
}

export default useLanguageSwitch
