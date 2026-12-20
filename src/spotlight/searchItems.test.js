import assert from 'node:assert/strict'
import { test } from 'node:test'
import { searchItems } from '#spotlight/searchItems.js'

const search = (items, query) => searchItems(items, query).map(({ name }) => name)

test('le début du nom passe avant le milieu, puis avant le texte', () => {
    const items = [{ name: 'Blog', text: 'fait avec React' }, { name: 'Cours de React' }, { name: 'React' }, { name: 'Docker' }]
    assert.deepEqual(search(items, 'react'), ['React', 'Cours de React', 'Blog'])
})

test('les accents, les majuscules et les espaces autour ne comptent pas', () => {
    const items = [{ name: 'Compétences' }]
    assert.deepEqual(search(items, '  COMPETENCE '), ['Compétences'])
    assert.deepEqual(search(items, 'compétence'), ['Compétences'])
})

test('une recherche vide ou sans résultat ne renvoie rien', () => {
    const items = [{ name: 'React' }]
    assert.deepEqual(search(items, '   '), [])
    assert.deepEqual(search(items, 'zzz'), [])
})

test('pas plus de 7 résultats', () => {
    const items = Array.from({ length: 20 }, (_, index) => ({ name: `React ${index}` }))
    assert.equal(search(items, 'react').length, 7)
})
