import React from 'react'
import clsx from "clsx";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {locations} from "#constants/index.js";
import { Draggable } from "gsap/all";
import useWindowStore from "#store/window.js";
import useLocationStore from "#store/location.js";

gsap.registerPlugin(Draggable);

const projects = locations.work?.children ?? [];
const Home = () => {
    const {setActiveLocation} = useLocationStore();
    const {openWindow} = useWindowStore();

    const handleOpenProjectFinder = (project) => {
        setActiveLocation(project);
        openWindow("finder");
    }
    useGSAP(() => {
        Draggable.create(".folder");


    }, []);
    return (
        <section id={"home"}>
            <ul>
                {projects.map((project) => (
                    <li
                        key={project.id}
                        className={clsx("group folder", project.windowPosition)}
                        onDoubleClick={() => handleOpenProjectFinder(project)}
                    >
                        <img src={"/images/folder.png"} alt={project.name} />
                        <p>{project.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}
export default Home
