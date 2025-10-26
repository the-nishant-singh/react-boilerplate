export const getThemeFromLC = () => {
    const storageItem = localStorage.getItem('THEME');
    if (storageItem && storageItem !== 'undefined') {
        return JSON.parse(storageItem);
    } else {
        return null;
    }
};