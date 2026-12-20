// Versions allégées des images lourdes, réservées au mobile
const LIGHT_IMAGES = {
    '/images/project-1.png': '/images/mobile/project-1.jpg',
    '/images/project-2.png': '/images/mobile/project-2.jpg',
    '/images/project-3.png': '/images/mobile/project-3.jpg',
    '/images/johan.jpg': '/images/mobile/johan.jpg',
    '/images/yorick-2.png': '/images/mobile/yorick-2.jpg',
}

export const lightImage = (url) => LIGHT_IMAGES[url] ?? url
