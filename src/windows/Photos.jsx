import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ProtectedImage, WindowControls } from '#components/index.js'
import { IMAGES } from '#constants/images.js'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import useWindowStore from '#store/window.js'

const ALL = 'all'
const LARGE_COUNT = 4

const CATEGORIES = [
    { id: ALL, icon: '/icons/gicon1.svg' },
    { id: 'Projects', icon: '/icons/gicon2.svg' },
    { id: 'About', icon: '/icons/file.svg' },
]

const Photos = () => {
    const openWindow = useWindowStore((state) => state.openWindow)
    const [activeCategory, setActiveCategory] = useState(ALL)
    const { t } = useTranslation()

    const images = IMAGES.filter(({ category }) => activeCategory === ALL || category === activeCategory)

    const renderImage = (image, imageProps) => (
        <li
            key={image.id}
            onClick={() => openWindow('imgfile', image)}
            className="cursor-pointer hover:opacity-80 transition-opacity"
        >
            <ProtectedImage src={image.imageUrl} alt={image.name} {...imageProps} />
        </li>
    )

    return (
        <>
            <div className="window-header">
                <WindowControls target="photos" />
                <h2>{t('photos.gallery')} ({images.length})</h2>
            </div>

            <div className="flex min-h-80">
                <div className="sidebar">
                    <h2>{t('photos.title')}</h2>
                    <ul>
                        {CATEGORIES.map(({ id, icon }) => (
                            <li
                                key={id}
                                onClick={() => setActiveCategory(id)}
                                className={activeCategory === id ? 'bg-blue-100 text-blue-700' : ''}
                            >
                                <img src={icon} alt="" />
                                <p>{t(`photos.${id}`)}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="gallery flex-1 overflow-auto">
                    <ul>{images.slice(0, LARGE_COUNT).map((image) => renderImage(image))}</ul>
                    {images.length > LARGE_COUNT && (
                        <ul className="mt-4 grid grid-cols-4 gap-2">
                            {images.slice(LARGE_COUNT).map((image) => renderImage(image, {
                                className: 'w-full h-24 object-cover rounded-lg',
                                containerClassName: 'w-full',
                            }))}
                        </ul>
                    )}
                </div>
            </div>
        </>
    )
}

const PhotosWindow = WindowWrapper(Photos, 'photos')
export default PhotosWindow
