import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "api.dicebear.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "logo.clearbit.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "ui.aceternity.com", port: "", pathname: "/**" },
    ],
  },
  typedRoutes: true,
};

export default nextConfig;
