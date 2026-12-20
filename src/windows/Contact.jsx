import {WindowControls} from "#components/index.js";
import {socials} from "#constants/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { useTranslation } from 'react-i18next';

const Contact = () => {
    const { t } = useTranslation();
    return (
        <>
            <div className="window-header">
                <WindowControls target={"contact"}/>
                <h2>{t('contact.title')}</h2>
            </div>

            <div className={"mx-auto w-full max-w-2xl p-5 space-y-5"}>
                <img src={"/images/mobile/johan.jpg"} alt={"Johan Priso"} className={"size-20 rounded-full object-cover object-[center_20%]"} />
                <h3>{t('contact.heading')}</h3>
                <p>{t('contact.text')}</p>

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
