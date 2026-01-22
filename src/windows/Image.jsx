import React from 'react'
import {WindowControls, ProtectedImage} from "#components/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import useWindowStore from "#store/window.js";

const Image = () => {
    const { windows } = useWindowStore();
    const data = windows.imgfile?.data;

    console.log("Image window data:", data);

    return (
        <div className={"flex flex-col h-full"}>
            <div id={"window-header"}>
                <WindowControls target={"imgfile"} />
                <h2>{data?.name || "Image.png"}</h2>
            </div>

            <div className={"bg-black flex-1 flex items-center justify-center p-4 overflow-auto min-w-[400px] min-h-[300px]"}>
                {data?.imageUrl ? (
                    <ProtectedImage
                        src={data.imageUrl}
                        alt={data.name || "Image"}
                        className={"max-w-full max-h-full object-contain"}
                    />
                ) : (
                    <p className={"text-white text-sm"}>Aucune image à afficher.</p>
                )}
            </div>
        </div>
    )
}

const ImageWindow = WindowWrapper(Image, "imgfile");
export default ImageWindow

