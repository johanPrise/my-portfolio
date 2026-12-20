/** Outils de date. Les dates enregistrées sont au format AAAA-MM-JJ. */
export const toIso = (date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('-')

export const fromIso = (iso) => {
    const [year, month, day] = iso.split('-').map(Number)
    return new Date(year, month - 1, day)
}

export const formatDate = (date, language, options) => new Intl.DateTimeFormat(language, options).format(date)

// Semaine du lundi au dimanche en français, du dimanche au samedi en anglais
const getFirstWeekday = (language) => (language.startsWith('fr') ? 1 : 0)

/** Les 7 jours de la semaine. Le 7 janvier 2024 est un dimanche. */
export const getWeekdays = (language) => Array.from({ length: 7 }, (_, index) => (
    new Date(2024, 0, 7 + getFirstWeekday(language) + index)
))

/** Cases d'un mois : null jusqu'au premier jour, puis une date par jour. */
export const getMonthCells = (month, language) => {
    const year = month.getFullYear()
    const index = month.getMonth()
    const offset = (new Date(year, index, 1).getDay() - getFirstWeekday(language) + 7) % 7
    const count = new Date(year, index + 1, 0).getDate()
    return [
        ...Array(offset).fill(null),
        ...Array.from({ length: count }, (_, day) => new Date(year, index, day + 1)),
    ]
}

/** Nombre de mois du calendrier qui séparent deux dates. */
export const getMonthsBetween = (from, to) =>
    (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth()

/** Un entretien se propose à partir de demain, du lundi au vendredi. */
export const isBookable = (date, today) =>
    toIso(date) > toIso(today) && date.getDay() !== 0 && date.getDay() !== 6
