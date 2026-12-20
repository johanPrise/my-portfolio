import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Block from '#terminal/Block.jsx'
import CrashGame from '#terminal/CrashGame.jsx'
import { complete } from '#terminal/shell.js'
import './Console.css'

const SHORTCUTS = ['help', 'whoami', 'docker ps -a', 'joke', 'cv']

const Prompt = () => <><span className="console-user">johan@portfolio</span> ~ %</>

/** Terminal interactif, piloté par useConsole. */
const Console = ({ terminal, autoFocus = false }) => {
    const { entries, history, isPlaying, run, stopGame, onOpenResume } = terminal
    const { t } = useTranslation()
    const screen = useRef(null)
    const input = useRef(null)
    const inputId = useId()
    const [line, setLine] = useState('')
    const [historyIndex, setHistoryIndex] = useState(null)
    const lastId = entries.at(-1)?.id

    useEffect(() => {
        if (autoFocus && !isPlaying) input.current?.focus({ preventScroll: true })
    }, [autoFocus, isPlaying])

    // Amène le début de la dernière réponse en vue
    useEffect(() => {
        const last = screen.current?.querySelector('.console-entry:last-of-type')
        if (last) screen.current.scrollTop = last.offsetTop - 12
    }, [lastId, isPlaying])

    if (isPlaying) return <CrashGame onQuit={stopGame} onOpenResume={onOpenResume} />

    const onSubmit = (event) => {
        event.preventDefault()
        run(line)
        setLine('')
        setHistoryIndex(null)
    }

    const onKeyDown = (event) => {
        if (event.key === 'Tab' && !event.shiftKey && complete(line) !== line) {
            event.preventDefault()
            setLine(complete(line))
        }
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
        event.preventDefault()
        const step = event.key === 'ArrowUp' ? -1 : 1
        const index = Math.max(0, Math.min(history.length, (historyIndex ?? history.length) + step))
        setHistoryIndex(index)
        setLine(history[index] ?? '')
    }

    return (
        <div className="console">
            <div className="console-screen" ref={screen} role="log">
                {entries.map(({ id, command, blocks }) => (
                    <div className="console-entry" key={id}>
                        {command && <p><Prompt /> {command}</p>}
                        {blocks.map((block, index) => <Block key={index} block={block} run={run} />)}
                    </div>
                ))}
            </div>

            <div className="console-commands console-shortcuts">
                {SHORTCUTS.map((command) => (
                    <button type="button" key={command} onClick={() => run(command)}>{command}</button>
                ))}
            </div>

            <form className="console-input" onSubmit={onSubmit}>
                <label htmlFor={inputId}><Prompt /></label>
                <input
                    id={inputId}
                    ref={input}
                    value={line}
                    onChange={(event) => setLine(event.target.value)}
                    onKeyDown={onKeyDown}
                    placeholder={t('terminal.placeholder')}
                    aria-label={t('terminal.placeholder')}
                    autoCapitalize="none"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="go"
                />
            </form>
        </div>
    )
}

export default Console
