import gsap from 'gsap'
import Matter from 'matter-js'

const { Bodies, Body } = Matter

const LETTER_RADIUS = 4
// Arrondi des autres objets, en part de leur plus petit côté
const RADIUS_RATIO = 0.18
// Petite rotation de départ : une chute parfaitement droite paraît fausse
const MAX_START_SPIN = 0.025

const toDegrees = (radians) => radians * (180 / Math.PI)

// Contour réel d'une lettre : sa boîte CSS est bien plus haute qu'elle
const getGlyphRect = (element, inlineRect) => {
    const style = getComputedStyle(element)
    const context = document.createElement('canvas').getContext('2d')
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    const glyph = context.measureText(element.textContent)
    const baseline = inlineRect.top + glyph.fontBoundingBoxAscent
    return {
        left: inlineRect.left - glyph.actualBoundingBoxLeft,
        top: baseline - glyph.actualBoundingBoxAscent,
        width: glyph.actualBoundingBoxLeft + glyph.actualBoundingBoxRight,
        height: glyph.actualBoundingBoxAscent + glyph.actualBoundingBoxDescent,
    }
}

const createItem = (element, rect, isLetter) => {
    const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    const body = Bodies.rectangle(center.x, center.y, rect.width, rect.height, {
        chamfer: { radius: isLetter ? LETTER_RADIUS : Math.min(rect.width, rect.height) * RADIUS_RATIO },
        restitution: 0.35,
        friction: 0.35,
        frictionAir: 0.008,
    })
    Body.setAngularVelocity(body, gsap.utils.random(-MAX_START_SPIN, MAX_START_SPIN))
    element.dataset.gravityItem = ''
    return { element, body, center, x: gsap.getProperty(element, 'x'), y: gsap.getProperty(element, 'y'), isLetter }
}

/** Associe à chaque élément de la page un corps physique de même taille, à la même place. */
export const createItems = (elements, letters) => {
    // Tout est mesuré avant de toucher aux styles, qui déplacent les lettres voisines
    const letterRects = letters.map((letter) => getGlyphRect(letter, letter.getBoundingClientRect()))
    letters.forEach((letter) => { letter.style.display = 'inline-block' })

    return [
        ...elements.map((element) => createItem(element, element.getBoundingClientRect(), false)),
        ...letters.map((letter, index) => {
            const rect = letterRects[index]
            const box = letter.getBoundingClientRect()
            // La lettre tourne autour de son centre visible, pas de celui de sa boîte
            gsap.set(letter, {
                transformOrigin: `${rect.left + rect.width / 2 - box.left}px ${rect.top + rect.height / 2 - box.top}px`,
            })
            return createItem(letter, rect, true)
        }),
    ]
}

/** Place l'élément là où se trouve son corps physique. */
export const renderItem = ({ element, body, center, x, y }) => gsap.set(element, {
    x: x + body.position.x - center.x,
    y: y + body.position.y - center.y,
    rotation: toDegrees(body.angle),
})

/** Ramène l'élément à sa place, par le chemin le plus court et sans refaire tous les tours. */
export const returnItem = ({ element, body, x, y }, index) => gsap.to(element, {
    x,
    y,
    rotation: Math.round(toDegrees(body.angle) / 360) * 360,
    duration: 0.65,
    delay: index * 0.018,
    ease: 'back.out(1.2)',
})

/** Rend à l'élément les styles qu'il avait avant la chute. */
export const cleanItem = ({ element, x, y, isLetter }) => {
    delete element.dataset.gravityItem
    if (isLetter) gsap.set(element, { clearProps: 'transform,transformOrigin,display' })
    else if (x || y) gsap.set(element, { x, y, rotation: 0 })
    else gsap.set(element, { clearProps: 'transform' })
}
