export const getLocalStorageValue = (key, defaultValue) => {
    if (typeof window === "undefined") {
        return defaultValue;
    }
    return localStorage.getItem(key);
}

export const setLocalStorageValue = (key, value) => {
    if (typeof window !== "undefined") {
        localStorage.setItem(key, value)
    }
}
