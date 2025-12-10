"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type RouterContextType = {
  back(): void;
  pathname: string;
  push: (path: string) => void;
};

const RouterContext = createContext<RouterContextType>({
  pathname: "/",
  push: () => {},
});

export const RouterProvider = ({ children }: { children: React.ReactNode }) => {
  const [pathname, setPathname] = useState(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  const push = (path: string) => {
    window.history.pushState({}, "", path);
    setPathname(path);
  };

  // Handle back/forward buttons
  useEffect(() => {
    const handlePop = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, push }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);
