import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { getCollapsedBox, measureOrigin } from '#mobile/appGeometry.js'
import useSwipeHome, { FULL_SCREEN, HOME_BEHIND } from '#mobile/useSwipeHome.js'
import { IOS_EASE, reducedMotion } from '#utils/motion.js'

gsap.registerPlugin(useGSAP)

const STATUS_ELEMENTS = '.mobile-status-bar, .mobile-home-indicator'

/**
 * Anime l'écran d'accueil et la « fenêtre » d'app qui sort de son icône et y retourne.
 * `section` vaut 'home' ou l'id de l'app affichée.
 */
const useMobileMotion = ({ section, isSearchOpen, onClosed }) => {
    const rootRef = useRef(null)
    const homeRef = useRef(null)
    const windowRef = useRef(null)
    const origin = useRef(null)
    const closing = useRef(false)
    const closeTimeline = useRef(null)

    // À appeler au clic, avant que React n'affiche l'app
    const setOrigin = (element) => {
        origin.current = measureOrigin(element)
    }

    // L'app peut avoir été ouverte depuis la recherche : on revient alors à l'accueil
    const findHomeOrigin = () => {
        const home = homeRef.current
        const saved = origin.current?.element
        const element = saved && home.contains(saved)
            ? saved
            : home.querySelector(`[data-app="${section}"]`)
        if (!element) return null

        // Mesure à taille réelle, car l'accueil est réduit derrière l'app
        const behind = { scale: gsap.getProperty(home, 'scale'), opacity: gsap.getProperty(home, 'opacity') }
        gsap.set(home, { scale: 1 })
        const measured = measureOrigin(element)
        gsap.set(home, behind)
        return measured
    }

    // Barre d'état en blanc dès que l'accueil réapparaît
    const setStatusOverHome = (overHome) => gsap.set(
        rootRef.current.querySelectorAll(STATUS_ELEMENTS),
        overHome ? { color: '#fff' } : { clearProps: 'color' },
    )

    const showIcons = () =>
        gsap.set(homeRef.current.querySelectorAll('.mobile-app-icon'), { clearProps: 'visibility' })

    // Arrivée des icônes au chargement
    useGSAP(() => {
        const media = gsap.matchMedia()
        media.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
            // Sans cela, la zone défilante rogne les icônes pendant leur arrivée
            gsap.set('.mobile-home-grid', { overflow: 'visible' })
            gsap.timeline({ defaults: { ease: IOS_EASE, clearProps: 'all' } })
                .from('.mobile-home-grid > *', {
                    scale: 1.5,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.05,
                })
                .from('.mobile-dock', { y: 130, duration: 0.8 }, 0.1)
                .from('.mobile-home-tools', { opacity: 0, duration: 0.4 }, 0.45)
                .set('.mobile-home-grid', { clearProps: 'overflow' })
        })
    }, { scope: rootRef })

    useGSAP(() => {
        if (!isSearchOpen || reducedMotion()) return
        gsap.from('.mobile-search-apps > *', {
            scale: 0.7,
            opacity: 0,
            duration: 0.4,
            ease: IOS_EASE,
            stagger: 0.02,
            clearProps: 'all',
        })
    }, { scope: rootRef, dependencies: [isSearchOpen] })

    // Ouverture : la fenêtre grandit depuis l'icône
    useGSAP(() => {
        closing.current = false
        // Une fermeture encore en cours ne doit pas renvoyer à l'accueil
        closeTimeline.current?.kill()
        showIcons()
        setStatusOverHome(false)
        if (section === 'home') return

        const home = homeRef.current
        if (reducedMotion() || !origin.current) {
            gsap.set(home, { opacity: 0 })
            return
        }

        const win = windowRef.current
        const splash = win.querySelector('.mobile-splash')
        // L'icône quitte sa place pendant que l'app est ouverte
        if (splash) gsap.set(home.querySelector(`[data-app="${section}"] .mobile-app-icon`), { visibility: 'hidden' })
        gsap.set(win, { transformOrigin: '0 0' })
        gsap.timeline()
            .fromTo(win, getCollapsedBox(rootRef.current, origin.current), { ...FULL_SCREEN, duration: 0.55, ease: IOS_EASE }, 0)
            .to(home, { ...HOME_BEHIND, duration: 0.55, ease: IOS_EASE }, 0)
            .fromTo(splash ?? win, { opacity: splash ? 1 : 0 }, { opacity: splash ? 0 : 1, duration: 0.22, ease: 'none' }, 0.03)
            .from(win.querySelectorAll('.mobile-page > :not(.mobile-toolbar)'), {
                y: 36,
                duration: 0.6,
                ease: IOS_EASE,
                stagger: 0.035,
                clearProps: 'transform',
            }, 0.06)
    }, { scope: rootRef, dependencies: [section] })

    const finishClose = () => {
        gsap.set(homeRef.current, { clearProps: 'all' })
        showIcons()
        setStatusOverHome(false)
        onClosed()
    }

    // Fermeture : repart de la position actuelle, même en pleine ouverture ou après un geste
    const closeApp = () => {
        if (closing.current || section === 'home') return
        closing.current = true

        const win = windowRef.current
        const target = reducedMotion() ? null : findHomeOrigin()
        if (!target) {
            finishClose()
            return
        }

        const splash = win.querySelector('.mobile-splash')
        gsap.killTweensOf([win, homeRef.current, splash].filter(Boolean))
        gsap.set(win, { transformOrigin: '0 0' })
        setStatusOverHome(true)
        closeTimeline.current = gsap.timeline({ onComplete: finishClose })
            .to(win, { ...getCollapsedBox(rootRef.current, target), duration: 0.45, ease: IOS_EASE }, 0)
            .to(homeRef.current, { scale: 1, opacity: 1, duration: 0.45, ease: IOS_EASE }, 0)
            .to(splash ?? win, { opacity: splash ? 1 : 0, duration: 0.2, ease: 'none' }, splash ? 0.04 : 0.16)
    }

    const swipeHandlers = useSwipeHome({
        rootRef,
        homeRef,
        windowRef,
        canSwipe: () => !closing.current && section !== 'home' && !reducedMotion(),
        setStatusOverHome,
        onClose: closeApp,
    })

    return { rootRef, homeRef, windowRef, setOrigin, closeApp, swipeHandlers }
}

export default useMobileMotion
