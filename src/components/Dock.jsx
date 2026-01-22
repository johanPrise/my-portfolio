import React, {useRef, useCallback} from 'react'
import gsap from "gsap";
import {Tooltip} from "react-tooltip";
import {dockApps} from "#constants/index.js";
import {useGSAP} from "@gsap/react";
import useWindowStore from "#store/window";
import { useTranslation } from 'react-i18next';

const Dock = () => {
    const {openWindow, closeWindow, windows} = useWindowStore();
    const dockRef = useRef(null);
    const iconRefs = useRef({});
    const { t } = useTranslation();

    const bounceIcon = useCallback((iconId) => {
        const icon = iconRefs.current[iconId];
        if (!icon) return;
        
        gsap.timeline()
            .to(icon, { y: -20, duration: 0.15, ease: "power2.out" })
            .to(icon, { y: 0, duration: 0.15, ease: "bounce.out" })
            .to(icon, { y: -12, duration: 0.12, ease: "power2.out" })
            .to(icon, { y: 0, duration: 0.12, ease: "bounce.out" })
            .to(icon, { y: -6, duration: 0.1, ease: "power2.out" })
            .to(icon, { y: 0, duration: 0.1, ease: "bounce.out" });
    }, []);

    useGSAP(() => {
        const dock = dockRef.current;
        if(!dock) return;

        const icons = dock.querySelectorAll(".dock-icon");

        const animateIcons = (mouseX) => {
            const {left} = dock.getBoundingClientRect();

            icons.forEach((icon) => {
                const {left: iconLeft, width} = icon.getBoundingClientRect();
                const center = iconLeft - left + width / 2;
                const distance = Math.abs(mouseX - center);

                const intensity = Math.exp(-(distance ** 2.5) / 20000);

                gsap.to(icon, {
                    scale: 1 + 0.25 * intensity,
                    y: -15 * intensity,
                    duration: 0.2,
                    ease: "power1.out",
                });
            });
        };
        const handleMouseMove = (e) => {
            const {left} = dock.getBoundingClientRect();

            animateIcons(e.clientX - left);
        };

        const resetIcons = () => icons.forEach((icon) => gsap.to(icon, {scale:1, y:0, duration:0.3, ease:"power1.out"}))
        dock.addEventListener("mousemove", handleMouseMove);
        dock.addEventListener("mouseleave", resetIcons);
        return () => {
            dock.removeEventListener("mousemove", handleMouseMove);
            dock.removeEventListener("mouseleave", resetIcons);
        }
    }, []);

    const toggleApp = (app) => {
        if(!app.canOpen) return;

        const window = windows[app.id];
        if (!window) return;

        if(window.isOpen) {
            closeWindow(app.id);
        } else {
            bounceIcon(app.id);
            openWindow(app.id);
        }
    };
    return (
        <section id={"dock"}>
            <div ref={dockRef} className={"dock-container"}>
                {dockApps.map(({id, name, nameKey, icon, canOpen}, index) => {
                    const translatedName = nameKey ? t(nameKey) : name;
                    const isOpen = windows[id]?.isOpen;
                    const isTrash = id === 'trash';
                    return (
                        <React.Fragment key={id}>
                            {isTrash && <div className="dock-separator" />}
                            <div className={"relative flex flex-col items-center justify-center"}>
                                <button 
                                    type={"button"}
                                    ref={(el) => { iconRefs.current[id] = el; }}
                                    className={"dock-icon"}
                                    aria-label={translatedName}
                                    data-tooltip-id={"dock-tooltip"}
                                    data-tooltip-content={translatedName}
                                    data-tooltip-delay-show={150}
                                    disabled={!canOpen}
                                    onClick={() => toggleApp({id, canOpen})}
                                >
                                    <img
                                        src={`/images/${icon}`}
                                        alt={translatedName}
                                        loading={"lazy"}
                                        className={canOpen ? "" : "opacity-60"}
                                    />
                                </button>
                                {isOpen && <span className="dock-indicator" aria-hidden="true" />}
                            </div>
                        </React.Fragment>
                    );
                })}

                <Tooltip id={"dock-tooltip"} place={"top"} className={"tooltip"} />
            </div>
        </section>
    )
}
export default Dock
