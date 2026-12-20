import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Draggable } from 'gsap/all'
import { MENU_BAR_HEIGHT } from '#hoc/windowGeometry.js'

gsap.registerPlugin(Draggable)

const MARGIN = 8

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

/** Rend les `.desktop-item` de `rootRef` déplaçables. */
const useDesktopDrag = (rootRef) => {
    useGSAP(() => {
        Draggable.create('.desktop-item', {
            onPress() {
                this.applyBounds(getDesktopBounds(this))
            },
        })
    }, { scope: rootRef })
}

export default useDesktopDrag
