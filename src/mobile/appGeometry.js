// Arrondi d'une icône iOS, en part de sa largeur
const ICON_RADIUS = 0.235
const WIDGET_RADIUS = 24

/** Élément d'où sort une app : son icône, sinon le widget touché. Donne { element, rect, radius }. */
export const measureOrigin = (element) => {
    const icon = element.querySelector('.mobile-app-icon')
    const target = icon ?? element.closest('.mobile-widget') ?? element
    const rect = target.getBoundingClientRect()
    return { element: target, rect, radius: icon ? rect.width * ICON_RADIUS : WIDGET_RADIUS }
}

/** Position et découpe de la fenêtre quand elle est réduite à la taille de son élément d'origine. */
export const getCollapsedBox = (root, { rect, radius }) => {
    const screen = root.getBoundingClientRect()
    const scale = rect.width / screen.width
    const hidden = Math.max(0, screen.height - rect.height / scale)

    return {
        x: rect.left - screen.left,
        y: rect.top - screen.top,
        scale,
        clipPath: `inset(0px 0px ${hidden}px 0px round ${radius / scale}px)`,
    }
}
