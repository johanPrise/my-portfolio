/**
 * Compétences et preuves, tirées du CV : seule source pour toutes les apps qui les affichent.
 * Les clients finaux des missions ne sont pas nommés.
 *
 * level : 'production' (utilisé en entreprise), 'project' (projet personnel ou d'école), 'learning',
 *         'assistant' (outil d'IA)
 * proofs : [id de PLACES, ce qui a été fait]
 * note : texte affiché à la place des preuves
 * icon : nom du logo dans public/icons/tech, s'il diffère de l'id
 */
export const PLACES = {
    plizzi: { name: 'Devvly / Plizzi', period: '2026' },
    londo: { name: 'Londo Technology', period: '2024 - 2025' },
    iwomi: { name: 'IWOMI Technologies', period: '2024' },
    plafond: { name: { fr: 'Plafond (projet perso)', en: 'Plafond (personal project)' }, period: { fr: 'En cours', en: 'Ongoing' }, isOngoing: true },
    appventure: { name: 'App-Venture', period: '2024', link: 'https://github.com/johanPrise/app-venture' },
    budgie: { name: 'Budgie', period: '2025' },
    portfolio: { name: { fr: 'Ce portfolio', en: 'This portfolio' }, period: '2026', isOngoing: true },
}

const AI_TOOL_NOTE = {
    fr: 'Aide au développement, au débogage et à la relecture.',
    en: 'Helps with development, debugging and proofreading.',
}

