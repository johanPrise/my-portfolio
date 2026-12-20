import { ChevronRight, Search, Vibrate } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AppButton from '#mobile/AppButton.jsx'
import LanguageButton from '#mobile/LanguageButton.jsx'
import RoundButton from '#mobile/RoundButton.jsx'
import { DOCK_APPS, HOME_APPS } from '#mobile/apps.js'
import { PROJECTS, getSummary } from '#mobile/projects.js'

const [FEATURED_PROJECT, ...OTHER_PROJECTS] = PROJECTS

const ProfileWidget = ({ headingRef, onOpen }) => {
    const { t } = useTranslation()

    return (
        <div className="mobile-widget-block mobile-widget-small">
            <article className="mobile-widget mobile-profile-widget">
                <img src="/images/mobile/johan.jpg" alt="" />
                <h1 ref={headingRef} tabIndex="-1">
                    <button type="button" data-app="about" onClick={(event) => onOpen(event.currentTarget, 'about')}>
                        {t('mobile.homeTitle')}
                    </button>
                </h1>
                <p>{t('mobile.role')}</p>
                <p className="mobile-profile-status">{t('mobile.status')}</p>
            </article>
            <span className="mobile-app-label" aria-hidden="true">{t('mobile.aboutTab')}</span>
        </div>
    )
}

const ProjectsWidget = ({ onOpen }) => {
    const { t } = useTranslation()
    const openProject = (event, projectId) => onOpen(event.currentTarget, 'projects', projectId)

    return (
        <div className="mobile-widget-block mobile-widget-large">
            <article className="mobile-widget mobile-projects-widget">
                <button
                    type="button"
                    className="mobile-featured-project"
                    onClick={(event) => openProject(event, FEATURED_PROJECT.id)}
                >
                    <img src={FEATURED_PROJECT.image} alt="" />
                    <span className="mobile-featured-text">
                        <strong>{FEATURED_PROJECT.name}</strong>
                        <span>{getSummary(FEATURED_PROJECT, t)}</span>
                    </span>
                </button>
                <div className="mobile-project-rows">
                    {OTHER_PROJECTS.map(({ id, name, image }) => (
                        <button type="button" key={id} onClick={(event) => openProject(event, id)}>
                            <img src={image} alt="" />
                            <strong>{name}</strong>
                            <ChevronRight aria-hidden="true" size={16} />
                        </button>
                    ))}
                </div>
            </article>
            <span className="mobile-app-label" aria-hidden="true">{t('mobile.projectsTab')}</span>
        </div>
    )
}

/** onOpen(element, section, projectId) : ouvre une app depuis l'élément touché. */
const HomeScreen = ({ homeRef, headingRef, searchButtonRef, inert, gravity, onOpen, onSearch, onLanguageSwitch }) => {
    const { t } = useTranslation()

    return (
        <div className="mobile-home" ref={homeRef} inert={inert}>
            <div className="mobile-home-grid">
                <ProfileWidget headingRef={headingRef} onOpen={onOpen} />
                {HOME_APPS.map((app) => <AppButton key={app.id} app={app} onOpen={onOpen} />)}
                <ProjectsWidget onOpen={onOpen} />
            </div>

            {gravity.isOn && (
                <button type="button" className="mobile-glass mobile-gravity-reset" onClick={gravity.stop}>
                    {t('gravity.reset')}
                </button>
            )}

            <div className="mobile-home-tools">
                <RoundButton label={t('gravity.shake')} onClick={gravity.start}>
                    <Vibrate aria-hidden="true" size={20} />
                </RoundButton>
                <button type="button" ref={searchButtonRef} className="mobile-glass mobile-search-pill" onClick={onSearch}>
                    <Search aria-hidden="true" size={14} strokeWidth={2.6} />
                    {t('mobile.searchApps')}
                </button>
                <LanguageButton onSwitch={onLanguageSwitch} />
            </div>

            {/* Pas de <nav> : index.css le positionne en haut pour la barre de menus desktop */}
            <div className="mobile-glass mobile-dock" role="navigation" aria-label={t('mobile.navigationLabel')}>
                {DOCK_APPS.map((app) => <AppButton key={app.id} app={app} showLabel={false} onOpen={onOpen} />)}
            </div>
        </div>
    )
}

export default HomeScreen
