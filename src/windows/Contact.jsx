import React from 'react'
import {WindowControls} from "#components/index.js";
import {socials} from "#constants/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { useTranslation } from 'react-i18next';

const Contact = () => {
    const { t } = useTranslation();
    return (
        <>
            <div id={"window-header"}>
                <WindowControls target={"contact"}/>
                <h2>{t('contact.title')}</h2>
            </div>

            <div className={"p-5 space-y-5"}>
                <img src={"/images/johan.jpg"} alt={"Johan Priso"} className={"w-20 rounded-full"} />
                <h3>Connectons-nous !</h3>
                <p>Une idée de projet ? Un bug à résoudre ? Ou juste envie de parler tech ? Je suis disponible !</p>

                <ul>
                    {socials.map(({id, bg, link, icon, text}) => (
                        <li key={id} style={{backgroundColor: bg}}>

                            <a href={link} target={"_blank"} rel={"noreferrer"} title={text}>
                                <img src={icon} alt={text} className={"size-5"} />
                                <p>{text}</p>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}

const ContactWindow = WindowWrapper(Contact, "contact");
export default ContactWindow;
