import { normalize } from '#utils/text.js'

const MAX_RESULTS = 7

// Du meilleur résultat au moins bon
const MATCHES = [
    ({ name }, search) => normalize(name).startsWith(search),
    ({ name }, search) => normalize(name).includes(search),
    ({ text = '' }, search) => normalize(text).includes(search),
]

/** Éléments { name, text } qui correspondent à la recherche, les plus proches d'abord. */
export const searchItems = (items, query) => {
    const search = normalize(query.trim())
    if (!search) return []

    return items
        .map((item) => ({ item, rank: MATCHES.findIndex((matches) => matches(item, search)) }))
        .filter(({ rank }) => rank !== -1)
        .sort((a, b) => a.rank - b.rank)
        .slice(0, MAX_RESULTS)
        .map(({ item }) => item)
}
