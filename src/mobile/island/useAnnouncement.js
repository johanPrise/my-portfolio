import { useEffect, useState } from 'react'

// Juste après l'arrivée des icônes
const START = 1900
const DURATION = 3600

/** Annonce jouée une seule fois après le chargement. `stage` vaut 'waiting', 'live' puis 'done'. */
const useAnnouncement = () => {
    const [stage, setStage] = useState('waiting')

    useEffect(() => {
        const show = setTimeout(() => setStage('live'), START)
        const hide = setTimeout(() => setStage('done'), START + DURATION)
        return () => {
            clearTimeout(show)
            clearTimeout(hide)
        }
    }, [])

    return { stage, end: () => setStage('done') }
}

export default useAnnouncement
