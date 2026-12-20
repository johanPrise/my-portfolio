import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AppButton from '#mobile/AppButton.jsx'
import RoundButton from '#mobile/RoundButton.jsx'
import { DOCK_APPS, HOME_APPS, getAppName } from '#mobile/apps.js'
import { PROJECTS } from '#mobile/projects.js'
import { searchItems } from '#spotlight/searchItems.js'

const SearchScreen = ({ onOpen, onClose }) => {
    const [query, setQuery] = useState('')
    const { t } = useTranslation()

    const apps = [...DOCK_APPS, ...HOME_APPS].map((app) => ({ ...app, name: getAppName(app, t) }))
    const foundApps = query.trim() ? searchItems(apps, query) : apps
    const foundProjects = searchItems(PROJECTS, query)

    return (
        <div
            className="mobile-search"
            role="dialog"
            aria-modal="true"
            aria-label={t('mobile.searchApps')}
            onKeyDown={(event) => event.key === 'Escape' && onClose()}
        >
            <div className="mobile-search-bar">
                <label className="mobile-glass">
                    <Search aria-hidden="true" size={18} />
                    <input
                        autoFocus
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={t('mobile.searchApps')}
                        aria-label={t('mobile.searchApps')}
                    />
                </label>
                <RoundButton label={t('mobile.closeSearch')} onClick={onClose}>
                    <X aria-hidden="true" size={20} />
                </RoundButton>
            </div>

            <div className="mobile-search-apps">
                {foundApps.map((app) => <AppButton key={app.id} app={app} onOpen={onOpen} />)}
            </div>

            {foundProjects.length > 0 && (
                <div className="mobile-glass mobile-search-projects">
                    {foundProjects.map(({ id, name, image }) => (
                        <button type="button" key={id} onClick={(event) => onOpen(event.currentTarget, 'projects', id)}>
                            <img src={image} alt="" />
                            <strong>{name}</strong>
                        </button>
                    ))}
                </div>
            )}

            {foundApps.length + foundProjects.length === 0 && (
                <p className="mobile-search-empty">{t('search.noResults')}</p>
            )}
        </div>
    )
}

export default SearchScreen
