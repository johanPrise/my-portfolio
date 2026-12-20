import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import AppWindow from '#mobile/AppWindow.jsx'
import DynamicIsland from '#mobile/island/DynamicIsland.jsx'
import HomeScreen from '#mobile/HomeScreen.jsx'
import SearchScreen from '#mobile/SearchScreen.jsx'
import StatusBar from '#mobile/StatusBar.jsx'
import useToast from '#mobile/island/useToast.js'
import useMobileMotion from '#mobile/useMobileMotion.js'
import useMobileGravity from '#gravity/useMobileGravity.js'
import './MobileExperience.css'

const HOME = 'home'

/** Version mobile : un accueil d'iPhone, des apps qui s'ouvrent par-dessus et une recherche. */
const MobileExperience = () => {
    const [section, setSection] = useState(HOME)
    const [projectId, setProjectId] = useState(null)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const homeHeadingRef = useRef(null)
    const pageHeadingRef = useRef(null)
    const searchButtonRef = useRef(null)
    const previousView = useRef({ section, isSearchOpen })
    const { toast, notify } = useToast()
    const { t } = useTranslation()
    const isHome = section === HOME

    const { rootRef, homeRef, windowRef, setOrigin, closeApp, swipeHandlers } = useMobileMotion({
        section,
        isSearchOpen,
        onClosed: () => setSection(HOME),
    })
    const gravity = useMobileGravity({ homeRef, isHome })

    // Le focus suit l'écran affiché, pour le clavier et les lecteurs d'écran
    useEffect(() => {
        const previous = previousView.current
        previousView.current = { section, isSearchOpen }

        if (previous.section !== section) {
            const heading = section === HOME ? homeHeadingRef : pageHeadingRef
            heading.current?.focus({ preventScroll: true })
        } else if (previous.isSearchOpen && !isSearchOpen) {
            searchButtonRef.current?.focus()
        }
    }, [section, isSearchOpen])

    const openApp = (element, nextSection, nextProjectId = null) => {
        setIsSearchOpen(false)
        if (nextSection === section) return
        setOrigin(element)
        setProjectId(nextProjectId)
        setSection(nextSection)
    }

    const notifyLanguage = (name) => notify('language', name)

    return (
        <div className="mobile-experience" ref={rootRef} data-view={isHome ? HOME : 'app'}>
            <DynamicIsland toast={toast} onOpenApp={openApp} />
            <StatusBar />

            <HomeScreen
                homeRef={homeRef}
                headingRef={homeHeadingRef}
                searchButtonRef={searchButtonRef}
                inert={isSearchOpen || !isHome}
                gravity={gravity}
                onOpen={openApp}
                onSearch={() => setIsSearchOpen(true)}
                onLanguageSwitch={notifyLanguage}
            />

            {!isHome && (
                <AppWindow
                    key={section}
                    section={section}
                    windowRef={windowRef}
                    headingRef={pageHeadingRef}
                    pageProps={{ projectId, onDownload: () => notify('download', t('mobile.island.download')) }}
                    onClose={closeApp}
                    onLanguageSwitch={notifyLanguage}
                />
            )}

            {isSearchOpen && <SearchScreen onOpen={openApp} onClose={() => setIsSearchOpen(false)} />}

            {isHome
                ? <span className="mobile-home-indicator" aria-hidden="true" />
                : (
                    <button
                        type="button"
                        className="mobile-home-indicator"
                        aria-label={t('mobile.homeTab')}
                        {...swipeHandlers}
                    />
                )}
        </div>
    )
}

export default MobileExperience
