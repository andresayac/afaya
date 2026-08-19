import type { GetStaticProps } from "next";
import type { Language } from "../../contexts/LanguageContext";

export { default } from "../index";

export const getStaticProps: GetStaticProps<{ initialLanguage: Language }> = async () => ({
	props: { initialLanguage: "en" },
});
