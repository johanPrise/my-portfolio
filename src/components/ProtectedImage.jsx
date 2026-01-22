import React from 'react';

/**
 * Composant d'image protégée contre le copie/téléchargement
 * 
 * Protections implémentées :
 * - Clic droit désactivé
 * - Glisser-déposer désactivé
 * - Sélection désactivée
 * - Overlay transparent pour bloquer les interactions directes
 * - Watermark visible pour attribution
 */
const ProtectedImage = ({ 
    src, 
    alt, 
    className = '', 
    containerClassName = '',
    onClick,
    loading = 'lazy',
    showWatermark = true,
    watermarkText = '© Johan Priso'
}) => {
    // Empêcher le clic droit
    const handleContextMenu = (e) => {
        e.preventDefault();
        return false;
    };

    // Empêcher le drag
    const handleDragStart = (e) => {
        e.preventDefault();
        return false;
    };

    // Empêcher la sélection
    const handleSelectStart = (e) => {
        e.preventDefault();
        return false;
    };

    // Empêcher les raccourcis clavier de copie
    const handleKeyDown = (e) => {
        if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 's')) {
            e.preventDefault();
            return false;
        }
    };

    return (
        <div 
            className={`protected-image-container ${containerClassName}`}
            onContextMenu={handleContextMenu}
            onDragStart={handleDragStart}
            onSelectCapture={handleSelectStart}
            onKeyDown={handleKeyDown}
            onClick={onClick}
            style={{ position: 'relative', display: 'inline-block' }}
        >
            <img
                src={src}
                alt={alt}
                className={`protected-image ${className}`}
                draggable={false}
                loading={loading}
                onContextMenu={handleContextMenu}
                onDragStart={handleDragStart}
                style={{
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                    MozUserSelect: 'none',
                    msUserSelect: 'none',
                    pointerEvents: 'none',
                    WebkitUserDrag: 'none',
                    WebkitTouchCallout: 'none',
                }}
            />
            
            {/* Watermark - visible pour attribution */}
            {showWatermark && (
                <div 
                    className="protected-image-watermark"
                    style={{
                        position: 'absolute',
                        bottom: '8px',
                        right: '8px',
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        color: 'rgba(255, 255, 255, 0.8)',
                        padding: '4px 8px',
                        fontSize: '11px',
                        fontFamily: 'system-ui, -apple-system, sans-serif',
                        fontWeight: '500',
                        borderRadius: '4px',
                        pointerEvents: 'none',
                        userSelect: 'none',
                        WebkitUserSelect: 'none',
                        zIndex: 15,
                        backdropFilter: 'blur(4px)',
                        WebkitBackdropFilter: 'blur(4px)',
                    }}
                >
                    {watermarkText}
                </div>
            )}
            
            {/* Overlay transparent pour bloquer les interactions */}
            <div 
                className="protected-image-overlay"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'transparent',
                    zIndex: 10,
                    cursor: onClick ? 'pointer' : 'default',
                }}
            />
        </div>
    );
};

export default ProtectedImage;
