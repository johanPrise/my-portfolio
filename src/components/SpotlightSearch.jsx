import React, { useState, useRef, useEffect, forwardRef, useImperativeHandle, useCallback } from 'react';
import { Search, Clock, Folder, FileText, Image, Terminal, Mail, Globe } from 'lucide-react';
import clsx from 'clsx';
import { locations } from '#constants/index.js';
import gsap from 'gsap';
import { useTranslation } from 'react-i18next';

const RECENT_SEARCHES_KEY = 'spotlight_recent';
const MAX_RECENT = 5;

function flattenLocations() {
  const results = [];
  const walk = (items, parent = null) => {
    if (!items) return;
    items.forEach(item => {
      if (item.name) {
        results.push({
          id: item.id,
          name: item.name,
          nameKey: item.nameKey,
          type: item.kind || parent?.type || '',
          icon: item.icon,
          parent: parent?.name || null,
          parentKey: parent?.nameKey || null,
          fileType: item.fileType,
          imageUrl: item.imageUrl,
          href: item.href,
          description: item.description,
          descriptionKey: item.descriptionKey,
          category: getCategoryFromType(item.kind || item.fileType || parent?.type),
        });
      }
      if (item.children) walk(item.children, item);
    });
  };
  Object.values(locations).forEach(loc => walk(loc.children, loc));
  return results;
}

function getCategoryFromType(type) {
  if (!type) return 'other';
  if (['folder', 'work', 'about'].includes(type)) return 'folders';
  if (['img', 'photos'].includes(type)) return 'images';
  if (['txt', 'pdf'].includes(type)) return 'documents';
  if (['terminal'].includes(type)) return 'apps';
  if (['contact'].includes(type)) return 'contact';
  return 'other';
}

const categoryIcons = {
  folders: Folder,
  images: Image,
  documents: FileText,
  apps: Terminal,
  contact: Mail,
  other: Globe,
};

const categoryLabels = {
  folders: 'search.categories.folders',
  images: 'search.categories.images',
  documents: 'search.categories.documents',
  apps: 'search.categories.apps',
  contact: 'search.categories.contact',
  other: 'search.categories.other',
};

const allItems = flattenLocations();

