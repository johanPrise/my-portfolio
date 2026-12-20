import { ExternalLink } from 'lucide-react'
import ResourceIcon from '#components/ResourceIcon.jsx'
import { RESOURCE_GROUPS } from '#constants/resources.js'
import useLocalize from '#hooks/useLocalize.js'

const ResourcesPage = () => {
    const text = useLocalize()

    return RESOURCE_GROUPS.map((group) => (
        <section className="mobile-skills" key={group.id}>
            <h2>{text(group.name)}</h2>
            <ul className="mobile-group">
                {group.resources.map((resource) => (
                    <li className="mobile-skill" key={resource.id}>
                        <a className="mobile-row mobile-resource" href={resource.link} target="_blank" rel="noreferrer">
                            <ResourceIcon resource={resource} />
                            <span>
                                {resource.name}
                                <small>{resource.domain}</small>
                            </span>
                            <ExternalLink aria-hidden="true" size={16} />
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    ))
}

export default ResourcesPage
