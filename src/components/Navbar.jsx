import React, { useState, useEffect } from 'react';
import {navIcons, navLinks} from "#constants/index.js";
import useWindowStore from "#store/window.js";
import dayjs from "dayjs";

const Navbar = () => {
    const {openWindow} = useWindowStore();
    const [currentTime, setCurrentTime] = useState(dayjs());

    useEffect(() => {
        // Met à jour l'heure chaque seconde
        const interval = setInterval(() => {
            setCurrentTime(dayjs());
        }, 1000);

        // Cleanup : arrête l'interval quand le composant est démonté
        return () => clearInterval(interval);
    }, []);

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
                        <li key={id}>
                            <img src={img} className={"icon-hover"} alt={`icon-${id}`} />
                        </li>
                    ))}
                </ul>

                <time>{currentTime.format("ddd MMM D h:mm A")}</time>
            </div>
        </nav>
    )
}
export default Navbar
