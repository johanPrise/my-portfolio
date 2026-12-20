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

    const to = encodeURIComponent(EMAIL)
    const encodedSubject = encodeURIComponent(subject)
    const encodedBody = encodeURIComponent(body)

    return {
        // Sans messagerie installée, un lien mailto ne fait rien : Gmail et Outlook s'ouvrent dans le navigateur
        links: {
            gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${encodedSubject}&body=${encodedBody}`,
            outlook: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${encodedSubject}&body=${encodedBody}`,
            app: `mailto:${EMAIL}?subject=${encodedSubject}&body=${encodedBody}`,
        },
        text: `${EMAIL}\n${subject}\n\n${body}`,
    }
}
