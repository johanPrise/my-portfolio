import { IMAGES } from '#constants/images.js'
import { lightImage } from '#mobile/lightImage.js'

const GalleryPage = () => (
    <div className="mobile-photo-grid">
        {IMAGES.map(({ id, name, imageUrl }) => (
            <img key={id} src={lightImage(imageUrl)} alt={name} loading="lazy" />
        ))}
    </div>
)

export default GalleryPage
