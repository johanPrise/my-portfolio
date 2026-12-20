import gsap from 'gsap'
import Matter from 'matter-js'
import { enableGrab } from '#gravity/grab.js'
import { cleanItem, createItems, renderItem, returnItem } from '#gravity/items.js'

const { Bodies, Body, Composite, Engine, Sleeping } = Matter

const FIXED = { isStatic: true, friction: 0.6, restitution: 0.2 }
const WALL = 400
const OBSTACLE_RADIUS = 20

// Durée d'un pas de calcul, en millisecondes
const MAX_STEP = 1000 / 60
// Au-delà, un objet pourrait traverser un autre objet entre deux images
const MAX_SPEED = 45
// Rotation donnée à un objet lancé, selon sa vitesse
const THROW_SPIN = 0.004
const JOLT_STRENGTH = 16

const { clamp, random } = gsap.utils

const createWalls = ({ left, top, right, bottom }) => {
    const centerX = (left + right) / 2
    const centerY = (top + bottom) / 2
    const width = right - left + WALL * 2
    const height = bottom - top + WALL * 2
    return [
        Bodies.rectangle(centerX, top - WALL / 2, width, WALL, FIXED),
        Bodies.rectangle(centerX, bottom + WALL / 2, width, WALL, FIXED),
        Bodies.rectangle(left - WALL / 2, centerY, WALL, height, FIXED),
        Bodies.rectangle(right + WALL / 2, centerY, WALL, height, FIXED),
    ]
}

const createObstacle = (element) => {
    const { left, top, width, height } = element.getBoundingClientRect()
    return Bodies.rectangle(left + width / 2, top + height / 2, width, height, {
        ...FIXED,
        chamfer: { radius: OBSTACLE_RADIUS },
    })
}

const limitSpeed = ({ body }) => {
    const { x, y } = body.velocity
    if (Math.hypot(x, y) <= MAX_SPEED) return
    Body.setVelocity(body, { x: clamp(-MAX_SPEED, MAX_SPEED, x), y: clamp(-MAX_SPEED, MAX_SPEED, y) })
}

const throwItem = ({ body }, { x, y }) => {
    // Matter compte en pixels par pas de calcul
    Body.setVelocity(body, { x: x * MAX_STEP, y: y * MAX_STEP })
    Body.setAngularVelocity(body, x * MAX_STEP * THROW_SPIN)
}

const joltItem = ({ body }) => {
    Body.setVelocity(body, {
        x: random(-0.8, 0.8) * JOLT_STRENGTH,
        y: random(-1.1, -0.5) * JOLT_STRENGTH,
    })
    Body.setAngularVelocity(body, random(-0.125, 0.125))
}

/**
 * Fait tomber de vrais éléments de la page, qu'on peut ensuite attraper et lancer.
 *
 * elements : éléments qui tombent ; letters : lettres qui tombent
 * area : zone fermée, en pixels de la fenêtre ; obstacles : éléments fixes
 * sleep : les objets posés s'endorment, ce qui évite qu'ils tremblent
 * thrown : { element, velocity } pour un objet déjà lancé, en pixels par milliseconde
 */
const startGravity = ({ elements, letters = [], obstacles = [], area, sleep = false, thrown = null }) => {
    const engine = Engine.create({ enableSleeping: sleep })
    const { world } = engine
    const items = createItems(elements, letters)
    Composite.add(world, [...createWalls(area), ...obstacles.map(createObstacle), ...items.map(({ body }) => body)])

    const launched = thrown && items.find(({ element }) => element === thrown.element)
    if (launched) throwItem(launched, thrown.velocity)

    const wakeAll = () => items.forEach(({ body }) => Sleeping.set(body, false))
    const disableGrab = enableGrab({ world, items, area, onGrab: wakeAll })

    let frame = null
    let last = performance.now()
    const loop = (now) => {
        // Au plus 2 pas par image : après un ralentissement, on ne rattrape pas le retard
        let remaining = Math.min(now - last, MAX_STEP * 2)
        last = now
        while (remaining > 0.5) {
            const step = Math.min(remaining, MAX_STEP)
            items.forEach(limitSpeed)
            Engine.update(engine, step)
            remaining -= step
        }
        items.forEach(renderItem)
        frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)

    return {
        /** Direction de la gravité : { x, y } entre -1 et 1. */
        setDirection: ({ x, y }) => Object.assign(engine.gravity, { x, y }),

        /** Secousse : chaque objet part dans une direction un peu différente. */
        jolt: () => {
            wakeAll()
            items.forEach(joltItem)
        },

        /** Remet tout en place ; la promesse se termine quand chaque objet est rangé. */
        stop: async ({ animate = true } = {}) => {
            cancelAnimationFrame(frame)
            disableGrab()
            if (animate) await Promise.all(items.map(returnItem))
            items.forEach(cleanItem)
            Composite.clear(world, false)
            Engine.clear(engine)
        },
    }
}

export default startGravity
