import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                hostname: "3fleipy110.ufs.sh",
            },
        ],
    },
};

export default nextConfig;
