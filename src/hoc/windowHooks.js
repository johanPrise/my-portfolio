import { useEffect, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { Draggable } from 'gsap/all'
import { createGenie, hideWindow } from '#hoc/genie.js'
import { getDockRect, getLayoutPosition, getMaximizedBox, getWindowBounds } from '#hoc/windowGeometry.js'
import { IOS_EASE, reducedMotion } from '#utils/motion.js'

gsap.registerPlugin(Draggable)

// Termine une animation en cours, pour partir de la bonne taille et de la bonne position
const finishAnimations = (element) => gsap.getTweensOf(element).forEach((tween) => tween.progress(1))

/** Ouverture : la fenêtre sort de son icône du dock. */
export const useOpening = (ref, windowKey) => {
    useGSAP(() => {
        const element = ref.current
        if (!element || reducedMotion()) return

        const icon = getDockRect(windowKey)
        const rect = element.getBoundingClientRect()
        const from = icon
            ? {
                x: icon.left + icon.width / 2 - rect.left - rect.width / 2,
                y: icon.top + icon.height / 2 - rect.top - rect.height / 2,
                scale: icon.width / rect.width,
            }
            : { x: 0, y: 30, scale: 0.85 }
        gsap.fromTo(element, { ...from, opacity: 0 }, { x: 0, y: 0, scale: 1, duration: 0.45, ease: IOS_EASE })
        gsap.to(element, { opacity: 1, duration: 0.2, ease: 'none' })
    }, [])
}

/** Déplacement par la barre de titre, sauf quand la fenêtre est agrandie. */
export const useDragging = (ref, isMaximized) => {
    const draggable = useRef(null)

    useGSAP(() => {
        const element = ref.current
        if (!element) return

        draggable.current = Draggable.create(element, {
            type: 'x,y',
            trigger: element.querySelector('.window-header') ?? element,
            // Seuls les champs de saisie gardent leur clic : tout le reste de la barre se tire
            dragClickables: false,
            clickableTest: (target) => Boolean(target.closest('input')),
            zIndexBoost: false,
            onPress() {
                this.applyBounds(getWindowBounds(element))
            },
        })[0]
        return () => draggable.current.kill()
    }, [])

    useEffect(() => {
        draggable.current?.enabled(!isMaximized)
    }, [isMaximized])
}

/** Bouton jaune : effet génie vers le dock, et retour. */
export const useMinimizing = (ref, windowKey, isMinimized) => {
    const genie = useRef(null)
    const dockRect = useRef(null)
    const wasMinimized = useRef(false)

    useGSAP(() => {
        const element = ref.current
        if (!element || isMinimized === wasMinimized.current) return
        wasMinimized.current = isMinimized
        dockRect.current = getDockRect(windowKey) ?? dockRect.current

        const finish = () => {
            genie.current = null
            hideWindow(element, isMinimized)
        }
        if (reducedMotion() || !dockRect.current) {
            genie.current?.destroy()
            finish()
            return
        }

        finishAnimations(element)
        genie.current ??= createGenie(element, dockRect.current, !isMinimized)
        genie.current.play(isMinimized ? 1 : 0, finish)
    }, [isMinimized])

    useEffect(() => () => genie.current?.destroy(), [])
}

/** Bouton vert : remplit l'espace entre la barre de menus et le dock, et retour. */
export const useMaximizing = (ref, isMaximized) => {
    const wasMaximized = useRef(false)
    const normalBox = useRef(null)

    useGSAP(() => {
        const element = ref.current
        if (!element || isMaximized === wasMaximized.current) return
        wasMaximized.current = isMaximized
        finishAnimations(element)

        const animation = { duration: reducedMotion() ? 0 : 0.45, ease: IOS_EASE }
        if (isMaximized) {
            const { width, height } = getLayoutPosition(element).rect
            normalBox.current = { x: gsap.getProperty(element, 'x'), y: gsap.getProperty(element, 'y'), width, height }
            const target = getMaximizedBox(element)
            gsap.set(element, { width, height, maxWidth: 'none', maxHeight: 'none' })
            gsap.to(element, { ...target, ...animation })
        } else {
            gsap.to(element, {
                ...normalBox.current,
                ...animation,
                onComplete: () => gsap.set(element, { clearProps: 'width,height,maxWidth,maxHeight' }),
            })
        }
    }, [isMaximized])

    useEffect(() => {
        if (!isMaximized) return
        const onResize = () => gsap.set(ref.current, getMaximizedBox(ref.current))
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [ref, isMaximized])
}

/** Bouton rouge : la fenêtre s'efface, puis `onClosed` la retire de la page. */
export const useClosing = (ref, isClosing, onClosed) => {
    const wasClosing = useRef(false)

    useGSAP(() => {
        const element = ref.current
        if (!element || isClosing === wasClosing.current) return
        wasClosing.current = isClosing

        if (isClosing) {
            gsap.to(element, {
                opacity: 0,
                scale: 0.94,
                duration: reducedMotion() ? 0 : 0.18,
                ease: 'power2.in',
                overwrite: true,
                onComplete: onClosed,
            })
        } else {
            // Rouverte pendant sa fermeture
            gsap.to(element, { opacity: 1, scale: 1, duration: 0.2, overwrite: true })
        }
    }, [isClosing])
}
