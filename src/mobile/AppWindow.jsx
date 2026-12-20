import { ChevronLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AppIcon from '#mobile/AppIcon.jsx'
import LanguageButton from '#mobile/LanguageButton.jsx'
import RoundButton from '#mobile/RoundButton.jsx'
import AboutPage from '#mobile/pages/AboutPage.jsx'
import ContactPage from '#mobile/pages/ContactPage.jsx'
import GalleryPage from '#mobile/pages/GalleryPage.jsx'
import ProjectsPage from '#mobile/pages/ProjectsPage.jsx'
import ResourcesPage from '#mobile/pages/ResourcesPage.jsx'
import ResumePage from '#mobile/pages/ResumePage.jsx'
import SkillsPage from '#mobile/pages/SkillsPage.jsx'

const PAGES = {
    about: { titleKey: 'mobile.aboutTab', Page: AboutPage },
    projects: { titleKey: 'mobile.projectsTitle', Page: ProjectsPage, hasIcon: true },
    resume: { titleKey: 'mobile.resumeTitle', Page: ResumePage, hasIcon: true },
    contact: { titleKey: 'mobile.contactTitle', Page: ContactPage, hasIcon: true },
    gallery: { titleKey: 'mobile.galleryTab', Page: GalleryPage, hasIcon: true },
    skills: { titleKey: 'mobile.skillsTab', Page: SkillsPage, hasIcon: true },
    techWatch: { titleKey: 'mobile.techWatchTab', Page: ResourcesPage, hasIcon: true },
}

/** Une app ouverte. pageProps : propriétés données à la page ; chacune ne lit que les siennes. */
const AppWindow = ({ section, windowRef, headingRef, pageProps, onClose, onLanguageSwitch }) => {
    const { t } = useTranslation()
    const { titleKey, Page, hasIcon } = PAGES[section]

    return (
        <div className="mobile-window" ref={windowRef}>
            <div className="mobile-page">
                <div className="mobile-toolbar">
                    <RoundButton label={t('mobile.homeTab')} onClick={onClose}>
                        <ChevronLeft aria-hidden="true" size={24} strokeWidth={2.4} />
                    </RoundButton>
                    <LanguageButton onSwitch={onLanguageSwitch} />
                </div>

                <h1 className="mobile-page-title" ref={headingRef} tabIndex="-1">{t(titleKey)}</h1>
                <Page {...pageProps} />
            </div>

            {/* Icône agrandie, visible pendant l'ouverture et la fermeture */}
            {hasIcon && (
                <div className={`mobile-splash mobile-app-icon-${section}`} aria-hidden="true">
                    <AppIcon name={section} />
                </div>
            )}
        </div>
    )
}

export default AppWindow
