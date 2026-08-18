import { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useReveal } from "../hooks/useReveal";

interface Stat {
	value: number;
	suffix?: string;
	labelKey: string;
}

const stats: Stat[] = [
	{ value: 10, suffix: "+", labelKey: "stats.years" },
	{ value: 100, suffix: "+", labelKey: "stats.repos" },
	{ value: 300, suffix: "+", labelKey: "stats.stars" },
	{ value: 12, suffix: "+", labelKey: "stats.projects" },
];

function useCountUp(target: number, active: boolean, duration = 1600) {
	const [value, setValue] = useState(0);

	useEffect(() => {
		if (!active) return;
		let frame: number;
		const start = performance.now();

		const tick = (now: number) => {
			const progress = Math.min((now - start) / duration, 1);
			// easeOutExpo
			const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
			setValue(Math.round(eased * target));
			if (progress < 1) frame = requestAnimationFrame(tick);
		};

		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [active, target, duration]);

	return value;
}

function StatItem({ stat, active, index }: { stat: Stat; active: boolean; index: number }) {
	const { t } = useLanguage();
	const value = useCountUp(stat.value, active);

	return (
		<div className="stat-item" style={{ transitionDelay: `${index * 120}ms` }}>
			<span className="stat-value">
				{value}
				{stat.suffix}
			</span>
			<span className="stat-label">{t(stat.labelKey)}</span>
		</div>
	);
}

export function Stats() {
	const { ref, visible } = useReveal<HTMLDivElement>(0.3);

	return (
		<div ref={ref} className={`stats reveal ${visible ? "visible" : ""}`}>
			{stats.map((stat, i) => (
				<StatItem key={stat.labelKey} stat={stat} active={visible} index={i} />
			))}
		</div>
	);
}
