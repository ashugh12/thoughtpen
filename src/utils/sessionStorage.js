export const STORAGE_KEY = 'thoughtpen_session_v1';

export const saveSession = (state) => {
    try {
        const { images, ...rest } = state;

        // Serialize images: remove DOM imgObj, keep src
        const serializedImages = images.map(img => ({
            ...img,
            imgObj: undefined, // Remove DOM element
            src: img.imgObj?.src || img.src // Ensure src is saved
        }));

        const serializedState = {
            ...rest,
            images: serializedImages,
            lastSaved: Date.now()
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(serializedState));
    } catch (e) {
        console.error("Failed to save session", e);
    }
};

export const loadSession = () => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch (e) {
        console.error("Failed to load session", e);
        return null;
    }
};

export const rehydrateImages = async (savedImages) => {
    if (!savedImages || !Array.isArray(savedImages)) return [];

    const promises = savedImages.map(imgData => {
        return new Promise((resolve) => {
            if (!imgData.src) {
                resolve(null);
                return;
            }
            const img = new Image();
            img.onload = () => {
                resolve({
                    ...imgData,
                    imgObj: img
                });
            };
            img.onerror = () => resolve(null); // robust error handling
            img.src = imgData.src;
        });
    });

    const results = await Promise.all(promises);
    return results.filter(Boolean);
};
