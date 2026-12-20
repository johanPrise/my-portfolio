import { PLACES } from '#constants/skills.js'

/** Parcours, repris du CV, du plus récent au plus ancien. */
export const EXPERIENCES = [
    {
        id: 'plizzi',
        title: { fr: 'Développeur Full-Stack et Mobile', en: 'Full-Stack and Mobile Developer' },
        place: PLACES.plizzi.name,
        period: { fr: 'Fév. 2026 - Août 2026', en: 'Feb 2026 - Aug 2026' },
    },
    {
        id: 'londo',
        title: { fr: 'Développeur Full-Stack', en: 'Full-Stack Developer' },
        place: PLACES.londo.name,
        period: { fr: 'Oct. 2024 - Sept. 2025', en: 'Oct 2024 - Sep 2025' },
    },
    {
        id: 'iwomi',
        title: { fr: 'Développeur Web Full-Stack', en: 'Full-Stack Web Developer' },
        place: PLACES.iwomi.name,
        period: { fr: 'Avr. 2024 - Juil. 2024', en: 'Apr 2024 - Jul 2024' },
    },
]

export const EDUCATION = [
    {
        id: 'mastere',
        title: { fr: 'Mastère Architecture Logicielle', en: 'Master’s in Software Architecture' },
        place: 'ESGI Paris',
        period: '2026 - 2028',
    },
    {
        id: 'bachelor',
        title: { fr: 'Bachelor Ingénierie du Web', en: 'Bachelor’s in Web Engineering' },
        place: 'ESGI Paris',
        period: '2025 - 2026',
    },
    {
        id: 'licence',
        title: { fr: 'Licence Génie Logiciel', en: 'Bachelor’s in Software Engineering' },
        place: 'IUT Douala',
        period: '2024',
    },
]
