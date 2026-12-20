import { useTranslation } from 'react-i18next'
import useNow from '#hooks/useNow.js'
import useInterviewStore from '#store/interview.js'
import useWindowStore from '#store/window.js'
import { formatDate, fromIso, getMonthCells, getWeekdays, isBookable, toIso } from '#utils/date.js'

/** Disponibilité et calendrier : un clic sur un jour propose un entretien à cette date. */
const InterviewWidget = () => {
    const { t, i18n } = useTranslation()
    const openWindow = useWindowStore((state) => state.openWindow)
    const { date, isSent, update } = useInterviewStore()
    const today = useNow()

    const onClick = (event) => {
        const day = event.target.closest('[data-date]')?.dataset.date
        if (day && day !== date) update({ date: day })
        openWindow('interview')
    }

    return (
        <button type="button" className="desktop-item widget widget-interview" title={t('widgets.propose')} onClick={onClick}>
            <span className="widget-pitch">
                <span className="widget-live">{t('widgets.available')}</span>
                <strong>{t('widgets.job')}</strong>
                <span>{t('widgets.rhythm')}</span>
                <span className="widget-action">
                    {isSent
                        ? formatDate(fromIso(date), i18n.language, { weekday: 'short', day: 'numeric', month: 'short' })
                        : t('widgets.pick')}
                </span>
            </span>

            <span className="widget-calendar" aria-hidden="true">
                <b>{formatDate(today, i18n.language, { month: 'long' })}</b>
                <span className="widget-days">
                    {getWeekdays(i18n.language).map((day) => (
                        <small key={day.getDay()}>{formatDate(day, i18n.language, { weekday: 'narrow' })}</small>
                    ))}
                    {getMonthCells(today, i18n.language).map((day, index) => (
                        <span
                            key={index}
                            data-date={day && isBookable(day, today) ? toIso(day) : undefined}
                            data-today={day ? toIso(day) === toIso(today) : undefined}
                            data-proposed={Boolean(day && isSent && toIso(day) === date)}
                        >
                            {day?.getDate()}
                        </span>
                    ))}
                </span>
            </span>
        </button>
    )
}

export default InterviewWidget
