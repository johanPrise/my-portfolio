import { useEffect, useRef, useState } from 'react'
import { Download, FileText, Languages, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import useAnnouncement from '#mobile/island/useAnnouncement.js'
import useIslandMotion from '#mobile/island/useIslandMotion.js'

const TOAST_ICONS = { download: Download, language: Languages }

/**
 * Île dynamique : annonce de l'alternance, carte au toucher et petites confirmations.
 * toast : null ou { id, kind, text } (voir useToast.js)
 * onOpenApp(element, section) : ouvre une app depuis l'île
 */
const DynamicIsland = ({ toast, onOpenApp }) => {
    const [isExpanded, setIsExpanded] = useState(false)
    const { stage, end: endAnnouncement } = useAnnouncement()
    const islandRef = useRef(null)
    const triggerRef = useRef(null)
    const panelRef = useRef(null)
    const wasExpanded = useRef(false)
    const { t, i18n } = useTranslation()

    // Du plus important au moins important
    const getMode = () => {
        if (isExpanded) return 'expanded'
        if (toast) return 'toast'
        return stage === 'live' ? 'live' : 'idle'
    }
    const mode = getMode()
    const ToastIcon = toast && TOAST_ICONS[toast.kind]

    // Le focus entre dans la carte à l'ouverture, et revient sur l'île à la fermeture
    useEffect(() => {
        if (isExpanded) panelRef.current.focus({ preventScroll: true })
        else if (wasExpanded.current && panelRef.current.contains(document.activeElement)) {
            triggerRef.current.focus({ preventScroll: true })
        }
        wasExpanded.current = isExpanded
    }, [isExpanded])

    useEffect(() => {
        if (!isExpanded) return
        const onKeyDown = (event) => event.key === 'Escape' && setIsExpanded(false)
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [isExpanded])

    useIslandMotion({ islandRef, mode, contentKey: `${toast?.id} ${i18n.language}` })

    const openApp = (section) => {
        setIsExpanded(false)
        endAnnouncement()
        onOpenApp(islandRef.current, section)
    }

    return (
        <>
            {isExpanded && (
                <div className="mobile-island-backdrop" onClick={() => setIsExpanded(false)} aria-hidden="true" />
            )}

            <div className="mobile-island" ref={islandRef} data-mode={mode}>
                <button
                    type="button"
                    ref={triggerRef}
                    className="mobile-island-trigger"
                    onClick={() => setIsExpanded(true)}
                    aria-expanded={isExpanded}
                    aria-label={t('mobile.island.open')}
                    inert={isExpanded}
                />

                <div className="mobile-island-shape">
                    <div className="mobile-island-layer mobile-island-idle" data-layer="idle">
                        {stage !== 'waiting' && <span className="mobile-island-dot" />}
                        <span className="mobile-island-camera" />
                    </div>

                    <div className="mobile-island-layer mobile-island-compact" data-layer="live" aria-hidden="true">
                        <span className="mobile-island-dot" />
                        <span>{t('mobile.island.live')}</span>
                    </div>

                    <div className="mobile-island-layer mobile-island-compact" data-layer="toast" role="status">
                        {toast && (
                            <>
                                <ToastIcon aria-hidden="true" size={16} strokeWidth={2.4} />
                                <span>{toast.text}</span>
                            </>
                        )}
                    </div>

                    <div
                        className="mobile-island-layer mobile-island-panel"
                        data-layer="expanded"
                        ref={panelRef}
                        role="dialog"
                        aria-label={t('mobile.island.title')}
                        tabIndex="-1"
                        inert={!isExpanded}
                    >
                        <div className="mobile-island-header">
                            <img src="/images/mobile/johan.jpg" alt="" />
                            <div>
                                <strong>{t('mobile.island.title')}</strong>
                                <span>{t('mobile.island.rhythm')}</span>
                            </div>
                            <span className="mobile-island-dot" />
                        </div>
                        <div className="mobile-island-actions">
                            <button type="button" onClick={() => openApp('contact')}>
                                <Mail aria-hidden="true" size={17} />
                                {t('mobile.island.contact')}
                            </button>
                            <button type="button" onClick={() => openApp('resume')}>
                                <FileText aria-hidden="true" size={17} />
                                {t('mobile.island.resume')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DynamicIsland
