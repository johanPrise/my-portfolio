import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { WindowControls } from '#components/index.js'
import { locations } from '#constants/index.js'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import useLocationStore from '#store/location.js'
import useWindowStore from '#store/window.js'

const Finder = () => {
    const openWindow = useWindowStore((state) => state.openWindow)
    const { activeLocation, setActiveLocation } = useLocationStore()
    const { t } = useTranslation()

    const getName = ({ name, nameKey }) => (nameKey ? t(nameKey) : name)

    const openItem = (item) => {
        if (item.kind === 'folder') setActiveLocation(item)
        else if (item.fileType === 'pdf') openWindow('resume')
        else if (item.fileType === 'txt') openWindow('txtfile', item)
        else if (item.fileType === 'img') openWindow('imgfile', item)
        else if (item.href) window.open(item.href, '_blank')
    }

    const renderList = (title, items) => (
        <div>
            <h3>{title}</h3>
            <ul>
                {items.map((item) => (
                    <li
                        key={item.id}
                        onClick={() => setActiveLocation(item)}
                        className={item.id === activeLocation.id ? 'active' : 'not-active'}
                    >
                        <img src={item.icon} className="w-4" alt="" />
                        <p className="text-sm font-medium truncate">{getName(item)}</p>
                    </li>
                ))}
            </ul>
        </div>
    )

    return (
        <div className="flex flex-col h-full">
            <div id="window-header">
                <WindowControls target="finder" />
                <h2>{getName(activeLocation)}</h2>
                <Search className="icon" />
            </div>

            <div className="bg-white flex flex-1 overflow-hidden">
                <div className="sidebar">
                    {renderList(t('finder.favorites'), Object.values(locations))}
                    {renderList(t('finder.work'), locations.work.children)}
                </div>

                <ul className="content">
                    {activeLocation.children.map((item) => (
                        <li key={item.id} className={item.position} onClick={() => openItem(item)}>
                            <img src={item.icon} alt="" />
                            <p>{item.name}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

const FinderWindow = WindowWrapper(Finder, 'finder')
export default FinderWindow
