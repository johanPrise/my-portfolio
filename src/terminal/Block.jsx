import { ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SKILL_GROUPS } from '#constants/skills.js'
import useLocalize from '#hooks/useLocalize.js'
import useSkillDetails from '#hooks/useSkillDetails.js'
import { skillCommand } from '#terminal/skillCommand.js'

const SkillBlock = ({ skill }) => {
    const { t } = useTranslation()
    const { proofs, note } = useSkillDetails(skill)

    return (
        <>
            <p data-tone="title"># {skill.name}</p>
            <p data-tone={skill.level === 'production' ? 'success' : 'muted'}>{t(`skills.${skill.level}`)}</p>
            {note && <p>{note}</p>}
            {proofs.map(({ id, place, period, what }) => (
                <div key={id}>
                    <p className="console-place">{place} <span>{period}</span></p>
                    <p>{what}</p>
                </div>
            ))}
            {skill.doc && (
                <a href={skill.doc} target="_blank" rel="noreferrer">
                    {t('skills.doc')} <ExternalLink aria-hidden="true" size={14} />
                </a>
            )}
        </>
    )
}

/** Dessine un bloc renvoyé par shell.js. */
const Block = ({ block, run }) => {
    const { t } = useTranslation()
    const text = useLocalize()
    const commandButton = (command, label = command) => (
        <button type="button" key={command} onClick={() => run(command)}>{label}</button>
    )

    switch (block.type) {
        case 'text':
            return <p data-tone={block.tone}>{text(block.value)}</p>
        case 'commands':
            return <div className="console-commands">{block.commands.map((command) => commandButton(command))}</div>
        case 'list':
            return (
                <ul className="console-list">
                    {block.items.map(({ label, what, command }) => (
                        <li key={label}>
                            {command ? commandButton(command) : <strong>{label}</strong>}
                            <span>{text(what)}</span>
                        </li>
                    ))}
                </ul>
            )
        case 'skills':
            return SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                    <p data-tone="muted">{text(group.name)}</p>
                    <div className="console-commands">
                        {group.skills.map((skill) => commandButton(skillCommand(skill.id), skill.name))}
                    </div>
                </div>
            ))
        case 'containers':
            return (
                <ul className="console-list">
                    {block.containers.map(({ id, place, isRunning }) => (
                        <li key={id}>
                            {commandButton(`docker logs ${id}`, id)}
                            <span>
                                <b data-up={isRunning}>{isRunning ? 'Up' : 'Exited (0)'}</b> {text(place.period)}
                            </span>
                        </li>
                    ))}
                </ul>
            )
        case 'logs':
            return (
                <>
                    <p data-tone="title">{text(block.place.name)}</p>
                    <p data-tone="muted">{text(block.place.period)}</p>
                    {block.lines.map(({ skill, what }) => (
                        <p key={skill}><span className="console-user">[{skill}]</span> {text(what)}</p>
                    ))}
                    {block.place.link && (
                        <a href={block.place.link} target="_blank" rel="noreferrer">
                            {t('terminal.code')} <ExternalLink aria-hidden="true" size={14} />
                        </a>
                    )}
                </>
            )
        case 'skill':
            return <SkillBlock skill={block.skill} />
    }
}

export default Block
