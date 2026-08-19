/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'export',
	trailingSlash: true,
	reactStrictMode: true,
	images: { 
		unoptimized: true
	},
	assetPrefix: process.env.ASSET_PREFIX || '',
	turbopack: {
		root: __dirname,
	},
};

module.exports = nextConfig;
