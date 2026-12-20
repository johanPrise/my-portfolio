import { useEffect, useState } from 'react'

const MINUTE = 60000
const getMinute = (date) => Math.floor(date / MINUTE)

/** Date actuelle, mise à jour à chaque nouvelle minute. */
const useNow = () => {
    const [now, setNow] = useState(() => new Date())

    useEffect(() => {
        const interval = setInterval(() => {
            setNow((current) => (getMinute(current) === getMinute(Date.now()) ? current : new Date()))
        }, 1000)
        return () => clearInterval(interval)
    }, [])

    return now
}

export default useNow
