import React, { useState, useEffect } from 'react';
import {navIcons, navLinks} from "#constants/index.js";
import useWindowStore from "#store/window.js";
import dayjs from "dayjs";
import { useTranslation, Trans } from 'react-i18next';
import useSpotlightStore from "#store/spotlight.js";

const getShortcut = () => {
    if (navigator.platform.includes('Mac')) return 'Cmd + K';
    return 'Ctrl + K';
};

const Navbar = () => {
    const {openWindow} = useWindowStore();
    const { open: openSpotlight } = useSpotlightStore();
    const [currentTime, setCurrentTime] = useState(dayjs());
    const [showTip, setShowTip] = useState(false);
    const [hoveredIcon, setHoveredIcon] = useState(null);
    const { t, i18n } = useTranslation();

    useEffect(() => {
        // Met à jour l'heure chaque seconde
        const interval = setInterval(() => {
            setCurrentTime(dayjs());
        }, 1000);

        // Cleanup : arrête l'interval quand le composant est démonté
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

    return (
        <nav>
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

            <div>
                <ul>
                    {navIcons.map(({id, img}) => (
                        <li key={id} style={{position: 'relative'}}>
                            {id === 2 || id === 4 ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        console.log('Button clicked, id:', id);
                                        if (id === 2) { 
                                            console.log('Calling openSpotlight');
                                            openSpotlight(); 
                                            setShowTip(false); 
                                        } else {
                                            console.log('Calling handleLanguageSwitch');
                                            handleLanguageSwitch();
                                        }
                                    }}
                                    onMouseEnter={() => { setHoveredIcon(id); setShowTip(true); }}
                                    onMouseLeave={() => { setHoveredIcon(null); setShowTip(false); }}
                                    className="bg-transparent border-none p-1 cursor-pointer"
                                    aria-label={id === 2 ? t('search.ariaLabel', 'Search') : t('navbar.language.ariaLabel', 'Switch language')}
                                >
                                    <img src={img} className="icon-hover pointer-events-none" alt={`icon-${id}`} />
                                </button>
                            ) : (
                                <img src={img} className="icon-hover" alt={`icon-${id}`} />
                            )}
                            {id === 2 && showTip && hoveredIcon === 2 && (
                                <div style={{position:'absolute', top:'2.5rem', left:'50%', transform:'translateX(-50%)', zIndex:1000}} className="bg-black text-white text-xs rounded px-3 py-2 shadow-xl animate-fade-in w-max">
                                    <Trans
                                        i18nKey="search.tooltip"
                                        values={{ shortcut: getShortcut() }}
                                        components={{ b: <b />, br: <br /> }}
                                    />
                                </div>
                            )}
                             {id === 4 && showTip && hoveredIcon === 4 && (
                                <div style={{position:'absolute', top:'2.5rem', left:'50%', transform:'translateX(-50%)', zIndex:1000}} className="bg-black text-white text-xs rounded px-3 py-2 shadow-xl animate-fade-in w-max">
                                    {t('navbar.language.tooltip')}
                                </div>
                            )}
                        </li>
                    ))}
                </ul>

                <time>{currentTime.format("ddd MMM D h:mm A")}</time>
            </div>
        </nav>
    )
}
export default Navbar
