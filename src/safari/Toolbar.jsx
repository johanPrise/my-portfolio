import { ChevronLeft, ChevronRight, PanelLeft, Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { WindowControls } from '#components/index.js'
import CopyLinkButton from '#safari/CopyLinkButton.jsx'

/** Barre de Safari. `resource` : la ressource affichée, s'il y en a une. */
const Toolbar = ({ history, resource, query, onSearch, isSidebarOpen, onToggleSidebar }) => {
    const { t } = useTranslation()

    const leaveSearch = (navigate) => () => {
        onSearch('')
        navigate()
    }

    return (
        <div className="window-header">
            <div className="browser-tools">
                <WindowControls target="safari" />
                <button type="button" onClick={onToggleSidebar} aria-label={t('safari.sidebar')} aria-pressed={isSidebarOpen}>
                    <PanelLeft aria-hidden="true" />
                </button>
                <button type="button" onClick={leaveSearch(history.goBack)} disabled={!history.canGoBack} aria-label={t('safari.back')}>
                    <ChevronLeft aria-hidden="true" />
                </button>
                <button type="button" onClick={leaveSearch(history.goForward)} disabled={!history.canGoForward} aria-label={t('safari.forward')}>
                    <ChevronRight aria-hidden="true" />
                </button>
            </div>

            <div className="search">
                <Search aria-hidden="true" />
                <input
                    type="text"
                    value={query}
                    onChange={(event) => onSearch(event.target.value)}
                    onKeyDown={(event) => event.key === 'Escape' && onSearch('')}
                    placeholder={resource?.address ?? t('safari.search')}
                    aria-label={t('safari.search')}
                    spellCheck={false}
                />
                {query && (
                    <button type="button" onClick={() => onSearch('')} aria-label={t('safari.clear')}>
                        <X aria-hidden="true" />
                    </button>
                )}
            </div>

            <div className="browser-tools browser-tools-end">
                <CopyLinkButton key={resource?.id} link={resource?.link} />
            </div>
        </div>
    )
}

export default Toolbar
