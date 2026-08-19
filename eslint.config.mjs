import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
	...nextCoreWebVitals,
	{
		ignores: [".next/**", "out/**", "dist/**", "coverage/**"],
	},
];

export default config;
