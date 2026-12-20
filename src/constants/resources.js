import { SKILL_GROUPS } from '#constants/skills.js'

/**
 * Ressources affichées dans Safari (desktop) et Veille tech (mobile).
 * Les docs officielles viennent de skills.js ; ajouter ici les autres sites.
 */
const EXTRA_RESOURCES = [
    { id: 'node-best-practices', name: 'Node.js Best Practices', link: 'https://github.com/goldbergyoni/nodebestpractices', skillId: 'nodejs' },
    { id: 'javascript-info', name: 'JavaScript.info', link: 'https://javascript.info/', groupId: 'tools', icon: 'javascript' },
]

const FAVORITE_IDS = ['react', 'node-best-practices', 'javascript-info']

// Couleur de fond des logos de public/icons/tech
const COLORS = {
    react: '#20232a',
    nextjs: '#000',
    angular: '#dd0031',
    rxjs: '#b7178c',
    tailwind: '#0891b2',
    nodejs: '#3c873a',
    nestjs: '#e0234e',
    express: '#303030',
    auth: '#6d28d9',
    laravel: '#f0382b',
    fastapi: '#00897b',
    postgresql: '#336791',
    mongodb: '#11834a',
    mysql: '#00678c',
    typescript: '#3178c6',
    docker: '#1d7fe0',
    git: '#e8472a',
    sentry: '#362d59',
    kubernetes: '#326ce5',
    javascript: '#26241a',
    claude: '#d97757',
    gemini: '#3b6fe0',
    manus: '#1a1a19',
}

const createResource = ({ id, name, link, icon, skill }) => {
    const iconId = icon ?? skill.icon ?? skill.id
    const { hostname, pathname } = new URL(link)
    const domain = hostname.replace(/^www\./, '')
    return {
        id,
        name,
        link,
        skill,
        domain,
        address: domain + pathname.replace(/\/$/, ''),
        icon: `/icons/tech/${iconId}.svg`,
        color: COLORS[iconId],
    }
}

export const RESOURCE_GROUPS = SKILL_GROUPS.map(({ id, name, skills }) => ({
    id,
    name,
    resources: [
        ...skills
            .filter(({ doc }) => doc)
            .map((skill) => createResource({ id: skill.id, name: skill.name, link: skill.doc, skill })),
        ...EXTRA_RESOURCES
            .filter(({ skillId, groupId }) => groupId === id || skills.some((skill) => skill.id === skillId))
            .map((extra) => createResource({ ...extra, skill: skills.find((skill) => skill.id === extra.skillId) })),
    ],
}))

export const RESOURCES = RESOURCE_GROUPS.flatMap(({ resources }) => resources)
export const FAVORITES = FAVORITE_IDS.map((id) => RESOURCES.find((resource) => resource.id === id))
