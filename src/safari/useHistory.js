import { useState } from 'react'

/** Historique de navigation : page actuelle, retour et avance. */
const useHistory = (firstPage) => {
    const [{ pages, index }, setHistory] = useState({ pages: [firstPage], index: 0 })

    return {
        page: pages[index],
        canGoBack: index > 0,
        canGoForward: index < pages.length - 1,
        // Ouvrir une page efface celles qui étaient devant
        visit: (page) => {
            if (page !== pages[index]) setHistory({ pages: [...pages.slice(0, index + 1), page], index: index + 1 })
        },
        goBack: () => setHistory({ pages, index: index - 1 }),
        goForward: () => setHistory({ pages, index: index + 1 }),
    }
}

export default useHistory
