import gsap from 'gsap'
import Matter from 'matter-js'

const { Composite, Constraint } = Matter

// En dessous, en pixels, c'est un clic et non un lancer
const CLICK_DISTANCE = 6

const clamp = gsap.utils.clamp

/**
 * Permet d'attraper un objet et de le lancer : un élastique le relie au pointeur.
 * onGrab : appelé quand un objet est pris ou lâché. Renvoie la fonction qui arrête tout.
 */
export const enableGrab = ({ world, items, area, onGrab }) => {
    let grab = null

    const onPointerDown = (event) => {
        if (grab || event.button) return
        const item = items.find(({ element }) => element.contains(event.target))
        if (!item) return
        onGrab()
        const point = { x: event.clientX, y: event.clientY }
        const link = Constraint.create({
            pointA: point,
            bodyB: item.body,
            pointB: { x: point.x - item.body.position.x, y: point.y - item.body.position.y },
            length: 0.01,
            stiffness: 0.16,
            damping: 0.12,
        })
        Composite.add(world, link)
        grab = { link, id: event.pointerId, start: point, moved: false }
    }

    const onPointerMove = (event) => {
        if (event.pointerId !== grab?.id) return
        grab.link.pointA = {
            x: clamp(area.left, area.right, event.clientX),
            y: clamp(area.top, area.bottom, event.clientY),
        }
        if (Math.hypot(event.clientX - grab.start.x, event.clientY - grab.start.y) > CLICK_DISTANCE) grab.moved = true
    }

    let ignoreClick = false
    const onPointerEnd = (event) => {
        if (event.pointerId !== grab?.id) return
        Composite.remove(world, grab.link)
        ignoreClick = grab.moved
        grab = null
        onGrab()
        // Le clic éventuel arrive juste après
        setTimeout(() => { ignoreClick = false }, 0)
    }

    // Lancer un objet ne doit pas l'ouvrir
    const onClick = (event) => {
        if (!ignoreClick) return
        ignoreClick = false
        event.preventDefault()
        event.stopPropagation()
    }
    // Ni glisser d'image ni sélection de texte pendant un lancer
    const preventDrag = (event) => grab && event.preventDefault()

    const listeners = [
        ['pointerdown', onPointerDown],
        ['pointermove', onPointerMove],
        ['pointerup', onPointerEnd],
        ['pointercancel', onPointerEnd],
        ['click', onClick],
        ['dragstart', preventDrag],
        ['selectstart', preventDrag],
    ]
    listeners.forEach(([name, listener]) => window.addEventListener(name, listener, true))

    return () => listeners.forEach(([name, listener]) => window.removeEventListener(name, listener, true))
}
