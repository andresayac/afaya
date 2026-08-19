import type { GetStaticPaths, GetStaticProps } from "next";
import { CaseStudyPage } from "../../../components/CaseStudyPage";
import type { Language } from "../../../contexts/LanguageContext";
import { CASE_STUDIES } from "../../../data/caseStudies";

export default function ProjectCase({ slug }: { slug: string }) {
	return <CaseStudyPage slug={slug} />;
}

export const getStaticPaths: GetStaticPaths = async () => ({
	paths: CASE_STUDIES.map((study) => ({ params: { slug: study.slug } })),
	fallback: false,
});

export const getStaticProps: GetStaticProps<{ slug: string; initialLanguage: Language }> = async ({ params }) => ({
	props: { slug: String(params?.slug), initialLanguage: "en" },
});
