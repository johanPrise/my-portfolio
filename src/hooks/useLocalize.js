import { useTranslation } from 'react-i18next'

const localize = (value, language) =>
    typeof value === 'string' ? value : value[language.startsWith('fr') ? 'fr' : 'en']

/** Renvoie une fonction qui donne un texte dans la langue du site, que la valeur soit traduite ({ fr, en }) ou non. */
const useLocalize = () => {
    const { i18n } = useTranslation()
    return (value) => localize(value, i18n.language)
}

export default useLocalize
