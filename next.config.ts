import type { NextConfig } from "next";
const nextConfig: NextConfig = {
    output: 'export',
    basePath: '/poke-yoke',
    assetPrefix: '/poke-yoke/',
    images: {
        unoptimized: true,
    },
};
export default nextConfig;
