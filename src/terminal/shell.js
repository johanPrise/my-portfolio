import { PLACES, SKILLS } from '#constants/skills.js'
import { JOKES } from '#terminal/jokes.js'
import { skillCommand } from '#terminal/skillCommand.js'

// Blocs à afficher, dessinés par Block.jsx
const say = (fr, en, tone) => ({ type: 'text', value: { fr, en }, tone })
const suggest = (...commands) => ({ type: 'commands', commands })
const list = (...items) => ({ type: 'list', items })
// Ligne d'une liste ; sans commande, elle n'est pas cliquable
const item = (label, fr, en, command = null) => ({ label, what: { fr, en }, command })
const commandItem = (command, fr, en) => item(command, fr, en, command)

const HELP = [
    list(
        commandItem('whoami', 'qui je suis', 'who I am'),
        commandItem('ls', 'mes compétences', 'my skills'),
        commandItem(skillCommand('react'), 'une compétence et ses preuves', 'one skill and its proof'),
        commandItem('docker ps -a', 'mes expériences et projets', 'my experience and projects'),
        commandItem('docker logs plizzi', 'ce que j’y ai fait', 'what I did there'),
        commandItem('cv', 'ouvrir mon CV', 'open my resume'),
        commandItem('joke', 'une blague de dev', 'a dev joke'),
        commandItem('clear', 'vider l’écran', 'clear the screen'),
    ),
    say('Il y a aussi un conteneur caché. Cherche du côté de docker images.', 'There is also a hidden container. Have a look at docker images.', 'muted'),
]

const WHOAMI = [
    say('Johan Priso', 'Johan Priso', 'title'),
    say(
        'Développeur Full-Stack React / Node.js, en Mastère Architecture Logicielle à l’ESGI.',
        'Full-Stack React / Node.js developer, studying for a Master’s in Software Architecture at ESGI.',
    ),
    say(
        'Je cherche une alternance\u00a0: 3 semaines en entreprise, 1 semaine à l’école.',
        'Looking for a work-study position: 3 weeks at work, 1 week at school.',
        'success',
    ),
    suggest('docker ps -a', 'cv'),
]

const IMAGES = [
    list(item('johan:alternance', 'prêt à être lancé', 'ready to run')),
    suggest('docker run johan'),
]

// Une expérience en cours est un conteneur qui tourne
const CONTAINERS = Object.entries(PLACES).map(([id, place]) => ({ id, place, isRunning: Boolean(place.isOngoing) }))

const listRunning = () => [
    { type: 'containers', containers: CONTAINERS.filter(({ isRunning }) => isRunning) },
    say('Seuls les conteneurs en cours sont affichés. Pour tout voir\u00a0:', 'Only running containers are shown. To see them all:', 'muted'),
    suggest('docker ps -a'),
]

const listAll = () => [
    { type: 'containers', containers: CONTAINERS },
    say('Exited (0)\u00a0: terminé, sans erreur. Choisis un nom pour lire ses logs.', 'Exited (0): finished without errors. Pick a name to read its logs.', 'muted'),
]

const readLogs = (name = '') => {
    const container = CONTAINERS.find(({ id }) => id === name)
    if (!container) {
        const error = `Error: No such container: ${name}`
        return [say(error, error, 'error'), suggest('docker ps -a')]
    }
    const lines = SKILLS.flatMap((skill) => skill.proofs
        .filter(([placeId]) => placeId === name)
        .map(([, what]) => ({ skill: skill.name, what })))
    return [{ type: 'logs', place: container.place, lines }]
}

const findName = (args) => args.find((word) => !word.startsWith('-'))

