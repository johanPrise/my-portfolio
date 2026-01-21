import React, {useRef} from 'react'
import useWindowStore from "#store/window.js";
import {useGSAP} from "@gsap/react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

// Enregistrer le plugin Draggable
gsap.registerPlugin(Draggable);

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { focusWindow, windows } = useWindowStore();
        const windowState = windows[windowKey];
        const ref = useRef(null);

        // Guard against undefined window state - doit être avant les hooks
        const isOpen = windowState?.isOpen ?? false;
        const zIndex = windowState?.zIndex ?? 0;

        useGSAP(() => {
            const el = ref.current;
            if(!el || !isOpen) return;

            gsap.fromTo(
                el,
                {scale: 0.8, opacity: 0, y: 40},
                {scale: 1, opacity: 1, y: 0, duration: 0.3, ease: "power3.out"});
        }, [isOpen]);

        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen) return;

            const draggableInstance = Draggable.create(el, {
                type: "x,y",
                onPress: () => focusWindow(windowKey),
            })[0];

            // Cleanup quand le composant est démonté
            return () => {
                draggableInstance.kill();
            };
        }, [isOpen, focusWindow]);

        const handleFocus = () => {
            focusWindow(windowKey);
        };

        // Early return when window is closed
        if (!windowState || !isOpen) return null;

        return (
            <dialog
                id={windowKey}
                ref={ref}
                open={isOpen}
                style={{ zIndex }}
                className="absolute"
                onFocus={handleFocus}
            >
                <Component {...props} />
            </dialog>
        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`
    return Wrapped;
}
export default WindowWrapper
