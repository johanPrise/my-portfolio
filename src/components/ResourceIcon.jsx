const ResourceIcon = ({ resource }) => (
    <span className="resource-icon" style={{ backgroundColor: resource.color }}>
        <img src={resource.icon} alt="" />
    </span>
)

export default ResourceIcon
