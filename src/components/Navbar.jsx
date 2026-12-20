import { Trans, useTranslation } from 'react-i18next'
import AppleMenu from '#components/AppleMenu.jsx'
import useLanguageSwitch from '#hooks/useLanguageSwitch.js'
import useNow from '#hooks/useNow.js'
import useSpotlightStore from '#store/spotlight.js'
import useWindowStore from '#store/window.js'
import { formatDate } from '#utils/date.js'

const LINKS = [
    { windowKey: 'finder', labelKey: 'navbar.projects' },
    { windowKey: 'contact', labelKey: 'navbar.contact' },
    { windowKey: 'resume', labelKey: 'navbar.resume' },
]

const SHORTCUT = navigator.platform.includes('Mac') ? 'Cmd + K' : 'Ctrl + K'

// Formatées séparément : d'un bloc, Intl ajoute des virgules que macOS n'affiche pas
const CLOCK_PARTS = [
    { weekday: 'short' },
    { day: 'numeric', month: 'short' },
    { hour: 'numeric', minute: '2-digit' },
]

const NavButton = ({ icon, label, tip, onClick }) => (
    <li>
        <button type="button" className="nav-icon" aria-label={label} onClick={onClick}>
            <img src={icon} alt="" />
        </button>
        {tip && <div className="nav-tip">{tip}</div>}
    </li>
)

const Navbar = () => {
    const { t, i18n } = useTranslation()
    const openWindow = useWindowStore((state) => state.openWindow)
    const openSpotlight = useSpotlightStore((state) => state.open)
    const { switchLanguage } = useLanguageSwitch()
    const now = useNow()

    return (
        <nav>
            <div>
                <AppleMenu />
                <p>{t('navbar.title')}</p>
                <ul>
                    {LINKS.map(({ windowKey, labelKey }) => (
                        <li key={windowKey}>
                            <button type="button" className="nav-link" onClick={() => openWindow(windowKey)}>
                                {t(labelKey)}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <ul>
                    <li><img src="/icons/wifi.svg" alt="" /></li>
                    <NavButton
                        icon="/icons/search.svg"
                        label={t('search.label')}
                        tip={<Trans i18nKey="search.tooltip" values={{ shortcut: SHORTCUT }} components={{ b: <b />, br: <br /> }} />}
                        onClick={openSpotlight}
                    />
                    <NavButton icon="/icons/user.svg" label={t('aboutMac.title')} onClick={() => openWindow('aboutmac')} />
                    <NavButton
                        icon="/icons/mode.svg"
                        label={t('navbar.language.tooltip')}
                        tip={t('navbar.language.tooltip')}
                        onClick={switchLanguage}
                    />
                </ul>
                <time dateTime={now.toISOString()}>
                    {CLOCK_PARTS.map((part) => formatDate(now, i18n.language, part)).join(' ')}
                </time>
            </div>
        </nav>
    )
}

export default Navbar
