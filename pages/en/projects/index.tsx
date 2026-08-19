import type { GetStaticProps } from "next";
import { ProjectsIndexPage } from "../../../components/ProjectsIndexPage";
import type { Language } from "../../../contexts/LanguageContext";

export default ProjectsIndexPage;

export const getStaticProps: GetStaticProps<{ initialLanguage: Language }> = async () => ({
	props: { initialLanguage: "en" },
});
