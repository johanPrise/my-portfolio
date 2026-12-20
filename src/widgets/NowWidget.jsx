import { useTranslation } from 'react-i18next'
import { PLACES, SKILLS } from '#constants/skills.js'
import useLocalize from '#hooks/useLocalize.js'
import useWindowStore from '#store/window.js'

const PROJECT_ID = 'plafond'
const [, description] = SKILLS.flatMap(({ proofs }) => proofs).find(([placeId]) => placeId === PROJECT_ID)
const learning = SKILLS.filter(({ level }) => level === 'learning')

/** Le projet en cours et ce que Johan apprend en ce moment. */
const NowWidget = () => {
    const { t } = useTranslation()
    const text = useLocalize()
    const openWindow = useWindowStore((state) => state.openWindow)

    return (
        <button type="button" className="desktop-item widget widget-now" onClick={() => openWindow('terminal')}>
            <span className="widget-label">{t('widgets.now')}</span>
            <strong>{text(PLACES[PROJECT_ID].name)}</strong>
            <span>{text(description)}</span>
            <span className="widget-tags">
                {t('widgets.learning')}
                {learning.map(({ id, name }) => <em key={id}>{name}</em>)}
            </span>
        </button>
    )
}

export default NowWidget
