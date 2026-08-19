import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";

interface ThemeContextType {
	theme: Theme;
	setTheme: (theme: Theme) => void;
	actualTheme: Theme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
	const context = useContext(ThemeContext);
	if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider");
	return context;
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setThemeState] = useState<Theme>("dark");

	useEffect(() => {
		const documentTheme = document.documentElement.dataset.theme;
		const savedTheme = localStorage.getItem("theme");
		const resolved = documentTheme === "light" || documentTheme === "dark"
			? documentTheme
			: savedTheme === "light" || savedTheme === "dark"
				? savedTheme
				: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
		const frame = window.requestAnimationFrame(() => setThemeState(resolved));
		return () => window.cancelAnimationFrame(frame);
	}, []);

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
		document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#06080d" : "#f5f2ea");
	}, [theme]);

	const setTheme = (nextTheme: Theme) => {
		setThemeState(nextTheme);
		localStorage.setItem("theme", nextTheme);
	};

	return <ThemeContext.Provider value={{ theme, setTheme, actualTheme: theme }}>{children}</ThemeContext.Provider>;
}
