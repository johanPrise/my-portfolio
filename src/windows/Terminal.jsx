import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { WindowControls } from '#components/index.js'
import { SKILL_GROUPS } from '#constants/skills.js'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import useLocalize from '#hooks/useLocalize.js'
import useWindowStore from '#store/window.js'
import Console from '#terminal/Console.jsx'
import { skillCommand } from '#terminal/skillCommand.js'
import useConsole from '#terminal/useConsole.js'

const Terminal = () => {
    const { t } = useTranslation()
    const text = useLocalize()
    const openWindow = useWindowStore((state) => state.openWindow)
    const terminal = useConsole({
        firstCommand: skillCommand('react-native'),
        onOpenResume: () => openWindow('resume'),
    })
    // Commande demandée par une autre app (Spotlight), à lancer une seule fois
    const request = useWindowStore((state) => state.windows.terminal.data)
    const handledRequest = useRef(null)
    useEffect(() => {
        if (!request?.command || handledRequest.current === request) return
        handledRequest.current = request
        terminal.run(request.command)
    }, [request, terminal])


    return (
        <>
            <div className="window-header">
                <WindowControls target="terminal" />
                <h2>{t('terminal.title')}</h2>
            </div>

            <div className="terminal-body" data-playing={terminal.isPlaying}>
                {!terminal.isPlaying && (
                    <div className="terminal-list">
                        {SKILL_GROUPS.map((group) => (
                            <section key={group.id}>
                                <h3>{text(group.name)}</h3>
                                <ul>
                                    {group.skills.map((skill) => (
                                        <li key={skill.id}>
                                            <button
                                                type="button"
                                                data-level={skill.level}
                                                aria-pressed={skill.id === terminal.shownSkillId}
                                                onClick={() => terminal.run(skillCommand(skill.id))}
                                            >
                                                {skill.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                )}
                <Console terminal={terminal} autoFocus />
            </div>
        </>
    )
}

const TerminalWindow = WindowWrapper(Terminal, 'terminal')
export default TerminalWindow
