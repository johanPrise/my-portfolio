import gsap from 'gsap'

const STRIPS = 24
const DURATION = 0.62
// Étapes de l'animation, de 0 (fenêtre) à 1 (dock)
const BEND_END = 0.5
const SLIDE_START = 0.22
const FADE_START = 0.9
// Léger recouvrement, pour ne pas voir de lignes entre les bandes
const OVERLAP = 0.6

const clamp = gsap.utils.clamp(0, 1)
const mix = (from, to, amount) => from + (to - from) * amount
const smooth = (value) => value * value * (3 - 2 * value)
const easeBend = gsap.parseEase('power2.inOut')
const easeSlide = gsap.parseEase('power1.inOut')

// Déforme une bande en trapèze : les bords de la fenêtre restent lisses d'une bande à l'autre
const toTrapezoid = (upper, lower, width, height) => {
    const ratio = upper.width / lower.width
    const bottom = lower.y + OVERLAP
    return `matrix3d(${[
        upper.width / width, 0, 0, 0,
        (lower.x * ratio - upper.x) / height, (bottom * ratio - upper.y) / height, 0, (ratio - 1) / height,
        0, 0, 1, 0,
        upper.x, upper.y, 0, 1,
    ].map((value) => value.toFixed(8)).join(',')})`
}

// Un clone de canvas est vide : les pages du PDF deviennent des images
const toImage = (canvas, copy) => {
    const image = new Image()
    image.src = canvas.toDataURL('image/jpeg', 0.8)
    image.className = copy.className
    image.style.cssText = `${copy.style.cssText};width:${canvas.clientWidth}px;height:${canvas.clientHeight}px`
    return image
}

const createTemplate = async (element) => {
    const template = element.cloneNode(true)
    const canvases = [...element.querySelectorAll('canvas')]
    const images = [...template.querySelectorAll('canvas')].map((copy, index) => {
        const image = toImage(canvases[index], copy)
        copy.replaceWith(image)
        return image.decode()
    })
    template.querySelectorAll('.textLayer, .annotationLayer').forEach((layer) => layer.remove())
    await Promise.all(images)
    return template
}

// Chaque bande contient une copie de la fenêtre, décalée pour n'en montrer qu'une tranche
const createStrip = (template, rect, stripHeight, index) => {
    const strip = document.createElement('div')
    strip.style.cssText = `width:${rect.width}px;height:${stripHeight}px`
    const copy = template.cloneNode(true)
    copy.style.cssText = `position:absolute;left:0;top:${-index * stripHeight}px;width:${rect.width}px;height:${rect.height}px;max-width:none;max-height:none;transform:none;visibility:visible;clip-path:none;box-shadow:none;opacity:1`
    strip.append(copy)
    return strip
}

const createStage = (strips) => {
    const stage = document.createElement('div')
    stage.className = 'genie-stage'
    stage.setAttribute('aria-hidden', 'true')
    stage.inert = true
    stage.append(...strips)
    return stage
}

// Un clone repart en haut : on remet la position de défilement
const copyScroll = (element, strips) => {
    [...element.querySelectorAll('*')].forEach((source, index) => {
        if (!source.scrollTop || source.closest('.textLayer')) return
        strips.forEach((strip) => {
            const copy = strip.firstChild.querySelectorAll('*')[index]
            if (copy) copy.scrollTop = source.scrollTop
        })
    })
}

/** Cache la fenêtre. clip-path en plus : les éléments avec une transition CSS resteraient visibles un instant. */
export const hideWindow = (element, hidden) => {
    element.style.visibility = hidden ? 'hidden' : ''
    element.style.clipPath = hidden ? 'inset(50%)' : ''
}

/**
 * Effet génie : la fenêtre est découpée en bandes horizontales, qui se resserrent
 * vers l'icône du dock puis glissent dedans. `play(1)` réduit, `play(0)` restaure ;
 * on peut changer de sens en plein mouvement.
 */
export const createGenie = (element, target, startsMinimized) => {
    const state = { progress: startsMinimized ? 1 : 0 }
    const rect = element.getBoundingClientRect()
    const stripHeight = rect.height / STRIPS
    let strips = []
    let stage = null
    let destroyed = false

    const render = () => {
        const bend = easeBend(clamp(state.progress / BEND_END))
        const slide = easeSlide(clamp((state.progress - SLIDE_START) / (1 - SLIDE_START)))
        const end = target.top + target.height / 2
        const travel = Math.max(1, end - rect.top)
        const top = mix(rect.top, end, slide)
        const bottom = mix(rect.bottom, end, bend)

        // Bord gauche et largeur de la fenêtre déformée, à une hauteur donnée
        const edgeAt = (y) => {
            const pull = bend * smooth(clamp((y - rect.top) / travel))
            return { x: mix(rect.left, target.left, pull), width: mix(rect.width, target.width, pull), y }
        }

        strips.forEach((strip, index) => {
            const upper = edgeAt(mix(top, bottom, index / STRIPS))
            const lower = edgeAt(mix(top, bottom, (index + 1) / STRIPS))
            strip.style.transform = toTrapezoid(upper, lower, rect.width, stripHeight)
        })
        stage.style.opacity = 1 - clamp((state.progress - FADE_START) / (1 - FADE_START))
    }

    const destroy = () => {
        destroyed = true
        gsap.killTweensOf(state)
        stage?.remove()
    }

    const ready = createTemplate(element).then((template) => {
        if (destroyed) return
        strips = Array.from({ length: STRIPS }, (_, index) => createStrip(template, rect, stripHeight, index))
        stage = createStage(strips)
        document.body.append(stage)
        copyScroll(element, strips)
        render()
        hideWindow(element, true)
    })

    const play = async (progress, onComplete) => {
        const finish = () => {
            destroy()
            onComplete()
        }
        try {
            await ready
        } catch (error) {
            // Sans copie de la fenêtre, pas d'effet : elle doit quand même se réduire ou revenir
            console.error('Effet génie impossible', error)
            if (!destroyed) finish()
            return
        }
        if (destroyed) return
        gsap.to(state, {
            progress,
            duration: DURATION * Math.abs(progress - state.progress),
            ease: 'none',
            overwrite: true,
            onUpdate: render,
            onComplete: finish,
        })
    }

    return { destroy, play }
}
