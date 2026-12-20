import gsap from 'gsap'

export const MENU_BAR_HEIGHT = 40

const MAXIMIZED_MARGIN = 8
// Partie d'une fenêtre qui reste toujours à l'écran
const VISIBLE_EDGE = 120

/** Icône du dock d'une fenêtre, ou sa vignette quand elle est réduite. */
export const getDockRect = (windowKey) =>
    document.querySelector(`[data-dock="${windowKey}"] img`)?.getBoundingClientRect() ?? null

/** Taille de la fenêtre, et sa position sans son déplacement. */
export const getLayoutPosition = (element) => {
    const rect = element.getBoundingClientRect()
    return {
        rect,
        left: rect.left - gsap.getProperty(element, 'x'),
        top: rect.top - gsap.getProperty(element, 'y'),
    }
}

/** Limites du déplacement : la fenêtre peut dépasser, mais sa barre de titre reste attrapable. */
export const getWindowBounds = (element) => {
    const { rect, left, top } = getLayoutPosition(element)
    return {
        minX: VISIBLE_EDGE - rect.width - left,
        maxX: window.innerWidth - VISIBLE_EDGE - left,
        minY: MENU_BAR_HEIGHT - top,
        maxY: window.innerHeight - VISIBLE_EDGE - top,
    }
}

/** Déplacement et taille d'une fenêtre agrandie : tout l'espace entre la barre de menus et le dock. */
export const getMaximizedBox = (element) => {
    const { left, top } = getLayoutPosition(element)
    const dockTop = document.querySelector('#dock')?.getBoundingClientRect().top ?? window.innerHeight
    const targetTop = MENU_BAR_HEIGHT + MAXIMIZED_MARGIN
    return {
        x: MAXIMIZED_MARGIN - left,
        y: targetTop - top,
        width: window.innerWidth - MAXIMIZED_MARGIN * 2,
        height: dockTop - MAXIMIZED_MARGIN - targetTop,
    }
}
