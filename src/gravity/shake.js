const EARTH_GRAVITY = 9.81
const SHAKE_FORCE = 14
// Deux coups forts séparés de 80 à 600 ms forment une secousse
const MIN_INTERVAL = 80
const MAX_INTERVAL = 600
const PAUSE_AFTER_SHAKE = 900

// Certains téléphones ne donnent que la mesure avec la gravité terrestre comprise
const getForce = ({ acceleration, accelerationIncludingGravity: raw }) => {
    if (acceleration?.x != null) return Math.hypot(acceleration.x, acceleration.y, acceleration.z)
    return raw?.x != null ? Math.abs(Math.hypot(raw.x, raw.y, raw.z) - EARTH_GRAVITY) : 0
}

/**
 * Renvoie une fonction (mesure, heure en ms) qui répond true quand le téléphone est secoué.
 * Un seul coup ne suffit pas : c'est peut-être un téléphone posé un peu fort.
 */
export const createShakeDetector = () => {
    let lastPeak = -Infinity
    let lastShake = -Infinity

    return (motion, now) => {
        const sincePeak = now - lastPeak
        if (getForce(motion) < SHAKE_FORCE || sincePeak < MIN_INTERVAL) return false
        lastPeak = now
        if (sincePeak >= MAX_INTERVAL || now - lastShake < PAUSE_AFTER_SHAKE) return false
        lastShake = now
        return true
    }
}