export const SKILL_GROUPS = [
    {
        id: 'frontend',
        name: { fr: 'Front-end et mobile', en: 'Front-end and mobile' },
        skills: [
            {
                id: 'react', name: 'React', level: 'production', doc: 'https://react.dev/learn',
                proofs: [
                    ['iwomi', { fr: 'Plateforme de blog avec un CMS sur mesure.', en: 'Blog platform with a custom CMS.' }],
                    ['budgie', { fr: 'Front-end d’une application de gestion financière.', en: 'Front-end of a personal finance app.' }],
                ],
            },
            {
                id: 'nextjs', name: 'Next.js', level: 'production', doc: 'https://nextjs.org/docs',
                proofs: [
                    ['plizzi', { fr: 'Espaces B2B et tableaux de bord des commerçants.', en: 'B2B spaces and dashboards for merchants.' }],
                    ['appventure', { fr: 'Plateforme de pitchs de startups en Next.js 15.', en: 'Startup pitch platform built with Next.js 15.' }],
                ],
            },
            {
                id: 'react-native', name: 'React Native', level: 'production', icon: 'react', doc: 'https://reactnative.dev/docs/getting-started',
                proofs: [
                    ['plizzi', { fr: 'V2 iOS et Android livrée avec 7 modules, publiée sur les stores et utilisée par plus de 1 000 personnes.', en: 'Shipped the iOS and Android V2 with 7 modules, live on the stores and used by more than 1,000 people.' }],
                ],
            },
            {
                id: 'angular', name: 'Angular', level: 'production', doc: 'https://angular.dev/overview',
                proofs: [
                    ['londo', { fr: 'Thèmes dynamiques : plusieurs banques partagent une base de code en gardant leur identité visuelle.', en: 'Dynamic themes: several banks share one codebase and keep their own visual identity.' }],
                ],
            },
            {
                id: 'rxjs', name: 'RxJS', level: 'production', doc: 'https://rxjs.dev/guide/overview',
                proofs: [
                    ['londo', { fr: 'Correction et refactoring d’anomalies critiques sur des plateformes bancaires.', en: 'Fixed and refactored critical defects on banking platforms.' }],
                ],
            },
            {
                id: 'tailwind', name: 'Tailwind CSS', level: 'production', doc: 'https://tailwindcss.com/docs',
                proofs: [
                    ['iwomi', { fr: 'Interface du blog et de son administration.', en: 'Interface of the blog and its admin area.' }],
                    ['budgie', { fr: 'Interface de l’application.', en: 'Interface of the app.' }],
                    ['portfolio', { fr: 'Les fenêtres de la version desktop.', en: 'The windows of the desktop version.' }],
                ],
            },
        ],
    },
    {
        id: 'backend',
        name: { fr: 'Back-end', en: 'Back-end' },
        skills: [
            {
                id: 'nodejs', name: 'Node.js', level: 'production', doc: 'https://nodejs.org/en/learn',
                proofs: [
                    ['londo', { fr: 'Intégration d’une API douanière partenaire pour le calcul des droits et taxes.', en: 'Integrated a partner customs API to compute duties and taxes.' }],
                    ['iwomi', { fr: 'Serveur du blog, du CMS et du chatbot.', en: 'Server for the blog, the CMS and the chatbot.' }],
                ],
            },
            {
                id: 'nestjs', name: 'NestJS', level: 'production', doc: 'https://docs.nestjs.com',
                proofs: [
                    ['plizzi', { fr: 'Back-end des espaces B2B des commerçants.', en: 'Back-end of the B2B spaces for merchants.' }],
                    ['londo', { fr: 'Application fiscale en production.', en: 'Tax application in production.' }],
                ],
            },
            {
                id: 'express', name: 'Express', level: 'production', doc: 'https://expressjs.com',
                proofs: [
                    ['londo', { fr: 'Application fiscale en production.', en: 'Tax application in production.' }],
                    ['iwomi', { fr: 'API du blog et du CMS.', en: 'API of the blog and the CMS.' }],
                ],
            },
            {
                id: 'auth', name: 'NextAuth / 2FA', level: 'production', doc: 'https://authjs.dev',
                proofs: [
                    ['plizzi', { fr: 'Authentification des comptes sécurisée, avec double facteur TOTP.', en: 'Secured account authentication, with TOTP two-factor.' }],
                    ['appventure', { fr: 'Connexion des utilisateurs.', en: 'User sign-in.' }],
                ],
            },
            {
                id: 'laravel', name: 'PHP / Laravel', level: 'project', doc: 'https://laravel.com/docs',
                proofs: [
                    ['budgie', { fr: 'Logique des prévisions financières, en PHP 8.', en: 'Financial forecast logic, in PHP 8.' }],
                ],
            },
            {
                id: 'fastapi', name: 'Python / FastAPI', level: 'project', doc: 'https://fastapi.tiangolo.com',
                proofs: [
                    ['plafond', { fr: 'Suivi des gains et des dépenses, mission par mission, pour les indépendants.', en: 'Tracks income and expenses, job by job, for freelancers.' }],
                ],
            },
        ],
    },
    {
        id: 'data',
        name: { fr: 'Données', en: 'Data' },
        skills: [
            {
                id: 'postgresql', name: 'PostgreSQL', level: 'production', doc: 'https://www.postgresql.org/docs/current/',
                proofs: [
                    ['plizzi', { fr: 'Données des tableaux de bord, pour suivre et comparer les établissements.', en: 'Dashboard data, to track and compare shops.' }],
                ],
            },
            {
                id: 'mongodb', name: 'MongoDB', level: 'production', doc: 'https://www.mongodb.com/docs/',
                proofs: [
                    ['londo', { fr: 'Données de l’application fiscale.', en: 'Data of the tax application.' }],
                    ['iwomi', { fr: 'Contenus du blog et du CMS.', en: 'Content of the blog and the CMS.' }],
                ],
            },
            {
                id: 'mysql', name: 'MySQL', level: 'project', doc: 'https://dev.mysql.com/doc/',
                proofs: [['budgie', { fr: 'Données financières de l’application.', en: 'Financial data of the app.' }]],
            },
        ],
    },
    {
        id: 'tools',
        name: { fr: 'Langage et outils', en: 'Language and tools' },
        skills: [
            {
                id: 'typescript', name: 'TypeScript', level: 'production', doc: 'https://www.typescriptlang.org/docs/',
                proofs: [
                    ['plizzi', { fr: 'Application mobile.', en: 'Mobile app.' }],
                    ['londo', { fr: 'Système de thèmes des plateformes bancaires.', en: 'Theme system of the banking platforms.' }],
                    ['iwomi', { fr: 'Plateforme de blog et CMS.', en: 'Blog platform and CMS.' }],
                ],
            },
            {
                id: 'docker', name: 'Docker / Linux', level: 'production', doc: 'https://docs.docker.com/get-started/',
                proofs: [['plizzi', { fr: 'Livraison sous Linux et Docker, via les Pull Requests.', en: 'Delivery on Linux and Docker, through Pull Requests.' }]],
            },
            {
                id: 'git', name: 'Git / Pull Requests', level: 'production', doc: 'https://git-scm.com/doc',
                proofs: [['plizzi', { fr: 'Relectures de code dans une équipe de 2 développeurs.', en: 'Code reviews in a team of 2 developers.' }]],
            },
            {
                id: 'sentry', name: 'Sentry', level: 'project', doc: 'https://docs.sentry.io',
                proofs: [['appventure', { fr: 'Suivi des erreurs de l’application.', en: 'Error tracking for the app.' }]],
            },
        ],
    },
    {
        id: 'ai-tools',
        name: { fr: 'Outils d’IA', en: 'AI tools' },
        skills: [
            { id: 'claude', name: 'Claude', level: 'assistant', doc: 'https://code.claude.com/docs/en/overview', note: AI_TOOL_NOTE, proofs: [] },
            { id: 'gemini', name: 'Gemini', level: 'assistant', doc: 'https://ai.google.dev/gemini-api/docs', note: AI_TOOL_NOTE, proofs: [] },
            { id: 'manus', name: 'Manus', level: 'assistant', doc: 'https://manus.im/docs/introduction/welcome', note: AI_TOOL_NOTE, proofs: [] },
        ],
    },
    {
        id: 'ai',
        name: { fr: 'IA et en apprentissage', en: 'AI and currently learning' },
        skills: [
            {
                id: 'llm', name: 'LLM', level: 'production',
                proofs: [['iwomi', { fr: 'Chatbot avec repli sur 3 modèles, pour rester en service si l’un d’eux tombe.', en: 'Chatbot that falls back across 3 models, so it stays up if one fails.' }]],
            },
            { id: 'rag', name: 'RAG', level: 'learning', proofs: [] },
            { id: 'kubernetes', name: 'Kubernetes', level: 'learning', doc: 'https://kubernetes.io/docs/home/', proofs: [] },
            { id: 'cicd', name: 'CI/CD', level: 'learning', proofs: [] },
        ],
    },
]

export const SKILLS = SKILL_GROUPS.flatMap(({ skills }) => skills)
