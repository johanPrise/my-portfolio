import { useTranslation } from 'react-i18next'
import useNow from '#hooks/useNow.js'

const StatusIcons = () => (
    <span className="mobile-status-icons" aria-hidden="true">
        <svg viewBox="0 0 19 12" width="19" height="12" fill="currentColor">
            <rect x="0" y="8" width="3.2" height="4" rx="1" />
            <rect x="5" y="5.5" width="3.2" height="6.5" rx="1" />
            <rect x="10" y="3" width="3.2" height="9" rx="1" />
            <rect x="15" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="3.2">
            <path d="M2.5 9.5a13.5 13.5 0 0 1 19 0M6.5 14a7.8 7.8 0 0 1 11 0" />
            <path d="M12 20.5l-2.9-3a4.1 4.1 0 0 1 5.8 0z" fill="currentColor" stroke="none" />
        </svg>
        <svg viewBox="0 0 27 13" width="27" height="13">
            <rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
            <rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" />
            <path d="M25 4.5v4c.9-.3 1.5-1.1 1.5-2s-.6-1.7-1.5-2z" fill="currentColor" fillOpacity=".5" />
        </svg>
    </span>
)

// Comme sur iPhone, l'heure s'affiche sans AM ni PM
const formatTime = (date, language) =>
    new Intl.DateTimeFormat(language, { hour: 'numeric', minute: '2-digit' })
        .formatToParts(date)
        .filter(({ type }) => type !== 'dayPeriod')
        .map(({ value }) => value)
        .join('')
        .trim()

const StatusBar = () => {
    const { i18n } = useTranslation()
    const now = useNow()

    return (
        <div className="mobile-status-bar" aria-hidden="true">
            <span className="mobile-status-time">{formatTime(now, i18n.language)}</span>
            {/* Au milieu, la place de la caméra */}
            <span />
            <StatusIcons />
        </div>
    )
}

export default StatusBar
