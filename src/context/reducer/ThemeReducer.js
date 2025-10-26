import { SET_THEME } from "../../constants";

export const ThemeReducer = (state, action) => {
  switch (action.type) {
    case SET_THEME:
      return {
        ...state,
        currentTheme: action.payload,
      };
    default:
      return state;
  }
};
