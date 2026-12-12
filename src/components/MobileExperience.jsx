import { useEffect, useRef, useState } from 'react'
import {
    ArrowLeft,
    BookOpen,
    Code,
    Download,
    ExternalLink,
    FileText,
    Folder,
    Home,
    Image,
    Languages,
    Mail,
    MoreHorizontal,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { blogPosts, locations, socials, techStack } from '#constants/index.js'
import './MobileExperience.css'

const collectImages = (items = []) => items.flatMap((item) => {
    const image = item.fileType === 'img' && item.imageUrl
        ? [{ id: item.id, name: item.name, url: item.imageUrl }]
        : []

    return [...image, ...collectImages(item.children)]
})

const galleryImages = [
    ...collectImages(locations.work.children),
    ...collectImages(locations.about.children),
]

const navigationItems = [
    { id: 'home', labelKey: 'mobile.homeTab', Icon: Home },
    { id: 'projects', labelKey: 'mobile.projectsTab', Icon: Folder },
    { id: 'resume', labelKey: 'mobile.resumeTab', Icon: FileText },
    { id: 'contact', labelKey: 'mobile.contactTab', Icon: Mail },
    { id: 'more', labelKey: 'mobile.moreTab', Icon: MoreHorizontal },
]

const moreItems = [
    { id: 'gallery', labelKey: 'mobile.galleryTab', Icon: Image },
    { id: 'techWatch', labelKey: 'mobile.techWatchTab', Icon: BookOpen },
    { id: 'skills', labelKey: 'mobile.skillsTab', Icon: Code },
]

const getProjectDescription = (project, t) => {
    const descriptionItem = project.children?.find((item) => item.descriptionKey)
    if (!descriptionItem) return ''

    const description = t(descriptionItem.descriptionKey, { returnObjects: true })
    return Array.isArray(description) ? description[0] : description
}

const getProjectLink = (project) =>
    project.children?.find((item) => item.fileType === 'url' && item.href)?.href

const MobileExperience = () => {
    const [activeSection, setActiveSection] = useState('home')
    const headingRef = useRef(null)
    const previousSection = useRef(activeSection)
    const { t, i18n } = useTranslation()

    useEffect(() => {
        if (previousSection.current !== activeSection) {
            headingRef.current?.focus()
            previousSection.current = activeSection
        }
    }, [activeSection])

    const isMoreSection = ['gallery', 'skills', 'techWatch'].includes(activeSection)
    const activeTab = isMoreSection ? 'more' : activeSection
    const changeLanguage = () => {
        const nextLanguage = i18n.language.startsWith('fr') ? 'en' : 'fr'
        i18n.changeLanguage(nextLanguage)
    }

    const pageTitle = {
        home: t('mobile.homeTitle'),
        projects: t('mobile.projectsTitle'),
        resume: t('mobile.resumeTitle'),
        contact: t('mobile.contactTitle'),
        more: t('mobile.moreTitle'),
        gallery: t('mobile.galleryTab'),
        skills: t('mobile.skillsTab'),
        techWatch: t('mobile.techWatchTab'),
    }[activeSection]

    return (
        <div className="mobile-experience">
            <header className="mobile-header">
                <div className="mobile-brand">
                    <img src="/images/logo.svg" alt="" />
                    <span>{t('navbar.title')}</span>
                </div>
                <button
                    type="button"
                    className="mobile-language-button"
                    onClick={changeLanguage}
                    aria-label={t('mobile.changeLanguage')}
                >
                    <Languages aria-hidden="true" size={18} />
                    <span>{i18n.language.startsWith('fr') ? 'FR' : 'EN'}</span>
                </button>
            </header>

            <div className="mobile-content" key={activeSection}>
                {isMoreSection && (
                    <button
                        type="button"
                        className="mobile-back-button"
                        onClick={() => setActiveSection('more')}
                    >
                        <ArrowLeft aria-hidden="true" size={18} />
                        {t('mobile.backToMore')}
                    </button>
                )}

                {activeSection === 'home' && (
                    <section className="mobile-home" aria-labelledby="mobile-home-title">
                        <p className="mobile-home-eyebrow">{t('mobile.homeEyebrow')}</p>
                        <h1
                            id="mobile-home-title"
                            className="mobile-page-heading"
                            ref={headingRef}
                            tabIndex="-1"
                        >
                            {t('mobile.homeTitle')}
                        </h1>
                        <p className="mobile-home-role">{t('mobile.role')}</p>
                        <p className="mobile-home-description">{t('mobile.homeDescription')}</p>
                        <div className="mobile-home-actions">
                            <button
                                type="button"
                                className="mobile-action-button mobile-action-button-primary"
                                onClick={() => setActiveSection('projects')}
                            >
                                <Folder aria-hidden="true" size={19} />
                                {t('mobile.homeProjects')}
                            </button>
                            <button
                                type="button"
                                className="mobile-action-button"
                                onClick={() => setActiveSection('resume')}
                            >
                                <FileText aria-hidden="true" size={19} />
                                {t('mobile.homeResume')}
                            </button>
                            <button
                                type="button"
                                className="mobile-action-button"
                                onClick={() => setActiveSection('contact')}
                            >
                                <Mail aria-hidden="true" size={19} />
                                {t('mobile.homeContact')}
                            </button>
                        </div>
                    </section>
                )}

                {activeSection === 'projects' && (
                    <section aria-labelledby="mobile-projects-title">
                        <h1
                            id="mobile-projects-title"
                            className="mobile-page-heading"
                            ref={headingRef}
                            tabIndex="-1"
                        >
                            {pageTitle}
                        </h1>
                        <div className="mobile-card-list">
                            {locations.work.children.map((project) => {
                                const image = project.children?.find(
                                    (item) => item.fileType === 'img' && item.imageUrl,
                                )
                                const projectLink = getProjectLink(project)

                                return (
                                    <article className="mobile-card" key={project.id}>
                                        {image && (
                                            <img
                                                className="mobile-card-image"
                                                src={image.imageUrl}
                                                alt={project.name}
                                                loading="lazy"
                                            />
                                        )}
                                        <div className="mobile-card-body">
                                            <h2>{project.name}</h2>
                                            <p>{getProjectDescription(project, t)}</p>
                                            {projectLink && (
                                                <a
                                                    className="mobile-inline-link"
                                                    href={projectLink}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    {t('mobile.openProject')}
                                                    <ExternalLink aria-hidden="true" size={16} />
                                                </a>
                                            )}
                                        </div>
                                    </article>
                                )
                            })}
                        </div>
                    </section>
                )}

                {activeSection === 'resume' && (
                    <section aria-labelledby="mobile-resume-title">
                        <h1
                            id="mobile-resume-title"
                            className="mobile-page-heading"
                            ref={headingRef}
                            tabIndex="-1"
                        >
                            {pageTitle}
                        </h1>
                        <p className="mobile-home-description">{t('mobile.resumeDescription')}</p>
                        <div className="mobile-home-actions">
                            <a
                                className="mobile-action-link mobile-action-button-primary"
                                href="/files/resume.pdf"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FileText aria-hidden="true" size={19} />
                                {t('mobile.openResume')}
                                <ExternalLink aria-hidden="true" size={16} />
                            </a>
                            <a className="mobile-action-link" href="/files/resume.pdf" download>
                                <Download aria-hidden="true" size={19} />
                                {t('mobile.downloadResume')}
                            </a>
                        </div>
                    </section>
                )}

                {activeSection === 'contact' && (
                    <section aria-labelledby="mobile-contact-title">
                        <h1
                            id="mobile-contact-title"
                            className="mobile-page-heading"
                            ref={headingRef}
                            tabIndex="-1"
                        >
                            {pageTitle}
                        </h1>
                        <p className="mobile-home-description">{t('mobile.contactDescription')}</p>
                        <ul className="mobile-contact-list">
                            {socials.map(({ id, text, link }) => {
                                const isExternal = link.startsWith('http')

                                return (
                                    <li key={id}>
                                        <a
                                            className="mobile-action-link"
                                            href={link}
                                            target={isExternal ? '_blank' : undefined}
                                            rel={isExternal ? 'noreferrer' : undefined}
                                        >
                                            {text}
                                            {isExternal && (
                                                <ExternalLink aria-hidden="true" size={16} />
                                            )}
                                        </a>
                                    </li>
                                )
                            })}
                        </ul>
                    </section>
                )}

                {activeSection === 'more' && (
                    <section aria-labelledby="mobile-more-title">
                        <h1
                            id="mobile-more-title"
                            className="mobile-page-heading"
                            ref={headingRef}
                            tabIndex="-1"
                        >
                            {pageTitle}
                        </h1>
                        <div className="mobile-more-list">
                            {moreItems.map(({ id, labelKey, Icon }) => (
                                <button
                                    type="button"
                                    className="mobile-more-button"
                                    key={id}
                                    onClick={() => setActiveSection(id)}
                                >
                                    <Icon aria-hidden="true" size={20} />
                                    <span>{t(labelKey)}</span>
                                    <ExternalLink aria-hidden="true" size={16} />
                                </button>
                            ))}
                        </div>
                    </section>
                )}

                {activeSection === 'skills' && (
                    <section aria-labelledby="mobile-skills-title">
                        <h1
                            id="mobile-skills-title"
                            className="mobile-page-heading"
                            ref={headingRef}
                            tabIndex="-1"
                        >
                            {pageTitle}
                        </h1>
                        <div className="mobile-skills-list">
                            {techStack.map(({ category, items }) => (
                                <article className="mobile-skill-category" key={category}>
                                    <h2>{category}</h2>
                                    <p>{items.join(' · ')}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {activeSection === 'gallery' && (
                    <section aria-labelledby="mobile-gallery-title">
                        <h1
                            id="mobile-gallery-title"
                            className="mobile-page-heading"
                            ref={headingRef}
                            tabIndex="-1"
                        >
                            {pageTitle}
                        </h1>
                        <div className="mobile-gallery-grid">
                            {galleryImages.map((image) => (
                                <img
                                    key={image.id}
                                    src={image.url}
                                    alt={image.name}
                                    loading="lazy"
                                />
                            ))}
                        </div>
                    </section>
                )}

                {activeSection === 'techWatch' && (
                    <section aria-labelledby="mobile-techwatch-title">
                        <h1
                            id="mobile-techwatch-title"
                            className="mobile-page-heading"
                            ref={headingRef}
                            tabIndex="-1"
                        >
                            {pageTitle}
                        </h1>
                        <div className="mobile-card-list">
                            {blogPosts.map(({ id, title, link }) => (
                                <article className="mobile-card" key={id}>
                                    <div className="mobile-card-body">
                                        <h2>{title}</h2>
                                        <a
                                            className="mobile-inline-link"
                                            href={link}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            {t('mobile.openProject')}
                                            <ExternalLink aria-hidden="true" size={16} />
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            <nav className="mobile-bottom-nav" aria-label={t('mobile.navigationLabel')}>
                {navigationItems.map(({ id, labelKey, Icon }) => (
                    <button
                        type="button"
                        key={id}
                        aria-current={activeTab === id ? 'page' : undefined}
                        onClick={() => setActiveSection(id)}
                    >
                        <Icon aria-hidden="true" size={20} />
                        <span>{t(labelKey)}</span>
                    </button>
                ))}
            </nav>
        </div>
    )
}

export default MobileExperience
