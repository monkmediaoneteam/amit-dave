import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Addresses from the previous build keep working.
  async redirects() {
    return [
      { source: "/journalism-media", destination: "/media", permanent: true },
      { source: "/education-initiatives", destination: "/education", permanent: true },
      { source: "/work", destination: "/story", permanent: true },
    ];
  },
};

export default config;
