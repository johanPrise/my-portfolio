import ResourceIcon from '#components/ResourceIcon.jsx'

const ResourceGrid = ({ resources, onOpen }) => (
    <ul className="resource-grid">
        {resources.map((resource) => (
            <li key={resource.id}>
                <button type="button" onClick={() => onOpen(resource)}>
                    <ResourceIcon resource={resource} />
                    <span>
                        <strong>{resource.name}</strong>
                        <small>{resource.domain}</small>
                    </span>
                </button>
            </li>
        ))}
    </ul>
)

export default ResourceGrid
