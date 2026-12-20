import { EMAIL } from '#constants/index.js'

/**
 * Prépare le message de proposition d'entretien.
 * longDate : la date déjà écrite dans la langue du visiteur ; t : la fonction de traduction
 */
export const createMail = ({ longDate, time, format, company, detail }, t) => {
    const details = [
        [t('interview.mail.date'), longDate],
        [t('interview.mail.time'), time],
        [t('interview.mail.format'), t(`interview.format.${format}`)],
        [t('interview.mail.company'), company.trim()],
        [`${t(`interview.detail.${format}`)}${t('interview.mail.colon')}`, detail.trim()],
    ]

    const subject = t('interview.mail.subject', { date: longDate, time })
    const body = [
        t('interview.mail.hello'),
        '',
        t('interview.mail.intro'),
        '',
        ...details.filter(([, value]) => value).map(([label, value]) => `${label} ${value}`),
        '',
        t('interview.mail.end'),
    ].join('\r\n')

    return {
        href: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        // Pour les visiteurs sans messagerie installée
        text: `${EMAIL}\n${subject}\n\n${body}`,
    }
}
