import { useTranslation } from 'react-i18next'
import { SITE_HOST } from '#constants/index.js'

/** QR code pour continuer la visite sur son téléphone. */
const PhoneWidget = () => {
    const { t } = useTranslation()

    return (
        <div className="desktop-item widget widget-phone">
            <img src="/images/qr-site.svg" alt={t('widgets.qr', { site: SITE_HOST })} draggable="false" />
            <span>
                <strong>{t('widgets.phone')}</strong>
                <span>{t('widgets.scan')}</span>
                <b>{SITE_HOST}</b>
            </span>
        </div>
    )
}

export default PhoneWidget
