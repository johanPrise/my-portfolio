import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useTranslation } from 'react-i18next'
import { Tooltip } from 'react-tooltip'
import { dockApps } from '#constants/index.js'
import useWindowStore, { getFrontWindow } from '#store/window.js'
import { reducedMotion } from '#utils/motion.js'

// Les fenêtres sans icône dans le dock y déposent une vignette quand on les réduit
const TILES = [
    { id: 'txtfile', icon: 'txt.png' },
    { id: 'imgfile', icon: 'image.png' },
    { id: 'aboutmac', icon: 'about-mac.svg', nameKey: 'aboutMac.title' },
]

// Loupe : l'icône sous la souris grandit et monte, ses voisines un peu moins
const MAGNIFY_SCALE = 0.25
const MAGNIFY_LIFT = 15
const getMagnification = (distance) => Math.exp(-(distance ** 2.5) / 20000)

const DockItem = ({ id, icon, label, className, isOpen, onClick }) => (
    <div data-dock={id} className="relative flex justify-center">
        <button
            type="button"
            className={className}
            aria-label={label}
            data-tooltip-id="dock-tooltip"
            data-tooltip-content={label}
            data-tooltip-delay-show={150}
            onClick={onClick}
        >
            <img src={`/images/${icon}`} alt="" />
        </button>
        {isOpen && <span className="dock-dot" />}
    </div>
)

const Dock = () => {
    const { openWindow, minimizeWindow, windows } = useWindowStore()
    const dockRef = useRef(null)
    const { t } = useTranslation()

    useGSAP(() => {
        const dock = dockRef.current
        const icons = dock.querySelectorAll('.dock-icon')

        const magnify = ({ clientX }) => icons.forEach((icon) => {
            const { left, width } = icon.getBoundingClientRect()
            const intensity = getMagnification(Math.abs(clientX - left - width / 2))
            gsap.to(icon, {
                scale: 1 + MAGNIFY_SCALE * intensity,
                y: -MAGNIFY_LIFT * intensity,
                duration: 0.2,
                ease: 'power1.out',
            })
        })
        const reset = () => gsap.to(icons, { scale: 1, y: 0, duration: 0.3, ease: 'power1.out' })

        dock.addEventListener('mousemove', magnify)
        dock.addEventListener('mouseleave', reset)
        return () => {
            dock.removeEventListener('mousemove', magnify)
            dock.removeEventListener('mouseleave', reset)
        }
    }, [])

    const bounce = (id) => {
        if (reducedMotion()) return
        gsap.fromTo(dockRef.current.querySelector(`[data-dock="${id}"] img`), { y: 0 }, {
            keyframes: { y: [0, -18, 0, -7, 0], easeEach: 'sine.inOut' },
            duration: 0.7,
            overwrite: true,
        })
    }

    // Ouvre l'app, ou la réduit si elle est déjà devant
    const toggleApp = (id) => {
        if (getFrontWindow(windows) === id) {
            minimizeWindow(id)
            return
        }
        if (!windows[id].isOpen) bounce(id)
        openWindow(id)
    }

    const tiles = TILES.filter(({ id }) => windows[id].isMinimized)

    return (
        <section id="dock">
            <div ref={dockRef} className="dock-container">
                {dockApps.map(({ id, nameKey, icon }) => (
                    <DockItem
                        key={id}
                        id={id}
                        icon={icon}
                        label={t(nameKey)}
                        className="dock-icon"
                        isOpen={windows[id].isOpen}
                        onClick={() => toggleApp(id)}
                    />
                ))}

                {tiles.length > 0 && <span className="dock-separator" />}
                {tiles.map(({ id, icon, nameKey }) => (
                    <DockItem
                        key={id}
                        id={id}
                        icon={icon}
                        label={nameKey ? t(nameKey) : windows[id].data.name}
                        className="dock-tile"
                        onClick={() => openWindow(id)}
                    />
                ))}

                <Tooltip id="dock-tooltip" place="top" className="tooltip" />
            </div>
        </section>
    )
}

export default Dock
