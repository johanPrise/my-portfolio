import React, { useState, useEffect } from 'react';
import {navIcons, navLinks} from "#constants/index.js";
import useWindowStore from "#store/window.js";
import dayjs from "dayjs";
import { useTranslation, Trans } from 'react-i18next';
import useTheme from "#hooks/useTheme.js";
import { Menu, X } from 'lucide-react';

const getShortcut = () => {
    if (navigator.platform.includes('Mac')) return 'Cmd + K';
    return 'Ctrl + K';
};

const Navbar = ({ onSearchClick }) => {
    const {openWindow} = useWindowStore();
    const [currentTime, setCurrentTime] = useState(dayjs());
    const [showTip, setShowTip] = useState(false);
    const [hoveredIcon, setHoveredIcon] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { t, i18n } = useTranslation();
    const { isDark, toggleTheme } = useTheme();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(dayjs());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setShowTip(false), 4000);
        if (showTip) return () => clearTimeout(timer);
    }, [showTip]);

    const handleLanguageSwitch = () => {
        const newLang = i18n.language === 'fr' ? 'en' : 'fr';
        i18n.changeLanguage(newLang);
    };

    const getIconHandler = (id) => {
        switch(id) {
            case 2: return () => { onSearchClick(); setShowTip(false); setMobileMenuOpen(false); };
            case 3: return handleLanguageSwitch;
            case 4: return toggleTheme;
            default: return undefined;
        }
    };

    const getIconAriaLabel = (id) => {
        switch(id) {
            case 2: return t('search.ariaLabel', 'Search');
            case 3: return t('navbar.language.ariaLabel', 'Switch language');
            case 4: return isDark ? t('navbar.theme.light', 'Switch to light mode') : t('navbar.theme.dark', 'Switch to dark mode');
            default: return '';
        }
    };

    const getTooltipContent = (id) => {
        switch(id) {
            case 2: return (
                <Trans
                    i18nKey="search.tooltip"
                    values={{ shortcut: getShortcut() }}
                    components={{ b: <b />, br: <br /> }}
                />
            );
            case 3: return t('navbar.language.tooltip', `${i18n.language === 'fr' ? 'English' : 'Français'}`);
            case 4: return isDark ? t('navbar.theme.lightTooltip', 'Light mode') : t('navbar.theme.darkTooltip', 'Dark mode');
            default: return null;
        }
    };

    const isClickable = (id) => [2, 3, 4].includes(id);

    const handleMobileNavClick = (type) => {
        openWindow(type);
        setMobileMenuOpen(false);
    };

    return (
        <>
            <nav className={isDark ? 'dark-nav' : ''}>
                <div>
                    <img src={"/images/logo.svg"} alt="logo" />
                    <p className={"font-bold"}>{t('navbar.title')}</p>

                    <ul>
                        {
                            navLinks.map(({id, name, href, type}) => (
                              <li key={id} onClick={() => openWindow(type)}>
                                  <a href={href}>{t(`navbar.${name.toLowerCase()}`, { defaultValue: name })}</a>
                              </li>
                            ))
                        }
                    </ul>
                </div>

                <div className="flex items-center gap-3">
                    <button 
                        type="button"
                        className="sm:hidden p-1 rounded hover:bg-gray-200/50 transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>

                    <ul className="hidden sm:flex">
                        {navIcons.map(({id, img}) => (
                            <li key={id} style={{position: 'relative'}}>
                                {isClickable(id) ? (
                                    <button
                                        type="button"
                                        onClick={getIconHandler(id)}
                                        onMouseEnter={() => { setHoveredIcon(id); setShowTip(true); }}
                                        onMouseLeave={() => { setHoveredIcon(null); setShowTip(false); }}
                                        className="bg-transparent border-none p-0 cursor-pointer"
                                        aria-label={getIconAriaLabel(id)}
                                    >
                                        <img src={img} className="icon-hover" alt={`icon-${id}`} />
                                    </button>
                                ) : (
                                    <img src={img} className="icon-hover" alt={`icon-${id}`} />
                                )}
                                {showTip && hoveredIcon === id && isClickable(id) && (
                                    <div style={{position:'absolute', top:'2.5rem', left:'50%', transform:'translateX(-50%)', zIndex:1000}} className="bg-black text-white text-xs rounded px-3 py-2 shadow-xl animate-fade-in w-max">
                                        {getTooltipContent(id)}
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>

                    <time className="hidden sm:block">{currentTime.format("ddd MMM D h:mm A")}</time>
                </div>
            </nav>

            {mobileMenuOpen && (
                <div className="mobile-menu sm:hidden">
                    <div className="mobile-menu-content">
                        <div className="mobile-menu-section">
                            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t('navbar.navigation', 'Navigation')}</h3>
                            <ul className="space-y-1">
                                {navLinks.map(({id, name, type}) => (
                                    <li key={id}>
                                        <button 
                                            type="button"
                                            onClick={() => handleMobileNavClick(type)}
                                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/20 transition-colors text-white"
                                        >
                                            {t(`navbar.${name.toLowerCase()}`, { defaultValue: name })}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mobile-menu-section mt-4">
                            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t('navbar.actions', 'Actions')}</h3>
                            <div className="flex gap-2">
                                <button 
                                    type="button"
                                    onClick={() => { onSearchClick(); setMobileMenuOpen(false); }}
                                    className="flex-1 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white text-sm"
                                >
                                    {t('search.ariaLabel', 'Search')}
                                </button>
                                <button 
                                    type="button"
                                    onClick={handleLanguageSwitch}
                                    className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white text-sm"
                                >
                                    {i18n.language === 'fr' ? 'EN' : 'FR'}
                                </button>
                                <button 
                                    type="button"
                                    onClick={toggleTheme}
                                    className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white text-sm"
                                >
                                    {isDark ? '☀️' : '🌙'}
                                </button>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-white/10">
                            <time className="text-sm text-gray-400">{currentTime.format("ddd MMM D h:mm A")}</time>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
export default Navbar
