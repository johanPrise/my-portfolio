import { useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { searchItems } from '#spotlight/searchItems.js'
import useSpotlightItems from '#spotlight/useSpotlightItems.js'

/** Le panneau, monté seulement quand Spotlight est ouvert. */
const SpotlightPanel = ({ onClose }) => {
    const { t } = useTranslation()
    const { apps, items } = useSpotlightItems()
    const [query, setQuery] = useState('')
    const [activeIndex, setActiveIndex] = useState(0)
    const input = useRef(null)
    const list = useRef(null)

    useEffect(() => {
        const previous = document.activeElement
        input.current.focus()
        return () => previous?.isConnected && previous.focus({ preventScroll: true })
    }, [])

    useEffect(() => {
        list.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' })
    }, [activeIndex])

    const hasQuery = Boolean(query.trim())
    const results = searchItems(items, query)

    // Ferme d'abord : le focus revient à sa place avant que la fenêtre ne prenne le sien
    const choose = (item) => {
        onClose()
        item.open()
    }

    const onKeyDown = (event) => {
        if (event.key === 'Enter' && results[activeIndex]) choose(results[activeIndex])
        if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && results.length) {
            event.preventDefault()
            const step = event.key === 'ArrowDown' ? 1 : -1
            setActiveIndex((index) => (index + step + results.length) % results.length)
        }
    }

    return (
        <div className="spotlight-layer" onPointerDown={(event) => event.target === event.currentTarget && onClose()}>
            <div className="spotlight glass-dark" role="dialog" aria-modal="true" aria-label={t('search.label')}>
                <div className="spotlight-field">
                    <Search aria-hidden="true" />
                    <input
                        ref={input}
                        value={query}
                        onChange={(event) => {
                            setQuery(event.target.value)
                            setActiveIndex(0)
                        }}
                        onKeyDown={onKeyDown}
                        placeholder={t('search.placeholder')}
                        aria-label={t('search.placeholder')}
                        role="combobox"
                        aria-expanded={results.length > 0}
                        aria-controls="spotlight-results"
                        aria-activedescendant={results.length ? `spotlight-${activeIndex}` : undefined}
                        autoComplete="off"
                        spellCheck={false}
                    />
                    <button type="button" onClick={onClose}>esc</button>
                </div>

                {!hasQuery && (
                    <div className="spotlight-apps">
                        {apps.map((item) => (
                            <button type="button" key={item.id} onClick={() => choose(item)}>
                                <img src={item.icon} alt="" />
                                {item.name}
                            </button>
                        ))}
                    </div>
                )}

                {results.length > 0 && (
                    <ul id="spotlight-results" className="spotlight-results" role="listbox" ref={list}>
                        {results.map((item, index) => (
                            <li
                                key={item.id}
                                id={`spotlight-${index}`}
                                role="option"
                                aria-selected={index === activeIndex}
                                onPointerMove={() => setActiveIndex(index)}
                                onClick={() => choose(item)}
                            >
                                <span className={item.color ? 'spotlight-logo' : undefined} style={{ backgroundColor: item.color }}>
                                    <img src={item.icon} alt="" />
                                </span>
                                <strong>{item.name}</strong>
                                <small>{item.detail}</small>
                            </li>
                        ))}
                    </ul>
                )}

                {hasQuery && results.length === 0 && <p role="status">{t('search.noResults')}</p>}
            </div>
        </div>
    )
}

export default SpotlightPanel
