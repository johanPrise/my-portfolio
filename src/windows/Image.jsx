import { ProtectedImage, WindowControls } from '#components/index.js'
import WindowWrapper from '#hoc/WindowWrapper.jsx'
import useWindowStore from '#store/window.js'

const Image = () => {
    const { name, imageUrl } = useWindowStore((state) => state.windows.imgfile.data)

    return (
        <div className="flex flex-col h-full">
            <div className="window-header">
                <WindowControls target="imgfile" />
                <h2>{name}</h2>
            </div>

            <div className="bg-black flex-1 flex items-center justify-center p-4 overflow-auto min-w-[400px] min-h-[300px]">
                <ProtectedImage src={imageUrl} alt={name} className="max-w-full max-h-full object-contain" />
            </div>
        </div>
    )
}

const ImageWindow = WindowWrapper(Image, 'imgfile')
export default ImageWindow
