import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            { protocol: "https", hostname: "ate-clinic.ru" },
            { protocol: "https", hostname: "arsmedical.ru" },
        ],
    },
};

export default nextConfig;