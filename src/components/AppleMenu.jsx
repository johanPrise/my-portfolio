import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import useGravityStore from '#store/gravity.js'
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
    const gravity = useGravityStore()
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

    const choose = (action) => {
        setIsOpen(false)
        action()
    }

    const renderItem = (label, action) => (
        <button key={label} type="button" role="menuitem" onClick={() => choose(action)}>{label}</button>
    )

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
                            {group.map(({ windowKey, labelKey }) => renderItem(t(labelKey), () => openWindow(windowKey)))}
                        </div>
                    ))}
                    <div role="group">
                        {gravity.isOn
                            ? renderItem(t('gravity.reset'), gravity.stop)
                            : renderItem(t('gravity.start'), () => gravity.start())}
                    </div>
                </div>
            )}
        </div>
    )
}

export default AppleMenu
