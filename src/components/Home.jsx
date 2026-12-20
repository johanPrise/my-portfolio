import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Widgets from '#components/Widgets.jsx'
import { locations } from '#constants/index.js'
import useDesktopDrag from '#hooks/useDesktopDrag.js'
import useLocationStore from '#store/location.js'
import useWindowStore from '#store/window.js'

const Home = () => {
    const root = useRef(null)
    const { t } = useTranslation()
    const setActiveLocation = useLocationStore((state) => state.setActiveLocation)
    const openWindow = useWindowStore((state) => state.openWindow)
    useDesktopDrag(root)

    const openProject = (project) => {
        setActiveLocation(project)
        openWindow('finder')
    }

    return (
        <section id="home" ref={root}>
            <Widgets />
            <ul className="project-icons" aria-label={t('dock.work')}>
                {locations.work.children.map((project) => {
                    const { Icon, label, colors } = project.shortcut
                    return (
                        <li key={project.id}>
                            <button type="button" className="desktop-item project-icon" onClick={() => openProject(project)}>
                                <span style={{ backgroundImage: `linear-gradient(${colors.join(', ')})` }}>
                                    <Icon aria-hidden="true" />
                                </span>
                                {label}
                            </button>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}

export default Home