const DOCKER = {
    ps: (args) => ({ blocks: args.some((word) => ['-a', '--all'].includes(word)) ? listAll() : listRunning() }),
    logs: (args) => ({ blocks: readLogs(findName(args)) }),
    images: () => ({ blocks: IMAGES }),
    run: (args) => (/^johan(:.*)?$/.test(findName(args))
        ? { action: 'game', blocks: [] }
        : { blocks: [say('Une seule image se lance ici\u00a0:', 'Only one image runs here:', 'muted'), ...IMAGES] }),
}

const docker = ([action, ...args]) => (Object.hasOwn(DOCKER, action ?? '')
    ? DOCKER[action](args)
    : { blocks: [suggest('docker ps -a', 'docker logs plizzi', 'docker images')] })

const readSkill = (file) => {
    const id = file.replace(/^(\.\/)?(skills\/)?/, '').replace(/\.md$/, '')
    const skill = SKILLS.find((candidate) => candidate.id === id || candidate.name.toLowerCase() === id)
    return skill
        ? [{ type: 'skill', skill }]
        : [say(`cat: ${file} : fichier introuvable`, `cat: ${file}: no such file`, 'error'), suggest('ls')]
}

// Jamais deux fois la même blague de suite
let lastJoke = null
const tellJoke = () => {
    const candidates = JOKES.filter((joke) => joke !== lastJoke)
    lastJoke = candidates[Math.floor(Math.random() * candidates.length)]
    return [{ type: 'text', value: lastJoke }, suggest('joke')]
}

const COMMANDS = {
    help: () => ({ blocks: HELP }),
    whoami: () => ({ blocks: WHOAMI }),
    ls: () => ({ blocks: [{ type: 'skills' }] }),
    cat: (args) => ({ blocks: readSkill(args.join(' ')) }),
    docker,
    cv: () => ({ action: 'resume', blocks: [say('J’ouvre mon CV.', 'Opening my resume.', 'success')] }),
    joke: () => ({ blocks: tellJoke() }),
    clear: () => ({ action: 'clear', blocks: [] }),
}

const ALIASES = { aide: 'help', blague: 'joke' }

/**
 * Exécute une ligne. `blocks` : ce qu'il faut afficher, dans les deux langues.
 * `action` : 'clear', 'game' ou 'resume', à la charge de l'interface.
 */
export const runCommand = (line) => {
    const [word, ...args] = line.trim().toLowerCase().split(/\s+/)
    const name = Object.hasOwn(ALIASES, word) ? ALIASES[word] : word
    if (Object.hasOwn(COMMANDS, name)) return COMMANDS[name](args)
    return {
        blocks: [
            say(`zsh: commande introuvable\u00a0: ${word}`, `zsh: command not found: ${word}`, 'error'),
            suggest('help'),
        ],
    }
}

/** Ce qui s'affiche quand on quitte le jeu. */
export const describeGame = ({ time, restarts }) => {
    const seconds = Math.floor(time)
    return [
        say(
            `johan s’est arrêté après ${seconds} s. Conteneurs relancés : ${restarts}.`,
            `johan stopped after ${seconds} s. Containers restarted: ${restarts}.`,
            'muted',
        ),
        suggest('docker run johan', 'cv'),
    ]
}

// Ces deux commandes ne servent à rien sans la suite, complétée plus bas
const NEEDS_ARGUMENT = ['cat', 'docker']

const COMPLETIONS = [
    ...Object.keys(COMMANDS).filter((name) => !NEEDS_ARGUMENT.includes(name)),
    'docker ps -a',
    'docker images',
    'docker run johan',
    ...CONTAINERS.map(({ id }) => `docker logs ${id}`),
    ...SKILLS.map(({ id }) => skillCommand(id)),
]

/** Complète la ligne jusqu'à la partie commune à toutes les commandes possibles (touche Tab). */
export const complete = (line) => {
    const matches = COMPLETIONS.filter((command) => line && command.startsWith(line.toLowerCase()))
    if (!matches.length) return line
    let common = matches[0]
    while (!matches.every((command) => command.startsWith(common))) common = common.slice(0, -1)
    return common
}
