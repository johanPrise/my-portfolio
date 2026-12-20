import { useRef } from 'react'
import { useClosing, useDragging, useMaximizing, useMinimizing, useOpening } from '#hoc/windowHooks.js'
import useWindowStore, { getFrontWindow } from '#store/window.js'

const isHeader = (target) => Boolean(target.closest('.window-header'))

/** Donne à un composant le cadre et les comportements d'une fenêtre du Mac. */
const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const ref = useRef(null)
        const { isOpen, isMinimized, isMaximized, isClosing, zIndex } = useWindowStore((state) => state.windows[windowKey])
        const isActive = useWindowStore((state) => getFrontWindow(state.windows) === windowKey)
        const focusWindow = useWindowStore((state) => state.focusWindow)
        const finishClose = useWindowStore((state) => state.finishClose)
        const toggleMaximize = useWindowStore((state) => state.toggleMaximize)

        useOpening(ref, windowKey)
        useDragging(ref, isMaximized)
        useMinimizing(ref, windowKey, isMinimized)
        useMaximizing(ref, isMaximized)
        useClosing(ref, isClosing, () => finishClose(windowKey))

        if (!isOpen) return null

        // Agrandie, la fenêtre ne se déplace pas : tirer sa barre ne doit pas sélectionner le texte
        const onMouseDown = (event) => {
            if (isMaximized && isHeader(event.target)) event.preventDefault()
        }
        const onDoubleClick = ({ target }) => {
            if (isHeader(target) && !target.closest('button, a, input')) toggleMaximize(windowKey)
        }

        return (
            <dialog
                id={windowKey}
                ref={ref}
                open
                style={{ zIndex }}
                className="mac-window"
                data-active={isActive}
                data-maximized={isMaximized}
                inert={isMinimized || isClosing}
                onPointerDownCapture={() => !isActive && focusWindow(windowKey)}
                onMouseDown={onMouseDown}
                onDoubleClick={onDoubleClick}
            >
                <Component {...props} />
            </dialog>
        )
    }

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`
    return Wrapped
}

export default WindowWrapper
