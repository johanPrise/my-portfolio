import React, { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Search } from 'lucide-react';
import clsx from 'clsx';
import { locations } from '#constants/index.js';
import gsap from 'gsap';
import { useTranslation } from 'react-i18next';

// Récupère tous les éléments "recherchables" (projets, about, etc.)
function flattenLocations() {
  const results = [];
  const walk = (items, parent = null) => {
    if (!items) return;
    items.forEach(item => {
      if (item.name) {
        results.push({
          id: item.id,
          name: item.name,
          nameKey: item.nameKey, // Added nameKey
          type: item.kind || parent?.type || '',
          icon: item.icon,
          parent: parent?.name || null,
          parentKey: parent?.nameKey || null, // Added parentKey
          fileType: item.fileType,
          imageUrl: item.imageUrl,
          href: item.href,
          description: item.description,
          descriptionKey: item.descriptionKey,
        });
      }
      if (item.children) walk(item.children, item);
    });
  };
  Object.values(locations).forEach(loc => walk(loc.children, loc));
  return results;
}

const allItems = flattenLocations();


const SpotlightSearch = forwardRef(({ onSelect }, ref) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef();
  const boxRef = useRef();
  const listRef = useRef();
  const { t } = useTranslation();

  // Animation d'ouverture/fermeture
  useEffect(() => {
    if (open) {
      gsap.fromTo(
        boxRef.current,
        { scale: 0.92, opacity: 0, filter: 'blur(8px)' },
        { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.32, ease: 'power3.out' }
      );
      setTimeout(() => inputRef.current?.focus(), 180);
    } else {
      if (boxRef.current) {
        gsap.to(boxRef.current, { scale: 0.92, opacity: 0, filter: 'blur(8px)', duration: 0.22, ease: 'power2.in' });
      }
    }
  }, [open]);

  // Animation sur les résultats
  useEffect(() => {
    if (results.length && listRef.current) {
      gsap.fromTo(
        listRef.current.children,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.04, duration: 0.22, ease: 'power2.out', overwrite: 'auto' }
      );
    }
  }, [results]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    setResults(
      allItems.filter(item => {
        // Resolve description from key or direct value
        let desc = [];
        if (item.descriptionKey) {
            const translated = t(item.descriptionKey, { returnObjects: true });
            if (Array.isArray(translated)) desc = translated;
            else if (typeof translated === 'string') desc = [translated];
        } else if (item.description) {
            desc = item.description;
        }

        // Resolve name
        const name = item.nameKey ? t(item.nameKey) : item.name;
        // Resolve parent name
        const parentName = item.parentKey ? t(item.parentKey) : item.parent;

        return (
            name.toLowerCase().includes(q) ||
            (parentName && parentName.toLowerCase().includes(q)) ||
            (desc.join(' ').toLowerCase().includes(q))
        );
      }).slice(0, 8)
    );
  }, [query, t]);

  // Ouvre Spotlight avec Cmd+K
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(o => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleSelect = (item) => {
    setOpen(false);
    setQuery('');
    setResults([]);
    if (onSelect) onSelect(item);
  };

  useImperativeHandle(ref, () => ({
    open: () => setOpen(true),
    close: () => setOpen(false),
  }));

  return (
    <>
      {/* Overlay */}
      {open && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9999] transition-opacity" onClick={() => setOpen(false)} />}
      {/* Spotlight */}
      <div
        className={clsx(
          'fixed left-1/2 top-32 z-[9999] w-full max-w-xl -translate-x-1/2',
          open ? '' : 'pointer-events-none opacity-0',
        )}
        style={{ transition: 'opacity 0.2s' }}
      >
        <div
          ref={boxRef}
          className="bg-white/70 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/30 dark:border-neutral-700/60 shadow-2xl rounded-2xl p-5 flex flex-col gap-3 glassy-spotlight"
          style={{ boxShadow: '0 8px 40px 0 rgba(0,0,0,0.18)' }}
        >
          <div className="flex items-center gap-2 border-b border-white/20 dark:border-neutral-700/40 pb-3">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              ref={inputRef}
              className="flex-1 outline-none text-lg bg-transparent placeholder-gray-400 focus:placeholder-transparent focus:ring-2 focus:ring-blue-400/60 rounded transition-all"
              placeholder={t('search.placeholder')}
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && results[0]) handleSelect(results[0]);
              }}
              style={{ transition: 'box-shadow 0.2s' }}
            />
            <kbd className="text-xs bg-gray-100 px-2 py-1 rounded border border-gray-200">esc</kbd>
          </div>
          <ul ref={listRef} className="max-h-72 overflow-y-auto divide-y divide-white/10 dark:divide-neutral-700/40">
            {results.length === 0 && query && (
              <li className="text-gray-400 py-3 text-center">{t('search.noResults')}</li>
            )}
            {results.map(item => (
              <li
                key={item.id}
                className="flex items-center gap-3 py-2 px-2 hover:bg-blue-100/60 dark:hover:bg-blue-900/30 rounded-lg cursor-pointer transition-all group"
                onClick={() => handleSelect(item)}
                style={{ filter: 'blur(0)', transition: 'background 0.18s, filter 0.18s' }}
              >
                <img src={item.icon} alt="icon" className="w-7 h-7 rounded-lg shadow group-hover:scale-110 group-hover:rotate-3 transition-transform" />
                <div>
                  <div className="font-semibold text-base text-gray-900 dark:text-white drop-shadow-sm">{item.nameKey ? t(item.nameKey) : item.name}</div>
                  {item.parent && <div className="text-xs text-gray-500 dark:text-gray-400">{item.parentKey ? t(item.parentKey) : item.parent}</div>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
});

export default SpotlightSearch;
