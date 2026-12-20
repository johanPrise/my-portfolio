import { useEffect, useRef } from 'react'
import createRenderer from '#wallpaper/createRenderer.js'

const FRAME_MS = 1000 / 30
// Les écrans ne tombent jamais pile sur 33,3 ms
const FRAME_TOLERANCE = 2
const MAX_STEP = 100
// Part du chemin vers la souris parcourue à chaque image
const POINTER_EASE = 0.06

/**
 * Fond d'écran animé, réservé au desktop. L'image fixe reste dessous et prend le relais
 * sans WebGL, sur mobile ou si le visiteur préfère moins d'animations.
 */
const Wallpaper = () => {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const allowed = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)')
        const target = { x: 0, y: 0 }
        const pointer = { x: 0, y: 0 }
        let render = null
        let frame = 0
        let last = 0
        let elapsed = 0

        const loop = (now) => {
            frame = requestAnimationFrame(loop)
            const delta = now - last
            if (delta < FRAME_MS - FRAME_TOLERANCE) return
            last = now
            // Pas de saut dans l'animation après une pause
            elapsed += Math.min(delta, MAX_STEP) / 1000
            pointer.x += (target.x - pointer.x) * POINTER_EASE
            pointer.y += (target.y - pointer.y) * POINTER_EASE
            render(elapsed, pointer)
        }

        const stop = () => {
            cancelAnimationFrame(frame)
            frame = 0
        }

        const update = () => {
            stop()
            if (allowed.matches) render ??= createRenderer(canvas)
            const visible = allowed.matches && Boolean(render)
            canvas.style.opacity = visible ? 1 : 0
            if (visible && !document.hidden) frame = requestAnimationFrame(loop)
        }

        const onPointerMove = (event) => {
            target.x = event.clientX / window.innerWidth - 0.5
            target.y = 0.5 - event.clientY / window.innerHeight
        }

        // La carte graphique peut se réinitialiser : l'image fixe prend le relais en attendant
        const onContextLost = (event) => {
            event.preventDefault()
            render = null
            update()
        }

        update()
        allowed.addEventListener('change', update)
        document.addEventListener('visibilitychange', update)
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        canvas.addEventListener('webglcontextlost', onContextLost)
        canvas.addEventListener('webglcontextrestored', update)

        return () => {
            stop()
            allowed.removeEventListener('change', update)
            document.removeEventListener('visibilitychange', update)
            window.removeEventListener('pointermove', onPointerMove)
            canvas.removeEventListener('webglcontextlost', onContextLost)
            canvas.removeEventListener('webglcontextrestored', update)
        }
    }, [])

    return <canvas id="wallpaper" ref={canvasRef} aria-hidden="true" />
}

export default Wallpaper
