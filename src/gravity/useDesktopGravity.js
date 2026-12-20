import { useEffect, useRef } from 'react'
import { MENU_BAR_HEIGHT } from '#hoc/windowGeometry.js'
import useGravityStore from '#store/gravity.js'

/** Fait tomber icônes, widgets et lettres du titre. `draggables` : le glisser normal, en pause pendant ce temps. */
const useDesktopGravity = (rootRef, draggables) => {
    const isOn = useGravityStore((state) => state.isOn)
    const stopping = useRef(Promise.resolve())

    useEffect(() => {
        if (!isOn) return
        let cancelled = false
        let gravity = null
        const dragged = draggables.current
        const welcome = document.querySelector('#welcome')

        // Le titre change l'épaisseur de ses lettres au survol, ce qui les décalerait
        const freezeTitle = (event) => event.stopPropagation()
        const onKeyDown = (event) => event.key === 'Escape' && useGravityStore.getState().stop()
        const onResize = () => {
            gravity?.stop({ animate: false })
            gravity = null
            useGravityStore.getState().stop()
        }

        const begin = async () => {
            const [{ default: startGravity }] = await Promise.all([import('#gravity/startGravity.js'), stopping.current])
            if (cancelled) return
            dragged.forEach((draggable) => draggable.disable())
            gravity = startGravity({
                // Les widgets cachés sur petit écran n'ont pas de taille
                elements: [...rootRef.current.querySelectorAll('.desktop-item')].filter((element) => element.offsetWidth),
                letters: [...welcome.querySelectorAll('h1 span')],
                obstacles: [document.querySelector('.dock-container')],
                area: { left: 0, top: MENU_BAR_HEIGHT, right: window.innerWidth, bottom: window.innerHeight },
                sleep: true,
                thrown: useGravityStore.getState().thrown,
            })
        }
        begin().catch((error) => {
            console.error('Gravité impossible', error)
            useGravityStore.getState().stop()
        })

        welcome.addEventListener('mousemove', freezeTitle, true)
        window.addEventListener('keydown', onKeyDown)
        window.addEventListener('resize', onResize)
        return () => {
            cancelled = true
            welcome.removeEventListener('mousemove', freezeTitle, true)
            window.removeEventListener('keydown', onKeyDown)
            window.removeEventListener('resize', onResize)
            stopping.current = Promise.resolve(gravity?.stop()).then(() => {
                dragged.forEach((draggable) => draggable.enable().update())
            })
        }
    }, [isOn, rootRef, draggables])
}

export default useDesktopGravity
