import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

const INITIAL_Z_INDEX = 1000

const WINDOW_KEYS = ['finder', 'contact', 'resume', 'safari', 'photos', 'terminal', 'txtfile', 'imgfile', 'aboutmac', 'interview']

const CLOSED_WINDOW = {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    isClosing: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
}

const raise = (state, win) => {
    win.zIndex = state.nextZIndex
    state.nextZIndex++
}

/** Fenêtre visible au premier plan, ou null. */
export const getFrontWindow = (windows) =>
    Object.entries(windows)
        .filter(([, win]) => win.isOpen && !win.isMinimized && !win.isClosing)
        .sort(([, a], [, b]) => b.zIndex - a.zIndex)[0]?.[0] ?? null

const useWindowStore = create(immer((set) => {
    const update = (windowKey, change) => set((state) => {
        const win = state.windows[windowKey]
        if (win) change(win, state)
    })

    return {
        windows: Object.fromEntries(WINDOW_KEYS.map((windowKey) => [windowKey, CLOSED_WINDOW])),
        nextZIndex: INITIAL_Z_INDEX + 1,

        // Ouvre la fenêtre, ou la ramène si elle est réduite ou en train de se fermer
        openWindow: (windowKey, data = null) => update(windowKey, (win, state) => {
            win.isOpen = true
            win.isMinimized = false
            win.isClosing = false
            win.data = data ?? win.data
            raise(state, win)
        }),

        // La fenêtre joue son animation, puis appelle finishClose
        closeWindow: (windowKey) => update(windowKey, (win) => {
            if (win.isOpen) win.isClosing = true
        }),

        finishClose: (windowKey) => update(windowKey, (win) => {
            if (win.isClosing) Object.assign(win, CLOSED_WINDOW)
        }),

        minimizeWindow: (windowKey) => update(windowKey, (win) => {
            if (win.isOpen && !win.isClosing) win.isMinimized = true
        }),

        toggleMaximize: (windowKey) => update(windowKey, (win, state) => {
            win.isMaximized = !win.isMaximized
            raise(state, win)
        }),

        focusWindow: (windowKey) => update(windowKey, (win, state) => raise(state, win)),
    }
}))

export default useWindowStore
