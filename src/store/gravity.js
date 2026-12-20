import { create } from 'zustand'

/** Gravité du bureau. `thrown` : l'icône lancée à la souris qui l'a déclenchée, s'il y en a une. */
const useGravityStore = create((set) => ({
    isOn: false,
    thrown: null,
    start: (thrown = null) => set({ isOn: true, thrown }),
    stop: () => set({ isOn: false, thrown: null }),
}))

export default useGravityStore
