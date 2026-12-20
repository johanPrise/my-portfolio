import { useRef, useState } from 'react'
import { describeGame, runCommand } from '#terminal/shell.js'

const MAX_ENTRIES = 40

/** État d'une console : ce qui est affiché, l'historique des commandes et le jeu. */
const useConsole = ({ firstCommand, onOpenResume }) => {
    const nextId = useRef(1)
    const [entries, setEntries] = useState(() => [{ id: 0, command: firstCommand, blocks: runCommand(firstCommand).blocks }])
    const [history, setHistory] = useState([])
    const [isPlaying, setIsPlaying] = useState(false)

    const addEntry = (command, blocks) => {
        const id = nextId.current++
        setEntries((current) => [...current, { id, command, blocks }].slice(-MAX_ENTRIES))
    }

    const run = (line) => {
        const command = line.trim()
        if (!command) return
        setHistory((current) => [...current, command])

        const { action, blocks } = runCommand(command)
        if (action === 'clear') {
            setEntries([])
            return
        }
        addEntry(command, blocks)
        if (action === 'game') setIsPlaying(true)
        if (action === 'resume') onOpenResume()
    }

    const stopGame = (game) => {
        setIsPlaying(false)
        addEntry(null, describeGame(game))
    }

    // Compétence affichée par la dernière commande, s'il y en a une
    const shownSkillId = entries.at(-1)?.blocks.find(({ type }) => type === 'skill')?.skill.id

    return { entries, history, isPlaying, shownSkillId, run, stopGame, onOpenResume }
}

export default useConsole
