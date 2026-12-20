import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createShakeDetector } from '#gravity/shake.js'

const HIT = { acceleration: { x: 20, y: 0, z: 0 } }
const CALM = { acceleration: { x: 1, y: 0, z: 0 } }

/** Réponses du détecteur à une suite de [mesure, heure]. */
const detectAll = (motions) => {
    const detect = createShakeDetector()
    return motions.map(([motion, time]) => detect(motion, time))
}

test('deux coups rapprochés font une secousse, un seul non', () => {
    assert.deepEqual(detectAll([[HIT, 0], [HIT, 200]]), [false, true])
    assert.deepEqual(detectAll([[HIT, 0], [CALM, 200]]), [false, false])
})

test('deux coups trop proches ou trop éloignés ne comptent pas', () => {
    assert.deepEqual(detectAll([[HIT, 0], [HIT, 50]]), [false, false])
    assert.deepEqual(detectAll([[HIT, 0], [HIT, 700]]), [false, false])
})

test('une pause suit chaque secousse', () => {
    assert.deepEqual(detectAll([[HIT, 0], [HIT, 200], [HIT, 400], [HIT, 800], [HIT, 1200]]), [false, true, false, false, true])
})

test('un téléphone immobile ne se croit pas secoué, même sans mesure précise', () => {
    const still = { acceleration: null, accelerationIncludingGravity: { x: 0, y: 0, z: 9.81 } }
    const empty = { acceleration: { x: null, y: null, z: null }, accelerationIncludingGravity: null }
    assert.deepEqual(detectAll([[still, 0], [still, 200], [empty, 400], [empty, 600]]), [false, false, false, false])
})
