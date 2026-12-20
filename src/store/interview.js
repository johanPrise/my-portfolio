import { create } from 'zustand'

/** Brouillon de la proposition d'entretien, gardé quand la fenêtre se ferme. */
const useInterviewStore = create((set) => ({
    date: null,
    time: null,
    format: 'onsite',
    company: '',
    detail: '',
    isSent: false,
    // Toute modification demande un nouvel envoi
    update: (changes) => set({ isSent: false, ...changes }),
}))

export default useInterviewStore
