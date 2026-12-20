import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Widgets from '#components/Widgets.jsx'
import { locations } from '#constants/index.js'
import useDesktopDrag from '#hooks/useDesktopDrag.js'
import useOpenItem from '#hooks/useOpenItem.js'

const Home = () => {
    const root = useRef(null)
    const { t } = useTranslation()
    const openItem = useOpenItem()
    useDesktopDrag(root)

    return (
        <section id="home" ref={root}>
            <Widgets />
            <ul className="project-icons" aria-label={t('dock.work')}>
                {locations.work.children.map((project) => {
                    const { Icon, label, colors } = project.shortcut
                    return (
                        <li key={project.id}>
                            <button type="button" className="desktop-item project-icon" onClick={() => openItem(project)}>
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
