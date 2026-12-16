import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({children}: {children: ReactNode})
{
    const [theme, setTheme] = useState<Theme>(() => localStorage.getItem("theme") === "dark" ? "dark" : "light");

    useEffect(() => {
        const root = window.document.documentElement;

        if(theme === "dark")
            root.classList.add("dark");
        else root.classList.remove("dark");

        localStorage.setItem("theme", theme)
    }, [theme]);

    function toggleTheme(){
        setTheme(prevTheme => prevTheme === "dark" ? "light" : "dark");
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ ThemeContext.Provider>
    );
}

export function useTheme()
{
    const context = useContext(ThemeContext);

    if (context === undefined) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }
    return context;
}