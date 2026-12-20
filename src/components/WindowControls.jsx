import PropTypes from 'prop-types'
import { useTranslation } from 'react-i18next'
import useWindowStore from '#store/window.js'

const WindowControls = ({ target }) => {
    const { closeWindow, minimizeWindow, toggleMaximize, windows } = useWindowStore()
    const { t } = useTranslation()
    const maximizeLabel = windows[target]?.isMaximized ? 'window.restore' : 'window.maximize'

    return (
        <div className="window-controls">
            <button type="button" className="close" onClick={() => closeWindow(target)} aria-label={t('window.close')}>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 3.5l5 5M8.5 3.5l-5 5" /></svg>
            </button>
            <button type="button" className="minimize" onClick={() => minimizeWindow(target)} aria-label={t('window.minimize')}>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.8 6h6.4" /></svg>
            </button>
            <button type="button" className="maximize" onClick={() => toggleMaximize(target)} aria-label={t(maximizeLabel)}>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2.8v6.4M2.8 6h6.4" /></svg>
            </button>
        </div>
    )
}

WindowControls.propTypes = {
    target: PropTypes.string.isRequired,
}

export default WindowControls
