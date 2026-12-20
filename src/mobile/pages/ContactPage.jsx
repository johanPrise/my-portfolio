import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { socials } from '#constants/index.js'
import AppIcon from '#mobile/AppIcon.jsx'

const ICONS = { Github: 'github', LinkedIn: 'linkedin', Email: 'contact' }

const ContactPage = () => {
    const { t } = useTranslation()

    return (
        <>
            <p className="mobile-page-intro">{t('mobile.contactDescription')}</p>
            <div className="mobile-group">
                {socials.map(({ id, text, link }) => (
                    // L'e-mail ouvre la messagerie : pas de nouvel onglet vide
                    <a
                        className="mobile-row"
                        key={id}
                        href={link}
                        target={link.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                    >
                        <AppIcon name={ICONS[text]} />
                        <span>{text}</span>
                        <ChevronRight aria-hidden="true" size={18} />
                    </a>
                ))}
            </div>
        </>
    )
}

export default ContactPage
