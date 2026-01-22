import React from 'react'
import {WindowControls} from "#components/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {Search} from "lucide-react";
import {locations} from "#constants/index.js";
import {useGSAP} from "@gsap/react";
import useLocationStore from "#store/location.js";
import clsx from "clsx";
import useWindowStore from "#store/window.js";
import { useTranslation } from 'react-i18next';

const Finder = () => {
    const {openWindow} = useWindowStore()
    const {activeLocation, setActiveLocation} = useLocationStore();
    const { t } = useTranslation();

    const openItem = (item) => {
        if(item.fileType === "pdf") return openWindow("resume");
        if(item.fileType === "txt") return openWindow("txtfile", item);
        if(item.fileType === "img") return openWindow("imgfile", item);
        if(item.kind === "folder") return setActiveLocation(item);
        if(['fig', 'url'].includes(item.fileType) && item.href)
            return window.open(item.href, "_blank");
    }
    const renderList = (name, items) => (

        <div>
            <h3>{t(`finder.${name.toLowerCase()}`, { defaultValue: name })}</h3>

            <ul>

            {items.map((item) => (
            <li
                key={item.id}
                onClick={() => {
                    console.log("Clicked:", item.name, item);
                    setActiveLocation(item);
                }}
                className={clsx(
                    item.id === activeLocation.id ? "active" : "not-active",
                )}
            >
                <img src={item.icon} className={"w-4"} alt={item.name} />
                <p className={"text-sm font-medium truncate"}>{item.nameKey ? t(item.nameKey) : item.name}</p>
            </li>

    ))}
            </ul>

        </div>
                )
    return (
        <div className={"flex flex-col h-full"}>
        <div id={"window-header"}>
            <WindowControls target={"finder"}/>
            <Search className={"icon"} />
        </div>

            <div className={"bg-white flex flex-1 overflow-hidden"}>
                <div className={"sidebar"}>
                            {renderList("Favorites",Object.values(locations))}
                            {renderList("Work",locations.work.children)}
                </div>

                <ul className={"content"}>
                    {activeLocation?.children.map((item) =>(
                        <li key={item.id} className={item.position} onClick={() => openItem(item)}>
                            <img src={item.icon} alt={item.name} />
                            <p>{item.name}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const FinderWindow = WindowWrapper(Finder, "finder");
export default FinderWindow;
