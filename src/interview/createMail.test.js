import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { createInstance } from 'i18next'
import { createMail } from '#interview/createMail.js'

const readTexts = (language) => JSON.parse(readFileSync(new URL(`../locales/${language}.json`, import.meta.url)))

const i18n = createInstance()
await i18n.init({
    lng: 'fr',
    resources: { fr: { translation: readTexts('fr') }, en: { translation: readTexts('en') } },
    interpolation: { escapeValue: false },
})

const DRAFT = { longDate: 'lundi 4 janvier 2027', time: '10:00', format: 'onsite', company: '', detail: '' }
const readLink = (href) => Object.fromEntries(new URL(href).searchParams)

test('les caractères spéciaux arrivent intacts dans chaque messagerie', () => {
    const { links } = createMail({ ...DRAFT, company: 'Café & Co "50%"', detail: '12 rue de l’Été #3' }, i18n.t)
    for (const href of Object.values(links)) {
        const { subject, su, body } = readLink(href)
        assert.equal(subject ?? su, 'Proposition d’entretien, lundi 4 janvier 2027 à 10:00')
        assert.match(body, /Entreprise\s: Café & Co "50%"\r\n/)
        assert.match(body, /Adresse\s: 12 rue de l’Été #3\r\n/)
    }
})

test('les champs facultatifs laissés vides ne sont pas écrits', () => {
    const { body } = readLink(createMail({ ...DRAFT, company: '   ' }, i18n.t).links.app)
    assert.doesNotMatch(body, /Entreprise|Adresse/)
})

test('le message existe dans les deux langues, pour chaque format', () => {
    for (const language of ['fr', 'en']) {
        for (const format of ['onsite', 'video', 'phone']) {
            const { text } = createMail({ ...DRAFT, format, company: 'Plizzi', detail: 'x' }, i18n.getFixedT(language))
            assert.doesNotMatch(text, /interview\./)
        }
    }
})
