const savedTheme = localStorage.getItem('tg_dh_theme');

export const initialState = {
    currentTheme: savedTheme || 'light',
};
