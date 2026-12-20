import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import useWindowStore from '#store/window.js'

// Un groupe par bloc, séparés par un trait
const WINDOW_GROUPS = [
    [{ windowKey: 'aboutmac', labelKey: 'aboutMac.title' }],
    [
        { windowKey: 'resume', labelKey: 'aboutMac.resume' },
        { windowKey: 'terminal', labelKey: 'dock.skills' },
        { windowKey: 'interview', labelKey: 'widgets.propose' },
        { windowKey: 'contact', labelKey: 'dock.contact' },
    ],
]

const AppleMenu = () => {
    const { t } = useTranslation()
    const openWindow = useWindowStore((state) => state.openWindow)
    const [isOpen, setIsOpen] = useState(false)
    const root = useRef(null)
    const trigger = useRef(null)

    useEffect(() => {
        if (!isOpen) return
        root.current.querySelector('[role="menuitem"]').focus()

        const onPointerDown = (event) => !root.current.contains(event.target) && setIsOpen(false)
        document.addEventListener('pointerdown', onPointerDown)
        return () => document.removeEventListener('pointerdown', onPointerDown)
    }, [isOpen])

    const onKeyDown = (event) => {
        if (!isOpen) return
        if (event.key === 'Tab') setIsOpen(false)
        if (event.key === 'Escape') {
            setIsOpen(false)
            trigger.current.focus()
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            const items = [...root.current.querySelectorAll('[role="menuitem"]')]
            const step = event.key === 'ArrowDown' ? 1 : -1
            items.at((items.indexOf(document.activeElement) + step) % items.length).focus()
        }
    }

    const choose = (windowKey) => {
        setIsOpen(false)
        openWindow(windowKey)
    }

    return (
        <div className="apple-menu" ref={root} onKeyDown={onKeyDown}>
            <button
                type="button"
                ref={trigger}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-label={t('navbar.menu')}
                onClick={() => setIsOpen((open) => !open)}
            >
                <img src="/images/logo.svg" alt="" />
            </button>
            {isOpen && (
                <div className="apple-menu-list glass-dark" role="menu">
                    {WINDOW_GROUPS.map((group) => (
                        <div key={group[0].windowKey} role="group">
                            {group.map(({ windowKey, labelKey }) => (
                                <button key={windowKey} type="button" role="menuitem" onClick={() => choose(windowKey)}>
                                    {t(labelKey)}
                                </button>
                            ))}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default AppleMenu
