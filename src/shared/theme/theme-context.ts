"use client";

import { createContext, useContext } from "react";

import { type Theme, THEMES } from "./theme";

const ThemeContext = createContext<Theme>(THEMES[0]);

export const ThemeProvider = ThemeContext.Provider;

/** El papel en el que está envuelta la pantalla. */
export const useTheme = () => useContext(ThemeContext);
