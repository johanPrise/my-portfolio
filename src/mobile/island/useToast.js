import { useEffect, useRef, useState } from 'react'

const TOAST_DURATION = 2200

/** Petit message affiché un court instant : { id, kind, text }, ou null. Un nouveau message remplace l'ancien. */
const useToast = () => {
    const [toast, setToast] = useState(null)
    const timeout = useRef(null)

    useEffect(() => () => clearTimeout(timeout.current), [])

    const notify = (kind, text) => {
        // Nouvel identifiant même pour un texte identique : l'île doit rejouer son animation
        setToast({ id: Date.now(), kind, text })
        clearTimeout(timeout.current)
        timeout.current = setTimeout(() => setToast(null), TOAST_DURATION)
    }

    return { toast, notify }
}

export default useToast
