import { useTranslation } from 'react-i18next'
import { dockApps, locations, systemApps } from '#constants/index.js'
import { RESOURCES } from '#constants/resources.js'
import { SKILLS } from '#constants/skills.js'
import useOpenItem from '#hooks/useOpenItem.js'
import useWindowStore from '#store/window.js'
import { skillCommand } from '#terminal/skillCommand.js'

// Autres mots qui mènent à une app, dans les deux langues
const KEYWORDS = {
    resume: 'cv resume curriculum',
    contact: 'email mail linkedin github alternance work-study',
    aboutmac: 'parcours career formation education experience johan',
    interview: 'entretien interview rendez-vous rdv meeting calendrier calendar agenda',
    terminal: 'terminal docker skills competences',
    safari: 'safari docs documentation',
}

const collectFiles = (items, folder) => items.flatMap((item) => [
    { ...item, folder },
    ...collectFiles(item.children ?? [], item),
])
const FILES = Object.values(locations).flatMap((location) => collectFiles(location.children, location))

/** Tout ce que Spotlight sait ouvrir : { id, name, detail, icon, color, text, open }. */
const useSpotlightItems = () => {
    const { t } = useTranslation()
    const openWindow = useWindowStore((state) => state.openWindow)
    const openItem = useOpenItem()

    const apps = [...dockApps, ...systemApps].map(({ id, nameKey, icon }) => ({
        id,
        name: t(nameKey),
        detail: t('search.app'),
        icon: `/images/${icon}`,
        text: KEYWORDS[id],
        open: () => openWindow(id),
    }))

    const skills = SKILLS.map(({ id, name }) => {
        const resource = RESOURCES.find((candidate) => candidate.id === id)
        return {
            id: `skill-${id}`,
            name,
            detail: t('search.skill'),
            icon: resource?.icon ?? '/images/terminal.png',
            color: resource?.color,
            open: () => openWindow('terminal', { command: skillCommand(id) }),
        }
    })

    const files = FILES.map((file) => ({
        id: `file-${file.id}`,
        name: file.name,
        detail: file.folder.nameKey ? t(file.folder.nameKey) : file.folder.name,
        icon: file.icon,
        text: file.descriptionKey && t(file.descriptionKey, { returnObjects: true }).join(' '),
        open: () => openItem(file),
    }))

    return { apps, items: [...apps, ...skills, ...files] }
}

export default useSpotlightItems
