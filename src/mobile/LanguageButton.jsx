import { useTranslation } from 'react-i18next'
import useLanguageSwitch from '#hooks/useLanguageSwitch.js'
import RoundButton from '#mobile/RoundButton.jsx'

const LanguageButton = () => {
    const { t } = useTranslation()
    const { language, switchLanguage } = useLanguageSwitch()

    return (
        <RoundButton label={t('mobile.changeLanguage')} onClick={switchLanguage}>
            {language.toUpperCase()}
        </RoundButton>
    )
}

export default LanguageButton
