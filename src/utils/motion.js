import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(CustomEase)

/** Courbe des animations d'Apple : départ rapide, arrivée très douce. */
export const IOS_EASE = 'ios'
CustomEase.create(IOS_EASE, '0.32,0.72,0,1')

/** Vrai si le visiteur a demandé moins d'animations dans son système. */
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
