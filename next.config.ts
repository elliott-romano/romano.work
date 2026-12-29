import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the old static-site URLs working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/info.html", destination: "/info", permanent: true },
      { source: "/instrument.html", destination: "/instrument", permanent: true },
    ];
  },
};

export default nextConfig;
