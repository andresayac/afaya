import React, { createContext, useContext, useState } from "react";

export type Language = "es" | "en";

interface LanguageContextType {
	language: Language;
	setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
	const context = useContext(LanguageContext);
	if (context === undefined) throw new Error("useLanguage must be used within a LanguageProvider");
	return context;
}

export function LanguageProvider({ children, initialLanguage = "es" }: { children: React.ReactNode; initialLanguage?: Language }) {
	const [language, setLanguage] = useState<Language>(initialLanguage);
	return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}
