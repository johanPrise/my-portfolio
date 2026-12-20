import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FAVORITES, RESOURCES, RESOURCE_GROUPS } from '#constants/resources.js'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import useLocalize from '#hooks/useLocalize.js'
import ResourceGrid from '#safari/ResourceGrid.jsx'
import ResourcePage from '#safari/ResourcePage.jsx'
import Toolbar from '#safari/Toolbar.jsx'
import useHistory from '#safari/useHistory.js'

// Adresse interne d'une page : « all », un groupe (« group/backend ») ou une ressource (« doc/react »)
const HOME = 'all'

// Sans accents ni majuscules, pour la recherche
const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const Safari = () => {
    const { t } = useTranslation()
    const text = useLocalize()
    const history = useHistory(HOME)
    const [query, setQuery] = useState('')
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)

    const { page } = history
    const [kind, pageId] = page.split('/')
    const resource = kind === 'doc' ? RESOURCES.find(({ id }) => id === pageId) : null
    const search = normalize(query.trim())

    const visit = (nextPage) => {
        setQuery('')
        history.visit(nextPage)
    }
    const openResource = ({ id }) => visit(`doc/${id}`)

    const findGroups = () => RESOURCE_GROUPS
        .map((group) => ({
            ...group,
            resources: group.resources.filter(({ name, domain }) => (
                normalize(`${name} ${domain} ${text(group.name)}`).includes(search)
            )),
        }))
        .filter(({ resources }) => resources.length)

    const groups = search ? findGroups() : RESOURCE_GROUPS.filter(({ id }) => kind !== 'group' || id === pageId)
    const sections = [
        { target: HOME, name: t('safari.all') },
        ...RESOURCE_GROUPS.map(({ id, name }) => ({ target: `group/${id}`, name: text(name) })),
    ]

    return (
        <>
            <Toolbar
                history={history}
                resource={resource}
                query={query}
                onSearch={setQuery}
                isSidebarOpen={isSidebarOpen}
                onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            />

            <div className="browser">
                {isSidebarOpen && (
                    <div className="sidebar" role="navigation" aria-label={t('safari.byTech')}>
                        <h2>{t('safari.byTech')}</h2>
                        {sections.map(({ target, name }) => (
                            <button
                                key={target}
                                type="button"
                                aria-current={!search && page === target ? 'page' : undefined}
                                onClick={() => visit(target)}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                )}

                {/* La clé remet le défilement en haut à chaque page */}
                <div className="browser-page" key={search ? 'search' : page}>
                    {resource && !search ? (
                        <ResourcePage resource={resource} />
                    ) : (
                        <>
                            {page === HOME && !search && (
                                <>
                                    <h2>{t('safari.title')}</h2>
                                    <p>{t('safari.subtitle')}</p>
                                    <h3>{t('safari.favorites')}</h3>
                                    <ResourceGrid resources={FAVORITES} onOpen={openResource} />
                                </>
                            )}
                            {groups.map(({ id, name, resources }) => (
                                <section key={id}>
                                    <h3>{text(name)}</h3>
                                    <ResourceGrid resources={resources} onOpen={openResource} />
                                </section>
                            ))}
                            {groups.length === 0 && <p role="status">{t('safari.noResult', { query: query.trim() })}</p>}
                        </>
                    )}
                </div>
            </div>
        </>
    )
}

const SafariWindow = WindowWrapper(Safari, 'safari')
export default SafariWindow