const SpotlightSearch = forwardRef(({ onSelect }, ref) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState([]);
  const inputRef = useRef();
  const boxRef = useRef();
  const listRef = useRef();
  const { t } = useTranslation();

  useEffect(() => {
    const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (stored) {
      try {
        setRecentSearches(JSON.parse(stored));
      } catch (e) {}
    }
  }, []);

  const addToRecent = useCallback((item) => {
    setRecentSearches(prev => {
      const filtered = prev.filter(r => r.id !== item.id);
      const updated = [item, ...filtered].slice(0, MAX_RECENT);
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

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

  useEffect(() => {
    if (results.length && listRef.current) {
      gsap.fromTo(
        listRef.current.querySelectorAll('.spotlight-item'),
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.03, duration: 0.2, ease: 'power2.out', overwrite: 'auto' }
      );
    }
  }, [results]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }
    const q = query.toLowerCase();
    const filtered = allItems.filter(item => {
      let desc = [];
      if (item.descriptionKey) {
        const translated = t(item.descriptionKey, { returnObjects: true });
        if (Array.isArray(translated)) desc = translated;
        else if (typeof translated === 'string') desc = [translated];
      } else if (item.description) {
        desc = item.description;
      }
      const name = item.nameKey ? t(item.nameKey) : item.name;
      const parentName = item.parentKey ? t(item.parentKey) : item.parent;
      return (
        name.toLowerCase().includes(q) ||
        (parentName && parentName.toLowerCase().includes(q)) ||
        (desc.join(' ').toLowerCase().includes(q))
      );
    }).slice(0, 10);
    setResults(filtered);
    setSelectedIndex(0);
  }, [query, t]);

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

  const handleKeyDown = (e) => {
    const items = results.length > 0 ? results : (query === '' ? recentSearches : []);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + items.length) % items.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[selectedIndex]) handleSelect(items[selectedIndex]);
    }
  };

  const handleSelect = (item) => {
    addToRecent(item);
    setOpen(false);
    setQuery('');
    setResults([]);
    setSelectedIndex(0);
    if (onSelect) onSelect(item);
  };

  useImperativeHandle(ref, () => ({
    open: () => setOpen(true),
    close: () => setOpen(false),
  }));

  const groupedResults = results.reduce((acc, item) => {
    const cat = item.category || 'other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  const showRecent = query === '' && recentSearches.length > 0;
  const displayItems = results.length > 0 ? results : (showRecent ? recentSearches : []);

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9999] transition-opacity" onClick={() => setOpen(false)} />}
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
              className="flex-1 outline-none text-lg bg-transparent placeholder-gray-400 dark:text-white focus:placeholder-transparent focus:ring-2 focus:ring-blue-400/60 rounded transition-all"
              placeholder={t('search.placeholder')}
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              style={{ transition: 'box-shadow 0.2s' }}
            />
            <kbd className="text-xs bg-gray-100 dark:bg-gray-800 dark:text-gray-300 px-2 py-1 rounded border border-gray-200 dark:border-gray-700">esc</kbd>
          </div>

          <div ref={listRef} className="max-h-80 overflow-y-auto">
            {showRecent && (
              <div className="mb-2">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2 px-2">
                  <Clock className="w-3 h-3" />
                  <span>{t('search.recent', 'Recent')}</span>
                </div>
                {recentSearches.map((item, idx) => (
                  <div
                    key={`recent-${item.id}`}
                    className={clsx(
                      'spotlight-item flex items-center gap-3 py-2 px-2 rounded-lg cursor-pointer transition-all group',
                      selectedIndex === idx ? 'bg-blue-100/80 dark:bg-blue-900/50' : 'hover:bg-blue-100/60 dark:hover:bg-blue-900/30'
                    )}
                    onClick={() => handleSelect(item)}
                  >
                    <img src={item.icon} alt="icon" className="w-7 h-7 rounded-lg shadow group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="font-semibold text-base text-gray-900 dark:text-white">{item.nameKey ? t(item.nameKey) : item.name}</div>
                      {item.parent && <div className="text-xs text-gray-500 dark:text-gray-400">{item.parentKey ? t(item.parentKey) : item.parent}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {results.length === 0 && query && (
              <div className="text-gray-400 py-3 text-center">{t('search.noResults')}</div>
            )}

            {results.length > 0 && Object.entries(groupedResults).map(([category, items]) => {
              const IconComponent = categoryIcons[category] || Globe;
              return (
                <div key={category} className="mb-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-1 px-2 uppercase tracking-wider">
                    <IconComponent className="w-3 h-3" />
                    <span>{t(categoryLabels[category], category)}</span>
                  </div>
                  {items.map((item) => {
                    const globalIdx = results.findIndex(r => r.id === item.id);
                    return (
                      <div
                        key={item.id}
                        className={clsx(
                          'spotlight-item flex items-center gap-3 py-2 px-2 rounded-lg cursor-pointer transition-all group',
                          selectedIndex === globalIdx ? 'bg-blue-100/80 dark:bg-blue-900/50' : 'hover:bg-blue-100/60 dark:hover:bg-blue-900/30'
                        )}
                        onClick={() => handleSelect(item)}
                      >
                        <img src={item.icon} alt="icon" className="w-7 h-7 rounded-lg shadow group-hover:scale-110 group-hover:rotate-3 transition-transform" />
                        <div className="flex-1">
                          <div className="font-semibold text-base text-gray-900 dark:text-white">{item.nameKey ? t(item.nameKey) : item.name}</div>
                          {item.parent && <div className="text-xs text-gray-500 dark:text-gray-400">{item.parentKey ? t(item.parentKey) : item.parent}</div>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500 pt-2 border-t border-white/20 dark:border-neutral-700/40">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[10px]">↑</kbd><kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[10px]">↓</kbd> {t('search.navigate', 'navigate')}</span>
              <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[10px]">↵</kbd> {t('search.open', 'open')}</span>
            </div>
            <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[10px]">esc</kbd> {t('search.close', 'close')}</span>
          </div>
        </div>
      </div>
    </>
  );
});

export default SpotlightSearch;
