import { createContext, useReducer, useEffect } from "react";
import { initialState } from "./store/ThemeStore";
import { ThemeReducer } from "./reducer/ThemeReducer";

// Utility function to switch theme
const changeTheme = (themeName) => {
  const themeLink = document.getElementById("theme-link");
  if (themeLink) {
    themeLink.setAttribute("href", `/themes/lara-${themeName}-green/theme.css`);
  }
};

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(ThemeReducer, initialState);

  useEffect(() => {
    changeTheme(state.currentTheme);
    localStorage.setItem("tg_dh_theme", state.currentTheme);
  }, [state.currentTheme]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};
