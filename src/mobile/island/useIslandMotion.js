import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { reducedMotion } from '#utils/motion.js'

gsap.registerPlugin(useGSAP)

// Mêmes valeurs que .mobile-island dans MobileExperience.css, pour l'affichage avant l'animation
const IDLE_SIZE = { width: 122, height: 35, borderRadius: 18 }
const EXPANDED_RADIUS = 40
const MAX_EXPANDED_WIDTH = 380
// Place gardée à gauche et à droite de l'île
const SCREEN_MARGIN = 20

const EASES = {
    idle: 'back.out(1.3)',
    live: 'elastic.out(0.9, 0.75)',
    toast: 'elastic.out(0.9, 0.75)',
    expanded: 'back.out(0.9)',
}

const getSize = (mode, island, layer) => {
    if (mode === 'idle') return IDLE_SIZE
    const available = island.parentElement.clientWidth - SCREEN_MARGIN
    if (mode !== 'expanded') return { ...IDLE_SIZE, width: Math.min(available, layer.offsetWidth) }
    return {
        width: Math.min(available, MAX_EXPANDED_WIDTH),
        height: layer.offsetHeight,
        borderRadius: EXPANDED_RADIUS,
    }
}

/**
 * Étire l'île vers la taille de son contenu et affiche la couche `[data-layer]` du mode.
 * contentKey : change quand le contenu change de taille sans changer de mode
 */
const useIslandMotion = ({ islandRef, mode, contentKey }) => {
    const motion = useRef(null)

    useGSAP(() => {
        const island = islandRef.current
        const layer = island.querySelector(`[data-layer="${mode}"]`)
        const layers = gsap.utils.toArray('[data-layer]', island)
        const others = layers.filter((element) => element !== layer)
        const size = getSize(mode, island, layer)

        motion.current?.kill()
        // Centrage en %, pour rester juste même si l'île était masquée (écran large) au chargement
        gsap.set(layers, { xPercent: -50, x: 0 })
        if (reducedMotion()) {
            gsap.set(island, size)
            gsap.set(others, { autoAlpha: 0 })
            gsap.set(layer, { autoAlpha: 1, scale: 1, filter: 'none' })
            return
        }

        const isOpening = mode !== 'idle'
        // Visible tout de suite, pour que le focus puisse entrer dans la carte
        gsap.set(layer, { visibility: 'visible' })
        motion.current = gsap.timeline()
            .to(island, { ...size, duration: isOpening ? 0.75 : 0.55, ease: EASES[mode] }, 0)
            .to(others, { opacity: 0, scale: 0.85, filter: 'blur(6px)', duration: 0.16 }, 0)
            .set(others, { visibility: 'hidden' }, 0.16)
            .to(layer, {
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
                duration: 0.32,
                ease: 'power2.out',
            }, isOpening ? 0.1 : 0.16)
    }, { scope: islandRef, dependencies: [mode, contentKey] })
}

export default useIslandMotion
