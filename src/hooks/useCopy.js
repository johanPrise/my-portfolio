import { useEffect, useRef, useState } from 'react'

const FEEDBACK_DURATION = 1500

/** Copie un texte. `status` vaut 'idle', puis 'copied' ou 'failed' pendant un court instant. */
const useCopy = () => {
    const [status, setStatus] = useState('idle')
    const timeout = useRef(null)

    useEffect(() => () => clearTimeout(timeout.current), [])

    const copy = async (value) => {
        let result = 'copied'
        try {
            await navigator.clipboard.writeText(value)
        } catch {
            // Le navigateur peut refuser l'accès au presse-papiers
            result = 'failed'
        }
        setStatus(result)
        clearTimeout(timeout.current)
        timeout.current = setTimeout(() => setStatus('idle'), FEEDBACK_DURATION)
    }

    return { status, copy }
}

export default useCopy
