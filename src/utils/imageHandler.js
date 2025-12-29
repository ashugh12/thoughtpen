/**
 * imageHandler.js
 * Utilities for drag-drop, paste, and image processing.
 */

export const handleImageUpload = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
            // Create standard image object structure
            const newImg = {
                id: Date.now() + Math.random(),
                imgObj: img,
                // Center logic or mouse position handled by caller
                width: img.width > 200 ? 200 : img.width,
                height: img.height > 200 ? (200 * img.height / img.width) : img.height,
                rotation: (Math.random() * 16) - 8 // -8 to +8 degrees "imperfect"
            };
            callback(newImg);
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
};

export const handlePaste = (e, callback) => {
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    for (const item of items) {
        if (item.type.indexOf('image') !== -1) {
            const blob = item.getAsFile();
            handleImageUpload(blob, callback);
        }
    }
};

export const handleDrop = (e, callback) => {
    e.preventDefault();
    if (e.dataTransfer.items) {
        for (const item of e.dataTransfer.items) {
            if (item.kind === 'file' && item.type.match('^image/')) {
                const file = item.getAsFile();
                handleImageUpload(file, callback);
            }
        }
    }
};
