import React, { useState } from 'react'
import { WindowControls } from "#components/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { Trash2, RefreshCw, Coffee, Bug, Code, Zap, Heart } from "lucide-react";
import { useTranslation } from 'react-i18next';

const funContent = [
    {
        type: "quote",
        icon: <Coffee className="w-6 h-6" />,
        text: "\"Il y a deux problèmes difficiles en informatique : l'invalidation du cache, nommer les choses, et les erreurs off-by-one.\"",
        author: "— Blague de dev"
    },
    {
        type: "meme",
        icon: <Bug className="w-6 h-6" />,
        text: "99 bugs dans le code, 99 bugs... Tu en corriges un... 127 bugs dans le code 🐛",
        author: "— La réalité du debugging"
    },
    {
        type: "quote",
        icon: <Code className="w-6 h-6" />,
        text: "\"Le code fonctionne sur ma machine\" — Phrase célèbre avant le désastre",
        author: "— Tout développeur"
    },
    {
        type: "fact",
        icon: <Zap className="w-6 h-6" />,
        text: "Fun fact: Le premier bug informatique était un vrai insecte coincé dans un relais de l'ordinateur Harvard Mark II en 1947 🦗",
        author: "— Histoire vraie"
    },
    {
        type: "meme",
        icon: <Coffee className="w-6 h-6" />,
        text: "Mon code ne marche pas, je ne sais pas pourquoi. Mon code marche, je ne sais pas pourquoi non plus.",
        author: "— Journal d'un dev"
    },
    {
        type: "quote",
        icon: <Heart className="w-6 h-6" />,
        text: "\"Tout d'abord, résous le problème. Ensuite, écris le code.\"",
        author: "— John Johnson"
    },
    {
        type: "meme",
        icon: <Bug className="w-6 h-6" />,
        text: "Senior Dev: \"Ne touche pas à ce code, il fonctionne.\" Le code: 🔥🔥🔥",
        author: "— Code legacy"
    },
    {
        type: "fact",
        icon: <Zap className="w-6 h-6" />,
        text: "JavaScript a été créé en seulement 10 jours par Brendan Eich en 1995. Ça explique beaucoup de choses... 😅",
        author: "— Histoire du JS"
    },
];

const Trash = () => {
    const { t } = useTranslation();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isSpinning, setIsSpinning] = useState(false);

    const getRandomContent = () => {
        setIsSpinning(true);
        setTimeout(() => {
            let newIndex;
            do {
                newIndex = Math.floor(Math.random() * funContent.length);
            } while (newIndex === currentIndex && funContent.length > 1);
            setCurrentIndex(newIndex);
            setIsSpinning(false);
        }, 300);
    };

    const current = funContent[currentIndex];

    return (
        <>
            <div id={"window-header"}>
                <WindowControls target={"trash"} />
                <h2>🎮 Zone Fun</h2>
            </div>

            <div className={"trash-content"}>
                <div className="trash-header">
                    <Trash2 className="w-8 h-8 text-purple-500" />
                    <div>
                        <h3>Easter Egg trouvé ! 🥚</h3>
                        <p>{t('trash.welcome')}</p>
                    </div>
                </div>

                <div className={`fun-card ${isSpinning ? 'spinning' : ''}`}>
                    <div className="fun-icon">
                        {current.icon}
                    </div>
                    <p className="fun-text">{current.text}</p>
                    <span className="fun-author">{current.author}</span>
                </div>

                <button 
                    onClick={getRandomContent}
                    className="refresh-btn"
                    disabled={isSpinning}
                >
                    <RefreshCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
                    Autre blague
                </button>

                <div className="trash-footer">
                    <p>☕ Alimenté par le café et le chaos</p>
                </div>
            </div>
        </>
    );
};

const TrashWindow = WindowWrapper(Trash, "trash");
export default TrashWindow;
