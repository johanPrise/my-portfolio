import { useTranslation } from 'react-i18next'
import AppIcon from '#mobile/AppIcon.jsx'
import { getAppName } from '#mobile/apps.js'

/** Icône d'app : ouvre une page du portfolio, ou un site pour GitHub et LinkedIn. */
const AppButton = ({ app, showLabel = true, onOpen }) => {
    const { t } = useTranslation()
    const name = getAppName(app, t)
    const content = (
        <>
            <AppIcon name={app.id} />
            {showLabel && <span className="mobile-app-label">{name}</span>}
        </>
    )

    if (app.href) {
        return <a className="mobile-app" href={app.href} aria-label={name} target="_blank" rel="noreferrer">{content}</a>
    }
    return (
        <button
            type="button"
            className="mobile-app"
            aria-label={name}
            data-app={app.id}
            onClick={(event) => onOpen(event.currentTarget, app.id)}
        >
            {content}
        </button>
    )
}

export default AppButton
