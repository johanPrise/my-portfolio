import { useCallback, useEffect, useRef, useState } from 'react'
import { askPermission, needsPermission } from '#gravity/motionSensors.js'
import { createShakeDetector } from '#gravity/shake.js'
import { reducedMotion } from '#utils/motion.js'

// La chute se voit toujours, même avec un téléphone posé à plat
const FALL_TIME = 1200
const RADIANS = Math.PI / 180

/**
 * Gravité de l'accueil mobile : les icônes tombent et suivent l'inclinaison du téléphone.
 * Secouer lance la chute, ou renvoie tout en l'air.
 */
const useMobileGravity = ({ homeRef, isHome }) => {
    const [isOn, setIsOn] = useState(false)
    const [canSense, setCanSense] = useState(() => !needsPermission())
    const gravity = useRef(null)
    const stopping = useRef(Promise.resolve())
    const leavingHome = useRef(false)

    const start = useCallback(() => {
        setIsOn(true)
        askPermission().then(setCanSense)
    }, [])
    const stop = useCallback(() => setIsOn(false), [])

    useEffect(() => {
        if (!isOn) return
        let cancelled = false
        let startedAt = Infinity
        const home = homeRef.current

        const begin = async () => {
            const [{ default: startGravity }] = await Promise.all([import('#gravity/startGravity.js'), stopping.current])
            if (cancelled) return
            home.dataset.gravity = 'on'
            const rect = home.getBoundingClientRect()
            const top = home.parentElement.querySelector('.mobile-status-bar').getBoundingClientRect().bottom
            gravity.current = startGravity({
                elements: [...home.querySelectorAll('.mobile-widget, .mobile-app-icon')],
                area: { left: rect.left, top, right: rect.right, bottom: rect.bottom },
            })
            startedAt = performance.now()
        }
        begin().catch((error) => {
            console.error('Gravité impossible', error)
            setIsOn(false)
        })

        const onOrientation = ({ beta, gamma }) => {
            if (beta === null || gamma === null || performance.now() - startedAt < FALL_TIME) return
            gravity.current?.setDirection({
                x: Math.cos(beta * RADIANS) * Math.sin(gamma * RADIANS),
                y: Math.sin(beta * RADIANS),
            })
        }
        const onResize = () => setIsOn(false)
        window.addEventListener('deviceorientation', onOrientation)
        window.addEventListener('resize', onResize)
        return () => {
            cancelled = true
            window.removeEventListener('deviceorientation', onOrientation)
            window.removeEventListener('resize', onResize)
            const current = gravity.current
            gravity.current = null
            // Une app s'ouvre par-dessus : tout se range d'un coup, sans animation
            stopping.current = Promise.resolve(current?.stop({ animate: !leavingHome.current })).then(() => delete home.dataset.gravity)
        }
    }, [isOn, homeRef])

    useEffect(() => {
        leavingHome.current = !isHome
        if (!isHome) setIsOn(false)
    }, [isHome])

    useEffect(() => {
        if (!isHome || !canSense || window.matchMedia('(min-width: 768px)').matches) return
        const isShake = createShakeDetector()
        const onMotion = (event) => {
            if (!isShake(event, performance.now())) return
            if (gravity.current) gravity.current.jolt()
            else if (!reducedMotion()) setIsOn(true)
        }
        window.addEventListener('devicemotion', onMotion)
        return () => window.removeEventListener('devicemotion', onMotion)
    }, [isHome, canSense])

    return { isOn, start, stop }
}

export default useMobileGravity
