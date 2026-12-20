import { Check, Copy, Send, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { WindowControls } from '#components/index.js'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import useCopy from '#hooks/useCopy.js'
import Choices from '#interview/Choices.jsx'
import { createMail } from '#interview/createMail.js'
import MonthPicker from '#interview/MonthPicker.jsx'
import useInterviewStore from '#store/interview.js'
import { formatDate, fromIso } from '#utils/date.js'

const TIMES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00']
const FORMATS = ['onsite', 'video', 'phone']

const MAIL_APPS = ['gmail', 'outlook', 'app']

const COPY_FEEDBACK = {
    idle: { Icon: Copy, label: 'interview.copy' },
    copied: { Icon: Check, label: 'interview.copied' },
    failed: { Icon: X, label: 'interview.copyFailed' },
}

const Interview = () => {
    const { t, i18n } = useTranslation()
    const { date, time, format, company, detail, isSent, update } = useInterviewStore()
    const { status, copy } = useCopy()
    const { Icon: CopyIcon, label: copyLabel } = COPY_FEEDBACK[status]

    const longDate = date && formatDate(fromIso(date), i18n.language, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    const mail = date && time ? createMail({ longDate, time, format, company, detail }, t) : null

    const getSummary = () => {
        if (isSent) return t('interview.sent')
        if (mail) return t('interview.summary', { date: longDate, time })
        return t(date ? 'interview.missingTime' : 'interview.missingDate')
    }

    return (
        <>
            <div className="window-header">
                <WindowControls target="interview" />
                <h2>{t('interview.title')}</h2>
            </div>

            <div className="interview">
                <section>
                    <h3>{t('interview.heading')}</h3>
                    <p>{t('interview.intro')}</p>
                    <MonthPicker date={date} onChange={(value) => update({ date: value })} />
                </section>

                <section>
                    <Choices
                        title={t('interview.time')}
                        options={TIMES.map((value) => ({ value, label: value }))}
                        value={time}
                        onChange={(value) => update({ time: value })}
                    />
                    <Choices
                        title={t('interview.where')}
                        options={FORMATS.map((value) => ({ value, label: t(`interview.format.${value}`) }))}
                        value={format}
                        // Une adresse ne sert plus à rien pour une visio
                        onChange={(value) => update({ format: value, detail: '' })}
                    />

                    <label>
                        {t('interview.company')}
                        <input value={company} maxLength={80} autoComplete="organization" onChange={(event) => update({ company: event.target.value })} />
                    </label>
                    <label>
                        {t(`interview.detail.${format}`)}
                        <input value={detail} maxLength={200} onChange={(event) => update({ detail: event.target.value })} />
                    </label>

                    <p className="interview-summary" role="status">{getSummary()}</p>

                    <div className="interview-actions">
                        {mail ? (
                            <>
                                <p>{t('interview.sendWith')}</p>
                                {MAIL_APPS.map((app) => (
                                    <a
                                        key={app}
                                        href={mail.links[app]}
                                        // La messagerie installée s'ouvre à part : pas de nouvel onglet vide
                                        target={app === 'app' ? undefined : '_blank'}
                                        rel="noreferrer"
                                        onClick={() => update({ isSent: true })}
                                    >
                                        {t(`interview.mailApp.${app}`)}
                                    </a>
                                ))}
                                <button type="button" onClick={() => copy(mail.text)}>
                                    <CopyIcon aria-hidden="true" size={16} />
                                    {t(copyLabel)}
                                </button>
                            </>
                        ) : (
                            <button type="button" className="interview-send" disabled>
                                <Send aria-hidden="true" size={16} /> {t('interview.send')}
                            </button>
                        )}
                    </div>
                </section>
            </div>
        </>
    )
}

const InterviewWindow = WindowWrapper(Interview, 'interview')
export default InterviewWindow
