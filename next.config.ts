import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            { hostname: 'res.cloudinary.com' },
            // MUDO: Remove once mock rackets are replaced with real data
            { protocol: 'https', hostname: 'colombosport.eu', pathname: '/wp-content/uploads/**' },
        ],
    },
};

export default nextConfig;
