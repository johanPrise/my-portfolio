import { useTranslation } from 'react-i18next'
import { WindowControls } from '#components/index.js'
import { EDUCATION, EXPERIENCES } from '#constants/career.js'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import useLocalize from '#hooks/useLocalize.js'
import useWindowStore from '#store/window.js'

const SPECS = ['chip', 'memory', 'system', 'rhythm', 'location']

const AboutMac = () => {
    const { t } = useTranslation()
    const openWindow = useWindowStore((state) => state.openWindow)
    const text = useLocalize()

    const renderSteps = (steps) => (
        <ol>
            {steps.map(({ id, title, place, period }) => (
                <li key={id}>
                    <h4>{text(title)}</h4>
                    <p>{place}</p>
                    <time>{text(period)}</time>
                </li>
            ))}
        </ol>
    )

    return (
        <>
            <div className="window-header">
                <WindowControls target="aboutmac" />
                <h2>{t('aboutMac.title')}</h2>
            </div>

            <div className="about-mac">
                <section className="about-identity">
                    <img src="/images/mobile/johan.jpg" alt="Johan Priso" />
                    <h3>Johan Priso</h3>
                    <p>{t('mobile.role')}</p>
                    <dl>
                        {SPECS.map((spec) => (
                            <div key={spec}>
                                <dt>{t(`aboutMac.${spec}.label`)}</dt>
                                <dd>{t(`aboutMac.${spec}.value`)}</dd>
                            </div>
                        ))}
                    </dl>
                    <button type="button" onClick={() => openWindow('resume')}>{t('aboutMac.resume')}</button>
                </section>

                <section className="about-career">
                    <h3>{t('aboutMac.experience')}</h3>
                    {renderSteps(EXPERIENCES)}
                    <h3>{t('aboutMac.education')}</h3>
                    {renderSteps(EDUCATION)}
                </section>
            </div>
        </>
    )
}

const AboutMacWindow = WindowWrapper(AboutMac, 'aboutmac')
export default AboutMacWindow
