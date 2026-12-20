/**
 * Règles du jeu de `docker run johan`, sans affichage :
 * des conteneurs tombent, il faut les relancer à temps jusqu'à la fin.
 */
export const DURATION = 20
export const MAX_FAILURES = 3
const SERVICES = ['front', 'api', 'auth', 'postgres', 'cache', 'worker']

// En secondes, du début à la fin de la partie : tout s'accélère
const FIRST_CRASH = 0.8
const CRASH_INTERVAL = [1.3, 0.55]
const TIME_TO_RESTART = [2.4, 1.25]

const at = ([from, to], progress) => from + (to - from) * progress

export const createGame = () => ({
    status: 'running',
    time: 0,
    failures: 0,
    restarts: 0,
    nextCrash: FIRST_CRASH,
    // left : secondes avant la panne définitive, 0 quand le conteneur tourne
    services: SERVICES.map((name) => ({ name, left: 0, limit: 1 })),
})

const getStatus = (failures, time) => {
    if (failures >= MAX_FAILURES) return 'lost'
    return time >= DURATION ? 'won' : 'running'
}

// Fait tomber un conteneur au hasard parmi ceux qui tournent
const crashOne = (services, limit, random) => {
    const healthy = services.filter(({ left }) => !left)
    const target = healthy[Math.floor(random() * healthy.length)]
    return services.map((service) => (service === target ? { ...service, left: limit, limit } : service))
}

/** Fait avancer la partie de `delta` secondes. */
export const tick = (game, delta, random = Math.random) => {
    if (game.status !== 'running') return game

    const time = game.time + delta
    const progress = Math.min(1, time / DURATION)
    const failures = game.failures + game.services.filter(({ left }) => left > 0 && left <= delta).length
    const services = game.services.map((service) => ({ ...service, left: Math.max(0, service.left - delta) }))
    const nextCrash = game.nextCrash - delta
    const isCrashing = nextCrash <= 0

    return {
        ...game,
        time,
        failures,
        status: getStatus(failures, time),
        services: isCrashing ? crashOne(services, at(TIME_TO_RESTART, progress), random) : services,
        nextCrash: isCrashing ? at(CRASH_INTERVAL, progress) : nextCrash,
    }
}

export const restart = (game, index) => {
    if (game.status !== 'running' || !game.services[index]?.left) return game
    return {
        ...game,
        restarts: game.restarts + 1,
        services: game.services.map((service, position) => (position === index ? { ...service, left: 0 } : service)),
    }
}
