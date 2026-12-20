/** Seul l'iPhone demande une permission pour lire les mouvements. */
export const needsPermission = () => typeof window.DeviceMotionEvent?.requestPermission === 'function'

/** Sur iPhone, à appeler directement dans un appui. Répond true si les mouvements sont lisibles. */
export const askPermission = async () => {
    if (!needsPermission()) return true
    try {
        const answers = await Promise.all([
            window.DeviceMotionEvent.requestPermission(),
            window.DeviceOrientationEvent.requestPermission(),
        ])
        return answers.every((answer) => answer === 'granted')
    } catch {
        // Hors d'un appui, l'iPhone refuse la demande : la gravité marche quand même, sans suivre le téléphone
        return false
    }
}
