"use client";
import { AppContext } from "@/contexts/GlobalContext";
import { ReactNode, useContext, useEffect, useState } from "react";

type GlobalProviderProps = {
  children: ReactNode;
};

export const GlobalProvider = ({ children }: GlobalProviderProps) => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const [currentWidth, setCurrentWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 0
  );

  const handleSetMenuIsOpen = () => {
    setMenuIsOpen((prev) => (prev === false ? true : false));
  };

  useEffect(() => {
    const handleResize = () => setCurrentWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <AppContext.Provider
      value={{ menuIsOpen, setMenuIsOpen: handleSetMenuIsOpen, currentWidth }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalProvider = () => {
  const context = useContext(AppContext);
  if (!context)
    throw new Error("useGlobalProvider must be used within GlobalProvider");
  return context;
};
