import { useTranslation } from 'react-i18next'
import { PLACES } from '#constants/skills.js'
import useLocalize from '#hooks/useLocalize.js'

/**
 * Textes d'une compétence, dans la langue du site.
 * proofs : où elle a servi ; note : phrase à afficher s'il n'y a pas encore de preuve, sinon null
 */
const useSkillDetails = (skill) => {
    const { t } = useTranslation()
    const text = useLocalize()

    const proofs = skill.proofs.map(([id, what]) => ({
        id,
        place: text(PLACES[id].name),
        period: text(PLACES[id].period),
        what: text(what),
    }))
    const note = skill.note ? text(skill.note) : t('skills.learningText')

    return { proofs, note: proofs.length ? null : note }
}

export default useSkillDetails
