import { useLanguage } from "../contexts/LanguageContext";
import { useReveal } from "../hooks/useReveal";

interface SkillCategory {
    titleKey: string;
    gradient: string;
    skills: string[];
}

const categories: SkillCategory[] = [
    {
        titleKey: "skills.categories.frontend",
        gradient: "linear-gradient(90deg, #007CF0, #00DFD8)",
        skills: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "ExtJS", "Next.js", "TailwindCSS", "Bootstrap"],
    },
    {
        titleKey: "skills.categories.backend",
        gradient: "linear-gradient(90deg, #7928CA, #FF0080)",
        skills: ["Python", "PHP", "Node.js", "Laravel", "Flask", "Express", "MySQL", "MongoDB", "SQLite", "REST API", "WebSockets"],
    },
    {
        titleKey: "skills.categories.devops",
        gradient: "linear-gradient(90deg, #FF4D4D, #F9CB28)",
        skills: ["Linux", "Docker", "Kubernetes", "Git", "GitHub", "GitLab", "Heroku", "Netlify", "Vercel"],
    },
    {
        titleKey: "skills.categories.ai",
        gradient: "linear-gradient(90deg, #00C6FF, #0072FF)",
        skills: ["TensorFlow", "PyTorch", "DialogFlow", "OpenAI", "Huggingface", "Llama3"],
    },
];

function SkillGroup({ category, index }: { category: SkillCategory; index: number }) {
    const { t } = useLanguage();
    const { ref, visible } = useReveal<HTMLDivElement>(0.15);

    return (
        <div
            ref={ref}
            className={`skill-group reveal ${visible ? "visible" : ""}`}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            <h3 style={{ backgroundImage: category.gradient }}>{t(category.titleKey)}</h3>
            <ul>
                {category.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
        </div>
    );
}

export function Skills() {
    const { t } = useLanguage();
    const { ref, visible } = useReveal<HTMLDivElement>(0.05);

    return (
        <div id="skills">
            <div ref={ref} className={`section-heading reveal ${visible ? "visible" : ""}`}>
                <span className="section-kicker">{t("skills.kicker")}</span>
                <h2>{t("skills.title")}</h2>
            </div>

            <div className="skills-grid">
                {categories.map((category, i) => (
                    <SkillGroup key={category.titleKey} category={category} index={i} />
                ))}
            </div>
        </div>
    );
}