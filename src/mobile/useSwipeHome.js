import { useRef } from 'react'
import gsap from 'gsap'
import { IOS_EASE } from '#utils/motion.js'

/** App en plein écran, et accueil en retrait derrière elle. */
export const FULL_SCREEN = { x: 0, y: 0, scale: 1, clipPath: 'inset(0px 0px 0px 0px round 0px)' }
export const HOME_BEHIND = { scale: 0.9, opacity: 0.35 }

// En dessous, c'est un appui et non un glissement
const MIN_MOVE = 6
// Au-delà de cette distance ou de cette vitesse (en pixels par milliseconde), l'app se ferme
const CLOSE_DISTANCE = 70
const CLOSE_VELOCITY = 0.45
const MIN_SCALE = 0.3
const MAX_RADIUS = 44

/**
 * Geste iPhone : glisser la barre du bas vers le haut rétrécit l'app, puis la ferme.
 * Renvoie les gestionnaires à poser sur cette barre ; un simple appui ferme aussi l'app.
 */
const useSwipeHome = ({ rootRef, homeRef, windowRef, canSwipe, setStatusOverHome, onClose }) => {
    const drag = useRef(null)
    const ignoreClick = useRef(false)

    const onPointerDown = (event) => {
        if (!canSwipe()) return
        ignoreClick.current = false
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { x: event.clientX, y: event.clientY, lastY: event.clientY, time: event.timeStamp, velocity: 0, moved: false }
    }

    const onPointerMove = (event) => {
        const state = drag.current
        if (!state) return

        const distance = Math.max(0, state.y - event.clientY)
        if (!state.moved && distance < MIN_MOVE) return
        if (!state.moved) {
            state.moved = true
            gsap.killTweensOf([windowRef.current, homeRef.current])
            gsap.set(windowRef.current, { opacity: 1 })
            setStatusOverHome(true)
        }

        const elapsed = event.timeStamp - state.time
        if (elapsed > 0) state.velocity = (state.lastY - event.clientY) / elapsed
        state.lastY = event.clientY
        state.time = event.timeStamp

        const { width, height } = rootRef.current.getBoundingClientRect()
        const scale = Math.max(MIN_SCALE, 1 - (distance / height) * 1.15)
        gsap.set(windowRef.current, {
            transformOrigin: '0 0',
            scale,
            x: (width * (1 - scale)) / 2 + (event.clientX - state.x) * 0.6,
            y: height * (1 - scale) - distance,
            clipPath: `inset(0px 0px 0px 0px round ${Math.min(MAX_RADIUS, distance)}px)`,
        })
        gsap.set(homeRef.current, { opacity: HOME_BEHIND.opacity + (1 - scale) * 0.6 })
    }

    const returnToApp = () => {
        gsap.to(windowRef.current, {
            ...FULL_SCREEN,
            duration: 0.4,
            ease: IOS_EASE,
            onComplete: () => setStatusOverHome(false),
        })
        gsap.to(homeRef.current, { ...HOME_BEHIND, duration: 0.4, ease: IOS_EASE })
    }

    const onPointerEnd = (event) => {
        const state = drag.current
        drag.current = null
        if (!state?.moved) return
        ignoreClick.current = true

        const isFarEnough = state.y - event.clientY > CLOSE_DISTANCE || state.velocity > CLOSE_VELOCITY
        if (event.type !== 'pointercancel' && isFarEnough) onClose()
        else returnToApp()
    }

    // Le navigateur envoie aussi un clic après un glissement : il ne doit pas fermer l'app
    const onClick = () => {
        if (!ignoreClick.current) onClose()
        ignoreClick.current = false
    }

    return { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onClick }
}

export default useSwipeHome
