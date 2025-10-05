"use client";

import { createContext, Dispatch } from "react";

type ThemeContextValue = {
  theme: string;
  setTheme: Dispatch<any>;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);
