import {
  createContext,
  useContext,
  useEffect,
} from "react";

import useLocalStorage from "../hooks/useLocalStorage";


const ThemeContext = createContext(null);


export function ThemeProvider({ children }) {

  // Save Theme in LocalStorage

  const [theme, setTheme] = useLocalStorage(
    "bloom_theme",
    "light"
  );


  // Apply Selected Theme

  useEffect(() => {

    const root = document.documentElement;

    const systemTheme = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );


    const applyTheme = () => {

      const isDark =
        theme === "dark" ||
        (theme === "system" && systemTheme.matches);


      if (isDark) {

        root.classList.add("dark");

        root.style.colorScheme = "dark";

      } else {

        root.classList.remove("dark");

        root.style.colorScheme = "light";
      }
    };


    // Apply Theme Immediately

    applyTheme();


    // Listen to System Theme Changes

    if (theme === "system") {

      systemTheme.addEventListener("change", applyTheme);
    }


    // Cleanup Function

    return () => {

      systemTheme.removeEventListener(
        "change",
        applyTheme
      );
    };

  }, [theme]);


  // Change Theme

  const changeTheme = (selectedTheme) => {

    const availableThemes = [
      "light",
      "dark",
      "system",
    ];

    if (availableThemes.includes(selectedTheme)) {

      setTheme(selectedTheme);
    }
  };


  return (
    <ThemeContext.Provider
      value={{
        theme,
        changeTheme,
      }}
    >

      {children}

    </ThemeContext.Provider>
  );
}


// Custom Theme Hook

export function useTheme() {

  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
}