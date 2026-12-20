import { useTranslation } from 'react-i18next'

const LANGUAGE_NAMES = { fr: 'Français', en: 'English' }

/** Passe le site du français à l'anglais, et inversement. switchLanguage renvoie le nom de la nouvelle langue. */
const useLanguageSwitch = () => {
    const { i18n } = useTranslation()
    const language = i18n.language.startsWith('fr') ? 'fr' : 'en'

    const switchLanguage = () => {
        const nextLanguage = language === 'fr' ? 'en' : 'fr'
        i18n.changeLanguage(nextLanguage)
        return LANGUAGE_NAMES[nextLanguage]
    }

    return { language, switchLanguage }
}

export default useLanguageSwitch
