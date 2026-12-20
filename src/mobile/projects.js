import { locations } from '#constants/index.js'
import { lightImage } from '#mobile/lightImage.js'

const toProject = ({ id, name, children }) => {
    const findFile = (fileType) => children.find((file) => file.fileType === fileType)
    return {
        id,
        name,
        descriptionKey: findFile('txt').descriptionKey,
        link: findFile('url').href,
        image: lightImage(findFile('img').imageUrl),
    }
}

/** Les projets du bureau, en fiches pour le mobile. Le premier est mis en avant. */
export const PROJECTS = locations.work.children.map(toProject)

/** Première phrase de la description. */
export const getSummary = ({ descriptionKey }, t) => t(descriptionKey, { returnObjects: true })[0]
