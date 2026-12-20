import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DURATION, MAX_FAILURES, createGame, restart, tick } from '#terminal/crashGame.js'

const STEP = 1 / 60
const first = () => 0

/** Joue jusqu'à la fin ; `play` peut agir après chaque image. */
const playUntilEnd = (play = (game) => game) => {
    let game = createGame()
    while (game.status === 'running') game = play(tick(game, STEP, first))
    return game
}

const restartAll = (game) => game.services.reduce((current, _, index) => restart(current, index), game)

test('sans jouer, on perd après 3 pannes', () => {
    const game = playUntilEnd()
    assert.equal(game.status, 'lost')
    assert.equal(game.failures, MAX_FAILURES)
    assert.ok(game.time < DURATION)
})

test('en relançant tout à temps, on gagne à la fin du chrono', () => {
    const game = playUntilEnd(restartAll)
    assert.equal(game.status, 'won')
    assert.equal(game.failures, 0)
    assert.ok(game.restarts > 10)
})

test('relancer un conteneur qui tourne ne rapporte rien', () => {
    const game = createGame()
    assert.equal(restart(game, 0), game)
    assert.equal(restart(game, 99), game)
})

test('une partie finie ne bouge plus', () => {
    const game = playUntilEnd()
    assert.equal(tick(game, STEP), game)
    assert.equal(restartAll(game), game)
})

test('tick ne modifie pas la partie qu’on lui donne', () => {
    const game = createGame()
    const copy = structuredClone(game)
    tick(game, 1, first)
    assert.deepEqual(game, copy)
})
