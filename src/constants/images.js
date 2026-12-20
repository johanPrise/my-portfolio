import { locations } from '#constants/index.js'

// Toutes les images d'un dossier et de ses sous-dossiers
const collectImages = (items, category) => items.flatMap((item) => [
    ...(item.fileType === 'img' ? [{ id: item.id, name: item.name, imageUrl: item.imageUrl, category }] : []),
    ...collectImages(item.children ?? [], category),
])

/** Images de la galerie, sur ordinateur comme sur mobile. */
export const IMAGES = [
    ...collectImages(locations.work.children, 'Projects'),
    ...collectImages(locations.about.children, 'About'),
]
