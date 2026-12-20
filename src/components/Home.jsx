import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import useDesktopGravity from '#gravity/useDesktopGravity.js'
import Widgets from '#components/Widgets.jsx'
import { locations } from '#constants/index.js'
import useDesktopDrag from '#hooks/useDesktopDrag.js'
import useOpenItem from '#hooks/useOpenItem.js'
import useGravityStore from '#store/gravity.js'

const Home = () => {
    const root = useRef(null)
    const { isOn, start, stop } = useGravityStore()
    const { t } = useTranslation()
    const openItem = useOpenItem()
    // Lancée assez fort, une icône s'envole et entraîne tout le bureau
    const draggables = useDesktopDrag(root, start)
    useDesktopGravity(root, draggables)

    return (
        <section id="home" ref={root}>
            {isOn && (
                <button type="button" className="gravity-reset glass-dark" onClick={stop}>{t('gravity.reset')}</button>
            )}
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
