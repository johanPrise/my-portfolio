import useLocationStore from '#store/location.js'
import useWindowStore from '#store/window.js'

/** Renvoie une fonction qui ouvre un élément de `locations` avec la bonne app. */
const useOpenItem = () => {
    const openWindow = useWindowStore((state) => state.openWindow)
    const setActiveLocation = useLocationStore((state) => state.setActiveLocation)

    return (item) => {
        if (item.kind === 'folder') {
            setActiveLocation(item)
            openWindow('finder')
        } else if (item.fileType === 'pdf') openWindow('resume')
        else if (item.fileType === 'txt') openWindow('txtfile', item)
        else if (item.fileType === 'img') openWindow('imgfile', item)
        else if (item.href) window.open(item.href, '_blank', 'noreferrer')
    }
}

export default useOpenItem
