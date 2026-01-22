import React, { useMemo, useState } from 'react'
import { WindowControls, ProtectedImage } from "#components/index.js";
import { locations, photosLinks } from "#constants/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import useWindowStore from "#store/window.js";
import { useTranslation } from 'react-i18next';

// Fonction pour collecter toutes les images des locations
const collectAllImages = () => {
    const images = [];
    
    const extractImages = (items, category) => {
        if (!items) return;
        
        items.forEach(item => {
            // Si c'est une image
            if (item.fileType === 'img' && item.imageUrl) {
                images.push({
                    id: item.id,
                    name: item.name,
                    url: item.imageUrl,
                    category: category
                });
            }
            // Si c'est un dossier, on explore ses enfants
            if (item.children) {
                extractImages(item.children, category);
            }
        });
    };

    // Collecter depuis Work (projets)
    if (locations.work?.children) {
        extractImages(locations.work.children, 'Projects');
    }

    // Collecter depuis About
    if (locations.about?.children) {
        extractImages(locations.about.children, 'About');
    }

    return images;
};

const Photos = () => {
    const { openWindow } = useWindowStore();
    const allImages = useMemo(() => collectAllImages(), []);
    const [activeCategory, setActiveCategory] = useState('all');
    const { t } = useTranslation();

    // Catégories dynamiques basées sur les images collectées
    const categories = useMemo(() => {
        const cats = new Set(allImages.map(img => img.category));
        return ['all', ...Array.from(cats)];
    }, [allImages]);

    // Filtrer les images par catégorie
    const filteredImages = useMemo(() => {
        if (activeCategory === 'all') return allImages;
        return allImages.filter(img => img.category === activeCategory);
    }, [allImages, activeCategory]);

    // Ouvrir une image dans la fenêtre imgfile
    const handleImageClick = (image) => {
        openWindow('imgfile', {
            name: image.name,
            imageUrl: image.url
        });
    };

    return (
        <>
            <div id={"window-header"}>
                <WindowControls target={"photos"} />
                <h2>Galerie ({filteredImages.length} photos)</h2>
            </div>

            <div className={"flex h-80"}>
                {/* Sidebar */}
                <div className={"sidebar"}>
                    <h2>{t('photos.title')}</h2>
                    <ul>
                        {categories.map((cat) => (
                            <li 
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={activeCategory === cat ? 'bg-blue-100 text-blue-700' : ''}
                            >
                                <img 
                                    src={photosLinks[categories.indexOf(cat)]?.icon || "/icons/gicon1.svg"} 
                                    alt={cat} 
                                />
                                <p>{cat === 'all' ? 'Toutes' : cat}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Gallery */}
                <div className={"gallery flex-1 overflow-auto"}>
                    {filteredImages.length > 0 ? (
                        <ul>
                            {filteredImages.slice(0, 4).map((image, index) => (
                                <li 
                                    key={image.id || index}
                                    onClick={() => handleImageClick(image)}
                                    className="cursor-pointer hover:opacity-80 transition-opacity"
                                >
                                    <ProtectedImage 
                                        src={image.url} 
                                        alt={image.name}
                                        loading="lazy"
                                    />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">
                            <p>{t('photos.noImage')}</p>
                        </div>
                    )}
                    
                    {/* Liste supplémentaire si plus de 4 images */}
                    {filteredImages.length > 4 && (
                        <div className="mt-4 grid grid-cols-4 gap-2">
                            {filteredImages.slice(4).map((image, index) => (
                                <div 
                                    key={image.id || `extra-${index}`}
                                    onClick={() => handleImageClick(image)}
                                    className="cursor-pointer hover:opacity-80 transition-opacity"
                                >
                                    <ProtectedImage 
                                        src={image.url} 
                                        alt={image.name}
                                        className="w-full h-16 object-cover rounded"
                                        loading="lazy"
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

const PhotosWindow = WindowWrapper(Photos, "photos");
export default PhotosWindow;
