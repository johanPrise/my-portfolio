import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import useNow from '#hooks/useNow.js'
import { formatDate, fromIso, getMonthCells, getMonthsBetween, getWeekdays, isBookable, toIso } from '#utils/date.js'

const MAX_MONTHS_AHEAD = 6

/** Calendrier où choisir un jour. `date` est au format AAAA-MM-JJ, ou null. */
const MonthPicker = ({ date, onChange }) => {
    const { t, i18n: { language } } = useTranslation()
    const today = useNow()

    // Mois affiché, en nombre de mois après le mois actuel. Sans navigation, celui du jour choisi
    const [browsedOffset, setBrowsedOffset] = useState(null)
    const offset = browsedOffset ?? (date ? getMonthsBetween(today, fromIso(date)) : 0)
    const month = new Date(today.getFullYear(), today.getMonth() + offset, 1)

    const choose = (day) => {
        setBrowsedOffset(null)
        onChange(toIso(day))
    }

    return (
        <>
            <div className="interview-month">
                <strong>{formatDate(month, language, { month: 'long', year: 'numeric' })}</strong>
                <button
                    type="button"
                    onClick={() => setBrowsedOffset(offset - 1)}
                    disabled={offset <= 0}
                    aria-label={t('interview.previousMonth')}
                >
                    <ChevronLeft aria-hidden="true" />
                </button>
                <button
                    type="button"
                    onClick={() => setBrowsedOffset(offset + 1)}
                    disabled={offset >= MAX_MONTHS_AHEAD}
                    aria-label={t('interview.nextMonth')}
                >
                    <ChevronRight aria-hidden="true" />
                </button>
            </div>

            <div className="interview-days">
                {getWeekdays(language).map((day) => (
                    <span key={day.getDay()} aria-hidden="true">{formatDate(day, language, { weekday: 'narrow' })}</span>
                ))}
                {getMonthCells(month, language).map((day, index) => day ? (
                    <button
                        key={toIso(day)}
                        type="button"
                        disabled={!isBookable(day, today)}
                        data-today={toIso(day) === toIso(today)}
                        aria-pressed={toIso(day) === date}
                        aria-label={formatDate(day, language, { weekday: 'long', day: 'numeric', month: 'long' })}
                        onClick={() => choose(day)}
                    >
                        {day.getDate()}
                    </button>
                ) : <span key={`empty-${index}`} />)}
            </div>
        </>
    )
}

export default MonthPicker
