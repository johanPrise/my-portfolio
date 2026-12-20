import { useLayoutEffect, useRef } from 'react'
import { ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PROJECTS, getSummary } from '#mobile/projects.js'

// Place laissée au-dessus de la carte pour la barre d'état et les boutons
const TOP_SPACE = 120

/** projectId : projet à montrer en premier, ou null pour rester en haut de la page. */
const ProjectsPage = ({ projectId }) => {
    const { t } = useTranslation()
    const targetRef = useRef(null)

    // Avant l'affichage, pour que l'app s'ouvre déjà sur le bon projet
    useLayoutEffect(() => {
        const card = targetRef.current
        if (!card || projectId === PROJECTS[0].id) return
        card.parentElement.scrollTo({ top: card.offsetTop - TOP_SPACE })
    }, [projectId])

    return PROJECTS.map((project) => (
        <article className="mobile-card" key={project.id} ref={project.id === projectId ? targetRef : undefined}>
            <img src={project.image} alt={project.name} />
            <div>
                <h2>{project.name}</h2>
                <p>{getSummary(project, t)}</p>
                <a className="mobile-pill-link" href={project.link} target="_blank" rel="noreferrer">
                    {t('mobile.openProject')}
                    <ExternalLink aria-hidden="true" size={15} />
                </a>
            </div>
        </article>
    ))
}

export default ProjectsPage
