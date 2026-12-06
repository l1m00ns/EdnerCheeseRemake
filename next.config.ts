import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/status/cheats", destination: "/status", permanent: true },
      { source: "/status/spoofers", destination: "/status", permanent: true },
    ];
  },
};

export default nextConfig;
