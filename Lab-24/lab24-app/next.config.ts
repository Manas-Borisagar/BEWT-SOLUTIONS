import type { NextConfig } from "next";

// 4. (A) Explore Next.js configurations
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/old-home",
        destination: "/",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [{ key: "X-Lab", value: "Lab-24-Config" }],
      },
    ];
  },
};

export default nextConfig;
