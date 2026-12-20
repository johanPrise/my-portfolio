import { useTranslation } from 'react-i18next'

const AboutPage = () => {
    const { t } = useTranslation()

    return (
        <>
            <div className="mobile-about-header">
                <img src="/images/mobile/johan.jpg" alt="Johan Priso" />
                <strong>{t('mobile.homeTitle')}</strong>
                <span>{t('mobile.role')}</span>
            </div>
            <div className="mobile-group mobile-group-text">
                {t('data.about.description', { returnObjects: true }).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
        </>
    )
}

export default AboutPage
