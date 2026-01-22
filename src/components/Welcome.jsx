import React, {useRef, useState, useEffect} from 'react'
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import { useTranslation } from 'react-i18next';

const FONT_WEIGHTS = {
    subtitle: {min:100, max: 400, default:100},
    title: {min:400, max: 900, default:400}
}

const renderText = (text, className, baseWeight = 400) => {
    return [...text].map((char,i) => (
        <span key={i}
        className={className}
        style={{ fontVariationSettings: `'wght' ${baseWeight}`}}>
            {char === " " ? '\u00A0' : char}
        </span>
    ))
}

const setupTextHover = (container, type) => {
    if(!container) return () => {};

    const letters = container.querySelectorAll("span");
    const {min, max, default:base} = FONT_WEIGHTS[type];

    const animateLetters = (letter, weight, duration = 0.25) => {
        return gsap.to(letter, {
            duration,
            ease:"power2.out",
            fontVariationSettings: `'wght' ${weight}`,
        });
    }

    const handleMouseMove = (e) => {
        const {left} = container.getBoundingClientRect();
        const mouseX = e.clientX - left;

        letters.forEach((letter) => {
                const { left: l, width: w} = letter.getBoundingClientRect();
                const distance = Math.abs(mouseX - (l-left + w/2));
                const intensity = Math.exp(-(distance ** 2)/20000);

                animateLetters(letter, min + (max - min) * intensity)
        }
        )
    }
    const handleMouseLeave = () => {
        letters.forEach((letter) => { animateLetters(letter, base, 0.3)});
    }
    
    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
    }
};

const useTypingEffect = (text, speed = 50, delay = 500) => {
    const [displayedText, setDisplayedText] = useState('');
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        setDisplayedText('');
        setIsComplete(false);
        
        const timeout = setTimeout(() => {
            let currentIndex = 0;
            const interval = setInterval(() => {
                if (currentIndex < text.length) {
                    setDisplayedText(text.slice(0, currentIndex + 1));
                    currentIndex++;
                } else {
                    setIsComplete(true);
                    clearInterval(interval);
                }
            }, speed);
            return () => clearInterval(interval);
        }, delay);

        return () => clearTimeout(timeout);
    }, [text, speed, delay]);

    return { displayedText, isComplete };
};

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const containerRef = useRef(null);
    const { t, i18n } = useTranslation();
    
    const welcomeText = t('welcome');
    const { displayedText, isComplete } = useTypingEffect(welcomeText, 60, 300);

    useGSAP(() => {
        if (containerRef.current) {
            gsap.fromTo(containerRef.current, 
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
            );
        }
    }, []);

    useGSAP(() => {
        if (!isComplete) return;
        
        const titleCleanup = setupTextHover(titleRef.current, "title");
        const subtitleCleanup = setupTextHover(subtitleRef.current, "subtitle");

        return () => {
            titleCleanup();
            subtitleCleanup();
        }
    }, [i18n.language, isComplete])

    useGSAP(() => {
        if (isComplete && titleRef.current) {
            gsap.fromTo(titleRef.current,
                { opacity: 0, y: 20, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" }
            );
        }
    }, [isComplete]);

    return (
        <section id={'welcome'} ref={containerRef}>
            <div className="welcome-gradient" />
            <p ref={subtitleRef} className="relative z-10">
                {isComplete 
                    ? renderText(welcomeText, "text-3xl font-georama", 100)
                    : <span className="text-3xl font-georama" style={{ fontVariationSettings: "'wght' 100" }}>
                        {displayedText}
                        <span className="typing-cursor">|</span>
                      </span>
                }
            </p>
            <h1 ref={titleRef} className={"mt-7 relative z-10"} style={{ opacity: isComplete ? 1 : 0 }}>
                {renderText("Portfolio", "text-9xl italic font-georama")}
            </h1>

            <div className={"small-screen"}>
                <p>{t('welcome.mobileWarning', 'Ce portfolio est conçu pour les écrans desktop/tablette uniquement')}</p>
            </div>
        </section>
    )
}
export default Welcome
