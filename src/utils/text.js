/** Texte sans accents ni majuscules, pour comparer une recherche. */
export const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
