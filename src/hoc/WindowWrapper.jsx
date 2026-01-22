import React, {useRef, useMemo} from 'react'
import useWindowStore from "#store/window.js";
import {useGSAP} from "@gsap/react";
import { gsap } from "gsap";
import { Draggable } from "gsap/all";

gsap.registerPlugin(Draggable);

const WindowWrapper = (Component, windowKey, options = {}) => {
    const { resizable = false } = options;
    
    const Wrapped = (props) => {
        const { focusWindow, windows, closeWindow } = useWindowStore();
        const windowState = windows[windowKey];
        const ref = useRef(null);
        const prevIsOpen = useRef(false);

        const isOpen = windowState?.isOpen ?? false;
        const zIndex = windowState?.zIndex ?? 0;

        const isFocused = useMemo(() => {
            const allZIndexes = Object.values(windows).map(w => w?.zIndex ?? 0);
            const maxZ = Math.max(...allZIndexes);
            return zIndex === maxZ && isOpen;
        }, [windows, zIndex, isOpen]);

        useGSAP(() => {
            const el = ref.current;
            if(!el) return;

            if (isOpen && !prevIsOpen.current) {
                gsap.fromTo(
                    el,
                    {scale: 0.8, opacity: 0, y: 40},
                    {scale: 1, opacity: 1, y: 0, duration: 0.3, ease: "power3.out"}
                );
            }
            prevIsOpen.current = isOpen;
        }, [isOpen]);

        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen) return;

            gsap.to(el, {
                boxShadow: isFocused 
                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 0, 0, 0.05)'
                    : '0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05)',
                duration: 0.2,
                ease: "power2.out"
            });
        }, [isFocused, isOpen]);

        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen) return;

            const draggableInstance = Draggable.create(el, {
                type: "x,y",
                bounds: "main",
                edgeResistance: 0.65,
                onPress: () => focusWindow(windowKey),
            })[0];

            return () => {
                draggableInstance.kill();
            };
        }, [isOpen, focusWindow]);

        const handleFocus = () => {
            focusWindow(windowKey);
        };

        if (!windowState || !isOpen) return null;

        return (
            <dialog
                id={windowKey}
                ref={ref}
                open={isOpen}
                style={{ zIndex }}
                className={`absolute window-dialog ${isFocused ? 'window-focused' : 'window-unfocused'} ${resizable ? 'window-resizable' : ''}`}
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
