import React, { useState, useEffect } from 'react';
import {navIcons, navLinks} from "#constants/index.js";
import useWindowStore from "#store/window.js";
import dayjs from "dayjs";

const getShortcut = () => {
    if (navigator.platform.includes('Mac')) return 'Cmd + K';
    return 'Ctrl + K';
};

const Navbar = ({ onSearchClick }) => {
    const {openWindow} = useWindowStore();
    const [currentTime, setCurrentTime] = useState(dayjs());
    const [showTip, setShowTip] = useState(false);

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

    return (
        <nav>
            <div>
                <img src={"/images/logo.svg"} alt="logo" />
                <p className={"font-bold"}>Johan's Portfolio</p>

                <ul>
                    {
                        navLinks.map(({id, name, href, type}) => (
                          <li key={id} onClick={() => openWindow(type)}>
                              <a href={href}>{name}</a>
                          </li>
                        ))
                    }
                </ul>
            </div>

            <div>
                <ul>
                    {navIcons.map(({id, img}) => (
                        <li key={id} style={{position: 'relative'}}>
                            <img
                                src={img}
                                className={"icon-hover"}
                                alt={`icon-${id}`}
                                onClick={id === 2 ? () => { onSearchClick(); setShowTip(false); } : undefined}
                                style={id === 2 ? { cursor: 'pointer' } : {}}
                                onMouseEnter={id === 2 ? () => setShowTip(true) : undefined}
                                onMouseLeave={id === 2 ? () => setShowTip(false) : undefined}
                            />
                            {id === 2 && showTip && (
                                <div style={{position:'absolute', top:'2.5rem', left:'50%', transform:'translateX(-50%)', zIndex:1000}} className="bg-black text-white text-xs rounded px-3 py-2 shadow-xl animate-fade-in">
                                    Recherche rapide : cliquez ici<br/>ou tapez <b>{getShortcut()}</b>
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
