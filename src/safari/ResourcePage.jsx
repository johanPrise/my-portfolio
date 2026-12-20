import { ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ResourceIcon from '#components/ResourceIcon.jsx'
import useSkillDetails from '#hooks/useSkillDetails.js'

const Practice = ({ skill }) => {
    const { t } = useTranslation()
    const { proofs, note } = useSkillDetails(skill)

    return (
        <section>
            <h3>{t('safari.practice', { name: skill.name })}</h3>
            {note && <p>{note}</p>}
            <ul>
                {proofs.map(({ id, place, period, what }) => (
                    <li key={id}>
                        <h4>{place} <span>{period}</span></h4>
                        <p>{what}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

/** Fiche d'une ressource : son lien, et où Johan s'est servi de la techno. */
const ResourcePage = ({ resource }) => {
    const { t } = useTranslation()

    return (
        <article className="resource-page">
            <header>
                <ResourceIcon resource={resource} />
                <div>
                    <h2>{resource.name}</h2>
                    <p>{resource.address}</p>
                </div>
                <a href={resource.link} target="_blank" rel="noreferrer">
                    {t('safari.open')} <ExternalLink aria-hidden="true" size={15} />
                </a>
            </header>
            {resource.skill && <Practice skill={resource.skill} />}
        </article>
    )
}

export default ResourcePage
