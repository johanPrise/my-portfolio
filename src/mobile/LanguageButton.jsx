import { useTranslation } from 'react-i18next'
import useLanguageSwitch from '#hooks/useLanguageSwitch.js'
import RoundButton from '#mobile/RoundButton.jsx'

/** onSwitch reçoit le nom de la nouvelle langue. */
const LanguageButton = ({ onSwitch }) => {
    const { t } = useTranslation()
    const { language, switchLanguage } = useLanguageSwitch()

    return (
        <RoundButton label={t('mobile.changeLanguage')} onClick={() => onSwitch(switchLanguage())}>
            {language.toUpperCase()}
        </RoundButton>
    )
}

export default LanguageButton
