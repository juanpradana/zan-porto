import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Situs ini dirender statis dari snapshot yang di-commit; tidak ada runtime API.
  output: "standalone",
  experimental: {
    // Typed routes membuat typo pada href langsung gagal saat build.
    typedRoutes: true,
  },
};

export default config;
