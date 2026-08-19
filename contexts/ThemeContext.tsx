import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";

interface ThemeContextType {
	theme: Theme;
	setTheme: (theme: Theme) => void;
	actualTheme: Theme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
const THEME_STORAGE_KEY = "theme";

const isTheme = (value: string | null | undefined): value is Theme => value === "light" || value === "dark";

const getSystemTheme = (): Theme => window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const getInitialTheme = (): Theme => {
	try {
		const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
		if (isTheme(savedTheme)) return savedTheme;
	} catch {
		// Storage can be unavailable in restricted browsing modes.
	}

	const documentTheme = document.documentElement.dataset.theme;
	return isTheme(documentTheme) ? documentTheme : getSystemTheme();
};

const applyTheme = (theme: Theme) => {
	document.documentElement.dataset.theme = theme;
	document.documentElement.style.colorScheme = theme;
	document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#06080d" : "#f5f2ea");
};

export const useTheme = () => {
	const context = useContext(ThemeContext);
	if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider");
	return context;
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setThemeState] = useState<Theme>("dark");

	useEffect(() => {
		const resolvedTheme = getInitialTheme();
		applyTheme(resolvedTheme);
		const syncFrame = window.requestAnimationFrame(() => setThemeState(getInitialTheme()));

		const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
		const handleStorage = (event: StorageEvent) => {
			if (event.key !== THEME_STORAGE_KEY) return;
			const nextTheme = isTheme(event.newValue) ? event.newValue : getSystemTheme();
			setThemeState(nextTheme);
			applyTheme(nextTheme);
		};
		const handleSystemChange = (event: MediaQueryListEvent) => {
			try {
				if (isTheme(localStorage.getItem(THEME_STORAGE_KEY))) return;
			} catch {
				// Follow the system preference when storage cannot be read.
			}
			const nextTheme: Theme = event.matches ? "dark" : "light";
			setThemeState(nextTheme);
			applyTheme(nextTheme);
		};

		window.addEventListener("storage", handleStorage);
		systemPreference.addEventListener("change", handleSystemChange);
		return () => {
			window.cancelAnimationFrame(syncFrame);
			window.removeEventListener("storage", handleStorage);
			systemPreference.removeEventListener("change", handleSystemChange);
		};
	}, []);

	const setTheme = useCallback((nextTheme: Theme) => {
		setThemeState(nextTheme);
		applyTheme(nextTheme);
		try {
			localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
		} catch {
			// The selected theme still applies for the current session.
		}
	}, []);

	return <ThemeContext.Provider value={{ theme, setTheme, actualTheme: theme }}>{children}</ThemeContext.Provider>;
}
