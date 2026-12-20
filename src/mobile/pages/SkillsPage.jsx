import { useState } from 'react'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { RESUME_URL } from '#constants/index.js'
import { SKILL_GROUPS } from '#constants/skills.js'
import useLocalize from '#hooks/useLocalize.js'
import useSkillDetails from '#hooks/useSkillDetails.js'
import Console from '#terminal/Console.jsx'
import useConsole from '#terminal/useConsole.js'

const SkillDetail = ({ skill }) => {
    const { t } = useTranslation()
    const { proofs, note } = useSkillDetails(skill)

    return (
        <div>
            {note && <p>{note}</p>}
            {proofs.map(({ id, place, period, what }) => (
                <p key={id}>
                    <strong>{place} · {period}</strong>
                    {what}
                </p>
            ))}
            {skill.doc && (
                <a className="mobile-pill-link" href={skill.doc} target="_blank" rel="noreferrer">
                    {t('skills.doc')}
                    <ExternalLink aria-hidden="true" size={15} />
                </a>
            )}
        </div>
    )
}

const SkillList = () => {
    const [openId, setOpenId] = useState(null)
    const { t } = useTranslation()
    const text = useLocalize()

    return SKILL_GROUPS.map((group) => (
        <section className="mobile-skills" key={group.id}>
            <h2>{text(group.name)}</h2>
            <ul className="mobile-group">
                {group.skills.map((skill) => {
                    const isOpen = skill.id === openId
                    return (
                        <li className="mobile-skill" key={skill.id}>
                            <button
                                type="button"
                                className="mobile-row"
                                aria-expanded={isOpen}
                                aria-controls={`skill-${skill.id}`}
                                onClick={() => setOpenId(isOpen ? null : skill.id)}
                            >
                                <span>{skill.name}</span>
                                <small data-level={skill.level}>{t(`skills.${skill.level}`)}</small>
                                <ChevronDown aria-hidden="true" size={18} />
                            </button>
                            <div className="mobile-skill-detail" id={`skill-${skill.id}`} inert={!isOpen}>
                                <SkillDetail skill={skill} />
                            </div>
                        </li>
                    )
                })}
            </ul>
        </section>
    ))
}

const SkillsPage = () => {
    const [view, setView] = useState('list')
    const { t } = useTranslation()
    const terminal = useConsole({
        firstCommand: 'help',
        onOpenResume: () => window.open(RESUME_URL, '_blank', 'noreferrer'),
    })

    return (
        <>
            <div className="mobile-segments" role="group" aria-label={t('terminal.view')}>
                {['list', 'console'].map((id) => (
                    <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                        {t(id === 'list' ? 'terminal.list' : 'terminal.title')}
                    </button>
                ))}
            </div>
            {view === 'list' ? <SkillList /> : <Console terminal={terminal} />}
        </>
    )
}

export default SkillsPage
