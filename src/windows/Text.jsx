import React from 'react'
import {WindowControls} from "#components/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import useWindowStore from "#store/window.js";

const Text = () => {
    const { windows } = useWindowStore();
    const data = windows.txtfile?.data;

    return (
        <div className={"flex flex-col h-full"}>
            <div id={"window-header"}>
                <WindowControls target={"txtfile"} />
                <h2>{data?.name || "Document.txt"}</h2>
            </div>

            <div className={"bg-white flex-1 p-4 overflow-auto min-w-[400px] min-h-[300px]"}>
                {data?.subtitle && (
                    <h3 className={"text-lg font-semibold mb-3 text-gray-800"}>{data.subtitle}</h3>
                )}
                {data?.image && (
                    <img src={data.image} alt={data.name} className={"w-32 h-32 object-cover rounded-lg mb-4 float-right ml-4"} />
                )}
                <div className={"text-sm font-mono text-gray-700 whitespace-pre-wrap"}>
                    {data?.description?.map((paragraph, index) => (
                        <p key={index} className={"mb-3"}>{paragraph}</p>
                    )) || "Aucun contenu à afficher."}
                </div>
            </div>
        </div>
    )
}

const TextWindow = WindowWrapper(Text, "txtfile");
export default TextWindow
