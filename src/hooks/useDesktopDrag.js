import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Draggable } from 'gsap/all'
import { MENU_BAR_HEIGHT } from '#hoc/windowGeometry.js'
import { reducedMotion } from '#utils/motion.js'

gsap.registerPlugin(Draggable)

const MARGIN = 8
// Vitesse de lâcher, en pixels par milliseconde, à partir de laquelle une icône est lancée
const THROW_SPEED = 2.2
// Derniers points du mouvement, pour mesurer cette vitesse
const PATH_LENGTH = 6
const MAX_PATH_DURATION = 200

// Icônes et widgets restent entièrement sur le bureau, sous la barre de menus
const getDesktopBounds = ({ target, x, y }) => {
    const rect = target.getBoundingClientRect()
    const left = rect.left - x
    const top = rect.top - y
    return {
        minX: MARGIN - left,
        maxX: window.innerWidth - rect.width - MARGIN - left,
        minY: MENU_BAR_HEIGHT + MARGIN - top,
        maxY: window.innerHeight - rect.height - MARGIN - top,
    }
}

// En pixels par milliseconde ; nulle si la main s'est arrêtée avant de lâcher
const getReleaseVelocity = (path) => {
    const elapsed = performance.now() - (path[0]?.time ?? 0)
    if (path.length < 2 || elapsed > MAX_PATH_DURATION) return { x: 0, y: 0 }
    const last = path.at(-1)
    return { x: (last.x - path[0].x) / elapsed, y: (last.y - path[0].y) / elapsed }
}

/**
 * Rend les `.desktop-item` de `rootRef` déplaçables. Renvoie une ref vers les Draggable.
 * onThrow : appelé avec { element, velocity } quand un objet est lâché assez vite
 */
const useDesktopDrag = (rootRef, onThrow) => {
    const draggables = useRef([])

    useGSAP(() => {
        let path = []

        draggables.current = Draggable.create('.desktop-item', {
            onPress() {
                path = []
                this.applyBounds(getDesktopBounds(this))
            },
            onDrag() {
                path = [...path, { x: this.pointerX, y: this.pointerY, time: performance.now() }].slice(-PATH_LENGTH)
            },
            onDragEnd() {
                const velocity = getReleaseVelocity(path)
                if (Math.hypot(velocity.x, velocity.y) < THROW_SPEED || reducedMotion()) return
                onThrow({ element: this.target, velocity })
            },
        })
    }, { scope: rootRef })

    return draggables
}

export default useDesktopDrag
