import { useEffect } from 'react'
import SpotlightPanel from '#components/SpotlightPanel.jsx'
import useSpotlightStore from '#store/spotlight.js'

const SpotlightSearch = () => {
    const { isOpen, close, toggle } = useSpotlightStore()

    // Cmd+K ou Ctrl+K partout, Échap pour fermer
    useEffect(() => {
        const onKeyDown = (event) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault()
                toggle()
            }
            if (event.key === 'Escape') close()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [toggle, close])

    return isOpen ? <SpotlightPanel onClose={close} /> : null
}

export default SpotlightSearch
