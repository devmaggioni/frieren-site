"use client";

import { createContext } from "react";

type GlobalContextValue = {
  menuIsOpen: boolean;
  setMenuIsOpen: () => void;
  currentWidth: number;
};

export const AppContext = createContext<GlobalContextValue | undefined>(
  undefined
);
