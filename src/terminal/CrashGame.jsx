import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { DURATION, MAX_FAILURES, createGame, restart, tick } from '#terminal/crashGame.js'

const CrashGame = ({ onQuit, onOpenResume }) => {
    const { t } = useTranslation()
    const stage = useRef(null)
    const [game, setGame] = useState(createGame)
    const isRunning = game.status === 'running'

    useEffect(() => {
        if (!isRunning) return
        stage.current.focus({ preventScroll: true })

        let frame
        let last = performance.now()
        const loop = (now) => {
            // Onglet caché ou fenêtre réduite : la partie attend
            const delta = stage.current.closest('[inert]') ? 0 : Math.min(0.1, (now - last) / 1000)
            last = now
            if (delta > 0) setGame((current) => tick(current, delta))
            frame = requestAnimationFrame(loop)
        }
        frame = requestAnimationFrame(loop)
        return () => cancelAnimationFrame(frame)
    }, [isRunning])

    const onKeyDown = (event) => {
        if (event.key === 'Escape') {
            event.stopPropagation()
            onQuit(game)
        }
        const index = Number(event.key) - 1
        if (index >= 0) setGame((current) => restart(current, index))
    }

    return (
        <div className="crash-game" ref={stage} tabIndex={-1} onKeyDown={onKeyDown}>
            <div className="crash-header">
                <p>{t('terminal.game.rule')}</p>
                <button type="button" onClick={() => onQuit(game)}>{t('terminal.game.quit')}</button>
            </div>

            <div className="crash-status">
                <span>{Math.ceil(Math.max(0, DURATION - game.time))} s</span>
                <div className="crash-progress"><div style={{ transform: `scaleX(${Math.min(1, game.time / DURATION)})` }} /></div>
                <span data-alert={game.failures > 0}>{t('terminal.game.failures')} {game.failures}/{MAX_FAILURES}</span>
            </div>

            {isRunning ? (
                <div className="crash-grid">
                    {game.services.map(({ name, left, limit }, index) => (
                        <button
                            key={name}
                            type="button"
                            data-down={left > 0}
                            // Au toucher dès l'appui : plus réactif qu'un clic
                            onPointerDown={() => setGame((current) => restart(current, index))}
                            onClick={() => setGame((current) => restart(current, index))}
                        >
                            <strong>{name}</strong>
                            <span>{left > 0 ? 'Exited (1)' : 'Up'}</span>
                            <kbd aria-hidden="true">{index + 1}</kbd>
                            <i style={{ transform: `scaleX(${left / limit})` }} />
                        </button>
                    ))}
                </div>
            ) : (
                <div className="crash-result" role="status">
                    <h3>{t(`terminal.game.${game.status}`)}</h3>
                    <p>{t('terminal.game.score', { count: game.restarts })}</p>
                    <p>{t('terminal.game.pitch')}</p>
                    <div>
                        <button type="button" className="crash-primary" onClick={onOpenResume}>{t('terminal.game.resume')}</button>
                        <button type="button" onClick={() => setGame(createGame())}>{t('terminal.game.again')}</button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CrashGame
