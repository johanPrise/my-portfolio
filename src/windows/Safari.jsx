import React from 'react'
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {WindowControls} from "#components/index.js";
import {ChevronLeft, ChevronRight, PanelLeft, ShieldHalf, Share, Plus, Search, Copy, ExternalLink, BookOpen, Code, Sparkles} from "lucide-react"
import {blogPosts} from "#constants/index.js";
import { useTranslation } from 'react-i18next';

const Safari = () => {
    const { t } = useTranslation();
    return (
        <>
            <div id={"window-header"}>
                <WindowControls target={"safari"}/>
                <PanelLeft className={"ml-10 icon"}/>
                <div className={"flex items-center gap-1 ml-5"}>
                    <ChevronLeft className={"icon"}/>
                    <ChevronRight className={"icon"}/>
                </div>

                <div className={"flex-1 flex-center gap-3"}>
                    <ShieldHalf className={"icon"}/>

                    <div className={"search"}>
                        <Search className={"icon"}/>

                        <input type={"text"} placeholder={"veille-tech.dev"} className={"flex-1"} readOnly/>
                    </div>
                </div>
                <div className={"flex items-center gap-5"}>
                    <Share className={"icon"}/>
                    <Plus className={"icon"}/>
                    <Copy className={"icon"}/>
                </div>
            </div>
            
            <div className={"bento-container"}>
                {/* Header */}
                <div className="bento-header">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-500" />
                        <h2>{t('safari.title')}</h2>
                    </div>
                    <p>{t('safari.subtitle')}</p>
                </div>

                {/* Bento Grid */}
                <div className="bento-grid">
                    {blogPosts.map(({id, image, title, link}, index) => (
                        <a 
                            key={id} 
                            href={link} 
                            target="_blank" 
                            rel="noreferrer"
                            className={`bento-card bento-card-${index + 1}`}
                        >
                            <div className="bento-card-bg">
                                <img src={image} alt={title} />
                            </div>
                            <div className="bento-card-content">
                                <div className="bento-icon">
                                    {index === 0 && <Code className="w-5 h-5" />}
                                    {index === 1 && <BookOpen className="w-5 h-5" />}
                                    {index === 2 && <Sparkles className="w-5 h-5" />}
                                </div>
                                <h3>{title}</h3>
                                <span className="bento-link">
                                    Explorer <ExternalLink className="w-3 h-3" />
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </>
    )
}

const SafariWindow = WindowWrapper(Safari, "safari")
export default SafariWindow
